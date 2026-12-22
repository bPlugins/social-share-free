/**
 * Translations, as bpl-tools sets them up (see ../bpl-tools/i18n/readme.md).
 *
 * babel-plugin-text-domain gives every __() call under bpl-tools this plugin's
 * text domain, so the shared dashboard and editor components are translated
 * with the plugin's own language files. The plugin's own src/ already names
 * 'b-social-share' and is left alone.
 */
module.exports = {
	presets: ['@wordpress/babel-preset-default'],
	plugins: [
		['../bpl-tools/i18n/babel-plugin-text-domain', { domain: 'b-social-share' }]
	]
};
