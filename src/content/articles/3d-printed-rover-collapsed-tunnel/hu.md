---
title: "3D nyomtatott rover járt be egy beomlott alagutat egy 1914-es erődnél, Krakkó mellett"
description: "A Jenot nevű házi építésű lánctalpas egy Raspberry Pivel és 40 méter Ethernet-kábellel ment be a veszélyes járatba. Egy faág miatt majdnem bent maradt."
cover: "/images/library/lib-3dp-printer-2/cover.webp"
coverAlt: "Asztali 3D nyomtató egy könyvtári alkotóműhelyben"
coverCredit: "Fotó: John Abella / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Delaware_Libraries_Ultimaker_3D_Printer_Build-02.jpg"
tags: [it-hírek, 3d-printing, maker]
date: 2026-12-28 07:03
image: /articles/3d-printed-rover-collapsed-tunnel/share-hu.jpg
---

Egy CptYaszczur néven alkotó lengyel barkácsoló a fiával közösen 3D nyomtatott rovert épített, és beküldte egy részben beomlott alagútba Krakkó közelében. A Jenot névre keresztelt gép eljutott a járat végéig, és közben videót küldött. Kifelé jövet, nagyjából három méterre a kijárattól elakadt. A projektet december 27-én mutatta be a Hackaday.

https://youtu.be/5FAF1ir7-8M

## Embernek túl veszélyes

A helyszín a witkowicei üreg, a krakkói erődrendszer egyik 1914-ből származó melléképítménye. Két alagút van itt, körülbelül 10 méterre egymástól. Az egyik 6-7 méter után el van torlaszolva. A másiknak csak nagyjából 30 centiméteres a bejárata, de beljebb ép maradt, ezért ezt választották.

A készítő határozottan azt tanácsolja, hogy ilyen helyre senki ne menjen be. Egy kamerás, távirányított kis jármű sokkal biztonságosabb megoldás.

## Miből áll a rover

Az alap Dejan „Fully 3D Printed TANK” nevű fizetős terve a HowToMechatronicstól, átalakítva. A módosított burkolaton lyukrács van, erre lehet kiegészítőket szerelni. A projekt egyben jó indok volt egy 3D nyomtató megvételére is.

- Nyomtatási idő: összesen körülbelül 200 óra
- Lánctalp: 156 nyomtatott szem, oldalanként 78
- Hajtás: két 12 voltos motor, percenként nagyjából 56 fordulattal, az 500-as változat helyett
- Számítógép: Raspberry Pi 3B+
- Kamera: Creative Live! Cam 1080p webkamera
- Kapcsolat: 40 méteres Ethernet-kábel

A kábelen ment a videó és az irányítás is, és mentőkötélként is szolgált. A rögzítését tehermentesítették, és indulás előtt kipróbálták, hogy a rover felemelhető-e nála fogva.

## Így irányítják

A szoftver első változata Pythonban készült, és két adatfolyamot küld a kábelen. A Raspberry Pi a beépített hardveres kódolójával tömöríti a 720p-s képet, a laptopon ez nagyjából fél másodperc késéssel jelenik meg. A mozgást játékvezérlővel irányítják, mindkét karhoz egy-egy lánctalp tartozik.

Ebben a verzióban még nem volt vészleállítás arra az esetre, ha megszakad a kapcsolat. A későbbi, C++ nyelvű változat 300 ezredmásodperc csend után megállítja a rovert. A kód nyilvános a GitHubon.

## A farkánál fogva húzták ki

Bent a rover egy elágazáshoz ért, ahol jobbra és balra is omlás volt. A mennyezet közelében látszott körülbelül 20 centiméternyi hely, de a Jenot oda már nem tudott felkapaszkodni. A projekt oldala egy olyan kamrát is említ, amelynek acélgerendák vannak a mennyezetében.

A baj visszafelé jött. Egy ág, falevelek és egy vörösfenyőtoboz akadt a lánctalpakba, és teljes erővel sem lehetett kiszabadítani. A csapat a még működő lánctalppal addig forgatta a rovert, amíg a hátulja feléjük nézett, aztán a kábelnél fogva kihúzta. Otthon derült ki, hogy egy hajtókerék is meglazult a motor tengelyén.

A felvétel később is hasznos volt. A képkockákból a COLMAP programmal elkészült az üreg nagyvonalú 3D-s modellje. A készítő ezt vázlatnak tekinti, nem mérésnek.

## Mit jelent ez neked

Az alkatrészek hétköznapiak: webkamera, egy régebbi Raspberry Pi, két motor és egy hálózati kábel. Ha hasonlót építenél egy szűk aknához vagy csatornához, három tanulságot érdemes átvenned. Olyan kábelt használj, amellyel a gép kihúzható. Válassz lassú, erősebb motort. A vészleállítást pedig már az elején építsd be.

Régi katonai létesítménynél előbb nézd meg, kié a terület, és kell-e engedély. Ez a Hackaday olvasói között is szóba került.

Források: [Hackaday](https://hackaday.com/2026/12/27/building-a-rover-to-explore-a-collapsed-tunnel/), [A Jenot projektoldala](https://hackaday.io/project/207877), [A projekt részletei](https://hackaday.io/project/207877-jenot-a-3d-printed-tracked-rover-vs-a-collapsed-1914-fortress-tunnel/details)
