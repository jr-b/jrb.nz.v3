// Build-time heading anchors for Markdown content, no client-side JS.
//
// Each h2–h4 gets a stable id and is followed by a "#" permalink:
//
//   <div class="heading">
//     <h2 id="slug">Text</h2>
//     <a class="heading-anchor" href="#slug" aria-labelledby="slug">#</a>
//   </div>
//
// The link takes its accessible name from the heading it points to, so screen
// readers announce "Text, link" rather than "number sign".
// Pattern: https://amberwilson.co.uk/blog/are-your-anchor-links-accessible/

const LEVELS = new Set(["h2", "h3", "h4"]);

export default function headingAnchors(md, { slugify }) {
	md.core.ruler.push("heading_anchors", (state) => {
		const seen = new Map();
		const tokens = state.tokens;
		for (let i = 0; i < tokens.length; i++) {
			const open = tokens[i];
			if (open.type !== "heading_open" || !LEVELS.has(open.tag)) continue;

			const text = tokens[i + 1].children
				.filter((t) => t.type === "text" || t.type === "code_inline")
				.map((t) => t.content)
				.join("");

			let id = open.attrGet("id") || slugify(text) || "section";
			const count = seen.get(id) || 0;
			seen.set(id, count + 1);
			if (count) id = `${id}-${count + 1}`;

			open.attrSet("id", id);
			tokens[i + 2].meta = { anchorId: id };
		}
	});

	const renderToken = (tokens, idx, options, env, self) => self.renderToken(tokens, idx, options);

	const open = md.renderer.rules.heading_open || renderToken;
	md.renderer.rules.heading_open = (tokens, idx, options, env, self) => {
		const html = open(tokens, idx, options, env, self);
		return LEVELS.has(tokens[idx].tag) ? `<div class="heading">${html}` : html;
	};

	const close = md.renderer.rules.heading_close || renderToken;
	md.renderer.rules.heading_close = (tokens, idx, options, env, self) => {
		const html = close(tokens, idx, options, env, self);
		const id = tokens[idx].meta?.anchorId;
		if (!id) return html;
		const safe = md.utils.escapeHtml(id);
		return `${html.trimEnd()}<a class="heading-anchor" href="#${safe}" aria-labelledby="${safe}">#</a></div>\n`;
	};
}
