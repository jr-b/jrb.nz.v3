// Dates are formatted in UTC: front matter dates are parsed as UTC midnight.
const readable = new Intl.DateTimeFormat("en-GB", {
	day: "2-digit",
	month: "long",
	year: "numeric",
	timeZone: "UTC",
});

export default function (eleventyConfig) {
	// 01 December 2026
	eleventyConfig.addFilter("readableDate", (date) => readable.format(date));

	// 2026-12-01, https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-date-string
	eleventyConfig.addFilter("htmlDateString", (date) => date.toISOString().slice(0, 10));

	// Days elapsed since `date`, used by the old-content warning.
	eleventyConfig.addFilter("ageInDays", (date) =>
		Math.floor((Date.now() - new Date(date).getTime()) / 86_400_000)
	);

	// Last `n` items of a collection (negative `n`) or first `n`.
	eleventyConfig.addFilter("head", (array, n) => {
		if (!Array.isArray(array)) return [];
		return n < 0 ? array.slice(n) : array.slice(0, n);
	});

	eleventyConfig.addFilter("min", (...numbers) => Math.min(...numbers));

	eleventyConfig.addFilter("getKeys", (target) => Object.keys(target));

	// Collections that are sections of the site, not topics.
	const notTags = ["all", "posts", "projects", "links"];
	eleventyConfig.addFilter("filterTagList", (tags) =>
		(tags || []).filter((tag) => !notTags.includes(tag))
	);

	eleventyConfig.addFilter("sortAlphabetically", (strings) =>
		[...(strings || [])].sort((a, b) => a.localeCompare(b))
	);
}
