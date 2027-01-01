---
title: "Google brings post-quantum connection security to Android 12 and newer in January"
description: "Supported phones will prefer a hybrid key exchange that protects traffic against future quantum computers. Users do nothing, app developers have homework."
cover: "/images/library/lib-co-google-hq/cover.webp"
coverAlt: "Google headquarters in Mountain View, California"
coverCredit: "Photo: Asoundd / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Googleplex_HQ_(cropped).jpg"
tags: [it-news, security, gadgets]
date: 2027-01-01 07:33
image: /articles/android-post-quantum-tls/share.jpg
---

Google is making secure internet connections on Android resistant to future quantum computers. The change is rolling out to supported devices with Android 12 or newer through January 2027, the company announced at the end of December 2026. Users do not need to change any setting.

The update concerns TLS, the technology behind the padlock in a browser. Apps use it too when they talk to a bank, a shop or a messaging server.

## What changes on the phone

When a phone opens a secure connection, it first agrees on a secret key with the server. Android will now prefer a hybrid method called X25519MLKEM768 for TLS 1.3. It combines two parts:

- X25519, the classical method in wide use
- ML-KEM-768, a post-quantum algorithm standardized by the US institute NIST

The advantage of the combination is simple. An attacker would have to break both parts to get the key.

The server has to support the new method as well. If it does not, Android falls back to a classical one. The order changes here too: the phone will try P-384 first, then X25519 and finally P-256.

## Why Google is doing it now

The main concern is an attack known as "harvest now, decrypt later." Someone records encrypted traffic today and stores it until a computer exists that can open it. Messages, medical data and business secrets can still be valuable in ten years.

Pressure has also grown because of recent mathematical discoveries by American AI labs. On December 30, 2026, US agencies named several older or smaller public-key algorithms that should be replaced. P-256 is among those that need a faster transition.

## Certificates come next

Key exchange is only half of the job. A phone must also verify that it is talking to the real server, and certificates do that. Google plans several steps:

- Android will phase out trust in public certificate authorities whose root or intermediate certificates use ECDSA P-256. This follows Chrome, which starts on March 15, 2027.
- According to 9to5Google, the websites' own P-256 certificates, called leaf certificates, remain accepted.
- Support for private ML-DSA trust anchors, useful for company networks, is planned for early 2027.
- A post-quantum trust store based on Merkle Tree Certificates should follow later in 2027. This format aims to keep certificates compact even with large post-quantum signatures.

## What app developers should check

An app that uses Android's default network settings has the easiest path. Google recommends these checks:

- Confirm that servers, load balancers and the CDN accept TLS 1.3 and can handle a first message split across several packets.
- Make sure certificate chains do not depend on a P-256 certificate authority.
- Avoid fixed certificate pinning that would block a change of authority.
- Replace very old libraries, including OkHttp versions below 3.12.
- Enroll a test device in the public beta of Google system services and test the change in January.

Custom connection code deserves special attention, because it may ignore the new defaults.

## What it means for you

If you have a phone with Android 12 or newer, install the updates it offers and keep your apps current. There is no switch to look for, and you will probably not notice any difference.

Google speaks of supported devices, so not every model is guaranteed to get the change. The published reports do not include a list. A phone with Android 11 or older is left out of this rollout.

If an app stops connecting in January, update it first. If that does not help, report it to the developer. Do not install a modified version from an unknown site.

For companies with their own app, it makes sense to test now. Ask the developer who looks after the server and certificates, and when the last check of the connection took place. A failed login after an update costs more than an hour of testing.

Source: [The Hacker News](https://thehackernews.com/2026/12/google-rolls-out-post-quantum-tls.html), [9to5Google](https://9to5google.com/2026/12/30/android-quantum-era-security-updates/)
