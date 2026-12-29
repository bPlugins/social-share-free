import { getBackgroundCSS, getBorderCSS, getIconCSS, getShadowCSS } from '../../../../bpl-tools/utils/getCSS';

import { sanitizeCSSValue, sanitizeIcon, sanitizeBackground, sanitizeBorder, sanitizeShadow } from '../../utils/sanitizeCSS';

const Style = ({ attributes, id }) => {
	const { socials, alignment, background, size, padding, margin, border, shadow,
		direction = '', gap = '' } = attributes;

	// Every style value is validated before it reaches the <style> element (CSS injection fix).
	const safeBackground = sanitizeBackground(background);
	const safeBorder = sanitizeBorder(border);
	const safeShadow = sanitizeShadow(shadow);
	const safeSocials = Array.isArray(socials) ? socials : [];

	// On the front end the id is read from the page, where a contributor can write any id in HTML.
	// Escaped, it can only select an element, never add CSS rules.
	const mainSl = `#${CSS.escape(id)}`;
	const UlSl = `${mainSl} ul.bssbSocialShare`;
	const liSl = `${mainSl} ul.bssbSocialShare li.bssb-icon`;

	return <>
		<style dangerouslySetInnerHTML={{
			__html: `
			${mainSl}{
				text-align: ${sanitizeCSSValue(alignment)};
			}
			
			${liSl}{
				width: calc( ${sanitizeCSSValue(size)} + ${sanitizeCSSValue(padding)} + ${sanitizeCSSValue(padding)} );
			}

			${liSl}{
				font-size: ${sanitizeCSSValue(size)};
				${getBackgroundCSS(safeBackground)}
				height: calc( ${sanitizeCSSValue(size)} + ${sanitizeCSSValue(padding)} + ${sanitizeCSSValue(padding)} );
				${getBorderCSS(safeBorder)}
				box-shadow: ${getShadowCSS(safeShadow)};
			}
            ${UlSl}{
			   flex-direction: ${sanitizeCSSValue(direction)};
			   row-gap: ${sanitizeCSSValue(gap)};
			}
			${direction == 'row' ? `
				${liSl}{
				  margin: 0 calc( ${sanitizeCSSValue(margin)} / 2 );
			    }
				` : `
                ${liSl}{
				  margin: calc( ${sanitizeCSSValue(margin)} / 2 ) 0;
			    }
			`}
			
			${liSl} img{
				width: ${sanitizeCSSValue(size)};
			}
			`.replace(/\s+/g, ' ')
		}} />

		<style>
			{safeSocials.map((item, index) => `
				${liSl}-${index} i{
					${getIconCSS(sanitizeIcon(item?.icon))}
					font-size: inherit;
				}`.replace(/\s+/g, ' ')
			)}
		</style>
	</>
}
export default Style;