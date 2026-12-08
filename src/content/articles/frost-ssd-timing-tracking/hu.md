---
title: "Az SSD időzítéséből következtethetnek a weboldalak a felhasználó tevékenységére"
description: "A FROST nevű módszer a böngésző OPFS-tárolóján át méri az SSD válaszidejét."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Térfigyelő kamerák egy tető szélén"
coverCredit: "Fotó: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-hírek, biztonság, adatvédelem, web]
date: 2026-05-29 14:15
---

A Grazi Műszaki Egyetem kutatói megmutatták, hogy egy weboldal az SSD időzítésének mérésével kitalálhatja, mit csinál még a látogató a számítógépén. A Help Net Security 2026. május 29-én számolt be a FROST nevű technikáról, amelynek neve a „Fingerprinting Remotely using OPFS-based SSD Timing” rövidítése.

## Hogyan működik a támadás

A FROST oldalcsatornás támadás. Nem olvas fájlokat. Ehelyett az SSD-n fellépő versengés okozta apró időzítési különbségeket méri, amelyek akkor jelentkeznek, amikor több program egyszerre használja ugyanazt a meghajtót. Ha egy másik alkalmazás vagy weboldal éppen sokat ír és olvas, a támadó saját lemezműveletei felismerhető mintázat szerint lassulnak le.

A támadás JavaScriptként fut a böngészőben. Az Origin Private File System (OPFS) funkciót használja, amely minden weboldalnak saját, gyors helyi tárhelyet ad. Elég meglátogatni egy oldalt, amelyen a támadó kód fut. Nincs szükség kártevőre, böngészőbővítményre, külön engedélyre vagy telepítésre.

## Mit árulhat el

A tanulmányban a TU Graz kutatói, Hannes Weissteiner, Tobias Weiser, Roland Czerny, Sudheendra Raghav Neela, Fabian Rauscher és Daniel Gruss, valamint a Liebherr-Transportation Systems részéről Jonas Juffinger konkrét eredményeket közölnek. Az 50 legnépszerűbb weboldallal végzett zárt tesztben a FROST 88,95 százalékos F1-pontszámmal azonosította, melyik oldal volt nyitva egy másik böngészőben. Tíz előre telepített macOS-alkalmazást 95,83 százalékos F1-pontszámmal ismert fel. Egy-egy mérés 10 másodpercig tartott.

A kutatók az SSD-versengésen keresztül rejtett csatornát is építettek, amelyen két program közvetlen kapcsolat nélkül cserélhet adatot. Ez Linuxon nagyjából 662, macOS-en legfeljebb 892 bit/s sebességet ért el. A tesztekben a támadó oldal Chrome-ban futott, és a Safariban zajló tevékenységet is képes volt észlelni.

## Korlátok

A támadásnak egyértelmű korlátai vannak. Csak ugyanazon az SSD-n zajló tevékenységet látja, nem ad közvetlen hozzáférést a fájlokhoz, és nem töri át a böngésző homokozóját. A hosszabb mérésekhez nagy OPFS-fájl kell, amelyet a felhasználó észrevehet az oldal által használt tárhelyben. A Chrome és a Safari a lemezterület 60 százalékáig engedi az OPFS-fájlokat, a Firefox legfeljebb 10 százalékig vagy oldalanként 10 GB-ig.

## Hogyan reagáltak a böngészőgyártók

A csapat jelentette a FROST-ot a Google-nek, a Mozillának és az Apple-nek. A Chromium projekt az ujjlenyomat-készítést nem tekinti biztonsági sebezhetőségnek. Az Apple hatókörön kívülinek nevezte, de később bevezethet ellenintézkedéseket, a Mozilla pedig a cikk megjelenéséig ellenintézkedés nélkül nyugtázta a bejelentést.

A tanulmány több védekezési módot javasol: az OPFS-tárhely korlátozását a tartós tárolási engedéllyel nem rendelkező oldalaknál, a nagy írások követését és a felhasználók figyelmeztetését, a nagy felbontású időzítők korlátozását OPFS használatakor, vagy kifejezett engedély megkövetelését az OPFS-hez, ami viszont rontaná a használhatóságot. A szerzők szerint a web egyre bővülő hardverhozzáférése új biztonsági és adatvédelmi kihívásokat is hoz.

Erről írt még: [TU Graz tanulmány (PDF)](https://hannesweissteiner.com/pdfs/frost.pdf)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/05/29/website-tracking-ssd-activity-research/), 2026. május 29.
