---
title: "Codex Cloud now shows live previews of iPhone and iPad apps without a Mac"
description: "You can describe an app in ChatGPT on an iPhone, try it in the browser and ask for changes. Installing the real app still requires a Mac with Xcode."
cover: "/images/library/lib-mobile-smartphones-2/cover.webp"
coverAlt: "Smartphones running different operating systems"
coverCredit: "Photo: Carlos Varela / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Various_smartphones_-_Android,_Blackberry,_Windows_Phone,_and_iOS.jpg"
tags: [it-news, ai, programming, openai]
date: 2026-12-29 07:28
image: /articles/codex-iphone-app-previews/share.jpg
---

OpenAI has added live previews of iPhone and iPad apps to Codex Cloud, its coding agent that works on remote computers. The company announced it on December 28, 2026. You can describe an app in ChatGPT on your iPhone, try the result and ask for changes without using a Mac, 9to5Mac reports.

https://x.com/OpenAIDevs/status/2137619257206976604

## How it works

You open Codex in the ChatGPT app, choose a cloud environment and describe what you want. Then you ask for a preview, which opens through a private link.

OpenAI's example is a snowboarding game called Powderline. The request was "Add backflips to my iOS game." Codex changed the file `Tricks.swift` and added a Flip button that earns 500 points per flip. If the button is in the wrong place, you can ask Codex to move it.

OpenAI's developer account sums it up as "No Xcode setup required." Xcode is Apple's program for building iPhone apps, and it runs only on Macs.

## A preview is not an installed app

The limits are important. According to 9to5Mac, which refers to OpenAI's support pages:

- the preview runs in a browser
- it supports only part of SwiftUI, Apple's toolkit for app screens
- opening the link does not install anything on the phone
- building, signing and installing the real app still takes a Mac with Xcode

An app can therefore look right in the preview and still need work before it runs on a phone. The report does not say which parts of SwiftUI are missing. Android is not mentioned either.

## Who can use it

Previews are available to ChatGPT Plus, Pro and Business users who have access to Codex Cloud. The article gives no information about the free plan or about extra costs.

## Apple's rules in the background

Tools that create apps from a description have had trouble with Apple. The Information reported that Apple objected to how some of them, including Replit, showed previews on the iPhone. Showing the preview in a browser was a possible way around this for at least one developer. Replit resumed its iPhone updates in May after a break of four months, without explaining how it had settled the matter.

Whether Apple has a view on OpenAI's previews is not mentioned in the article.

## Another route: rented Macs

Other companies solve the same problem differently. [Grok Build gives its agents virtual Macs](/articles/grok-build-virtual-mac-xcode/) with Xcode and the iOS Simulator, so they can build and run the real app in the cloud. Developers with a Mac can also use [Codex directly in Xcode](/articles/xcode-26-3-agentic-coding/).

## Why it matters for your business

A preview is a cheap way to test an idea. You can click through a rough version with colleagues or customers before you pay for development, and collect comments while changes are still easy.

Do not mistake it for a finished product. Login, payments, data protection, testing and App Store approval remain separate work. Do not put real customer data into a trial version, and find out who can open the private link before you share it.

Source: [9to5Mac](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/)
