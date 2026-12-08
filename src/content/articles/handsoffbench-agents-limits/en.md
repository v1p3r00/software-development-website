---
title: "HandsOffBench: top AI agents finished no full everyday project"
description: "Frontier agents completed at most 38.5% of subtasks in the new benchmark."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [ai-news, developer-tools]
date: 2026-12-22 20:00
---

A new benchmark called HandsOffBench shows that today's best AI agents still cannot finish everyday projects on their own from start to end. The paper, "HandsOffBench: Can Agents Autonomously Complete Everyday Projects from Start to Finish?", was posted on arXiv on 1 December 2026 by a team of 16 researchers led by Yuxin Chen, with Tat-Seng Chua as the last author.

The benchmark contains 32 everyday projects collected from people with different backgrounds. Each project was turned into an executable task inside a simulated world with 70 web applications, 194 services that keep their own state and environments for running code. The subtasks depend on each other. Later steps rely on earlier decisions, calculated values and files created along the way, and a single project can take thousands of steps. Results are checked by state checkers and rubric-based verifiers, with an average of 195 scoring criteria per project.

The authors tested frontier models from several families, both with a minimal setup and with widely used agent harnesses. The best model fully completed 31.5 percent of subtasks with the minimal setup and 38.5 percent with a harness. No configuration completed a whole project. Subtasks were also solved much less often inside a full project than when they were tested alone, which suggests that errors pile up over long tasks.

Source: [arXiv](https://arxiv.org/abs/2612.01122), 1 December 2026
