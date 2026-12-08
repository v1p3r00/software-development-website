---
title: "Datasette Agent demo shows AI-made charts from SQLite data"
description: "A demo shows an AI agent analysing SQLite data in Datasette and drawing charts."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-09 10:00
---

Simon Willison has published a video demo of Datasette Agent, an AI assistant for his open-source data tool Datasette. Released on 5 December as part of a Datasette advent calendar, the demo shows the agent exploring data in a SQLite database and adding notes to charts.

https://www.youtube.com/watch?v=K3cf-0cBg9A

## What Datasette Agent does

Datasette is a tool for publishing and exploring data stored in SQLite. Willison describes the new plugin as "the AI assistant for Datasette that can help analyze and explore data held in a SQLite database." A user asks questions in plain language, and the agent writes and runs SQL queries to answer them. The plugin brings Willison's LLM software into Datasette and can be extended with further plugins that add tools.

The latest video focuses on the link with Datasette Charts. In the demo, Willison asks the agent to annotate a chart with an explanation for a gap in the data, and it does. A plugin called datasette-agent-charts draws the charts with the Observable Plot library.

## Models and plugins

Datasette Agent works with what the project calls hundreds of tool-calling models. These include models from OpenAI, Anthropic and Google, as well as open-weight models that run locally. The first alpha, announced on 21 May, was demonstrated with Gemini 3.1 Flash-Lite through the llm-gemini plugin. For local use the documentation mentions Qwen 3.5 9B served through LM Studio. Another plugin, llm-openai-via-codex, lets people use an existing ChatGPT subscription instead of a separate API key.

Other plugins extend the agent further. One generates images with ChatGPT Images 2.0. Another, datasette-agent-sprites, runs code in a persistent Fly Sprites sandbox. Conversations can be exported as Markdown.

In the original May demo, Willison asked the agent when he had last seen a pelican, and it wrote SQL that searched the titles and comments of his sighting records, sorted by date. Example databases include a global power plant dataset from the World Resources Institute and a backup of his blog.

## Try it

A preview instance runs at agent.datasette.io. It requires a GitHub sign-in, which Willison says is "purely to discourage abuse." The [Datasette blog post](https://datasette.io/blog/2026/datasette-agent) explains how to set it up, and Willison's [demo write-up](https://simonwillison.net/2026/Dec/5/datasette-agent/) links the video.

Source: [AI.info](https://ai.info/news/datasette-agent-sqlite-analysis-chart-demo), 7 December 2026
