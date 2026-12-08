---
title: "CG General checks Blender scenes for problems before rendering"
description: "The add-on reports fixes but changes nothing on its own."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Engineer working on a 3D model at a computer"
coverCredit: "Photo: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-news, creative-tools, 3d-graphics, blender]
date: 2026-12-06 19:15
---

CG General is a new set of Blender add-ons that looks for problems in a 3D scene before it is rendered. It was made by Muhammad Haris Saleem, a solo 3D artist who built it alongside a full-time job, BlenderNation reported on 6 December. The project's tagline sums up the idea: "Find what's wrong before you render."

## Triage: 98 checks

The core tool is Triage. It runs about 98 checks across performance, geometry, materials, lighting, render settings, scene organisation, and animation and rigging. The findings are graded by severity. Triage only diagnoses, it does not change anything. The checks run locally, and an optional AI feature called Insights groups the findings and suggests root causes.

Triage is also sold separately on the Superhive marketplace. "Triage is also on Superhive as a standalone, fully local version with no account and no AI," BlenderNation wrote.

## Lighting Doctor

The second tool, Lighting Doctor, is the first of what the developer calls specialists. It renders the scene, analyses the light, the subject and the camera, and proposes specific changes to lights, such as their angle or distance, with an explanation. "Every suggestion is Apply or Skip, so nothing is applied automatically," according to BlenderNation. Lighting Doctor needs an internet connection.

## AI and privacy

The AI features use Anthropic's Claude through a commercial API. According to the project's website, Lighting Doctor sends a rendered preview and a structured summary of the scene, while Triage's Insights sends only the summary. The .blend file itself is never uploaded. The site says Anthropic does not train on these inputs by default and deletes the data within 30 days.

## Price

There is no subscription. Triage costs 14.99 dollars and includes 50 consultations, which are only used by the AI features. The full CG General package costs 39.99 dollars, includes 200 consultations and contains all future specialists at no extra cost. The first ten customers get 25 percent off, and refunds are possible within 60 days. The add-ons need Blender 4.2 LTS or newer and work with both Cycles and EEVEE.

The suite is available from [cggeneral.net](https://cggeneral.net/).

Source: [BlenderNation](https://www.blendernation.com/2026/12/06/cg-general-a-diagnostic-add-on-that-finds-whats-wrong-with-your-scene-before-you-render-it/), 6 December 2026
