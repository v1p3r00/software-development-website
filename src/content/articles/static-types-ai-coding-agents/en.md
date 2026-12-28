---
title: "Static types do not make AI coding agents better at their job, Evil Martians study finds"
description: "TypeScript, Sorbet and RBS did not raise the share of tasks solved. In one Ruby test, type tools used 20 to 28% of the agents' time without catching extra bugs."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, programming, ai]
date: 2026-12-28 07:09
image: /articles/static-types-ai-coding-agents/share.jpg
---

AI coding agents do not solve more tasks when the code has static types, according to a study by the development company Evil Martians. CEO Irina Nazarova published it on November 24, and InfoQ reported on it on December 27. The advice that follows is short: "Just don't expect a migration to make your agents better."

Static types describe what kind of data each part of a program expects. TypeScript adds them to JavaScript, and Sorbet and RBS add them to Ruby. A common argument says they should help AI agents, because the type checker points out mistakes right away.

## What the public benchmarks show

The team first looked at existing tests. Across ten languages, typed and dynamic ones both came out at about 65% of tasks solved, once task difficulty was matched.

TypeScript did no better than plain JavaScript in any of the three benchmarks compared:

- 2 points lower in SWE-bench Multilingual
- 4 points lower in Multi-SWE-bench, the only gap larger than the statistical noise
- 6 points lower in SWE-PolyBench

The authors warn that these labels are unreliable. In 472 of 823 tasks, the fix changed the other kind of code than the label suggested. The comparison also mostly reflects different projects, not only different languages.

## Three versions of the same Ruby app

A more direct test used Fizzy, an application by 37signals. Vladimir Dementyev ran four AI models on four tasks in three versions of the code, 104 trials in total.

- Plain Ruby: 58% solved
- Ruby with RBS and Steep: 61% solved
- Ruby with Sorbet and Tapioca: 57% solved

These differences are too small to matter. The cost was easier to see. Type tools took 28% of the agents' time with RBS and 20% with Sorbet, and they caught no bug that the tests had missed.

## The agents rarely ask the type checker

In the TypeScript runs, agents started the type checker in only one of ten cases. The team therefore tried Claude Code with a language server plugin that reports type errors automatically. In 70 of 75 runs, the agent edited files through the shell, so the plugin never saw the changes.

A hook that forced the agent to use the normal editing tool solved that, but the result did not improve. On TypeScript tasks the score was 92% without the plugin and 77% with the plugin and the hook. Plain JavaScript reached 75%. This part covered only 25 tasks from seven projects and one model, Opus 5.5, so it should not be generalised.

## Where the time goes

Type errors were a small problem to begin with. Ruby agents spent about 0.5% of their time on them. Rust agents spent under 1% on a new project and 3% on a larger existing app.

Reading code took 14 to 44% of the time. Checking the work, meaning tests, compiling and trying out the app, took 30 to 55%.

InfoQ also mentions the often quoted claim that 94% of AI coding errors are type errors. Nazarova traced it to a 2025 research paper on constrained code generation, which did not measure agents working in real repositories. According to InfoQ, developers on Reddit and Hacker News were divided over the study.

## Why it matters for your business

The study is a company's own experiment with small samples, and it describes the state of the tools in November 2026. It is still useful if someone proposes an expensive rewrite with AI as the main reason.

- **Keep the types you have.** The study found no evidence that they do harm, and it did not measure their value for human developers.
- **Invest in fast tests first.** Checking takes up a large share of an agent's time, so a quicker test suite pays off in every task.
- **Make the code easy to read.** Agents that need to open fewer files to change a feature finish sooner.
- **Measure on your own code.** A handful of real tasks from your project says more than a public ranking.

Sources: [Evil Martians](https://evilmartians.com/chronicles/type-errors-cost-our-coding-agents-under-one-percent-of-their-time), [InfoQ](https://www.infoq.com/news/2026/12/types-make-agents-no-better/)
