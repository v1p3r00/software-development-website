---
title: "Data leak derails Japan's biggest IPO of 2026 as WHI Holdings cancels Tokyo listing"
description: "The Bain-backed HR software maker called off a ¥105 billion IPO after an attacker stole client files through a cloud account without multifactor login."
cover: "/images/library/lib-business-stock-2/cover.webp"
coverAlt: "Trading floor of the Frankfurt Stock Exchange"
coverCredit: "Photo: Ank Kumar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Frankfurt_Stock_Exchange_(Ank_Kumar,_Infosys)_01.jpg"
tags: [it-news, business, data-breach]
date: 2026-12-08 07:25
---

WHI Holdings, a Japanese maker of HR software backed by Bain Capital, canceled its planned listing on the Tokyo Stock Exchange on Monday, December 7, because of a data leak at one of its subsidiaries. The offering, worth about ¥105 billion (roughly $650 million), was set to be Japan's largest initial public offering of 2026.

## Who is WHI

WHI's main subsidiary, Works Human Intelligence, sells payroll, employee records, attendance and talent management software to about 1,200 large corporate groups, according to insurance industry site Beinsure. Bain Capital created WHI in 2019 by carving out the HR software business of Works Applications. Singapore's sovereign fund GIC became a co-owner in 2023.

The IPO was planned for the Prime Market, the top segment of the Tokyo exchange. It covered about 42.7 million existing shares plus an overallotment option of 6.4 million shares. The price range was ¥2,340 to ¥2,460, after the top end had already been cut by 5% from ¥2,590 on November 30. Bookbuilding ran from December 1 to 4, pricing was due on December 7 and trading was meant to begin on December 15.

In October, Reuters reported that WHI could be valued at ¥500 billion or more. The indicative IPO range implied a maximum equity value of about ¥380 billion.

After WHI's request, Japan Exchange Group withdrew its approval for the offering, Al Jazeera reported. The company said it will assess the situation "comprehensively" before resuming the listing process. For comparison, Japan's largest IPO of 2026 so far was taxi app Go, which raised ¥88.6 billion in June.

## How the leak happened

The breach took place on November 15 at CYDAS, a WHI subsidiary. CYDAS used an external cloud storage service to exchange data with clients while rolling out its COMPANY Talent Management 2.0 software. An attacker gained access to one employee's account and downloaded 2,222 files, Beinsure reported.

The files contained employee records, sensitive personal information and login credentials. Some of the data was later posted on a website run by the attacker. Ten corporate clients with about 120,000 employees in total were affected, though the number of individuals whose data leaked is not known.

The weak point was simple: the storage service did not use multifactor authentication. Investigators found no evidence that the attacker reached WHI's core COMPANY HR system.

WHI disclosed the incident on November 25 and published further findings on December 1, while bookbuilding was underway. The company suspended the storage service, reset the compromised credentials and is working with customers, the police and Japan's Personal Information Protection Commission.

## A setback for Tokyo's IPO market

The cancellation hurts a Japanese IPO market that had hoped large listings backed by private equity firms would revive activity. It also follows another security incident with financial fallout: in November, Rakuten canceled a ¥200 billion bond issue after a breach at Rakuten Securities, in which personal information of about 4.5 million customers reportedly leaked.

A Reuters survey found that roughly a third of Japanese companies have experienced cyberattacks, including attacks through outside service providers. Security specialists say AI has made attacks cheaper to run and harder to detect. Security firm Trend Micro counted more cybersecurity incidents in Japan in the first nine months of 2026 than in all of 2025, according to Al Jazeera.

WHI has not announced a new timetable for the listing.

## Why it matters for your business

The WHI case shows how a single account on a side system can cost a company far more than the cleanup. The core HR product was not breached, yet a file exchange tool used during customer onboarding was enough to stop a listing worth hundreds of millions of dollars.

For any company handling employee or customer data, the lessons are concrete:

- Turn on multifactor authentication for every cloud service, including temporary tools used for projects or data migrations.
- Track where client data is copied during implementations and delete it when the project ends.
- Ask HR and payroll software vendors how they secure data exchange with customers, not only how they protect their main product.

Source: [Beinsure](https://beinsure.com/news/whi-holdings-cancels-ipo-after-cyberattack/), [Al Jazeera](https://www.aljazeera.com/economy/2026/12/7/japans-biggest-ipo-of-2026-suspended-after-cyberattack), [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-07/japan-s-biggest-ipo-of-year-shelved-because-of-data-leak)
