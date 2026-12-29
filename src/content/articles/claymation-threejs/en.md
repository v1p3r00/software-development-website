---
title: "Claymation makes clay-style 3D films and web pages with three.js code"
description: "The free kit lets a coding agent build stop-motion scenes from a text request, without a video AI. Its own tests rate 3 of 10 results good and 2 weak."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Artist drawing on a pen display"
coverCredit: "Photo: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-news, 3d-graphics, three-js, ai-agents]
date: 2026-12-29 07:11
image: /articles/claymation-threejs/share.jpg
---

Claymation is a free toolkit that creates scenes looking like stop-motion clay films, using the three.js 3D library. Developer fournarin has published it on GitHub under the MIT licence. According to the project page, it reached first place on Hacker News on December 28, 2026.

## How it works

You describe a scene to a coding agent such as Claude Code, Codex or Cursor. The project's example is a clay cat asleep on a windowsill while rain runs down the glass. The agent writes the code, renders pictures, checks them against a list and corrects mistakes.

Every shape is created in code. The kit uses no downloaded models and no AI that generates video. To imitate real clay, it adds dents, finger marks, a warm lamp and a camera lens effect that makes the set look small. Figures change position only twelve times a second, which gives the typical stop-motion movement.

The result can be a still image, an MP4, WebP or GIF loop, a live scene on a web page or a small browser game. One included example is a game in which a frog hops across lily pads.

## You can use it without AI

The website has a drawing tool that works in the browser and on phones. You draw a shape and it turns into a clay figure. The project says nothing is uploaded.

Developers can also install the kit from npm and write scenes by hand. One of the ready-made examples, a floating island for a web page, downloads about 210 KB including three.js. It pauses when it is off screen and stays still for visitors who have asked their device for less motion.

## Honest test results

The author tried ten requests and published all results, including the poor ones. Three were rated good, five ok and two weak. Each took between about 3 and 13 minutes. Across all of its test runs the project gives a range of 3 to 21 minutes.

A robot watering a plant, a bowl of ramen and a birthday cake worked well. In a night scene with a lighthouse, the waves looked "like white sausages," the author wrote. These are the author's own ratings, so treat them as a guide and not as an independent test.

## Requirements and limits

- To render with an agent you need Node 22.20 or newer, and ffmpeg for video.
- The command line version needs three.js 0.162. Web pages can use newer releases.
- Detailed scenes take a few seconds to build before the first picture appears.
- Hands and human faces are hard to do well.

The page itself says that a video model is the better choice for crowds, real faces or a camera flying through a city.

## Why it matters for your business

A small clay scene can give a landing page, greeting or product announcement its own character without buying stock video. Because the scene is code, you can change one colour or object and leave the rest as it is. The MIT licence allows commercial use if you keep the licence notice.

Start with one short loop. Test it on an older phone, check the loading time and provide a still image as a fallback. Install the kit in a separate project folder first, and read what the agent wants to run before you approve it. The usage costs of your coding agent come on top.

Sources: [claymation on GitHub](https://github.com/fournarin/claymation), [published test runs](https://github.com/fournarin/claymation/blob/main/evals/README.md)
