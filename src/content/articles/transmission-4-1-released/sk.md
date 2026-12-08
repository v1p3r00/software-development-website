---
title: "Transmission 4.1 pridáva sekvenčné sťahovanie a IPv6 trackery"
description: "BitTorrent klient zlepšuje aj výkon µTP."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, open source]
date: 2026-01-28 19:45
---

Vyšiel Transmission 4.1.0, nová verzia populárneho open source klienta BitTorrent. OMG! Ubuntu o vydaní informoval 28. januára 2026. Je to prvé vydanie s novými funkciami od série 4.0 a prináša vylepšenia IPv6, sekvenčné sťahovanie, rýchlejšie prenosy µTP a aktualizácie všetkých desktopových, webových aj serverových rozhraní.

## Sieť a výkon

Transmission 4.1 rozširuje podporu IPv6 vrátane lokálneho vyhľadávania peerov cez IPv6 a podporuje UDP trackery s dvojitým zásobníkom protokolov. µTP, protokol, ktorý mnohé klienty BitTorrent používajú, aby nezahltili domáce pripojenie, je rýchlejší ako v sérii 4.0.x. Hlavná knižnica libtransmission spotrebuje menej výkonu procesora a pamäte a správy peerom sa posielajú s menším oneskorením. Webové pripojenia môžu teraz ísť cez proxy server a nová voľba `preferred_transport` v súbore nastavení JSON umožňuje vybrať si protokol.

## Sekvenčné sťahovanie

Časti torrentu sa teraz dajú sťahovať v poradí, čo pomáha, keď chce niekto začať pozerať video ešte pred dokončením sťahovania. Zatiaľ je táto možnosť len v nástrojoch príkazového riadka a v démonovi, napríklad cez `transmission-remote --sequential-download`. V grafických aplikáciách na to zatiaľ prepínač nie je. OMG! Ubuntu upozornil, že sekvenčné sťahovanie môže spomaliť všetkých v roji, ak veľa peerov žiada tie isté prvé časti.

## Zmeny v aplikáciách

Rozhranie RPC, ktoré používajú nástroje na vzdialené ovládanie Transmission, teraz zodpovedá štandardu JSON-RPC 2.0. Transmission dokáže po dokončení sťahovania overiť torrent a po zmene umiestnenia torrentu skontroluje, či súbory existujú. Kompaktné zobrazenie teraz ukazuje aj zostávajúci čas.

Klient Qt používa natívne systémové ikony a lepšie dodržiava pravidlá rozhrania pre Linux. Klient GTK používa natívne dialógy na výber súborov a lepšie funguje s čítačkami obrazovky. V macOS je vylepšený tmavý režim a aplikácia počas prenosov nedovolí systému prejsť do spánku. Webové rozhranie prijíma torrenty presunutím myšou a na dotykových obrazovkách podporuje ponuky dlhým stlačením. Poznámky k vydaniu uvádzajú aj množstvo opráv pre Windows, macOS a Linux.

## Kde ho získať

Ubuntu obsahuje staršiu verziu Transmission, ak sa v inštalátore zvolí „rozšírený“ výber. Verzia 4.1 je dostupná ako zdrojový kód a inštalačné súbory na webe projektu. Neoficiálny Snap má verziu 4.1.0 v kanáli edge, neoverený balík na Flathube v čase správy ešte aktualizovaný nebol.

Písali o tom aj: [Transmission 4.1.0, poznámky k vydaniu](https://github.com/transmission/transmission/releases/tag/4.1.0)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/transmission-4-1-0-released), 28. januára 2026
