---
title: "Kutatók szerint a WhatsApp maces appja 198 adatot naplózhat egyetlen csevegésről"
description: "A Symbolic Software nem talált hibát az üzenetek titkosításában. A metaadatokat bírálja, de nem tudta igazolni, mennyi jut el ezekből a WhatsApphoz."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, security, privacy]
date: 2027-01-02 07:12
image: /articles/whatsapp-mac-metadata-study/share-hu.jpg
---

A WhatsApp maces alkalmazásában olyan kód van, amely az üzenetek elolvasása nélkül is részletes képet adhat arról, milyen kapcsolatban állsz valakivel. Ezt állítja a Symbolic Software elemzése. A párizsi kriptográfiai tanácsadó cég az app 27.1.19-es verzióját fejtette vissza, és 2026. december 30-án tette közzé az eredményt. Az egyik elemzési rekordban 198 mező tartozik egyetlen beszélgetéshez.

Az üzenetek tartalma védett marad. A szerzők azt írják, hogy nem találtak törést a WhatsApp végpontok közötti titkosításában. A kritikájuk a metaadatokról szól, vagyis arról, hogy ki, mikor és milyen gyakran írt.

## Mit rögzíthet az app

Az elemzés szerint a kód többek között ezeket kezeli:

- hány üzenetet küldtetek és olvastatok el egy csevegésben
- hányszor nyitottad meg a másik profilját, és szerepel-e a névjegyeid között
- mennyi idő alatt válaszolsz átlagosan
- elkezdtél-e gépelni, majd törölted-e a szöveget, maguk a szavak nélkül
- a hangüzenetek hangerejét, háttérzaját és szüneteit
- az egyszer megtekinthető tartalmakról készített képernyőképek kísérleteit
- hány zárolt csevegésed van, és milyen gyakran nyitod meg a mappájukat
- a nem fogadott, elutasított és létrejött hívásokat

A csevegések havonta változó, átalakított azonosítót kapnak. Hét különböző jelentésben lehet ugyanaz az azonosító, ezért elvben összekapcsolhatók. Azt a kutatók nem figyelték meg, hogy a WhatsApp ezt meg is teszi.

## Amit a vizsgálat nem bizonyít

A kutatók kitalált adatokkal futtatták az app kódjának részeit. Ebből kiderül, mi kerülne egy rekordba. Az viszont nem, hogy a WhatsApp szerverei ténylegesen mit kapnak meg, és a szerzők több eseménynél is jelzik, hogy ezt nem tudták ellenőrizni. Arra sem találtak bizonyítékot, hogy a gépen tárolt kapcsolati előzmények egyes sorait feltöltenék.

A Sulat hírportál egy másik fontos részletre is felhívja a figyelmet. A 198 mezős rekord egy kapcsolóhoz kötött, amely a kódban alapból ki van kapcsolva. Nem tudni, ki állíthatja át, és be van-e kapcsolva bárkinél. Az app menüiben nem szerepel.

A vizsgálat csak a maces appra terjed ki. Nem állítja, hogy az iPhone-os vagy az androidos változat ugyanígy működik. A Symbolic Software maga is árul biztonsági átvilágítást.

## Mit mond a WhatsApp

A Sulat nem talált nyilvános választ a WhatsApptól vagy a Metától az elemzésre. Mi sem találtunk.

Az adatvédelmi szabályzat leírja, hogy a WhatsApp adatokat gyűjt arról, hogyan lépsz kapcsolatba másokkal, beleértve az időpontot, a gyakoriságot és az időtartamot. A Sulat szerint a profilok megnyitása, a törölt piszkozat és a háttérzaj nem szerepel benne. A WhatsApp súgója azt is írja, hogy nem őrzik meg mindenkiről, ki kinek ír.

Az érthető tájékoztatás már korábban is gondot okozott a cégnek. Az ír adatvédelmi hatóság 2021-ben 225 millió eurós bírságot szabott ki rá amiatt, ahogyan az adatkezelését elmagyarázta.

## Mit jelent ez a vállalkozásodnak

Sok kisebb cég WhatsAppon beszél az ügyfeleivel, gyakran számítógépről. A titkosítás megvédi, amit írsz. Azt nem rejti el, hogy kapcsolatban állsz valakivel, és egy ügyvédnél, orvosnál vagy HR-osztálynál már ez is érzékeny adat lehet.

- **Kapcsold ki az olvasási visszaigazolást,** ha nincs rá szükséged. Az app ilyenkor nem méri, mennyi ideig maradtak olvasatlanul az üzenetek. Cserébe te sem látod másokét.
- **A zárolt csevegés nem rejt el semmit a WhatsApp elől.** Az ellen véd, aki a kezébe veszi a készülékedet.
- **Kérd le a fiókadataidat** a telefonos appban, a Beállítások, Fiók menüben. Ebből látod egy részét annak, amit a WhatsApp tárol.
- **Érzékeny kapcsolattartáshoz gondold meg a Signalt.** Saját közlése szerint csak azt a dátumot őrzi meg, amikor a fiók utoljára csatlakozott.
- **Ellenőrizd a biztonsági mentést.** Az iCloudon tárolt mentés végpontok közötti titkosítását kézzel kell bekapcsolni.

Forrás: [Symbolic Software](https://symbolic.software/blog/2026-12-30-whatsapp/), [Sulat](https://news.sulat.com/2026/12/31/whatsapp-metadata-logging/)
