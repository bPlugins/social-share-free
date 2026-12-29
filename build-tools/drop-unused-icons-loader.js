/**
 * Leaves two dashboard icons this plugin never shows, a crown and a padlock, out of the build.
 *
 * webpack cannot drop them by itself, because each icon in bpl-tools/Admin/utils/icons.js is a
 * function call to it. The names are still exported, as null. Nothing in bpl-tools is edited.
 */
const UNUSED = /(export const (?:crownIcon|upgradeProIcon) = )<svg[\s\S]*?<\/svg>/g;

module.exports = function dropUnusedIconsLoader(source) {
	return source.replace(UNUSED, '$1null');
};
