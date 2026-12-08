---
title: "A Chrome 2027 márciusától nem bízik meg a P-256 tanúsítványkiadókban"
description: "Az érintett weboldalaknak 2027. március 15. előtt új tanúsítványt kell szerezniük."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [ai-hírek, titkosítás]
date: 2026-12-15 04:00
---

A Google Chrome 2027. március 15-től nem fogadja el azokat a tanúsítványkiadókat, amelyek kulcsa ECDSA P-256 algoritmust használ. Ezután azok, akik olyan oldalt látogatnak, amelynek TLS-tanúsítványa ilyen kiadóhoz vezet vissza, teljes oldalas figyelmeztetést látnak. A Google a biztonsági blogján jelentette be a változást, a kvantumbiztos titkosításra való gyorsabb átállás részeként.

## Mi változik

A P-256, más néven secp256r1, a web egyik legelterjedtebb elliptikus görbéje. Más elliptikus görbés és RSA-módszerekhez hasonlóan egy elég nagy kvantumszámítógép fel tudná törni. A Google szerint a Chrome több mint egy évtizede dolgozik a kvantumbiztos titkosításon, és most a megnövekedett sürgősség miatt gyorsítja az átállást. A bejegyzés nem nevez meg konkrét új felfedezést, de a bejelentés ugyanazon a héten jött, amikor az amerikai NSA azonnali átállást kért a nemzetbiztonsági rendszerek üzemeltetőitől.

A Google nem nevezte meg az érintett kiadókat. Közlése szerint minden érintett kulcsot használó tanúsítványkiadóval felvette a kapcsolatot.

## Mit kell tenniük az oldaltulajdonosoknak

A Google rövid ellenőrzőlistát ad:

- ellenőrizni kell, hogy az oldal tanúsítványláncában van-e olyan tanúsítvány, amelyet ECDSA P-256 kulcsú kiadó állított ki
- ha igen, 2027. március 15. előtt cseretanúsítványt kell szerezni egy olyan kiadótól, amely nem használ ilyen kulcsot, lehetőleg CNSA 1.0-nak megfelelőtől
- a szerver saját kulcsait is le kell cserélni az ECDSA P-256-ról
- be kell kapcsolni a hibrid, kvantumbiztos kulcscserét, az X25519MLKEM768-at, amely egy klasszikus módszert ötvöz az új ML-KEM szabvánnyal

A legtöbb oldalnál a tárhelyszolgáltató vagy a tanúsítványkiadó intézi a cserét, de az oldaltulajdonosoknak érdemes ellenőrizniük, nem pedig feltételezniük.

## A következő lépés

A kulcscsere lecserélése megvédi a forgalmat attól, hogy most rögzítsék és később visszafejtsék. A teljes átálláshoz a webnek kvantumbiztos hitelesítés is kell. A Google támogatni fogja a Merkle Tree Certificates nevű új tanúsítványformátumot, és jövő év elején a kiadókkal együtt elérhetővé akarja tenni. Az együttműködési tesztek már folynak, és a többi nagy böngésző többsége is bejelentette a támogatását.

## Miért fontos

A Chrome-ot a világ internetezőinek többsége használja, ezért a bizalmi döntései gyakorlatilag az egész web szabályait határozzák meg. A nagyjából három hónapos határidő a tanúsítványipar mércéjével rövid, és mutatja, mennyire megnőtt a kvantumbiztonság körüli sürgősség.

Forrás: [Google](https://blog.google/security/keeping-https-connections-safe-in-chrome/), 2026. december 3.
