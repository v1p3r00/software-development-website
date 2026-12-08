---
title: "Kitiltja a Samsung a netkapcsolatot idegenekkel megosztó tévés alkalmazásokat"
description: "A lépés a lakossági proxyhálózatokról szóló kutatásokat követi."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Térfigyelő kamera egy oszlopon"
coverCredit: "Fotó: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-hírek, biztonság, adatvédelem, hálózat]
date: 2026-08-03 15:15
---

A Samsung kitiltja azokat az okostévé-alkalmazásokat, amelyek idegenekkel osztják meg a háztartás internetkapcsolatát. A cég 2026. augusztus 3-án közölte a TechCrunch-csal, hogy az ilyen funkciót tartalmazó új alkalmazásokat már nem lehet regisztrálni a Smart TV platformján, a meglévőket pedig igyekszik megtalálni és eltávolítani. A lépés a norvég Mnemonic biztonsági cég aznap közzétett kutatását követte.

## Mit mondott a Samsung

A Samsung szóvivője e-mailben azt írta a TechCrunchnak, hogy a cég már korlátozta az ilyen proxyfunkciót tartalmazó új alkalmazások regisztrálását. A vállalat szerint szigorú, az egész platformra érvényes fejlesztői szabályokat is bevezet, amelyek kifejezetten tiltják a lakossági proxy SDK-kat. A Samsung nem mondta meg, mikorra tűnik el minden ilyen alkalmazás, és konkrét appokat vagy fejlesztőkészleteket sem nevezett meg.

## Hogyan lesz a tévéből proxy

A lakossági proxyhálózatok hétköznapi otthoni internetkapcsolatokhoz adnak el hozzáférést. Az ügyfelek ezeken keresztül vezetik a forgalmukat, így az úgy néz ki, mintha egy átlagos háztartásból jönne. Az alkalmazások készítői pénzt kapnak azért, hogy beépítsék a proxykódot, az úgynevezett SDK-t.

Harrison Sand, a Mnemonic támadó biztonsági tanácsadója, rootolt egy Samsung tévét, hogy megvizsgálja a hálózati forgalmát. A kutatás szerint a kód a tévét állandóan működő kilépési ponttá teheti, akkor is, ha az alkalmazás be van zárva. Addig alszik, amíg a felhasználó el nem fogad egy hozzájárulási képernyőt, utána pedig az alkalmazás törléséig fut. Az egyik példa egy Pac-Man játék volt, amelyet a Samsung a „Szerkesztő választása” kategóriában ajánlott. Ebben a Bright Data proxykódja volt. Az izraeli cég proxyhálózatokat üzemeltet, és összegyűjtött adatkészleteket árul. Sand megfigyelései szerint a forgalom nagy része LinkedIn-profilok és mesterségesintelligencia-tanításhoz használt adatok tömeges letöltésére utalt.

## Miért kockázatos

A proxyforgalom hétköznapi otthoni forgalomnak látszik, és általában titkosított, ezért nehéz kiszűrni. Sok ilyen alkalmazás csak üres héj, amely a tartalmát egy szerverről tölti be, így amit a Samsung ellenőrzött, nem feltétlenül az fut később. Sand szerint egy egyszerű kódmódosítás egy webszerveren több száz millió tévét állíthatna egy potenciálisan kártékony botnet szolgálatába.

A lakossági proxyk önmagukban nem illegálisak, és a cenzúra megkerülésében is segíthetnek. Biztonsági cégek ugyanakkor hackertámadásokhoz és adatszivárgásokhoz kötötték őket.

## A Bright Data és az LG

Yanay Sela, a Bright Data marketingvezetője szerint a cég a legmagasabb megfelelőségi, biztonsági és etikai követelményeket tartja be, és ellenőrzi az ügyfelei személyazonosságát. Arról nem beszélt, hány ügyfelet függesztettek fel, csak annyit mondott, hogy ez kis hányad.

A Samsung a második nagy tévégyártó, amely lépett. Az LG 2026 júliusában jelentette be, hogy kitiltja az ilyen alkalmazásokat, miután közölte, hogy az áruházában lévő appok mintegy 42 százaléka proxyhálózatokba kapcsolta be a tévéket. Ugyanez a kód telefonos alkalmazásokban, digitális képkeretekben és androidos médialejátszókban is felbukkan.

Erről írt még a [TechSpot](https://www.techspot.com/news/113342-samsung-removing-smart-tv-apps-secretly-turn-users.html).

Forrás: [TechCrunch](https://techcrunch.com/2026/08/03/samsung-bans-smart-tv-apps-that-share-users-internet-connections-with-strangers/), 2026. augusztus 3.
