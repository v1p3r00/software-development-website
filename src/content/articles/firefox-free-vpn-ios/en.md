---
title: "Firefox brings its free built-in VPN to iPhone and iPad with 5 GB a month and no account"
description: "Mozilla is rolling out the browser VPN on iOS. It covers browsing inside Firefox only, and WebKit rules force it to switch off several web features."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Classic IBM Model M mechanical keyboard"
coverCredit: "Photo: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-news, software, privacy]
date: 2026-12-10 07:12
---

Mozilla has started rolling out the free VPN built into its Firefox browser to iPhone and iPad users. The iOS version gives 5 GB of protected browsing per month and, unlike Firefox on desktop and Android, does not require a Mozilla account. 9to5Mac reported the rollout on 8 December. Access is arriving gradually for users in the countries where the service is supported.

## How the iOS version differs

The VPN covers browsing inside the Firefox app. It hides the user's IP address from the sites they visit, which Mozilla has pitched as most useful on public Wi-Fi. It does not route traffic from other apps on the phone. Full-device protection remains part of Mozilla's separate paid VPN subscription.

Firefox added the built-in VPN on desktop in March and on Android in July. At launch it was available in four countries with a 50 GB monthly allowance tied to a Mozilla account. Mozilla has since expanded it to dozens of countries and added a choice of server location. In November, Help Net Security reported that Mozilla had temporarily removed the 50 GB cap on desktop and Android until 31 January.

On iOS the arrangement is simpler but smaller. There is no sign-in, and the allowance is 5 GB a month. According to 9to5Mac, Mozilla plans to add an optional sign-in in the coming months that will unlock a higher data allowance. It has not said whether that will match the 50 GB available on the other platforms.

Mozilla has been open about the scope of the free service. When it presented the feature for mobile earlier this year, the company described it as "a limited amount of browser-level protection for free" and pointed users who want every app on the device covered to the paid Mozilla VPN. The iOS release keeps that split. The built-in VPN is a browser feature, while the paid product remains the full-device option.

## WebKit limits what Firefox can do

Firefox on iOS is built on Apple's WebKit engine, and that affects how the VPN works. While the VPN is switched on, Firefox disables several features:

- WebRTC, so video calls and screen sharing in the browser may not work.
- WebTransport, which some multiplayer games and live-updating sites use.
- DNS prefetching, so some pages may load a little more slowly.
- Cross-site passkey sign-in on affected sites.

Mozilla says it will keep its support documentation updated and that the limitations may change once "Apple addresses the underlying WebKit limitations." It did not give a timeline.

The iOS launch completes the rollout across Firefox's main platforms within a year. Mozilla's argument has been that users can trust it more than many free VPN apps because Firefox does not sell browsing data or insert ads into traffic, a point the company made when it first launched the feature.

## Why it matters for your business

For companies, the feature is mostly a policy question. Staff who use Firefox on company iPhones can now switch on a VPN with a single tap and no account, which changes the IP address that websites and internal services see. That can interfere with IP allow lists, geolocation checks and network monitoring, and it is separate from any corporate VPN or mobile device management profile. IT teams that manage iOS devices may want to check whether their policies cover browser-level VPNs. For small businesses without a corporate VPN, the free tier offers basic protection for browsing on hotel or café Wi-Fi, but the 5 GB cap and the disabled WebRTC make it unsuitable for video calls or heavy daily use.

Source: [9to5Mac](https://9to5mac.com/2026/12/08/firefox-expands-its-free-built-in-vpn-to-ios-no-account-required/), [Mozilla Support](https://support.mozilla.org/en-US/kb/mobile-ios-vpn), [Help Net Security](https://helpnetsecurity.com/2026/11/10/firefox-free-vpn-data)
