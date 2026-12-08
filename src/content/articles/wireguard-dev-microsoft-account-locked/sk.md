---
title: "Vývojár WireGuardu nemôže vydať aktualizácie pre Windows, Microsoft mu zablokoval účet"
description: "Podľa neho bez upozornenia."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Súprava nástrojov na otváranie zámkov"
coverCredit: "Foto: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-správy, bezpečnosť, open source, Windows]
date: 2026-04-09 01:15
---

Tvorca open source VPN WireGuard Jason Donenfeld nemôže vydávať aktualizácie WireGuardu pre Windows, pretože Microsoft zablokoval vývojársky účet používaný na podpisovanie jeho ovládačov. TechCrunch o probléme informoval 8. apríla 2026.

## Zablokovaná aktualizácia

WireGuard je široko používaný VPN protokol, na ktorom stoja aj komerčné služby ako Mullvad, Proton VPN a Tailscale. Klient WireGuard vo Windows potrebuje ovládač jadra a ovládače musia byť podpísané cez program Windows Hardware Program od Microsoftu, inak ich Windows nenačíta.

Podľa vyjadrenia z projektu WireGuard zablokovaný účet znamená, že nemožno podpísať nové ovládače ani vydať aktualizácie WireGuard for Windows. Aktualizáciu plánovanú na stredu 8. apríla bolo treba zastaviť.

## Overenie bez účinku

Stránka Microsoftu, ktorú cituje TechCrunch, uvádza, že overovanie partnerov, ktorí ho nedokončili od apríla 2024, sa skončilo a účty bez nahraných dokumentov boli pozastavené. Podľa projektu WireGuard bolo overenie totožnosti dokončené a externá overovacia služba účet označila za overený, prístup však zostal pozastavený.

Podľa vyjadrenia z projektu Microsoft o tom neposlal vôbec žiadne upozornenie.

Tím výkonnej podpory Microsoftu potvrdil prijatie odvolania, uviedol však, že posúdenie môže trvať až 60 dní. Neskoro v stredu sa podľa projektu WireGuard podarilo s Microsoftom znova nadviazať kontakt a riešenie by mohlo prísť čoskoro. Microsoft sa pre TechCrunch hneď nevyjadril.

## Nie je to jediný prípad

WireGuard nie je ojedinelý prípad. Zablokovaný účet Microsoftu má aj projekt softvéru na šifrovanie diskov VeraCrypt (Mounir Idrassi). Podľa vyjadrenia z projektu VeraCrypt to môže zabrániť včasnej aktualizácii pred vypršaním certifikačnej autority, a niektorí používatelia VeraCrypt by potom nemuseli naštartovať systém. Poskytovateľ VPN Windscribe uviedol, že aj jeho účet v Partner Center bol zablokovaný, napriek ôsmim rokom overovania.

## Prečo na tom záleží

Windows načíta len ovládače jadra podpísané Microsoftom, čo Microsoftu dáva kontrolu nad tým, ktorý bezpečnostný a sieťový softvér môže vydávať aktualizácie. Keď automatizované overovanie bez upozornenia zablokuje malé open source projekty, používatelia rozšírených nástrojov môžu zostať bez opráv. Lehota 60 dní je pri bezpečnostnom softvéri dlhá.

Písali o tom aj: [TechCrunch o VeraCrypte](https://techcrunch.com/2026/04/08/veracrypt-encryption-software-windows-microsoft-lock-boot-issues/)

Zdroj: [TechCrunch](https://techcrunch.com/2026/04/08/wireguard-vpn-developer-cant-ship-software-updates-after-microsoft-locks-account/), 8. apríla 2026
