// Validate front matter on every template. `draft` must be a boolean when set
// (drafts are skipped from production builds, see eleventy.config.js).
export default function () {
	return function (data) {
		if (data.draft !== undefined && typeof data.draft !== "boolean") {
			throw new Error(`\`draft\` must be true or false, got ${JSON.stringify(data.draft)}`);
		}
	};
}
