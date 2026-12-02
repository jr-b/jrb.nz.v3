<?xml version="1.0" encoding="utf-8"?>
<!--
  Makes /feed/feed.xml readable when opened in a browser.
  Feed readers ignore it. Colours match css/index.css.
-->
<xsl:stylesheet version="1.0"
	xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
	xmlns:atom="http://www.w3.org/2005/Atom">
	<xsl:output method="html" encoding="utf-8" indent="yes"/>
	<xsl:template match="/atom:feed">
		<html lang="en">
			<head>
				<meta charset="utf-8"/>
				<meta name="viewport" content="width=device-width, initial-scale=1"/>
				<meta name="color-scheme" content="light dark"/>
				<title><xsl:value-of select="atom:title"/> (feed)</title>
				<style>
					:root { color-scheme: light dark; --bg: #edeff9; --fg: #2b2e3a; --muted: #565b70; --border: #b9bed3; --link: #0b4f9c; }
					@media (prefers-color-scheme: dark) { :root { --bg: #15202b; --fg: #d9dde3; --muted: #9ba6b2; --border: #3e4d5e; --link: #4fa9ff; } }
					body { max-width: 37em; margin: 0 auto; padding: 1em; font: 1.0625rem/1.6 system-ui, sans-serif; color: var(--fg); background: var(--bg); }
					a { color: var(--link); }
					.about { padding: 0.75em 1em; border: 1px dashed var(--border); border-radius: 6px; }
					ul { padding: 0; list-style: none; }
					li { margin-block: 0 1em; }
					time { display: block; font-size: 0.875em; color: var(--muted); }
				</style>
			</head>
			<body>
				<p class="about">
					This is a web feed. Copy its address into a feed reader to follow new posts.
					<a href="https://aboutfeeds.com/">What is a feed?</a>
				</p>
				<h1><xsl:value-of select="atom:title"/></h1>
				<p><xsl:value-of select="atom:subtitle"/></p>
				<p><a href="{atom:link[not(@rel)]/@href}">Visit the website →</a></p>
				<h2>Posts</h2>
				<ul>
					<xsl:for-each select="atom:entry">
						<li>
							<a href="{atom:link/@href}"><xsl:value-of select="atom:title"/></a>
							<time><xsl:value-of select="substring(atom:updated, 1, 10)"/></time>
						</li>
					</xsl:for-each>
				</ul>
			</body>
		</html>
	</xsl:template>
</xsl:stylesheet>
