---
title: "Samsung bans TV apps that share users' internet connections"
description: "The move follows research into residential proxy networks."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Surveillance camera on a pole"
coverCredit: "Photo: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-news, security, privacy, networking]
date: 2026-08-03 15:15
---

Samsung is banning smart TV apps that share a household's internet connection with strangers. The company told TechCrunch on 3 August 2026 that it has already stopped new apps with such functions from being registered on its Smart TV platform and is working to find and remove existing ones. The move followed research by the Norwegian security firm Mnemonic, published the same day.

## What Samsung said

A Samsung spokesperson told TechCrunch by email: "We have already restricted new app registrations that incorporate such proxy functionalities on our Smart TV platform." According to the company, it is also "implementing strict platform-wide developer policies explicitly banning residential proxy SDKs." Samsung did not give a date for when all such apps would be gone, and it did not name specific apps or software kits.

## How the TV becomes a proxy

A residential proxy network sells access to ordinary home internet connections. Customers route their traffic through these connections so that it looks as if it comes from a normal household. App makers are paid to include the proxy code, known as an SDK, in their apps.

Harrison Sand, an offensive security consultant at Mnemonic, rooted a Samsung TV to study its network traffic. The research found that the code can turn a TV into an always-on exit node, even when the app is closed. It stays dormant until the user accepts a consent screen and then runs until the app is deleted. One example was a Pac-Man game that Samsung had featured under "Editor's Choice". It contained proxy code from Bright Data, an Israeli company that runs proxy networks and sells scraped datasets. Much of the traffic Sand observed suggested large-scale scraping of LinkedIn profiles and of data for AI training.

## Why it is a risk

Proxy traffic looks like ordinary household traffic and is usually encrypted, which makes it hard to spot. Many such apps are thin shells that load their content from a server, so the version Samsung reviewed may not be the one that runs later. "What was reviewed is not necessarily what is running," Sand said. According to the researcher, a "simple code change on a web server" could turn hundreds of millions of TVs into a potentially malicious botnet.

Residential proxies are not illegal in themselves and can help people get around censorship. Security companies, however, have linked them to hacking and data breaches.

## Bright Data and LG

Yanay Sela, Bright Data's marketing chief, said the company holds itself to "the highest standards of compliance, security, and ethical use" and checks the identity of its customers. Bright Data declined to say how many customers it had suspended, calling it only a "small fraction".

Samsung is the second big TV maker to act. LG said in July 2026 that it would ban such apps, after reporting that about 42% of the apps in its store enlisted TVs into proxy networks. The same code also turns up in phone apps, digital picture frames and Android streaming boxes.

Also reported by [TechSpot](https://www.techspot.com/news/113342-samsung-removing-smart-tv-apps-secretly-turn-users.html).

Source: [TechCrunch](https://techcrunch.com/2026/08/03/samsung-bans-smart-tv-apps-that-share-users-internet-connections-with-strangers/), 3 August 2026
