---
title: "Cloudflare: bots now make about 60% of web page requests, and 73% of human traffic is post-quantum"
description: "Cloudflare's 2026 Radar review shows automated requests up 94%, Claude leading among AI agents and most human connections using post-quantum encryption."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, web, internet]
date: 2026-12-28 07:27
image: /articles/cloudflare-radar-2026/share.jpg
---

Bots made about 60 percent of the requests for web pages on Cloudflare's network in 2026, more than people did. The figure comes from the company's Radar Year in Review, which InfoQ summarised on December 26. The same report says that almost 73 percent of human HTTPS connections now use post-quantum encryption, up from about 60 percent at the start of the year.

## Machines grow faster than people

Cloudflare also looked at a group of sites with steady traffic to separate real growth from the growth of its own customer base. Between January and November automated requests to these sites rose by 94 percent. Human requests rose by 27 percent.

The verified bots, those that openly identify themselves, break down like this:

- Search crawlers roughly tripled and reached about 19 percent of verified bot traffic by November. This group does not include Googlebot.
- Crawlers that collect training data for AI models stood at about 18 percent in November, after a peak of 25.5 percent in August.
- Google's share of the traffic fell from 37 percent in January to 26 percent in November, while OpenAI and Apple bots grew.
- AI agents that open pages in real time for a user were the smallest group, with 1 percent in November.

Within that last group the order changed. Anthropic's Claude passed OpenAI's ChatGPT in September and averaged 50 percent of agent requests in the fourth quarter.

## Encryption that should survive quantum computers

Post-quantum key agreement protects a connection against someone who records it today and tries to decrypt it later with a quantum computer. Browsers and Cloudflare's servers agree on it automatically, so visitors do not have to switch anything on. Three out of four human connections to Cloudflare are now close to being covered.

Routing security also improved. About 70 percent of IPv4 routes now have a ROA, a signed record that states which network may announce an address range. A year earlier it was under 60 percent. A newer protection called ASPA grew about fiftyfold, from a very low base.

## Outages were mostly not technical faults

Cloudflare counted 137 significant internet outages in 2026. In 102 cases the cause was a power failure, a war or a government shutdown of the network. That is about three out of four, far ahead of faults in the networks themselves.

Starlink was among the five largest providers in 114 countries and territories and the largest one in 14.

The review also shows how events move traffic. During the total solar eclipse in August it dropped by as much as 47 percent in Iceland and 36 percent in Spain. In Hungary it rose by 68 percent after the parliamentary election on April 12.

## How to read the numbers

The data describes Cloudflare's network, which is large, but it is not the whole internet. The 60 percent refers to HTML page requests only, not to all images, scripts and API calls. The individual charts also use different time periods, so the November crawler shares and the fourth-quarter average for AI agents should not be compared directly.

## Why it matters for your business

If you judge your website by raw server logs, more than half of the page requests may come from machines. Check that your analytics filters bots before you draw conclusions from a traffic increase or pay for a larger hosting plan.

It is also worth deciding which AI crawlers you let in. Training crawlers bring few visitors, while search crawlers and AI agents may be acting for a potential customer. You can set separate rules for them in `robots.txt` or in your firewall, although only well-behaved bots follow the first.

Finally, ask your hosting provider whether your site supports post-quantum key agreement. If it runs behind Cloudflare, connections from current browsers to Cloudflare can already use it.

Sources: [Cloudflare](https://blog.cloudflare.com/radar-2026-year-in-review/), [InfoQ](https://www.infoq.com/news/2026/12/cloudflare-radar-2026/)
