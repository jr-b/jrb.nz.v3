---
title: "plagesquebec.com"
date: 2024-07-22
tags: [outdoor, web]
projectDescription: "Quebec beaches directory with water quality score"
---

A directory of Québec's public beaches, with the latest water quality rating for each one. The site is in French.

- **Site**: [plagesquebec.com](https://plagesquebec.com/)
- **Status**: online, but the data is frozen (see below)
{# TODO: source code link, if public #}

## Why

The water quality data from Québec's Environnement-Plage program is public, but the official site is hard to browse. I wanted a faster way to search beaches by name, region or rating, with everything about a beach in one place.

## What it does

- Lists the 154 beaches enrolled in the program, searchable by name and filterable by region and quality rating
- Shows each beach's rating (very good, good, average, poor) and the date of its last test
- Lets you keep a list of favourite beaches
- Explains the scale: it's based on *E. coli* counts per 100 ml for fresh water, enterococci for salt water

PlagesQc doesn't produce any data of its own. It only makes the government's data easier to read.

## How it's built

A [Next.js](https://nextjs.org/) site hosted on Vercel, behind Cloudflare. During the summer season, ratings were refreshed automatically several times a day from the program's published results.
{# TODO: details on how the data is fetched/parsed, stack choices, anything learned #}

## Status

The Ministère de l'Environnement ended the Environnement-Plage program, so the ratings on the site are no longer updated. A banner on the site says so.
{# TODO: plans for the site now that the source is gone? #}
