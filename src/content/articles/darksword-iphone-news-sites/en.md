---
title: "Nine news sites served iPhone exploit kits to visitors, security firm iVerify finds"
description: "The DarkSword kit steals messages, passwords and crypto wallet data from iPhones on older iOS 18 versions. iOS 26 and later were not targeted."
cover: "/images/library/lib-mobile-smartphones-2/cover.webp"
coverAlt: "Smartphones running different operating systems"
coverCredit: "Photo: Carlos Varela / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Various_smartphones_-_Android,_Blackberry,_Windows_Phone,_and_iOS.jpg"
tags: [it-news, security, apple]
date: 2026-12-24 07:42
image: /articles/darksword-iphone-news-sites/share.jpg
---

Nine news sites in six countries delivered attack code aimed at iPhones to their visitors, according to mobile security company iVerify. The sites are in the United Arab Emirates, Turkey, Argentina, Venezuela, Nigeria and Georgia. The attackers used two known exploit kits, DarkSword and Coruna, against phones that had not been updated.

## How the attack worked

Visitors did not have to download anything. The attackers added an invisible frame, one pixel in size, to the code of the news sites. It loaded a page that checked the phone's iOS version and chose what to send. People who used Chrome on an iPhone saw a prompt asking them to open the page in Safari.

The most persistent case was Khaleej Times in the UAE. All 37 JavaScript files on its content delivery network carried the hidden frame from November 28 to December 10. The other eight sites were first seen serving the kit between December 2 and 7. The homepage of SABIS, an international school network, was affected too.

By December 11, the code had been removed from all the checked sites except one news site. The reports do not say how many phones were infected.

## Which iPhones were at risk

- iOS 18.1.1, 18.4.0 to 18.6.2 and 18.7.0 to 18.7.2 were targeted by DarkSword.
- iOS 13.0 to 17.2.1 was directed to Coruna, but researchers saw only a decoy page there.
- iOS 26 and later, and all other versions, received nothing.

iVerify stresses that no new iOS vulnerability was used. An updated phone was therefore not a target.

## What the attackers take

DarkSword collects a lot in a short time. It looks for saved passwords in the keychain, SMS and iMessage conversations, WhatsApp and Telegram messages, email, notes, contacts, call history and location history. It also takes Safari data, Wi-Fi passwords, iCloud Drive files, hidden photos and data from crypto wallets.

iVerify attributes the campaign, with moderate confidence, to a mostly Chinese-speaking criminal network that is after money and whose members share one kit. This is the company's own assessment, and iVerify sells mobile protection.

## Part of a larger wave

In November, attackers compromised the Optimizely service, which many websites use for testing. That incident affected 188 websites, among them CNN and the BBC. Together with it, iVerify counts at least 19 affected news outlets. The company thinks the same tools were probably used, but has no proof that the same people were behind both.

Other researchers see similar activity. According to The Hacker News, Kaspersky described a separate campaign that takes over Instagram and Telegram accounts and targets wallets such as Coinbase and MetaMask. ESET found a fake app that goes after data from more than 150 crypto wallet apps.

iVerify summed up the method in one sentence: "Each step buys reach without a new vulnerability."

## What it means for you

Open Settings, General, Software Update on your iPhone and install the latest version. iVerify recommends iOS 26, or at least iOS 18.7.7 if your phone cannot run it. If you are at higher risk, for example because of your job, turn on Lockdown Mode as well.

If you visited one of the affected sites with an older version, update first. Traces of the attack can disappear within days, so a clean check later proves little. If a check does find something, change the passwords saved on the phone and move any cryptocurrency to a new wallet.

If you run a website, review the outside scripts it loads and remove those you no longer need. Compare the JavaScript files your visitors receive with the originals, and use a content security policy that limits which frames can load. Update your content management system and its plugins, and delete administrator accounts nobody recognizes.

Sources: [iVerify](https://www.iverify.com/blog/ios-exploit-kits-global-news-sites), [The Hacker News](https://thehackernews.com/2026/12/hackers-deploy-darksword-on-news-sites.html)
