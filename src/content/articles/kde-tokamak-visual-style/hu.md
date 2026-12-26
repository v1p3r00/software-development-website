---
title: "Tokamak néven teljesen új külsőt javasol a KDE Plasma asztalhoz egy KDE-fejlesztő"
description: "A Tokamak az ablakokat, az ikonokat és az animációkat is átalakítja, és teszt ISO is van hozzá. Egyelőre személyes javaslat, a KDE-hez még nem nyújtották be."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Grafikus rajzol egy tollas kijelzőn"
coverCredit: "Fotó: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-hírek, linux, kde]
date: 2026-12-26 07:10
image: /articles/kde-tokamak-visual-style/share-hu.jpg
---

Niccolò Venerandi KDE-fejlesztő és dizájner javaslatot tett közzé a Plasma asztal és a KDE-alkalmazások új külsejére. A Tokamak nevű stílus a felületekre, az ikonokra és az animációkra is kiterjed, és egy teszt ISO-val bárki kipróbálhatja. A Phoronix december 24-én számolt be róla.

Venerandi hangsúlyozza, hogy ez a saját javaslata, nem a KDE projekt döntése vagy terve. A KDE-hez eddig semmit sem nyújtottak be belőle.

## Négy anyag

A dizájn négyféle felületből épül fel, mindegyiknek megvan a maga feladata:

- A **Pastel** átlátszatlan, és enyhén a háttérkép kiemelőszínére van hangolva. Az állandóan látható részekhez való, például a tartalom hátteréhez és az oldalsávokhoz.
- A **Frost** kissé áttetsző és elmosott. Ezt használják a menük, az értesítések, a buborékok, a párbeszédablakok, a panel és a fejlécek.
- A **Glaze** a kattintható elemeké, ilyenek a gombok, a lapfülek és a listaelemek. Az egérmutató felől kap fényt, és már a mutató közeledésére is reagál.
- A **Veil** elmossa és fakítja azt, ami az aktív ablak, a menük vagy a KRunner kereső alatt van.

## Mozgás és ikonok

Az animációk rögzített szabályokat követnek. A mozgó és átméretezett elemek sosem lendülnek túl a céljukon, tehát semmi sem rugózik vissza. A szín és az átlátszóság egyszerű átmenettel változik. Az ablakok és a menük onnan nyílnak, ahová tartoznak.

Az egyszínű ikonok Nuno Pinheiro szimbolikus Oxygen ikonjaira épülnek. A színesek Ken Vermette helyikonjaiból és a Breeze alkalmazásikonjaiból indulnak ki. A mappák a háttérkép kiemelőszínét veszik fel.

A dizájn oldalán 47 alkalmazásablak és 29 Plasma-képernyő terve látható, világos és sötét változatban.

## Már működik, de külön ágakban

A Tokamak nagyrészt CSS-ből, SVG ikonokból, színsémákból és egy ikontémából áll. A Unionra, a KDE CSS-alapú stílusmotorjára épül. A Union korábban elemenként csak egy árnyékot és egy egyszínű kitöltést engedett, ezért meg kellett tanítani több árnyék, színátmenet, átmeneti animáció és az egérmutatót követő fény kezelésére.

A KWin ablakkezelőben és a Qt-ben is kellettek módosítások. A Dolphint, a Konsole-t és a Kate-et úgy alakították át, hogy a térközöket és a színeket a stílusból vegye.

A bejegyzés szerint mindez már most működik a szerző saját KDE-ágaiban, de még nem minden alkalmazás egyezik a tervével.

## Mi következik

Venerandi még nem döntötte el, hogy benyújtja-e a munkát a KDE-hez, előbb a közösség reakciójára kíváncsi. A bejegyzés arra kéri az olvasókat, írják meg, tetszik-e nekik a dizájn. A Phoronix szerint érdekes lesz látni, hogy 2027-ben befogadják-e a stílust, vagy tovább alakul.

## Mit jelent ez neked

A gépeden egyelőre semmi sem változik. Ha Plasmát használsz, egy frissítés nem fog Tokamakra váltani, és ígért dátum sincs hozzá.

Ha kíváncsi vagy rá, a teszt ISO egy KDE Linux rendszer, amelyen már be van állítva a stílus. Virtuális gépben vagy egy tartalék számítógépen indítsd el, ne azon, amelyiken dolgozol, mert kísérleti kódról van szó. Utána írd meg a véleményedet, mert a szerző szerint a visszajelzéseken is múlik a projekt sorsa.

Források: [The Libre News](https://thelibre.news/a-proposal-for-a-new-kde-styling-system/), [Phoronix](https://www.phoronix.com/news/KDE-Tokamak-Design-Style)
