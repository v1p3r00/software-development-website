---
title: "Kínai állami hackerek egy Cisco nulladik napi hibát használnak ki"
description: "A kutatók több száz sebezhető ügyfelet találtak."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, sérülékenységek, APT]
date: 2025-12-19 22:15
---

A Cisco több száz ügyfele ki van téve egy hackerkampánynak, amelyet a Cisco kínai állami hátterű támadóknak tulajdonít, derül ki internetes letapogatást végző szervezetek adataiból. A TechCrunch 2025. december 19-én számolt be arról, hogy a támadók a CVE-2025-20393 jelű nulladik napi sebezhetőséget használják ki, amelyre még nincs javítás.

## Mi érintett?

A Cisco tájékoztatója szerint a hiba több termék szoftverében van, köztük a Cisco Secure Email Gateway és a Secure Email and Web Manager termékekben. A rendszerek csak akkor sebezhetők, ha elérhetők az internetről, és be van kapcsolva a "spam quarantine" funkció. Egyik sem alapértelmezett beállítás.

A Cisco december 17-én, szerdán hozta nyilvánosságra a kampányt. A cég Talos nevű fenyegetéselemző egysége szerint a támadások legalább 2025 november vége óta tartanak.

## Hány rendszer?

A Cisco nem közölte, hány ügyfelét törték fel, vagy hány lehet sebezhető. Piotr Kijewski, a Shadowserver Foundation vezérigazgatója szerint az érintettek száma inkább százas nagyságrendű, mint ezres vagy tízezres. Kijewski szerint széles körű aktivitást nem láttak, valószínűleg azért, mert a támadások célzottak. India, Thaiföld és az USA együtt néhány tucat érintett rendszert adott. A Censys 220 internetről elérhető Cisco e-mail átjárót látott.

## Nincs javítás

Javítás még nincs. A már feltört rendszereknél a Cisco az eszközök újratelepítését javasolja, szerinte ez az egyetlen járható út a támadók által telepített, tartós hozzáférést biztosító mechanizmus eltávolítására.

Forrás: [TechCrunch](https://techcrunch.com/2025/12/19/hundreds-of-cisco-customers-are-vulnerable-to-new-chinese-hacking-campaign-researchers-say/), 2025. december 19.
