---
title: "Google AI Studio can now build full-stack Android apps with Firebase login and storage"
description: "The AI Studio build agent now writes Kotlin Android apps with Firestore storage, Google sign-in and server-side Gemini keys, and can publish them to Google Play."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, software, ai, mobile]
date: 2026-12-09 07:22
---

Google has extended Google AI Studio, its browser-based development environment, so that it can generate full-stack Android apps written in Kotlin. The update, reported by InfoQ on 8 December and described on the Google Developers Blog, lets the AI Studio build agent add data storage, user sign-in and AI features to an app from a plain-language prompt, and set up the Google services those features need.

Until now the generated apps had a clear limit. In Google's words, "Previously, Android apps generated in AI Studio were limited to local session storage." The build agent now detects when a prompt calls for persistent storage, a login or generative AI, and wires in the matching Firebase services.

## What the agent sets up

Three Firebase services sit at the centre of the update. Cloud Firestore provides storage across devices, with offline caching and automatic sync when the connection returns. Google gives the example that users "can start a session on an Android tablet and pick up right where they left off on their phone." The agent also writes Firebase Security Rules to match the app's data model.

Firebase Authentication adds Google Sign-In, with per-user authorization rules and access limits. Firebase AI Logic keeps Gemini API keys on the server instead of inside the APK, and uses Firebase App Check to verify that requests come from the real app. Shipping API keys inside mobile apps is a common security mistake, so moving them server-side by default closes an obvious hole in AI-generated code.

## Emulator and publishing

The built-in Android emulator starts faster, streams HD video at 1200p and now plays audio in real time, which makes it possible to build and test voice-driven apps inside the browser IDE. Developers can send a screenshot to the agent with one click, use custom fonts and work with the Android CLI. From the publish panel they can set up a Google Play developer account and publish the app to their personal Google Play library.

Google has not given details on which Gemini models power the agent, on pricing or on usage limits in these announcements.

## Reactions

Android developer Rosário Pereira Fernandes wrote on LinkedIn that it "still blows my mind" that a working app can be built "in minutes". Others were more measured. One user on X asked whether anyone had tried anything more complex than basic create, read, update and delete apps. Another pointed out that new personal Google Play developer accounts still need a closed test with 12 testers for 14 days before they can apply for production access, a step AI cannot shorten.

## Why it matters for your business

For small businesses and product teams, AI Studio now covers the parts of a simple Android app that used to need a backend developer: accounts, synced data and secure AI calls. It is a fast way to build prototypes and internal tools. Anything headed for public release still needs human review of the generated code and security rules, and Google Play's testing requirements still set the timeline for launch.

Source: [InfoQ](https://www.infoq.com/news/2026/12/google-ai-studio-full-stack-apps/), [Google Developers Blog](https://developers.googleblog.com/build-full-stack-android-apps-with-gemini-in-google-ai-studio/)
