---
title: "GitHub apologizes after Sponsors bug booked one-time donations as fees for two years"
description: "A GitHub Sponsors billing bug turned one-time donations into fees. Fewer than 20 maintainers lost just under $20,000. GitHub says it has fixed it and paid out."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Program code on a computer monitor"
coverCredit: "Photo: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-news, open-source, github, github-sponsors]
date: 2026-12-12 07:19
image: /articles/github-sponsors-billing-bug/share.jpg
---

GitHub has apologized to open source maintainers after a billing bug in GitHub Sponsors quietly treated one-time donations as fees and kept the money. The problem came to light this week when Zsolt Ero, the developer behind the free map tile service OpenFreeMap, found that a 1,000 dollar donation had reached him as 60 dollars. GitHub says the bug affected fewer than 20 maintainers and a total of "a bit less than $20k", and that it has fixed the bug and sent the missing payments. The Register reported the story on Friday, 11 December.

## A 1,000 dollar fee on a 1,000 dollar donation

Ero, who blogs as hyperknot, received a GitHub email that an organization was "now sponsoring you for $1000.00 one time!" The payout that followed was 60 dollars. When he exported his transaction history, every one-time donation from an organization showed the same pattern. A 1,000 dollar sponsorship from 7 December 2026 settled at 60 dollars, a 100 dollar one from 2025 settled at 6 dollars, and a 50 dollar one settled at 3 dollars.

Sponsors who shared their receipts showed what had happened. One organization receipt listed a sponsorship amount of 60 dollars and sponsorship fees of 1,000 dollars, for a total of 1,060 dollars. The two numbers had been swapped. For personal donations it was worse. One receipt showed a sponsorship amount of 0 dollars and fees of 200 dollars. Personal sponsorships carry no fee on GitHub, so OpenFreeMap should have received more than 4,200 dollars from them. It received nothing.

Ero traced the problem back to his project's first one-time sponsorship in September 2024 and estimates that about 5,400 dollars in one-time sponsorships was kept as "fees". "GitHub does NOT pay out that money, it just silently goes missing," he wrote on his blog. OpenFreeMap reports 219 million monthly unique visitors and receives about 1,100 euros a month in sponsorships.

Under GitHub's published rules, sponsorships paid from an organization account carry fees of up to 6 percent: a 3 percent processing fee plus a 3 percent credit card fee. That is why exactly 6 percent of each organization donation reached the maintainer.

## Reported in 2024, closed without a fix

The bug was not new. In 2024 full-stack developer Robin Goetz reported missing sponsorship payouts in GitHub's community discussions and cited "financial strain". That thread was closed. Cassidy Williams, GitHub's Senior Director of Developer Advocacy, acknowledged in a GitHub community discussion that the company had been "not able to reproduce this bug" at the time and so had planned no fix. "We're sorry," she added.

Williams said GitHub's review found fewer than 20 affected maintainers. "The bug has been fixed and is being deployed. The affected maintainers will receive what their sponsors intended," she wrote. "We're deeply sorry to the maintainers and sponsors this affected, and to anyone worried about their payments."

A GitHub spokesperson told The Register that "a bug inadvertently caused some one-time GitHub Sponsor payments to be treated as fees", and that the fix is deployed and the remaining payments have been sent.

## Developers want a post-mortem

Not everyone was satisfied with the apology. Some developers in the discussion asked GitHub for a public post-incident report explaining how the error went unnoticed for so long. One commenter said the bug should be "reported to every state's attorney general."

The amounts are small for GitHub, but they matter for the people involved. GitHub Sponsors is one of the main ways individual maintainers of widely used open source projects get paid. Earlier this year the program passed 100 million dollars in total sponsorships, yet many maintainers still work underfunded.

## Why it matters for your business

If your company sponsors open source projects through GitHub, check your receipts for one-time sponsorships since September 2024. A receipt where the fee line is larger than the sponsorship line is a sign that your money did not reach the maintainer. GitHub says affected maintainers are being paid, but it is worth confirming with the projects you support. For maintainers, the lesson from Ero's case is simple: compare the Sponsors activity feed with the transaction export now and then, because the payout notice alone did not reveal the problem.

Source: [The Register](https://www.theregister.com/saas/2026/12/11/github-deeply-sorry-after-billing-bug-slices-large-fees-from-one-time-donations-to-open-source-maintainers/5316149), [hyperknot blog](https://hyperknot.com/blog/github-sponsors-fee-bug/), [GitHub Community discussion](https://github.com/orgs/community/discussions/146835), [GitHub Docs](https://docs.github.com/en/sponsors/getting-started-with-github-sponsors/about-github-sponsors), [Help Net Security](https://www.helpnetsecurity.com/2026/07/21/open-source-github-sponsors-100-million/)
