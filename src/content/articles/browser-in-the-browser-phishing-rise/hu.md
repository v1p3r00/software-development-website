---
title: "Terjed a böngészőn belüli böngészős adathalászat"
description: "A támadók egy valódi oldalon belül hamisítanak bejelentkező ablakot."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, adathalászat]
date: 2026-01-13 14:45
---

Egyre gyakoribbak a böngésző a böngészőben (browser-in-the-browser, BitB) technikát használó adathalász támadások, írta a Help Net Security 2026. január 13-án a Trellix, a Push Security és a Silent Push kutatásai alapján. A támadók többek között Facebook-, Microsoft- és Steam-fiókok belépési adatait lopják így.

## Hogyan működik a trükk

A BitB támadás HTML, CSS és JavaScript segítségével hamis bejelentkezési ablakot rajzol egy valódi weboldalon belül. Az áldozat szemében normál böngészőablaknak tűnik, hihető címsorral, amely a valódi szolgáltatás bejelentkezési címét mutatja, még akkor is, ha az adathalász oldal egy egészen más domainen van. Amit az áldozat begépel, a támadókhoz kerül.

Az áldozatokat gyakran előbb egy hamis CAPTCHA oldalra irányítják, ami segít elkerülni az automatikus szkennereket. Maguk az adathalász oldalak gyakran legális felhőtárhelyeken futnak.

## Jelenlegi kampányok

A Trellix egy Facebook-kampányt írt le, amely hamis fiókfelfüggesztési, teendőt kérő és jogosulatlan bejelentkezésről szóló értesítéseket, valamint hamis jogi közleményeket használ. A Push Security egy Microsoft-témájú oldalt dokumentált, amely egy dokumentum megtekintéséhez kér bejelentkezést. A Silent Push Steam-témájú oldalakat látott, amelyek YouTube-videókban hirdetett ingyenes játékbeli tárgyakkal csalogatják a játékosokat.

## Adathalász készletek is tudják

A technikát azért egyre könnyebb használni, mert adathalász készletek is kínálják. A Sneaky2FA készlet BitB funkciót kapott, a Raccoon0365 üzemeltetői pedig a szolgáltatásuk átalakításakor egy BITB mini-panelt jelentettek be. A Silent Push kutatói szerint jelek utalnak arra, hogy a Sneaky2FA BitB-re váltása nem egyedi eset.

## Hogyan ismerhető fel

- Ha egy bejelentkezési ablak nem hívja elő a jelszókezelőt, érdemes gyanakodni.
- Próbáljuk kihúzni az ablakot a böngészőn kívülre, vagy kis méretre tenni. Egy oldalon belül rajzolt hamis ablak nem tud kilépni onnan.
- Ahol lehet, kapcsoljuk be a kétlépcsős azonosítást.

Az adathalászatnak ellenálló bejelentkezési módszerek, például a passkey és a WebAuthn, gyengítik a BitB támadásokat, mert a valódi weboldal domainjéhez kötődnek, bár a Help Net Security szerint ezek sem jelentenek teljes megoldást.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/01/13/browser-in-the-browser-bitb-phishing/), 2026. január 13.
