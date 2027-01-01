---
title: "PayPal rebuilt Chargehound's front end with AI agents: a week to staging, three months to launch"
description: "The team expected an 18-month rewrite. Most of the agents' time went into checking the new pages against the old ones, and the tests were added to CI too late."
cover: "/images/library/lib-business-meeting/cover.webp"
coverAlt: "Meeting pod in a business park"
coverCredit: "Photo: Sludge G / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Meeting_Pod_Chiswick_Business_Park_-_2024-07-21.jpg"
tags: [it-news, programming, ai]
date: 2027-01-01 07:03
image: /articles/paypal-chargehound-ai-agents/share.jpg
---

PayPal rebuilt the web interface of Chargehound, its tool for merchants who dispute chargebacks, with a group of coordinated AI coding agents. A working version was on the staging server about a week after the first commit, and the code reached production three months later. Developers had estimated 18 months for the work without agents.

PayPal engineer Padam Sandhu described the project on the company's developer blog on December 7, 2026. InfoQ covered it on December 31. The figures come from PayPal and have not been checked independently.

## From February to June

The old interface dated from 2016 and mixed three UI frameworks. The first commit of the new one was made on February 25, and the staging version was ready on March 3 with 185 new files and about 34,000 lines of code. By the production release on June 1, 580 files had changed and more than 90,000 lines had been added.

Customers did not see it immediately. The new pages were hidden behind a switch for each merchant, and the pilot with real merchants began on June 30.

The three months after staging were spent on a new functional test suite, legal and business approvals, and manual testing. Chargehound had never had functional tests before.

## How the agents were organized

Preparation came first. The team moved React from version 16 to 18 as a separate change and built a shared design library. Four research agents mapped the application, and the work was divided into 26 small plans.

A master agent then handed out the tasks. Builder agents worked in separate folders so that they did not edit the same files. Others wrote tests, reviewed the design or looked after the data.

The most important check compared old and new. Two browser agents carried out the same steps with the same data, one on the classic interface and one on the new one. Work continued only when both reached the same result. Sandhu estimates that 60 to 70 percent of agent time went to validation.

## What went wrong

One bug got past the unit tests and the code review. PayPal's design values assume a base font size of 16 pixels, while the old framework used 10. Text and spacing came out too small, and only the rendered page showed it.

The bigger lesson concerns order. The agents ran tests after every file, but those tests were not connected to the CI system that decides whether code may be merged. The QA team's test suite was added only in August, after the release. Sandhu calls this the wrong order and recommends building the checks before the first agent writes a page.

The way back had limits too. Merchants could return to the classic pages, yet both versions shared the same backend and data, so switching back did not undo every change.

## Why it matters for your business

The project shows where the time goes when AI writes the code. Producing it took days, and proving that it worked took months.

- **Start with the checks.** Write automated tests for the old system first. They will show whether the new one behaves the same way.
- **Separate the upgrades.** Update libraries in their own step, so that you know what caused a problem.
- **Keep the old version running.** Switch over a few customers at a time and make the return easy.
- **Plan for people.** Approvals, manual testing and customer feedback do not get faster because the code was written quickly.

If a supplier offers you a rewrite in a week, ask what is included. A version on a test server and a product your customers can rely on are different stages.

Source: [PayPal Developer](https://developer.paypal.com/community/blog/Rebuilding-your-entire-product-in-a-week/), [InfoQ](https://www.infoq.com/news/2026/12/paypal-multi-agent-workflow/)
