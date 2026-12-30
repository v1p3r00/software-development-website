---
title: "Bend 2 combines Python-like code with mathematical proofs and runs on CPUs and GPUs"
description: "Victor Taelin's open source language lets people write rules that AI-written code must provably follow. Parts of the toolchain are not verified yet."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-news, programming, open-source]
date: 2026-12-30 07:33
image: /articles/bend-2-programming-language/share.jpg
---

Victor Taelin, a researcher in functional programming, has presented Bend 2, an open source programming language that looks like Python and can check mathematical proofs about a program. InfoQ described the language on December 27, 2026, based on Taelin's talk at the SF Lean Meetup.

The language targets a current problem. AI models write more and more code, and people cannot read all of it closely. Bend 2 lets a person set rules that the compiler then enforces.

## Laws the AI cannot get around

The rules are called laws and are kept in a file named `LAWS.bend`. The proof that the program obeys them goes into `PROOF.bend`, and it can be written by a person or by an AI agent. Taelin describes a formal proof as "a test that covers infinite amounts of inputs".

The demo was a small grid game with a law saying that no series of moves may reach the flag. An AI agent then added movement that wraps around the edge of the board. The compiler rejected the change until the law held again. For this to work, the law file must be read-only for the AI.

## Speed on processors and graphics cards

Bend 2 compiles to native code or to programs for graphics chips. The developer only marks which calls may safely run at the same time, with no need to manage threads or locks.

The measurements come from Taelin and the project:

- Average over 16 programs: C 2.78 seconds, Bend 3.62, Lean 6.54 and TypeScript 7.33.
- Game of Life simulation on an M4 Max chip: 7.80 seconds on one core, 0.65 on 16 cores and 0.063 on the graphics unit.
- An irregular text-processing task: 2.144 seconds on one core, 0.198 on several processor threads and 1.075 on the graphics unit.

The last line shows that a graphics chip is not always the best choice. It helps most when the work divides evenly.

## What is not proven yet

The core that checks proofs was itself implemented and verified in Lean 4, an established proof language. A separate command rechecks proofs with it.

The rest has weaker guarantees. The everyday compiler and type checker are written in TypeScript, 99% of it by AI, and are not verified. The parts that generate C, CUDA, Metal and JavaScript code are not verified either, so a running program could still behave differently from the proven one. Taelin plans to have AI agents rewrite the compiler in Bend and prove it with Bend's own laws.

There is also a human limit. A Hacker News user, pdpi, described how an agent asked to remove the walls in the game kept the "can't win" rule by changing movement to diagonals. The law was respected, but the game was different. A proof covers only what somebody wrote down.

## Why it matters for your business

Bend 2 is a young language, so it is not a sensible base for a company system today. The idea behind it is useful now, in any language:

- Write down the rules your software must never break, for example that an invoice total equals the sum of its lines.
- Turn them into automatic tests that run on every change.
- Do not let an AI agent edit those tests without human approval.

Source: [InfoQ](https://www.infoq.com/news/2026/12/bend-formal-autoresearch-loops/)
