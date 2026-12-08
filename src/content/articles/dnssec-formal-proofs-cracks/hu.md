---
title: "Régóta meglévő réseket találtak formális bizonyításokkal a DNSSEC-ben"
description: "Egy érvényes aláírás nem mindig jelent megbízható választ."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Térfigyelő kamerák egy tető szélén"
coverCredit: "Fotó: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-hírek, biztonság, kutatás, DNS]
date: 2025-12-23 08:45
---

A DNSSEC formális elemzése olyan gyengeségeket talált, amelyek nem programhibákból, hanem magának a protokollnak a szabályaiból fakadnak. A Help Net Security 2025. december 23-án számolt be a Palo Alto Networks, a Purdue Egyetem, a Kaliforniai Egyetem (Irvine) és a Texasi Egyetem (Dallas) kutatásáról.

## A DNSSEC matematikai modellje

A DNSSEC kriptográfiai aláírásokkal egészíti ki a DNS-t, hogy a feloldók ellenőrizhessék a válaszok hitelességét. A csapat egyedi hibák keresése helyett DNSSECVerif néven matematikai modellt épített a protokollról, a kriptográfiai protokollok elemzésénél szokásos formális ellenőrzési módszerekkel. A modell lefedi a feloldókat, a mérvadó szervereket, a gyorsítótárakat és a párhuzamos lekérdezéseket.

## A fő hiba

A legnagyobb gond az olyan zónákban jelentkezik, amelyek keverik az NSEC-et és az NSEC3-at, a két mechanizmust, amellyel a DNSSEC igazolja, hogy egy név nem létezik. A szabványok ezt nem tiltják. Ilyenkor a feloldó elfogadhat egy hitelesnek tűnő NSEC3-bizonyítékot, miközben figyelmen kívül hagy egy neki ellentmondó NSEC-rekordot. A BIND, az Unbound, a PowerDNS, a Knot és a Technitium is eltárolta a félrevezető rekordokat. Azonnal egyik sem adott rossz választ, de a szennyezett gyorsítótár később szolgáltatásmegtagadáshoz vezethet.

## Mérés az interneten

A kutatók több mint 2,2 millió nyílt feloldót vizsgáltak. Sokan elfogadták mindkét választípust, és ezek a lekérdezések sokkal több SERVFAIL hibát és időtúllépést okoztak, ami erőforrást fogyaszt és felerősítheti a támadásokat.

A szerzők szerint kerülni kell a vegyes NSEC és NSEC3 telepítéseket, a szabványalkotóknak pedig érvénytelennek kellene minősíteniük ezt a beállítást.

Erről írt még: https://arxiv.org/pdf/2512.11431

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2025/12/23/dnssec-validation-risks-research/), 2025. december 23.
