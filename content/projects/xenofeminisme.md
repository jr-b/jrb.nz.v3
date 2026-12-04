---
title: "Zine: Manifeste Xénoféministe"
date: 2023-07-29
tags: [zine, latex]
projectDescription: "LaTeX zine project using the text from the Xenofeminism manifesto"
---

A small printed zine of the French translation of the [Xenofeminism manifesto](https://laboriacuboniks.net/manifesto/) by the Laboria Cuboniks collective. The whole process runs from Markdown to LaTeX, and ends with a hand-stitched booklet.

- **Source**: [github.com/jr-b/xenofeminism-manifesto-fr](https://github.com/jr-b/xenofeminism-manifesto-fr)
- **Status**: printed

![https://github.com/jr-b/xenofeminism-manifesto-fr/raw/main/assets/myimage.gif](https://github.com/jr-b/xenofeminism-manifesto-fr/raw/main/assets/myimage.gif)

## Goals

- Copy-edit and proofread the French version
- Get the small typographic details right: non-breaking spaces and thin spaces before French punctuation
- Set it in an inclusive typeface
- Build the LaTeX template and cover, and let a GitHub workflow produce the PDF
- Print and bind it myself

## Typeface

The text is set in [Adelphe](https://gitlab.com/bye-bye-binary/adelphe) Fructidor, a book typeface by Eugénie Bidaut designed for inclusive writing in long-form text. The Fructidor version uses an alternate form of "e" and ligatures, instead of the midpoint, to write inclusive endings without breaking the texture of the text.

## From Markdown to paper

1. The manifesto lives in a Markdown file.
2. `pandoc`, with `xelatex` and a custom LaTeX template, turns it into a PDF.
3. A paper dummy booklet shows which page goes where once the sheets are folded.
4. `pdfjam` imposes the pages in that order, double-sided and flipped on the long edge, with blank pages padded in where needed.
5. Laser-printed on 8.5″ × 11″ paper, folded in half and hand-stitched with orange thread.

## References

- [Ways to write zines without fancy tools](https://jvns.ca/blog/2019/09/01/ways-to-write-zines-without-fancy-tools/), Julia Evans
- [Notes on pdfjam](https://equa.space/notes/pdfjam/)
- [Inventory of inclusive typefaces](https://typo-inclusive.net/inventaire/)
- [Pamphlet binding](https://www.loc.gov/preservation/resources/educational/bookarts/pamphlet.pdf), Library of Congress
