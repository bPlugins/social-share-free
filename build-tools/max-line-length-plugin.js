/**
 * Fails the production build if a JavaScript file has a line that is too long to be reviewed.
 *
 * The plugin review's scanner reads JavaScript line by line and skips a file with a very long
 * line, which blocks the release. Terser's `max_line_len` in webpack.config.js breaks the lines;
 * this check stops the build if that setting is lost or a dependency adds a large data blob.
 */

const { Compilation } = require('webpack');

const PLUGIN = 'MaxLineLengthPlugin';

/**
 * Longest line in a string, without allocating an array of every line —
 * these assets are megabytes, and split('\n') on all of them is wasteful.
 *
 * @param {string} text
 * @return {{length: number, line: number}} Longest line and its 1-based number.
 */
function longestLine(text) {
	let longest = 0;
	let longestAt = 1;
	let start = 0;
	let line = 1;

	for (;;) {
		const next = text.indexOf('\n', start);
		const length = (-1 === next ? text.length : next) - start;

		if (length > longest) {
			longest = length;
			longestAt = line;
		}

		if (-1 === next) {
			return { length: longest, line: longestAt };
		}

		start = next + 1;
		line += 1;
	}
}

class MaxLineLengthPlugin {
	/**
	 * @param {Object} options
	 * @param {number} options.limit Characters allowed on one line.
	 */
	constructor({ limit = 100000 } = {}) {
		this.limit = limit;
	}

	apply(compiler) {
		compiler.hooks.thisCompilation.tap(PLUGIN, (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: PLUGIN,
					// REPORT runs after minification, so what is measured is what
					// is written to disk rather than the pre-Terser source.
					stage: Compilation.PROCESS_ASSETS_STAGE_REPORT,
				},
				(assets) => {
					for (const name of Object.keys(assets)) {
						if (!name.endsWith('.js')) {
							continue;
						}

						const source = compilation.getAsset(name)?.source.source();
						const text = 'string' == typeof source ? source : String(source);
						const { length, line } = longestLine(text);

						if (length > this.limit) {
							compilation.errors.push(
								new Error(
									`${PLUGIN}: ${name} line ${line} is ${length.toLocaleString()} characters, over the ${this.limit.toLocaleString()} character limit.\n` +
										'A line this long is skipped by the plugin review scanner, which blocks the release.\n' +
										'Usually this means either the Terser max_line_len setting\n' +
										'in webpack.config.js was lost, or a new dependency inlines a large data blob.'
								)
							);
						}
					}
				}
			);
		});
	}
}

module.exports = MaxLineLengthPlugin;
module.exports.longestLine = longestLine;
