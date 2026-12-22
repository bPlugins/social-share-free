const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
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