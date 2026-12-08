---
title: "Snap- és webes keresést kap az Ubuntu 26.04 áttekintő nézete"
description: "Két GNOME Shell bővítmény alapból bekapcsolva érkezik."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, disztribúciók, GNOME]
date: 2026-03-06 19:45
---

Az Ubuntu 26.04 LTS két új keresési funkcióval bővíti a GNOME Áttekintőt: webes kereséssel és a Snap Store alkalmazásainak közvetlen keresésével az asztalról. Az OMG! Ubuntu 2026. március 6-án számolt be a változásról. Mindkettő GNOME Shell bővítményként érkezik, amelyek a 26.04 napi buildjeiben alapból telepítve és bekapcsolva vannak.

## Web Search Provider

Az első bővítménnyel, a Web Search Providerrel, az Áttekintőből indítható Google-keresés. Ha a felhasználó a találatra kattint, az alapértelmezett böngésző, ha nem módosították, a Firefox, új lapon nyílik meg a beírt szövegre vonatkozó Google-kereséssel. A keresési link tartalmazza az Ubuntu ajánlói paramétereit, vagyis azokat a kódokat, amelyekből a Google tudja, hogy a keresés az Ubuntuból érkezett.

A funkció a GNOME egészében nem új. A GNOME Web, a GNOME saját böngészője, már kínál hasonló keresőszolgáltatót.

## Snap Search Provider

A második bővítmény, a Snap Search Provider, a beírt szöveget a Snap Store még nem telepített alkalmazásaival veti össze. A találatok ikonokkal és rövid leírásokkal jelennek meg listában, és egy találatra kattintva az App Center az adott alkalmazás oldalán nyílik meg. A bővítmény a snapd szolgáltatáson keresztül működik, amely a snapeket kezeli a háttérben.

Az alkalmazásjavaslatok sem újak az Áttekintőben. A GNOME Software és annak korábbi Ubuntu-leágazása, a Software Center, már ott is mutatott javaslatokat.

## Korai hibák

Az OMG! Ubuntu több hibát is talált a napi buildekben. Az egyezés laza volt: a „VLC" keresés sok, lazán kapcsolódó találatot adott, de magát a VLC-t nem. A forráskódban van egy webes tartalékmegoldás, amelyet „egyelőre ne csináljuk" megjegyzéssel kikommenteztek. A Snap-bővítmény forgalomkorlátos kapcsolaton nem keres. Az oldal szerint egyik bővítményt sem szabad késznek tekinteni.

## Adatvédelem

A változások az Ubuntu régi Unity asztalának Shopping Lens funkciójára emlékeztetnek, amely 2012-ben a felhasználók helyi kereséseit a Canonical szerverére küldte, és erős kritikát kapott. Az OMG! Ubuntu szerint az új megoldás más. A Snap-keresések a helyi snapd szolgáltatáson keresztül mennek, nem közvetlenül egy távoli szerverre, a webes keresés pedig csak akkor fordul a webhez, ha a felhasználó a találatra kattint.

## Hogyan kapcsolható ki

Akik nem kérik a funkciókat, mindkét bővítményt kikapcsolhatják a bővítmények listájában. Az OMG! Ubuntu szerint mindkettő kikapcsolható, ha valaki nem szeretné használni.

## Miért fontos

Az Ubuntu kényelmi funkcióként mutatja be a bővítményeket. A Snap-keresés megspórol egy kitérőt az App Centerbe, a webes keresés pedig gyors utat ad a Google-hoz. Mivel a 26.04 LTS kiadás, amelyet sokan évekig használnak, a funkciók működése és adatkezelése jobban számít, mint egy rövid támogatású kiadásnál.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ubuntu-2604-gnome-search-extensions), 2026. március 6.
