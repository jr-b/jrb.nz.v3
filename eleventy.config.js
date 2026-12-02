import { IdAttributePlugin, InputPathToUrlTransformPlugin, HtmlBasePlugin } from "@11ty/eleventy";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";
import pluginSyntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import pluginNavigation from "@11ty/eleventy-navigation";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import MarkdownItFootnote from "markdown-it-footnote";
import MarkdownItGitHubAlerts from "markdown-it-github-alerts";

import pluginFilters from "./_config/filters.js";
import metadata from "./_data/metadata.js";

/** @param {import("@11ty/eleventy").UserConfig} eleventyConfig */
export default async function (eleventyConfig) {
	// Drafts: `draft: true` in front matter. Shown with --serve, skipped in builds.
	eleventyConfig.addPreprocessor("drafts", "*", (data) => {
		if (data.draft) {
			data.title = `${data.title} (draft)`;
		}
		if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") {
			return false;
		}
	});

	// `public/` is copied as-is to the site root.
	eleventyConfig
		.addPassthroughCopy({ "./public/": "/" })
		.addPassthroughCopy("./content/feed/pretty-atom-feed.xsl");

	// CSS is inlined from includes, so rebuild when it changes.
	eleventyConfig.addWatchTarget("css/**/*.css");
	eleventyConfig.addWatchTarget("content/**/*.{svg,webp,png,jpg,jpeg,gif,avif}");

	// Every <style> on a page is collected into one inline bundle (see head.njk).
	eleventyConfig.addBundle("css", {
		bundleHtmlContentFromSelector: "style",
	});
	eleventyConfig.addBundle("js", {
		toFileDirectory: "dist",
		bundleHtmlContentFromSelector: "script",
	});

	eleventyConfig.addPlugin(pluginSyntaxHighlight, {
		// Scrollable code blocks must be reachable with the keyboard.
		preAttributes: { tabindex: 0 },
	});
	eleventyConfig.addPlugin(pluginNavigation);
	eleventyConfig.addPlugin(HtmlBasePlugin);
	eleventyConfig.addPlugin(InputPathToUrlTransformPlugin);

	// Markdown: GitHub-style alerts (`> [!Note]`) and footnotes.
	eleventyConfig.amendLibrary("md", (md) => md
		.use(MarkdownItGitHubAlerts, { markers: "*" })
		.use(MarkdownItFootnote)
	);

	eleventyConfig.addPlugin(feedPlugin, {
		type: "atom",
		outputPath: "/feed/feed.xml",
		stylesheet: "pretty-atom-feed.xsl",
		collection: { name: "posts" },
		metadata: {
			language: metadata.language,
			title: "Jérémi Robi | jrb.nz",
			subtitle: "Jérémi Robitaille is a cloud engineer based in Canada. He's interested in all things that make the internet what it is, from the infrastructure that runs it silently to the small and weird websites that keep it interesting.",
			base: metadata.url,
			author: { name: metadata.author.name },
		},
	});

	// Images in content become <picture> with AVIF + original format.
	// https://www.11ty.dev/docs/plugins/image/#eleventy-transform
	eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
		formats: ["avif", "webp", "auto"],
		failOnError: false,
		htmlOptions: {
			imgAttributes: {
				loading: "lazy",
				decoding: "async",
			},
		},
		sharpOptions: { animated: true },
	});

	// Headings for the opt-in table of contents (`toc: true`, see macros/content.njk).
	// Runs on the page's own HTML, before IdAttributePlugin adds ids, so ids are
	// computed the same way (slugify + -2, -3 suffixes on repeats).
	eleventyConfig.addFilter("extractHeadings", function (content) {
		if (!content) return [];
		const slugify = eleventyConfig.getFilter("slugify");
		const seen = {};
		const headings = [];
		for (const [, level, html] of content.matchAll(/<h([23])[^>]*>(.*?)<\/h\1>/gi)) {
			const text = html
				.replace(/<[^>]+>/g, "")
				.replace(/&amp;/g, "&")
				.replace(/&lt;/g, "<")
				.replace(/&gt;/g, ">")
				.replace(/&quot;/g, '"')
				.replace(/&#0?39;/g, "'")
				.trim();
			let id = slugify(text);
			id = seen[id] ? `${id}-${++seen[id]}` : ((seen[id] = 1), id);
			headings.push({ level: Number(level), id, text });
		}
		return headings;
	});

	eleventyConfig.addPlugin(pluginFilters);
	eleventyConfig.addPlugin(IdAttributePlugin);

	eleventyConfig.addShortcode("currentBuildDate", () => new Date().toISOString());

	// humans.txt is served as text/plain with no charset; a UTF-8 BOM makes
	// browsers decode accents correctly. Added as a transform because Eleventy
	// trims template output, which would strip a BOM written in the source.
	eleventyConfig.addTransform("humans-txt-bom", (content, outputPath) =>
		outputPath === "./_site/humans.txt" ? "\uFEFF" + content : content
	);
}

export const config = {
	templateFormats: ["md", "njk"],
	markdownTemplateEngine: "njk",
	dir: {
		input: "content",
		includes: "../_includes",
		data: "../_data",
		output: "_site",
	},
};
