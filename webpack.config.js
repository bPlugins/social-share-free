const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');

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

defaultConfig.module.rules.forEach(({ use }) => {
	(Array.isArray(use) ? use : []).forEach(({ options }) => {
		options?.postcssOptions?.plugins?.unshift(prefixSharedNames);
	});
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
		new ESLintPlugin()
	],
	// Only wp-scripts' minimizer: it keeps the `translators:` comments that make-pot reads and
	// leaves the i18n function names unmangled. Its splitChunks stays off, as before.
	optimization: {
		minimizer: defaultConfig.optimization.minimizer
	}
};