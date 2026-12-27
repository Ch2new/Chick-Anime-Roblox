# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript (TSX). Content authored as Markdown/MDX files, one file per GDD section; the site builds its navigation from those files. Static output, hosted on Firebase Hosting (project `chick-roblox-sim`).

## Users

The game's solo developer. They read the document while building the game in Roblox Studio, often with the site open beside Studio on the same screen, to look up a mechanic, number, or rule and get back to building.

## Product Purpose

A game design document (GDD) website for a Roblox game (working repo name: "Chick-Anime-Roblox"). It holds the game's design: concept, mechanics, systems, economy, content and progression. It is the single source of truth while building. Success means the developer finds the answer they need in seconds and trusts it to be current.

## Positioning

It is not a wiki or a pitch deck. It is a working reference that one person writes for themselves. Editing it means editing a Markdown file, and reading it should feel as quick as a glance.

## Operating Context

- Read in a browser beside Roblox Studio, often in a narrow window or half-screen split, and sometimes on a phone.
- Content is written in Markdown/MDX in the repo and updated as the design changes.
- UI and content are in Thai, with system and technical terms kept in English (Hatchery, Rarity, DataStore) (D02).

## Capabilities and Constraints

- Sections are driven by MDX files; adding a file adds a page.
- Must stay readable at narrow widths (half of a laptop screen) and usable on phones.
- Content is written in Thai with English system terms (D02). Terms follow `GLOSSARY.md`; page slugs stay ASCII.
- The game is Southern Chicken Farm (working title). Never invent game facts: confirmed decisions are marked Locked, open questions are marked Idea, and both are listed on the Decision Log page.
- Deploy with `npm run deploy` (Firebase Hosting).

## Evidence on Hand

A Thai concept draft (v0.1), treated as a proposal, and the confirmed decisions D01–D25 (D04 unused). Art on the asset page (`/production/assets`) is AI-generated concept art, not approved game design. The brand mark is a simple egg.

## Product Principles

1. Answer first. Every page gets the reader to the fact they came for as fast as possible.
2. Editing is writing. Updating the design never takes more than editing a Markdown file. The one exception is adding or renaming an asset image, which is listed in `src/asset-list.ts`.
3. Clean over clever. Readability beats decoration.
4. Built for the split screen. It has to work in a narrow window next to Studio.
