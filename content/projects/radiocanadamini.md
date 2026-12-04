---
title: "Radio-Canada Mini"
date: 2021-10-28
tags: [web, news]
projectDescription: "Radio-Canada.ca lightweight frontend news website"
---

A text-first, ad-free mirror of [Radio-Canada.ca](https://ici.radio-canada.ca/) news, inspired by [CBC Lite](https://www.cbc.ca/lite). Online from 2021 to June 2024.

> [!Caution] Not my site anymore
> The project ended with a DMCA takedown in June 2024. The domain radiocanadamini.ca has since been bought by someone else, who republished old content with dubious outbound links. I'm not responsible for what's there now.

- **Status**: retired (June 2024)
- **Archive**: [Wayback Machine snapshot](https://web.archive.org/web/20240601115720/https://radiocanadamini.ca/)
- **Source**: [github.com/jr-b/radiocanadalite](https://github.com/jr-b/radiocanadalite)
- **Write-up** (in French): [Projet: Radio-Canada Mini](/posts/projet-radio-canada-lite/)

## Why

Radio-Canada.ca's home page weighed around 3 MB and made 140 requests, with ads reloading all the time. Most Radio-Canada Mini pages were under 20 KB, about 160 times less data, with no ads, no trackers and no cookies. For households on slow or capped connections, especially in rural areas, that difference matters.

It was also my excuse to learn [Eleventy](https://www.11ty.dev/).

## How it worked

- Eleventy data files fetched Radio-Canada's public API: each section's lineup, then every article in it.
- A cron job triggered a rebuild every 30 minutes, so every section stayed fresh.
- Hosting moved around as I learned: Vercel, AWS S3, Netlify, then GitHub Pages built by a GitHub Action. The only cost was the domain name.
- Each section had its own RSS feed, added after a reader asked for one.

## What happened

By mid-2023 the site had around 600 unique visitors a day, mostly through word of mouth on Reddit and lightweight-site directories (250kb.club, 512kb.club, 1mb.club).

The takedown was expected: I was republishing content I didn't own. The real design flaw was that a static build kept every article forever, even ones the source had to unpublish (for legal reasons, for example). Fixing that meant fetching articles on demand instead of storing them, and given the legal side, I let it go.
