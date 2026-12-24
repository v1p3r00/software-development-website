---
title: "Chrome 157 lets developers place live HTML inside a canvas"
description: "The HTML-in-Canvas API is now on by default in Chrome. Text stays selectable and readable for screen readers, but Firefox and Safari do not support it yet."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-news, web-development, browsers]
date: 2026-12-24 07:21
image: /articles/chrome-157-html-in-canvas/share.jpg
---

Chrome 157 turns on the HTML-in-Canvas API by default, so web developers can draw working HTML elements inside a `<canvas>`. InfoQ reviewed the feature on December 22. Google's Chrome team announced the stable version on October 26, after about two years of experiments and a public trial.

## The problem it solves

A canvas is a drawing surface on a web page. Design tools, maps, games and 3D scenes use it because it is fast and gives full control over every pixel. The browser, however, sees only a picture. Text in it cannot be selected, screen readers cannot read it, and Find in Page does not see it unless the developer builds a separate substitute.

Until now, many teams placed ordinary HTML on top of the canvas or used a library such as html2canvas. According to InfoQ, that library is about 45 kB when compressed and produces a one-time image, not a live element.

With the new API, forms, buttons and text inside the canvas remain real elements. Chrome's announcement lists text selection, copying, autofill, translation, browser extensions and the accessibility tree among the functions that keep working.

## How it works

The basic version takes two steps. The developer adds `content="drawable"` to the canvas and marks the elements inside it with the `drawable` attribute. A call to `drawElementImage()` then draws the element at the chosen position in a 2D canvas.

In WebGL and WebGPU, the element becomes a texture that can be placed on a 3D object. In that case the developer can also tell the browser where the element has ended up, using `updateElementGeometry()`, so that clicks land in the right place. In 2D this happens automatically.

Names changed during the trial. The original `layoutsubtree` attribute became `content="drawable"`, and Chrome 155 changed the WebGL and WebGPU methods. Older examples and tutorials may therefore no longer work.

## Libraries are already adapting

Three.js has experimental support. PlayCanvas, Babylon.js and PixiJS, the last of these since version 8.19.0, can also use HTML as a texture. Google notes that it does not develop or support these libraries.

## Other browsers

Edge 157 gets the feature through the shared Chromium engine. Firefox and Safari have no implementation. According to InfoQ, WebKit, the engine behind Safari, has marked its position on the proposal as supportive. Mozilla has raised concerns about compatibility and fingerprinting, which means recognizing visitors by small differences in how their browser draws a page.

The proposal has reached Stage 3 in the process of WHATWG, the group that maintains the HTML standard. InfoQ also mentions concerns from a Hacker News discussion about accessibility and possible abuse.

## Why it matters for your business

An ordinary company website does not need this. The API is relevant if you run a product configurator, an online editor, a map, a data dashboard or a browser game that draws its interface in a canvas.

If that applies to you, ask your developers about these points:

- Treat it as an addition for now. Visitors using Firefox and Safari need a working alternative, for example the current HTML layer. Chrome's guide describes how to check for support by setting `content` on a canvas and reading the value back.
- Start with parts where accessibility is weak today, such as forms and labels inside a canvas.
- Test with a screen reader and a keyboard. The API makes accessible content possible, but the page still has to be built properly.
- Follow the standard before rewriting anything large, since method names have already changed once.

Sources: [InfoQ](https://www.infoq.com/news/2026/12/chrome-html-in-canvas/), [Chrome for Developers](https://developer.chrome.com/blog/html-in-canvas)
