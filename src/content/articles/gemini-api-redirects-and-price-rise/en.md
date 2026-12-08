---
title: "Gemini 2.5 API calls redirected, Gemini 4 Carbon and Argon double in price"
description: "Old Gemini 2.5 model names now point to newer models, and some parameter changes can break existing code."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-22 00:00
---

Google has retired two older Gemini models in its developer API and raised prices for its newest ones. From 1 December 2026, requests to gemini-2.5-pro are routed to gemini-3.8-flash, and requests to gemini-2.5-flash are routed to gemini-3.5-flash-lite. Redirected requests are billed at the price of the model they land on. Google sent the retirement notice on 2 November.

The redirect can break existing code. According to Google's migration guide, the parameter that controls thinking has been renamed, some sampling parameters have been dropped and function calling is now checked more strictly. Earlier, in July, Google had already deprecated the temperature, top_p and top_k sampling settings for newer models. Developers who still call the 2.5 names should rerun their tests and update their requests.

On the same day, the introductory prices for Gemini 4 Carbon and Gemini 4 Argon ended. Both models now cost 4 dollars per million input tokens instead of 2 dollars, 20 dollars per million output tokens including thinking instead of 10 dollars, and 0.20 dollars per million cached input tokens instead of 0.10 dollars. A job with 10 million input tokens and one million output tokens now costs about 60 dollars instead of 30. The newer Gemini 4 Neon is about 25 percent cheaper per token than Carbon and Argon. The price of Gemini 3.8 Flash is set to rise on 1 January 2027.

Source: [Google](https://ai.google.dev/gemini-api/docs/deprecations), 1 December 2026
