---
title: "Új rekord az SHA-512 elleni ütközéses támadásoknál: 80 lépésből 38-ig jutottak, a teljes függvény ép"
description: "A Csinghua Egyetem két kutatója valódi ütközéseket talált az SHA-512 rövidített változataiban. A gyakorlatban használt változatot ez nem érinti."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Zárnyitó szerszámok készlete"
coverCredit: "Fotó: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-hírek, security, cryptography]
date: 2026-12-28 07:33
image: /articles/sha-512-collision-attacks/share-hu.jpg
---

Sitong Yuan és Hongbo Yu, a pekingi Csinghua Egyetem kutatói gyakorlatban is előállítható ütközéseket találtak az SHA-512 37 és 38 lépésre rövidített változataiban. A teljes függvény 80 lépésből áll, és azt nem törték fel. A tanulmány New Collision Attacks on SHA-512 címmel, 2026/3595-ös számmal jelent meg ebben a hónapban az IACR ePrint szerverén.

Az eddigi gyakorlati rekord 36 lépés volt. A szerzők mindkét új eredményhez konkrét üzenetpárokat mutattak, amelyekből ugyanaz a hash jön ki.

## Mi az az ütközés

A hash-függvény bármilyen fájlból vagy üzenetből rövid ujjlenyomatot készít. Az SHA-512 ujjlenyomata 512 bites. Letöltések ellenőrzésére, dokumentumok és tanúsítványok aláírására és sok biztonsági protokollban használják.

Ütközésnél két különböző bemenetnek azonos az ujjlenyomata. Ha valaki a teljes függvényhez tudna ilyen párokat gyártani, aláírathatna egy dokumentumot, majd kicserélhetné egy másikra.

A kriptográfusok úgy vizsgálják a hash-függvényeket, hogy kevesebb lépéses változatokat támadnak. A leghosszabb még támadható változat és a teljes függvény közötti távolság mutatja, mekkora a biztonsági tartalék.

## Az eredmények számokban

- 37 lépés: körülbelül 2^52,39 számítás és 99,29 MiB memória. A korábbi támadás csak papíron létezett, és 2^75,2 számítást igényelt.
- 38 lépés: körülbelül 2^53,58 számítás és 7,06 GiB memória. A korábbi elméleti érték 2^99 volt.
- 39 lépés: körülbelül 2^93,01 számítás a korábbi nagyjából 2^101 helyett. Ez továbbra is elméleti, mert ennyi munkát senki sem tud elvégezni.

Egy számítás itt a függvény magjának egyszeri lefuttatását jelenti. A 38 lépéshez nagyjából 13 billiárd futtatás kell, ami sok, de elegendő géppel megoldható. A 39 lépéshez ennek körülbelül 700 milliárdszorosa.

A 39 lépéses módszert a szerzők egy könnyebb változaton próbálták ki. Ennél a támadó maga választhatja meg a kezdőértékeket, amit a valódi használat nem enged meg.

## Biztonságos-e még az SHA-512

A mai ismeretek szerint igen. Az új támadás 80 lépésből 38-ig jut, a függvény több mint fele tehát érintetlen. A 38 és a 39 lépés közötti ugrás azt is mutatja, milyen drága lehet minden további lépés.

A rövidített változatok eredményeit nem lehet egyszerűen kiterjeszteni a teljesre. Korai jelzésnek viszont jók, mert látszik belőlük, merre és milyen gyorsan halad a kutatás.

A régebbi függvényeknél más a helyzet. A teljes MD5-höz és SHA-1-hez léteznek valódi ütközések, aláíráshoz egyiket sem szabad használni.

## Mennyire biztos az információ

A tanulmány előzetes közlés, vagyis a hivatalos szakmai bírálat előtt jelent meg. Magát a tanulmányt a cikk írásakor nem tudtuk megnyitni. A számok két közzétett összefoglalóból származnak, amelyek megegyeznek egymással. A nyilvános üzenetpárokat könnyű ellenőrizni, ezért a gyakorlati eredmények hibája hamar kiderülne.

## Mit jelent ez a vállalkozásodnak

Emiatt a tanulmány miatt nem kell lecserélned az SHA-512-t vagy az SHA-256-ot. A velük készült tanúsítványok, aláírt frissítések és fájlellenőrzések érvényesek maradnak.

Arra viszont jó alkalom, hogy megkeresd a régebbi függvényeket. Nézd át a kódodat, a mentési szkripteket és a partnerkapcsolatokat, hol fordul elő MD5 vagy SHA-1. Cseréld le őket mindenhol, ahol szándékos módosítás ellen kellene védeniük.

A jelszó külön téma. A sima SHA-512 hash rossz megoldás a tárolására, mert túl gyorsan számolható, és ez a találgató támadónak kedvez. Használj jelszavakhoz tervezett függvényt, például Argon2-t vagy bcryptet.

Források: [IACR ePrint 2026/3595](https://eprint.iacr.org/2026/3595), [MLQ.ai](https://mlq.ai/news/tsinghua-researchers-achieve-first-practical-37-and-38-step-collision-attacks-on-sha-512/), [Newzino](https://newzino.com/story/new-collision-attacks-on-sha-512-37-and-38-step-practical-collisions-2c0b33)
