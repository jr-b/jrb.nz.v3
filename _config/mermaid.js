// Mermaid diagrams in Markdown, as progressive enhancement.
//
//   ```mermaid
//   graph LR
//     A --> B
//   ```
//
// The fence is written out as <pre class="mermaid"> holding the diagram
// source, which is readable as-is (feed readers, no JS). Only pages that
// contain a diagram get the Mermaid module, which turns it into an SVG.
// Add `accTitle:` / `accDescr:` lines to a diagram to describe it for
// screen readers: https://mermaid.js.org/config/accessibility.html

const MERMAID_URL = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";

// Colours follow the site theme; `base` lets us set them from the CSS tokens.
const loader = `<script type="module">
import mermaid from "${MERMAID_URL}";
const css = getComputedStyle(document.documentElement);
const v = (name) => css.getPropertyValue(name).trim();
mermaid.initialize({
	startOnLoad: false,
	theme: "base",
	themeVariables: {
		darkMode: matchMedia("(prefers-color-scheme: dark)").matches,
		background: v("--bg"),
		primaryColor: v("--surface"),
		primaryTextColor: v("--fg"),
		primaryBorderColor: v("--border"),
		secondaryColor: v("--bg"),
		tertiaryColor: v("--bg"),
		edgeLabelBackground: v("--bg"),
		lineColor: v("--fg-muted"),
		textColor: v("--fg"),
		fontFamily: v("--font-body"),
	},
});
await mermaid.run({ querySelector: "pre.mermaid" });
</script>`;

export default function (eleventyConfig) {
	eleventyConfig.amendLibrary("md", (md) => {
		const fence = md.renderer.rules.fence;
		md.renderer.rules.fence = (tokens, idx, options, env, self) => {
			const token = tokens[idx];
			if (token.info.trim() === "mermaid") {
				return `<pre class="mermaid">${md.utils.escapeHtml(token.content)}</pre>\n`;
			}
			return fence(tokens, idx, options, env, self);
		};
	});

	eleventyConfig.addTransform("mermaid-loader", (content, outputPath) => {
		if (outputPath?.endsWith(".html") && content.includes('<pre class="mermaid">')) {
			return content.replace("</body>", `${loader}\n</body>`);
		}
		return content;
	});
}
