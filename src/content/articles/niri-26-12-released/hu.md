---
title: "Megjelent a Niri 26.12: globális gyorsbillentyűk az appoknak és simább ablakmozgatás"
description: "A görgethető elrendezésű linuxos ablakkezelő már rendszerszintű gyorsbillentyűket is ad az appoknak, és több videomemória-szivárgást is javít."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, open-source]
date: 2026-12-31 07:10
image: /articles/niri-26-12-released/share-hu.jpg
---

2026. december 29-én megjelent a Niri 26.12, a görgethető elrendezésű linuxos ablakkezelő új verziója. Az alkalmazások mostantól az egész rendszerben működő gyorsbillentyűket kérhetnek, a munkaterületek között mozgó ablakok animációt kaptak, és több szivárgást is kijavítottak a videomemória kezelésében. A Phoronix másnap számolt be a kiadásról.

A Niri egy Wayland-kompozitor, vagyis az a program, amely kirajzolja az ablakokat, és továbbítja a billentyűzet meg az egér jeleit. A különlegessége az elrendezés. Az ablakok oszlopokban sorakoznak egy végtelen, oldalra görgethető szalagon, ezért egy új ablak megnyitásakor a többi sosem megy össze.

## Gyorsbillentyűk appoknak és egyetlen gombbal

Az alkalmazások már a szabványos linuxos portálon át kérhetnek globális gyorsbillentyűt. Egy hangcsevegő program például olyan beszédgombot kínálhat, amely akkor is működik, ha éppen másik ablak aktív. A kérést egy párbeszédablakban jóvá kell hagyni, ehhez a GNOME beállítóprogramja vagy a DMS felület 2.2-es verziója kell.

A kiadás külön kezeli a billentyű lenyomását és felengedését is. Így egyetlen módosító, például a Super gomb is megnyithatja az ablakok áttekintőjét. A gyorsbillentyűk felismerése javult a nem amerikai angol kiosztású billentyűzeteken, ami a magyar kiosztást használóknak is jól jöhet.

## Kép, felvétel, memória

- **Simább mozgás:** animáció kíséri a másik munkaterületre kerülő ablakokat
- **10 bites szín:** magától bekapcsol, ha a kijelző és a videokártya támogatja
- **Változó képfrissítés:** a teljes képernyős ablakokra korlátozható, ami játékhoz előnyös
- **Képernyőmegosztás:** a felvett, de éppen nem látszó ablak teljes sebességgel fut, korábban a Niri másodpercenként egy képkockára lassította
- **Adatvédelem:** a kiválasztott ablakok teljesen elrejthetők a megosztott képernyőről
- **Videomemória:** több szivárgást kijavítottak

Rajztáblával már mozgatni és átméretezni is lehet az ablakokat, a tábla aktív területe pedig követheti a használt ablakot. A képernyőkép kijelölése mentés előtt arrébb húzható.

## A távoli elérés még félkész

A távoli programokból érkező bevitel mostantól a Niri gyorsbillentyűin is áthalad, így például a wayvnc rendesen tudja vezérelni az asztalt. A hivatalos Remote Desktop portált, amelyet sok távsegítő program használ, a Phoronix szerint a Niri még nem támogatja. A távoli elérés a wlroots könyvtár protokolljaira épülő eszközökkel működik.

## Mit nézz meg frissítés előtt

Egy változás elronthatja a meglévő beállításokat. A `Super+Super_L` és a `Super_L` bejegyzés mostantól ugyanannak a gyorsbillentyűnek számít, ezért hibát ad az a fájl, amelyben mindkettő szerepel. A fejlesztők 1225 nyilvánosan elérhető beállításfájlt néztek át, és egyet sem találtak, amelyet ez érintene.

A panelek közötti váltást segítő új akadálymentességi gyorsbillentyűk nem kerülnek be maguktól a régi beállításfájlokba. Ha kellenek, kézzel kell felvenned a `Ctrl+Alt+Tab` és a `Ctrl+Alt+Shift+Tab` kombinációt. Aki maga fordítja a Nirit, annak legalább Rust 1.88 szükséges.

## Mit jelent ez neked

Ha már Nirit használsz, érdemes frissítened, főleg ha gyakran osztasz meg képernyőt, vagy rajztáblával dolgozol. Előtte ments másolatot a beállításfájlodról. Ha most ismerkednél vele, telepítsd a mostani asztali környezeted mellé, és a bejelentkezésnél válaszd ki, így bármikor visszatérhetsz. Számíts rá, hogy szövegfájlt kell szerkesztened, mert a Nirit így lehet beállítani. Ha távsegítő programra szorulsz, váltás előtt próbáld ki, működik-e.

Forrás: [Phoronix](https://www.phoronix.com/news/Niri-26.12-Released), [niri a GitHubon](https://github.com/niri-wm/niri/releases/tag/v26.12)
