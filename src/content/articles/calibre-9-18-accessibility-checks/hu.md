---
title: "A Calibre 9.18 jelzi a képleírás nélküli e-könyv-képeket"
description: "A szerkesztő kiemeli a leírás nélküli képeket és a kihagyott címsorszinteket. Új források is jöttek ingyenes könyvekhez."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, nyílt forráskód, alkalmazások]
date: 2026-11-08 03:15
---

A calibre, az ingyenes, nyílt forrású e-könyv-kezelő kiadta a 9.18-as verziót, amely e-könyvek akadálymentességi hibáinak ellenőrzésére és javítására szolgáló eszközöket, valamint három új ingyenes könyv- és folyóiratforrást hoz. A frissítésről Joey Sneddon írt az OMG! Ubuntun 2026. november 8-án.

## Akadálymentességi eszközök

A Tools, Accessibility menüben a calibre könyvszerkesztője most beállítja a könyvek és az egyes HTML-fájlok nyelvét, szerkeszti a képleírásokat, a beágyazott SVG-grafikákét is, és módosítja az EPUB akadálymentességi metaadatait. A Check Book funkció most akadálymentességi hibákat is jelez, például leírás nélküli képeket, kihagyott címsorszinteket és olyan elemeket, amelyeknek van epub:type attribútuma, de nincs hozzá illő ARIA-szerepe. Ezek nagy része automatikusan javítható.

Ez azért fontos, mert a 2025 júniusa óta alkalmazandó európai akadálymentességi irányelv előírja, hogy az EU-ban árult e-könyvek feleljenek meg az akadálymentességi szabályoknak. Az EPUB-fájlokat calibre-rel készítő kis kiadóknak és önkiadóknak most ingyenes eszközük van munkájuk ellenőrzésére.

## Új források

A calibre Get Books funkciója három forrással bővül: a gondosan formázott közkincs könyveket kiadó Standard Ebooks-szal, a Directory of Open Access Books-szal (DOAB) és a Directory of Open Access Journals-szal (DOAJ), amelyek ingyenes tudományos kiadványokat gyűjtenek.

## Tartalomszerver és más változások

A beépített tartalomszerver, amellyel más eszközökről is olvasható a könyvtár, olvasási pozíció-szinkronizálást kap a KOReader e-olvasó alkalmazással, OPDS 2.0 katalógust, CBZ-képregények streamelését jobbról balra olvasással a mangákhoz, és teljes szöveges keresést a könyvekben. A megjelenítő a keresést az aktuális fejezetre szűkítheti, a könyvtár új dátumszűrőket kap, a hangmodellek letöltése megszakítás után folytatható, a calibredb parancssori eszköz pedig jegyzet- és annotációs parancsokat kapott.

A javítások a PDF-oldalszámok felismerését és a nagy képeket, a TXT- és RTF-konverziót, a sérült EPUB-fájlok hibáit, egy nagyon kis PDF-eknél fellépő összeomlást és az egyesített kiemelések rendezését érintik. Frissültek a The Times, a The Sunday Times, a Financial Times, a The Boston Globe és a Hacker News hírletöltő receptjei.

## Telepítés

Linuxon a calibre fejlesztői saját parancssori telepítőszkriptjüket ajánlják, amely letölti és telepíti a programot, és asztali parancsikont hoz létre. Flathub- és Snap-csomagok is vannak, de a cikk szerint egyik sem hivatalos, így az ezekben talált hibákat a csomagkarbantartóknak kell jelenteni.

Erről írt még a [calibre](https://calibre-ebook.com/download).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/calibre-update-new-sources), 2026. november 8.
