const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const MaxLineLengthPlugin = require('./build-tools/max-line-length-plugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

// The shared bpl-tools styles use the same names in every bPlugins plugin. Give this plugin's copy
// its own names, so two plugins never restyle each other's block icons or animations.
const prefixSharedNames = {
	postcssPlugin: 'bssb-prefix-shared-names',
	Once(root) {
		const rename = str => str.replace(/\b(?:bPl|bpl)(?=[A-Z])/g, 'bssb');

		root.walkAtRules(/keyframes$/, rule => {
			rule.params = rename(rule.params);
		});
		root.walkDecls(/^(-webkit-)?animation(-name)?$/, decl => {
			decl.value = rename(decl.value);
		});
		root.walkRules(/\.bPlBlockIcon\b/, rule => {
			rule.selector = rule.selector.replace(/\.bPlBlockIcon\b/g, '.bssbBlockIcon');
		});
	}
};

// build/index.css loads in every block editor. Some shared bpl-tools rules there are written for the
// whole editor, so they are kept to this plugin's own block and panels, or left out when nothing in
// this plugin uses them. :where() adds no specificity, so the panels look the same as before.
const BLOCK = '.wp-block-bssb-social-share';
const PANELS = ':where(.bPlPanelBody,.bPlDropdownPopover,.bPlToolbar,.bPlTabPanel,.bPlInspectorInfo)';
const scopeSharedRules = {
	postcssPlugin: 'bssb-scope-shared-rules',
	OnceExit(root) {
		const scope = selector => {
			const name = selector.replace(/["']/g, '').trim();

			if ('.edit-post-visual-editor .editor-styles-wrapper' === name || /\.bPlVideoModal|\.onSale\b/.test(name)) {
				return null;
			}
			if (['.block-editor-block-list__block[data-align=full]', '.wp-block[data-align=full]'].includes(name)) {
				return `${BLOCK}[data-align=full]`;
			}
			if ('.components-button.has-icon .dashicon' === name || /^\.(gap|mt|mb|ml|mr)\d+$/.test(name)) {
				return `${PANELS} ${name}`;
			}
			return selector;
		};

		root.walkRules(rule => {
			if (/keyframes$/.test(rule.parent.name || '')) {
				return;
			}
			const selectors = [...new Set(rule.selectors.map(scope).filter(Boolean))];

			if (!selectors.length) {
				rule.remove();
			} else if (selectors.join() !== rule.selectors.join()) {
				rule.selectors = selectors;
			}
		});
		root.walkAtRules('media', rule => {
			if (!rule.nodes.length) {
				rule.remove();
			}
		});
	}
};

defaultConfig.module.rules.forEach(({ use }) => {
	(Array.isArray(use) ? use : []).forEach(({ options }) => {
		options?.postcssOptions?.plugins?.unshift(prefixSharedNames, scopeSharedRules);
	});
});

defaultConfig.module.rules.push({
	test: /[\\/]bpl-tools[\\/]Admin[\\/]utils[\\/]icons\.js$/,
	enforce: 'pre',
	use: require.resolve('./build-tools/drop-unused-icons-loader.js'),
});

// A file request in the shared SVG sanitizer this plugin never makes; see the loader.
defaultConfig.module.rules.push({
	test: /[\\/]bpl-tools[\\/]utils[\\/]common\.js$/,
	enforce: 'pre',
	use: require.resolve('./build-tools/drop-svg-file-fetch-loader.js'),
});

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		shortcode: "./src/shortcode/shortcode.js",
		"admin-dashboard": "./src/Admin/Dashboard.js",
	},
	plugins: [
		...plugins,
		new ESLintPlugin(),
		// Production only: a development build is not released.
		...('production' === process.env.NODE_ENV ? [new MaxLineLengthPlugin({ limit: 100000 })] : [])
	],
	// wp-scripts' minimizer options, repeated because a minimizer replaces theirs: they keep the
	// `translators:` comments that make-pot reads and the i18n function names. max_line_len breaks
	// the lines, because the plugin review's scanner skips a file with a very long line.
	// wp-scripts' splitChunks stays off, as before.
	optimization: {
		minimizer: [
			new TerserPlugin({
				parallel: true,
				terserOptions: {
					format: { comments: /translators:/i, max_line_len: 500 },
					compress: { passes: 2 },
					mangle: { reserved: ['__', '_n', '_nx', '_x'] }
				},
				extractComments: false
			})
		]
	}
};