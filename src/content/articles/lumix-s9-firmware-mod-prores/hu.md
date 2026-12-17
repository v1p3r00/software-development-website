---
title: "Nyílt forrású mod hoz belső ProRes felvételt és 100p-s open gate módot a Lumix S9-re"
description: "Az MIT licencű lumix-s9-mod a kamera memóriáját módosítja, nem a firmware-t. ProRes, All-Intra és új open gate módok, csak 2.1-es firmware-en."
cover: "/images/library/lib-creative-camera-2/cover.webp"
coverAlt: "Kompakt tükör nélküli fényképezőgép zoomobjektívvel"
coverCredit: "Fotó: Petar Milošević / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Panasonic_Lumix_DMC-G80.jpg"
tags: [it-hírek, kreatív eszközök, visszafejtés]
date: 2026-12-17 07:02
image: /articles/lumix-s9-firmware-mod-prores/share-hu.jpg
---

Egy független fejlesztő nyílt forrású módosítást tett közzé, amely olyan videómódokat nyit meg a Panasonic kompakt full frame kameráján, a Lumix S9-en, amelyeket a gyártó soha nem adott ki. A lumix-s9-mod nevű projekt belső ProRes felvételt, nagy bitrátájú All-Intra kodekeket és egy teljes szenzoros 3K open gate módot hoz akár 100 képkocka/másodperccel. A CineD szerdán, december 16-án számolt be a modról. A fejlesztő a wlxz-v nevet használja, a kódot MIT licenccel tette közzé a GitHubon.

A mod csak a 2.1-es firmware-t futtató DC-S9-en működik. Az eszközkészlet írás előtt ellenőrzi a kamera verzióját, és eltérés esetén leáll.

## Mit nyit meg

A CineD a fejlesztő dokumentációja alapján ezeket sorolja fel:

- 42 ProRes 422 és ProRes 422 HQ mód FHD, 4K és C4K felbontásban.
- 43 All-Intra beállítás 200 és 800 Mbps között, 10 bites 4:2:2-ben.
- 6K és 4K CinemaScope módok.
- Teljes szenzoros 3K open gate 50p, 60p és 100p sebességgel.
- A kamerán belüli zajszűrés és élesítés kikapcsolása.

A CineD által bemutatott tesztklip C4K ProRes formátumban, 25p-vel, 10 bites 4:2:2-ben, 818 Mbps-sel készült. Összehasonlításként: a gyári S9 6K és 4K open gate módja legfeljebb 30p-t tud, 4K 60p pedig csak APS-C kivágással érhető el.

A GitHub README a saját számolásában óvatosabb. 14 ellenőrzött módot sorol fel, plusz egy olyat, amellyel még nem forgattak, tizenhat H.264 4:2:2-es ágat pedig teszteletlennek jelöl, ezek közül kettő működik.

## Hogyan működik

A mod nem ír új firmware-t a kamerára. Bekapcsoláskor szervizmódba kell indítani a gépet, majd USB-n számítógéphez kötni. Egy eszköz ekkor soros konzolt nyit, és a kamera munkamemóriájába írja a módosításokat. A README szerint semmi nem kerül a flash, az eMMC vagy az EEPROM tárolóba. Ha körülbelül öt másodpercre kiveszed az akkumulátort, a módosítások eltűnnek, és a kamera visszaáll gyári állapotba.

A CineD egy webes aktiválót is említ, amely Chrome-ban vagy Edge-ben, WebUSB és WebSerial segítségével fut, és legfeljebb 15 módot telepíthet. Az eszközök a célcímeken lévő bájtokat a gyári értékekkel vetik össze, és eltérés esetén leállnak. A csomag nem tartalmaz Panasonic firmware-t: a szükséges partícióképeket a tulajdonosnak kell kinyernie a hivatalos 2.1-es firmware-ből. A CineD szerint a módszerek a Lightbulb nevű projektre, a LoredCast Lumix S5 II-es munkájára épülnek.

## Kockázatok és garancia

A fejlesztő a tárhely egy részét kísérletinek és teszteletlennek nevezi. A README szerint a kísérleti ágak lefagyaszthatják az élőképet, a felvétel indításakor megakadhatnak, egy-három másodperc után leállhatnak, zöld szélű vagy indexeletlen fájlokat hozhatnak létre, vagy induláskor újraindítási hurokba kerülhetnek. A megoldás mindig az akkumulátor kivétele. A README szerint ez megóv a kamera tönkremenetelétől, de a felvétel elveszhet.

A CineD szerint a mod nem hivatalos kutatási projekt, nem Panasonic termék. A lap úgy tudja, a Panasonic novemberben közölte vele, hogy nem tudja ajánlani a firmware-hackeket. A CineD a FUJIFILM-re is hivatkozik, amely figyelmeztetett, hogy a módosított kamerák elveszíthetik a garanciát. A lap tanácsa egyértelmű: ne próbáld ki olyan kamerán, amelyre másnap egy fizetős munkához van szükséged.

## Mit jelent ez neked

Ha 2.1-es firmware-rel futó Lumix S9-ed van, a mod olyan ProRes és nagy képkockasebességű módokat adhat, amelyekhez egyébként drágább váz kellene. A módosítások ideiglenesek, de a kockázat valós: fagyások, elveszett klipek és esetleges garanciális vita. Tartalék kártyán tesztelj, a fontos forgatásokat gyári beállításokkal vedd fel, és ne frissítsd a firmware-t, ha használni akarod a modot.

Forrás: [CineD](https://www.cined.com/lumix-s9-firmware-mod-adds-internal-prores-and-full-frame-open-gate-at-100p/), [GitHub: lumix-s9-mod](https://github.com/wlxz-v/lumix-s9-mod)
