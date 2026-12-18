---
title: "Card skimmers pose as Vue, jQuery and Bootstrap on jsDelivr and Lowe's CDN, steal data over WebRTC"
description: "Researchers found skimmers on eight sites disguised as popular JavaScript libraries. A tampered file on Lowe's CDN sent stolen card data over a WebRTC channel."
cover: "/images/library/lib-payment-terminal/cover.webp"
coverAlt: "Card payment terminal with a PIN pad"
coverCredit: "Photo: Santeri Viinamäki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:IZettle_PIN_payment_terminal.jpg"
tags: [it-news, security, e-commerce, magecart]
date: 2026-12-18 07:11
image: /articles/jsdelivr-webrtc-card-skimmers/share.jpg
---

Attackers are hiding payment card skimmers inside files that look like popular JavaScript libraries and delivering them through trusted content delivery networks, according to research summarised by The Hacker News on 17 December 2026. Security firm Reflectiz found a skimmer disguised as Vue, jQuery and Bootstrap on eight websites, served through the public jsDelivr CDN. Separately, Report URI found that a file on the CDN of US home improvement retailer Lowe's had been modified to load a skimmer that sends stolen data over WebRTC instead of ordinary web requests.

## The jsDelivr campaign

Reflectiz researcher Or Sahar describes the code as "disguised as Vue, jQuery and Bootstrap." On six of the eight sites, the script was injected into the platform's HTML. Loading a contact image in the site footer caused the browser to fetch the script, with no click needed. Six regional sites used different images that all led to the same 12,099-byte file named vue.global.prod.js.

jsDelivr's own statistics show 240,383 requests over 30 days across nine files linked to the campaign. The GitHub accounts that hosted the payloads have since been removed. jsDelivr serves files directly from GitHub and npm, so attackers can use it to deliver code from a trusted domain.

The technique resembles the PaperCut campaign reported by Guardio in November. In that case, about 80 US newspaper sites, including the Boston Herald, Denver Post and New York Daily News, were targeted through a shared checkout form from payment processor Payway. A one-line change added a script tag pointing to a 12 KB file, jQuery.1.3.1.js, hosted on GitHub and delivered through jsDelivr.

## The Lowe's compromise

Report URI, the security service run by Scott Helme, found that a file called react@18.3.1.js on Lowe's own CDN was modified on 15 December 2026. The altered file loads a second script from the external domain topadi[.]com, which in turn fetches the actual skimmer over WebRTC. The domain only returns the script when the request comes from a Lowe's page, which makes analysis harder.

The skimmer collected card numbers, expiry dates and CVV codes, as well as names, addresses, phone numbers and email addresses. The malicious file was live for about nine and a half hours before it was restored, and some CDN edge servers kept serving it for several more hours. The Hacker News does not say how the file was modified.

## Why WebRTC

In both campaigns, the loader opens a WebRTC data channel on UDP port 40000 and runs code received from a remote server with eval. In the Lowe's case, the stolen data also leaves through the encrypted WebRTC channel rather than an HTTP request. Many monitoring tools and Content Security Policy rules focus on HTTP traffic, so WebRTC can slip past them.

Report URI also reported a separate Magecart kit earlier in December that runs on more than 60 Magento stores. It edits the site's Content Security Policy so the skimmer can run without triggering violation reports, replaces the checkout form, and serves its payload only once per IP address.

## Why it matters for your business

- Know every third-party script on your checkout pages, including those loaded from public CDNs, and pin them to specific versions with Subresource Integrity hashes where possible.
- Monitor changes to scripts on your own CDN as well. The Lowe's case shows first-party files can be altered too.
- Restrict WebRTC and outbound connections on payment pages through Content Security Policy, and watch for unexpected changes to the policy itself.
- Check that CDN cache purges really reach all edge servers after an incident.
- For card payments, consider hosted payment fields or redirects that keep card data off your own pages, which also helps with PCI DSS script requirements.

## What comes next

The payload accounts on GitHub are gone, but the pattern of fake library files on trusted CDNs keeps returning. The researchers' findings suggest that defences based only on domain allowlists are not enough when attackers can serve code from the same CDNs that legitimate sites use.

Source: [The Hacker News](https://thehackernews.com/2026/12/hackers-abuse-jsdelivr-and-lowes-cdns.html)
