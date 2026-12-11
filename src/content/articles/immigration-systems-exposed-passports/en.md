---
title: "Researcher finds immigration systems in six countries exposed millions of passports and visa records"
description: "Eaton Zveare found flaws in immigration portals in Nigeria, Ethiopia, Fiji, Ghana, Sri Lanka and Zambia that allowed access to passports, visas and watchlists."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Work tables in the contest area of a hacker conference"
coverCredit: "Photo: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-news, security]
date: 2026-12-11 07:40
image: /articles/immigration-systems-exposed-passports/share.jpg
---

Government immigration systems in at least six countries exposed the passports, visa applications and travel data of millions of people, security researcher Eaton Zveare disclosed at the Black Hat Europe 2026 conference in London on Thursday, 10 December. The affected countries are Nigeria, Ethiopia, Fiji, Ghana, Sri Lanka and Zambia. Zveare says all of the vulnerabilities have now been fixed, after months of disclosure work with the governments and their contractors.

The flaws went well beyond read access to data. According to TechCrunch, which reported the findings alongside Wired, the bugs allowed access to visa approval and denial functions, application vetting systems and watchlists. Zveare said the bugs gave them "control over the borders of multiple countries." The talk was titled "God Mode at the Border: Compromising Global Passport, Visa and Immigration Systems."

## How the systems were found

The research started about a year ago, when Zveare found the back-end admin portal of Nigeria's immigration system through a Bing search for "admin panel," Dark Reading reported in a preview of the talk. After that, Zveare looked for similar systems in other countries.

The problems were in the web code of the immigration login pages, not in the servers themselves. Anyone could use them to reach the back-end systems without a valid account. Dark Reading listed broken object-level authorization, broken function-level authorization, missing authentication and broken access controls, and in some cases authentication tokens were missing entirely. Zveare found roughly a dozen vulnerabilities in Nigeria and several in each of the other countries. In one system, hackers had already broken in and defaced part of the back end.

## Who was in the data

The exposed records included passports and personal details of travellers and visa applications, including those submitted to the countries' embassies abroad. Nigeria's embassies processed applications from tens of thousands of people who applied in the United States and Canada. Some of the countries' data covered European applicants, whose information is protected by strict privacy rules. Dark Reading noted the data could also include biometrics such as fingerprints.

Zveare said the data included celebrities, business leaders, diplomats, members of the British and Danish royal families, heads of state, prime ministers and national security advisers. OpenAI chief executive Sam Altman, who visited Nigeria in 2023, appears in the data, and his redacted passport is shown in Zveare's blog post. OpenAI told Wired that Altman has since changed his passport. Zveare also said Zambia's immigration system had processed 1,200 North Koreans, and TechCrunch said it had seen visa applications from North Korean business heads, diplomats and their spouses.

## Slow responses and contractors

Fixing the systems took time. Many national computer emergency response teams did not respond. "Unfortunately, a lot of them did not respond," Zveare told Dark Reading. When that happened, Zveare contacted the contractors who built the systems directly. Response times ranged from a few days to more than six months. Nigeria's team was singled out for responding well and fixing issues quickly.

Many of the systems were built by third-party contractors, and TechCrunch reported that the exposures followed the deployment of a newly "vibe-coded" website, built with heavy use of AI coding tools. "You have to properly vet these contractors," Zveare told Dark Reading. "All it takes is one new vibe-coded system to cause a new disaster," Zveare told TechCrunch, adding that AI makes it much easier for attackers to exploit simple flaws, especially ones that bypass login screens.

No government response was included in the reports.

## Why it matters for your business

These were not sophisticated attacks. They were basic access control mistakes in public web front ends, built by outside contractors. If your organisation outsources web portals, especially admin panels, make security testing of authorisation and authentication part of the acceptance process, check that admin interfaces are not indexed by search engines, and keep a working channel for researchers to report flaws. AI-generated code speeds up delivery, but it needs the same review as any other code.

Source: [TechCrunch](https://techcrunch.com/2026/12/10/government-immigration-systems-around-the-world-exposed-millions-of-peoples-passports-and-travel-data/), [Dark Reading](https://darkreading.com/vulnerabilities-threats/god-mode-flaws-wreak-border-control-havoc)
