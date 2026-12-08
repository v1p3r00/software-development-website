---
title: "A javított FortiGate tűzfalak is sebezhetők lehetnek a CVE-2025-59718-cal"
description: "A megkerülés a javítottnak jelölt kiadásokban is megmaradhat."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, sérülékenységek]
date: 2026-01-21 22:15
---

A Help Net Security 2026. január 21-i beszámolója szerint olyan FortiGate tűzfalakat is feltörnek, amelyek már megkapták egy kritikus hitelesítésmegkerülési hiba javítását. Rendszergazdák és az Arctic Wolf biztonsági cég arról számolt be, hogy a támadók a FortiCloud egyszeri bejelentkezésén (SSO) keresztül lépnek be, és új rendszergazdai fiókokat hoznak létre teljesen frissített eszközökön.

## Az eredeti hiba

A CVE-2025-59718 a FortiCloud SSO hitelesítésmegkerülési hibája, amelyet 2025 decemberében ki is használtak a támadók. A Fortinet a FortiOS 7.6.4-es és újabb, 7.4.9-es és újabb, 7.2.12-es és újabb, valamint 7.0.18-as és újabb verzióiban javította.

## Rendszergazdák jelzései

Egy rendszergazda a Redditen azt írta, hogy egy 7.4.9-es, tehát már javított verziót futtató FortiGate-en rosszindulatú SSO-bejelentkezés történt, majd új helyi admin fiók jött létre. Két másik felhasználó azt válaszolta, hogy ugyanezt látták a saját eszközeiken.

## Amit az Arctic Wolf látott

Az Arctic Wolf szerint 2026. január 15-től automatizált tevékenység új hulláma érintett teljesen frissített eszközöket. A minta egységes volt:

- SSO-bejelentkezés a cloud-init@mail.io fiókkal, a DigitalOcean, a hongkongi Kaopu Cloud és a Cloudflare IP-címeiről
- a teljes eszközkonfiguráció exportálása a webes felületen
- további admin fiókok létrehozása például secadmin, itadmin, support, backup, remoteadmin vagy audit néven

Az Arctic Wolf közölte, hogy nem sikerült megerősítenie, hogyan jutottak be először a támadók.

## Mit érdemes tenni

Az ajánlott lépések: le kell tiltani a felügyeleti felületek elérését az internetről, vagy local-in szabállyal megbízható IP-címekre kell korlátozni, és ki kell kapcsolni a FortiCloud SSO-t, ahol nincs rá szükség. Ahol a feltörés jeleit látják, ott egy ismerten tiszta konfigurációt kell visszaállítani, és le kell cserélni a hitelesítő adatokat, köztük a tűzfal által tárolt vagy használt LDAP- és Active Directory-fiókokét.

Mivel a támadók a teljes konfigurációt exportálták, az abban szereplő titkokat kiszivárgottnak kell tekinteni.
Erről írt még: https://arcticwolf.com/resources/blog/arctic-wolf-observes-malicious-configuration-changes-fortinet-fortigate-devices-via-sso-accounts/

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/01/21/patched-fortigate-compromised-via-cve-2025-59718/), 2026. január 21.
