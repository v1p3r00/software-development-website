---
title: "CodeRabbit compares AI co-written code with human code"
description: "The study tracks issues across hundreds of open source projects."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Split ergonomic keyboard used for programming"
coverCredit: "Photo: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-news, developer-tools, ai]
date: 2025-12-23 08:15
---

Pull requests written with the help of AI contain about 1.7 times more issues than those written by people alone, according to a study by CodeRabbit, a company that sells AI code review. Help Net Security reported the findings on 23 December 2025.

## The sample

CodeRabbit analysed 470 pull requests on GitHub from hundreds of open-source projects using automated review tools. 320 of them were labelled as co-authored by AI and 150 were treated as written by humans. To compare the two groups, the findings were normalised to issues per 100 pull requests.

## More issues, and more serious ones

AI-assisted pull requests had 10.83 findings on average, compared with 6.45 for human ones. At the 90th percentile, AI pull requests reached 26 issues per change, more than double the human figure. Per 100 pull requests, critical issues rose from 240 to 341, about 40% more. Major issues went from 257 to 447, about 70% more.

## Logic and readability

The largest gap was in logic and correctness, with about 75% more findings in AI code. Errors in algorithms and business logic appeared more than twice as often. Gaps in error and exception handling were nearly twice as common, as were wrong ordering of operations, missing dependencies and misuse of concurrency.

Readability problems were more than three times as common in AI pull requests, formatting issues nearly three times and inconsistent naming close to twice.

## Security and performance

Security issues were about 1.5 times as frequent. Improper password handling, such as hardcoded credentials and unsafe hashing, appeared nearly twice as often, and so did insecure object references. Insecure deserialization was about 80% more common. Performance problems were rarer overall, but excessive I/O operations, such as repeated file reads and unnecessary network calls, were nearly eight times more common in AI code.

Human pull requests did worse in a few areas: they had slightly more spelling errors and testability issues.

"AI coding tools increase output, but they also introduce predictable, measurable weaknesses," said David Loker, Director of AI at CodeRabbit.

Source: [Help Net Security](https://www.helpnetsecurity.com/2025/12/23/coderabbit-ai-assisted-pull-requests-report/), 23 December 2025
