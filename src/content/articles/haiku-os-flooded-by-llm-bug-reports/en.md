---
title: "Haiku bans AI code but is now flooded with AI-found bug reports"
description: "Haiku's November report says the team is falling behind on bugs found by LLMs, many traced through the AI-friendly RenkuOS fork. Generated prose is banned."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "Collection of 8-bit home computers from the 1980s"
coverCredit: "Photo: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-news, open-source, ai]
date: 2026-12-17 07:21
image: /articles/haiku-os-flooded-by-llm-bug-reports/share.jpg
---

The developers of Haiku, the open-source operating system inspired by BeOS, say they are struggling to keep up with a wave of bug reports found with large language models. The project's [November activity report](https://www.haiku-os.org/blog/waddlesplash/2026-12-14-haiku_activity_contract_report_november_2026/), published on Monday, 14 December, by developer waddlesplash, says the team is "falling behind somewhat" on LLM-discovered bugs. [Phoronix](https://www.phoronix.com/news/Haiku-OS-November-2026) reported on it the same day.

## Where the reports come from

Haiku does not accept AI-generated code in its source tree. Some forks do. The best known is RenkuOS, a fork that welcomes AI contributions and, according to [Phoronix](https://www.phoronix.com/news/RenkuOS-AI-Haiku-Vulkan), is working on Vulkan support. People studying the changes made in these forks have found problems that also exist in Haiku, and they file bug reports against the original project.

Many of the bugs are small. Some, however, need careful analysis and larger changes. The report expects December to bring even more LLM-driven bug reports and code activity. It gives no exact count of the reports received.

## The new rules

The Haiku team does not reject the reports because of how the bugs were found. "A bug is a bug no matter how it's discovered," the report says, and bugs found through LLMs are "fair game" for fixing. The project is drawing a line elsewhere:

- AI-generated code is still not allowed in the source tree.
- LLM-generated test cases may be tolerated when attached to a ticket, but they cannot be merged.
- LLM-generated prose is not allowed in bug reports or on the forums. Reporters must describe the problem in their own words.
- Anyone who cannot describe a problem in their own words, and has no evidence that it causes a practical problem, should not file a ticket.

The report takes a calm view of the flood. It argues that the supply of such bugs should eventually taper off, and that fixing them is routine maintenance that frees others to work on "the fun stuff." It also explains the project's stance on AI code: handing development to machines feels "impersonal," and Haiku's mission favours software made "by humans and for humans."

## Other progress in November

The month also brought regular development work. Terminal gained better mouse event support. Several file system fixes landed, including fixes for reading attributes on XFS. Logic bugs and race conditions were fixed in the HDA audio, PS/2 and USB drivers. UDP performance improved by avoiding buffer copies in more cases. Some of the many bug fixes were for problems that LLMs had found.

## Why it matters for your business

- Expect more AI-found bug reports in the open-source components you depend on. Maintainers with limited time may respond more slowly, so budget for patching or contributing fixes yourself.
- If your developers report bugs upstream, they should write the reports themselves and show a real impact. Many projects now reject generated text.
- The Haiku approach is a useful middle ground for internal projects too: accept the finding, but require a human to explain it and own the fix.

Source: [Phoronix](https://www.phoronix.com/news/Haiku-OS-November-2026), [Haiku Project](https://www.haiku-os.org/blog/waddlesplash/2026-12-14-haiku_activity_contract_report_november_2026/)
