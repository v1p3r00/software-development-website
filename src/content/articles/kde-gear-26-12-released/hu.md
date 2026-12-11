---
title: "Megjelent a KDE Gear 26.12: Miller-oszlopok a Dolphinban, SFTP-feltöltés a Kate-ben, hézagmentes lejátszás az Elisában"
description: "A KDE decemberi alkalmazáscsomagja frissíti a Dolphint, a Kate-et, az Okulart, a Kokót, a Calligrát, a Merkurót és a Kdenlive-ot, eIDAS PDF-aláírással."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, kde]
date: 2026-12-11 07:06
image: /articles/kde-gear-26-12-released/share-hu.jpg
---

A KDE közösség december 10-én, csütörtökön kiadta a KDE Gear 26.12-t, a Linuxra és más platformokra készülő alkalmazásgyűjteményének decemberi frissítését. A KDE által "Winter Gifts" (téli ajándékok) kiadásnak nevezett csomag nem sokkal a Plasma 6.8 asztali környezet után érkezett, és a legtöbb fontos KDE-alkalmazást érinti, a Dolphin fájlkezelőtől és a Kate szövegszerkesztőtől az Okular dokumentumnézegetőn és a Calligra irodai csomagon át a Kdenlive videószerkesztőig.

A Phoronix szerint a kiadás inkább sok kisebb finomítás gyűjteménye, nem egyetlen nagy újdonság köré épül. A változások széles körűek, és több régóta hiányzó funkció is bekerült.

## Dolphin és Kate

A Dolphin megkapta a Miller-oszlopokat, vagyis a macOS Finderből ismert, egymás mellé lépcsőző oszlopnézetet, amellyel könnyebb mappafákban navigálni és szintek között fájlokat húzni. A lapokat mostantól rögzíteni is lehet, így egy gyakran használt mappa mindig kéznél marad. Az ablakból kihúzott lap önálló ablak lesz, az osztott nézetből külön lapok készíthetők, és a KDE szerint a fájlkezelő összességében gyorsabb és simább lett.

A Kate tovább halad a fejlesztőkörnyezetek felé. Az átdolgozott Git Decorations bővítmény a margón jelöli a hozzáadott, módosított és törölt sorokat. Az új Deployment bővítmény SFTP-n tölt fel fájlokat, mappákat vagy teljes projekteket. A bejelentés szerint "átviteli folyamatjelzővel és a távoli fájlok böngészésére és szerkesztésére szolgáló oldalsávval érkezik" (It comes with transfer progress indication and a sidebar for browsing and editing remote files). A Kate GitHubon, GitLabon vagy Forgejón lévő fájlokra és kijelölt sorokra is tud hivatkozást készíteni, egyedi Git-host-hozzárendeléssel globálisan vagy projektenként.

## Dokumentumok, fotók, irodai munka

Az Okular mostantól támogatja az európai eIDAS CAdES-B aláírásokat PDF-fájlokban, és jobban kezeli az aláírást, ha több hardveres aláíróeszközöd van. A jegyzetelés, űrlapkitöltés vagy aláírás után mentett fájlok kisebbek, mert már nem ágyazza be a teljes betűkészleteket, ezt a mögöttes poppler könyvtár változása tette lehetővé. Az oldalak képként is exportálhatók, a bemutató módban pedig lézermutató kurzor jelenik meg.

A Koko képnézegető "All Media" nézetet kapott, amely a helyi tárhely összes képét és videóját mutatja, emellett tulajdonságok ablakot, kitöltés és illesztés szerinti nagyítást, valamint fényerő-, kontraszt- és gammaállítást a szerkesztőben. A Calligra több tucat javítást, jobb OpenDocument 1.4-kompatibilitást és megszüntetett memóriaszivárgásokat kapott. A Sheets táblázatkezelő megnyitja a lapos OpenDocument táblázatokat (FODS), és nyolc új függvénnyel bővült: LINEST, LOGEST, FORECAST, CHISQDIST, CHISQINV, PRICE, PRICEDISC és YIELD.

## Merkuro, Kdenlive és a kisebb alkalmazások

A legtöbb változást a Merkuro személyesinformáció-kezelő csomag kapta. A naptár meghívókat küld, a szervezőt a levelezési identitások közül lehet kiválasztani, a helyszínt pedig térképen lehet keresni. A névjegykezelő vCard-fájlokat importál és exportál, és mutatja a közelgő születésnapokat. A levelezőprogram válasz, válasz mindenkinek és továbbítás funkciót, ütemezett és sorba állított küldést, opcionális szálkezelést, meghívókezelést és aláírás-ellenőrzést kapott. A KDE szerint ez "lényegében minden, ami egy teljes értékű levelezőklienstől elvárható" (Essentially everything you need from a fully-fledged email client).

A Kdenlive zárolja a projektfájlokat, amíg valaki dolgozik rajtuk, ez a több gépen közösen szerkesztő csapatoknak segít. A Titler visszavonást és ismétlést, másolást és beillesztést, valamint szövegblokkonként több stílust kapott, a projektek relatív útvonalakat használnak, a kulcskockás műveletek pedig gyorsabbak. Az Elisa zenelejátszó hézagmentes lejátszást tud a sávokra bontott élő és klasszikus felvételekhez, a WordQuiz legfeljebb 20 kártyás gyakorló módot kapott, az Arianna e-könyv-olvasó pedig PDF, CBZ, FB2, MOBI és Kindle AZW3 fájlokat is megnyit.

## Mit jelent ez neked

A KDE Gear kiadásai a disztribúciókon keresztül jutnak el hozzád, így a gördülő kiadású rendszerek és a Flathub hozzák elsőként az új verziókat, a fix kiadású disztribúciók pedig későbbi frissítésekben veszik át őket. Ha más asztali környezetben használsz KDE-alkalmazásokat, a Dolphin, az Okular és a Merkuro változásai érinthetik leginkább a napi munkádat.

Forrás: [KDE](https://kde.org/announcements/gear/26.12.0/), [Phoronix](https://www.phoronix.com/news/KDE-Gear-26.12)
