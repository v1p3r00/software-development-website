---
title: "Új vizsgálati protokollt hoz az Rspamd 4.0, frissítés előtt migrálni kell"
description: "A spamszűrő memóriahasználata is csökken."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt forráskód, e-mail]
date: 2026-03-31 13:15
---

Megjelent az Rspamd 4.0.0, a nyílt forrású levélszemétszűrő rendszer új főverziója. Új vizsgálati protokollt, memóriát spóroló beépített Fasttext-motort, gazdagabb fuzzy hash-eket és natív HTTPS-t hoz, de több olyan, korábbi beállításokat megtörő változást is, amelyeket a rendszergazdáknak a frissítés előtt kezelniük kell. A Help Net Security 2026. március 31-én számolt be a kiadásról.

## Új vizsgálati protokoll

Az új `/checkv3` végpont a régi protokoll HTTP-fejléceit JSON vagy msgpack formátumú strukturált metaadatokra cseréli. A kérések `multipart/form-data`, a válaszok `multipart/mixed` formátumot használnak. A protokoll részenkénti zstd tömörítést, az átírt üzenetek számára opcionális törzsrészt és másolás nélküli kimenetet támogat. Az `rspamc --protocol-v3` vagy az `rspamc --msgpack` kapcsolóval engedélyezhető. A régi protokoll továbbra is elérhető.

## Kevesebb memória a Fasttextnek

Az Rspamd már nem függ a külső libfasttext könyvtártól. Egy beépített, mmap-alapú réteg a nyelvi modellt olyan megosztott memóriába tölti, amelyet minden munkafolyamat használ. A projekt becslése szerint ez sok munkafolyamatos telepítéseknél a modell méretétől függően 500 MB és 7 GB közötti RAM-ot takarít meg. A meglévő `.bin` és `.ftz` modellek továbbra is működnek.

## Jobb adathalászat-észlelés

Egyetlen fuzzy hash mostantól legfeljebb nyolc jelzőt hordozhat. Az új `HTML_FUZZY_PHISHING` szimbólum akkor jelez, ha egy HTML-sablon egyezik egy ismert adathalász sablonnal, de a benne lévő domainek eltérnek. Ez gyakori trükk az adathalász kampányokban. A fuzzy protokoll a 12-es epochra lép, és visszafelé kompatibilis marad.

## További újdonságok

- A munkafolyamatok közvetlenül, fordított proxy nélkül is kiszolgálhatnak HTTPS-t. Az SSL-t a bind socket beállításaiból ismeri fel.
- A konfigurációs fájlok Jinja2-stílusú sablonokat használhatnak, amelyeket a Lupa motor dolgoz fel az értelmezés előtt. Az `RSPAMD_` előtagú környezeti változók egy `env` táblában érhetők el, az ellenőrzők pedig érvénytelen bemenetnél leállítják az indulást.
- Minden vizsgálati feladat UUID v7 azonosítót kap, amely a `Log-Tag` fejléchez és ClickHouse oszlopokhoz kapcsolódik.
- A bayesi osztályozó többosztályos tanulást támogat, és a webes felület is frissült ehhez.

## Megtörő változások

- A Redisen futó, szilánkolt Bayes a Jump Hash helyett Ring Hasht használ. Migráció nélkül a felhasználónkénti adatok rossz szilánkokra kerülnek, ezért a frissítés előtt le kell futtatni az `rspamadm statistics_dump migrate` parancsot. Az egyszerveres telepítéseket ez nem érinti.
- Megszűnt a munkafolyamatok `ssl = true` beállítása. Helyette az `ssl` utótag kerül a bind sorba.
- A proxy upstreamek alapból token bucket terheléselosztást használnak round-robin helyett.
- A SenderScore RBL-ek alapból ki vannak kapcsolva, mert mostantól MyValidity-fiókot igényelnek.
- A csomagkészítőknek el kell hagyniuk az `ENABLE_FASTTEXT` fordítási beállítást és a libfasttext függőséget.

## Biztonsági javítások

A kiadás javítja a PDF-értelmezés kijátszási lehetőségeit, az RFC-hez igazítja a hibás DKIM-kulcsok kezelését, megszüntet egy memóriaszivárgást az RSA-aláírásban és egy SHA-1 szabálymegkerülést RHEL és CentOS 10 rendszereken, valamint use-after-free hibákat és egy CPU-terhelő végtelen ciklust javít a fuzzy komponensekben.

Az Rspamd ingyenesen elérhető a [GitHubon](https://github.com/rspamd/rspamd).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/rspamd-4-0-0-released/), 2026. március 31.
