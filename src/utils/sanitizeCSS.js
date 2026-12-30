/**
 * CSS value sanitizers for everything the block writes into its <style> element.
 *
 * A value is kept only when it is a plausible value for the property it is
 * assigned to. Characters that can end a declaration or a rule (; { } < > \ " ')
 * can never pass, so a value cannot add new CSS rules to the page.
 * Rejected values fall back to the default ('' = property not printed).
 */

// Letters, digits, spaces and the punctuation real colours, gradients and lengths use.
const SAFE_CHARS = /^[a-zA-Z0-9\s%.,#()\-+/_]*$/;

const COLOR_KEYWORDS = /^(transparent|currentcolor|inherit|initial|unset|[a-z]{3,20})$/i;
const HEX_COLOR = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const FUNC_COLOR = /^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([a-z0-9\s%.,/+-]*\)$/i;
const VAR_VALUE = /^var\(--[a-z0-9_-]+\)$/i;

// Theme colours: var() with a fallback, light-dark() and color-mix().
// Same rules as is_theme_color() in inc/class-bss-css-sanitizer.php.
const PLAIN = '#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\\([a-z0-9\\s%.,/+-]*\\)|[a-z]{3,20}';
const ONE = `(?:var\\(\\s*--[a-z0-9_-]+\\s*(?:,\\s*(?:${PLAIN})\\s*)?\\)|${PLAIN})`;
const PART = `${ONE}(?:\\s+[0-9.]+%)?`;
const MIX = `color-mix\\(\\s*in\\s+[a-z0-9-]{3,20}(?:\\s+(?:shorter|longer|increasing|decreasing)\\s+hue)?\\s*,\\s*${PART}\\s*,\\s*${PART}\\s*\\)`;
const THEME_COLOR = new RegExp(`^(?:${ONE}|light-dark\\(\\s*${ONE}\\s*,\\s*${ONE}\\s*\\)|${MIX})$`, 'i');

const GRADIENT =/^(repeating-)?(linear|radial|conic)-gradient\(.+\)$/i;
const LENGTH = /^-?(\d+|\d*\.\d+)(px|em|rem|%|vw|vh|vmin|vmax|pt|ch|ex)?$/i;
const BORDER_STYLES = ['none', 'hidden', 'dotted', 'dashed', 'solid', 'double', 'groove', 'ridge', 'inset', 'outset'];

const isBalanced = (str) => {
	let depth = 0;
	for (const ch of str) {
		if ('(' === ch) depth++;
		if (')' === ch) depth--;
		if (depth < 0) return false;
	}
	return 0 === depth;
};

/** Generic check: only safe characters, balanced brackets, no url()/expression(). */
export const sanitizeCSSValue = (val, fallback = '') => {
	if (val === undefined || val === null || val === '') return fallback;
	if ('number' === typeof val) return Number.isFinite(val) ? String(val) : fallback;
	if ('string' !== typeof val) return fallback;

	const str = val.trim();
	if (str.length > 300 || !SAFE_CHARS.test(str) || !isBalanced(str)) return fallback;
	if (/(url|expression|image-set|attr|env)\s*\(/i.test(str)) return fallback;

	return str;
};

export const sanitizeColor = (val, fallback = '') => {
	const str = sanitizeCSSValue(val);
	if (!str) return fallback;

	return HEX_COLOR.test(str) || FUNC_COLOR.test(str) || VAR_VALUE.test(str) || COLOR_KEYWORDS.test(str) || THEME_COLOR.test(str) ? str : fallback;
};

export const sanitizeGradient = (val, fallback = '') => {
	const str = sanitizeCSSValue(val);
	if (!str) return fallback;

	return GRADIENT.test(str) || VAR_VALUE.test(str) ? str : fallback;
};

export const sanitizeLength = (val, fallback = '') => {
	const str = sanitizeCSSValue(val);
	if (!str) return fallback;

	return LENGTH.test(str) || VAR_VALUE.test(str) || /^(auto|0)$/i.test(str) || /^calc\(.+\)$/i.test(str) ? str : fallback;
};

export const sanitizeBorderStyle = (val, fallback = 'solid') => BORDER_STYLES.includes(String(val || '').toLowerCase()) ? String(val).toLowerCase() : fallback;

const pick = (obj) => (obj && 'object' === typeof obj && !Array.isArray(obj)) ? obj : {};

/** Icon: { class, color, colorType, gradient, fontSize } */
export const sanitizeIcon = (icon) => {
	const i = pick(icon);
	const out = { ...i, color: sanitizeColor(i.color, 'inherit') };

	if ('colorType' in i) out.colorType = 'gradient' === i.colorType ? 'gradient' : 'solid';
	if ('gradient' in i) out.gradient = sanitizeGradient(i.gradient) || undefined;
	if ('fontSize' in i) out.fontSize = sanitizeLength(i.fontSize) || undefined;
	if ('gradient' === out.colorType && !out.gradient) out.colorType = 'solid';
	Object.keys(out).forEach(key => undefined === out[key] && delete out[key]);

	return out;
};

/** Background: { type, color, gradient, image, position, size, repeat, attachment, overlayColor } */
export const sanitizeBackground = (bg) => {
	const b = pick(bg);
	const out = { ...b };

	if ('type' in b) out.type = ['solid', 'gradient', 'image'].includes(b.type) ? b.type : 'solid';
	if ('color' in b) out.color = sanitizeColor(b.color);
	if ('gradient' in b) out.gradient = sanitizeGradient(b.gradient) || undefined;
	if ('overlayColor' in b) out.overlayColor = sanitizeColor(b.overlayColor);
	['position', 'size', 'repeat', 'attachment'].forEach(key => {
		if (key in b) out[key] = /^[a-z0-9\s%.-]*$/i.test(String(b[key] ?? '')) ? sanitizeCSSValue(b[key]) : '';
	});
	if ('image' in b) out.image = pick(b.image); // URL is cleaned by safeCSSUrl() in getBackgroundCSS.
	Object.keys(out).forEach(key => undefined === out[key] && delete out[key]);

	return out;
};

/** Border: { width, style, color, side, radius } */
export const sanitizeBorder = (border) => {
	const b = pick(border);
	const out = { ...b };

	if ('width' in b) out.width = sanitizeLength(b.width);
	if ('style' in b) out.style = sanitizeBorderStyle(b.style);
	if ('color' in b) out.color = sanitizeColor(b.color);
	if ('side' in b) out.side = /^[a-z\s,-]*$/i.test(String(b.side ?? '')) ? String(b.side) : 'all';
	if ('radius' in b) out.radius = sanitizeCSSValue(b.radius);

	return out;
};

/** Shadow: { hOffset, vOffset, blur, spreed, color, isInset } */
export const sanitizeShadow = (shadow) => {
	const s = pick(shadow);
	const out = { ...s };

	['hOffset', 'vOffset', 'blur', 'spreed'].forEach(key => {
		if (key in s) out[key] = sanitizeLength(s[key], '0px');
	});
	if ('color' in s) out.color = sanitizeColor(s.color, '#7090b0');
	if ('isInset' in s) out.isInset = true === s.isInset;

	return out;
};
