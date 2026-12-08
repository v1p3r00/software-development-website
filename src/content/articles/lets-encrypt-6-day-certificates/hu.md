---
title: "Hatnapos és IP-címre szóló tanúsítványokat indított a Let's Encrypt"
description: "A rövid életű tanúsítványok választható profilként érhetők el."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, TLS, nyílt forráskód]
date: 2026-01-20 12:45
---

A Let's Encrypt általánosan elérhetővé tette a hatnapos TLS-tanúsítványait és az IP-címekre szóló tanúsítványokat. A tanúsítványkiadó 2026. január 15-én jelentette be a változást, a Help Net Security január 20-án írt róla.

## Hat nap, vagyis 160 óra

A rövid élettartamú tanúsítványok 160 óráig, valamivel több mint hat napig érvényesek, áll Matthew McPherrin bejelentésében. McPherrin a Let's Encryptet működtető nonprofit szervezet, az Internet Security Research Group üzemeltetési mérnöke. Ilyen tanúsítványhoz az üzemeltetőnek a shortlived profilt kell kiválasztania egy olyan ACME-kliensben, amely támogatja a tanúsítványprofilokat.

A lehetőség önkéntes. McPherrin szerint a rövid élettartamú tanúsítványokat külön kell választani, és jelenleg nem tervezik, hogy alapértelmezéssé tegyék őket.

## Miért rövidebb az élettartam

A fő ok a visszavonás, amelyet a Let's Encrypt megbízhatatlannak tart. Ha egy tanúsítvány privát kulcsát ellopják, a böngészők egészen a lejáratig megbízhatnak benne, ami a szokásos tanúsítványoknál akár 90 nap is lehet. A hatnapos élettartam ezt az időablakot szűkíti. Cserébe gyakoribb ellenőrzés és megújítás kell, ami csak teljesen automatizált megújítással működik.

## Tanúsítvány IP-címre

Ugyanez a frissítés általánosan elérhetővé tette az IP-címekre szóló tanúsítványokat is. Ezek egy szolgáltatást az IPv4- vagy IPv6-címe alapján hitelesítenek domainnév helyett. Ezeknek kötelezően a rövid élettartamú profilt kell használniuk, mert az IP-címek gyakrabban cserélnek gazdát, mint a domainnevek.

## A tágabb irány

A Let's Encrypt azt is tervezi, hogy a következő néhány évben a szokásos tanúsítványai alapértelmezett élettartamát 90 napról 45 napra csökkenti. Más kiadók is kínálnak rövid élettartamot. A Google Trust Services az ACME-n keresztül kért egyedi érvényességi időket támogat, például 6, 12 vagy 33 napot.

Scott Helme biztonsági kutató azt írta, hogy hetek óta hatnapos tanúsítványokat használ, felváltva a Let's Encrypttől és a Google Trust Servicestől. Helme szerint ha a megújítás automatikus, az érvényességi idő valójában már nem számít.
Erről írt még: https://letsencrypt.org/2026/01/15/6day-and-ip-general-availability

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/01/20/lets-encrypt-6-day-tls-certificates/), 2026. január 20.
