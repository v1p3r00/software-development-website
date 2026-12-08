---
title: "Stolný arkádový automat Galagone otáča obrazovku pre vertikálne strieľačky, poháňa ho ESP32"
description: "Dvaja nadšenci postavili 3D tlačený mini automat, ktorého 7-palcový displej otočí lacný krokový motor o 90 stupňov."
cover: "/images/library/lib-gaming-arcade/cover.webp"
coverAlt: "Rad arkádových automatov v hernej sále"
coverCredit: "Foto: Arcade Perfect / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Retrovolt_Arcade_2017_-_Arcade_Machines_1.jpg"
tags: [it-správy, maker, gaming, esp32]
date: 2026-12-08 07:01
---

Dvaja nadšenci postavili stolný arkádový automat, ktorý fyzicky otočí obrazovku vždy, keď hra potrebuje zvislý displej. Projekt s názvom Galagone vytvorili Davide Gatti a Marco Prunca zo Survival Hacking a 7. decembra ho predstavil web Hackaday. Automat beží na bežne dostupnom 7-palcovom displejovom module s mikrokontrolérom ESP32-P4 a je zverejnený ako otvorený projekt na GitHube.

Mnohé klasické arkádové hry vrátane väčšiny vertikálnych strieľačiek boli navrhnuté pre monitory otočené na výšku. Domáce repliky to zvyčajne riešia zmenšením obrazu alebo čiernymi pruhmi. Galagone namiesto toho otočí celú obrazovku.

## Ako otáčanie funguje

Displej je uložený na motorizovanom paneli, ktorý sa otáča o 90 stupňov. Hry na šírku zostávajú na šírku, keď sa však spustí vertikálna strieľačka, motor obrazovku otočí na výšku. Podľa stránky projektu na GitHube ide o krokový motor 28BYJ-48 s budičom ULN2003, čo Hackaday označil za „lacný krokový motor". Ako koncové dorazy slúžia dva mikrospínače a presnú polohu na šírku aj na výšku možno doladiť v kalibračnom menu.

Všetky káble medzi podstavou a obrazovkou vedú stredovým otvorom otočného ozubeného kolesa, použitý je ohybný silikónový kábel.

## Hardvér

Základom automatu je doska Guition JC1060P470C, ktorá kombinuje ESP32-P4, ESP32-C6 a 7-palcový displej s rozlíšením 1024 x 600 pixelov. ESP32-C6 zabezpečuje Bluetooth a Wi-Fi, takže voliteľne možno pripojiť aj bezdrôtový gamepad.

Ovládanie tvorí joystick, 24-milimetrové tlačidlá Sanwa, tlačidlá na mince a štart a rotačný enkodér EC11, ktorý funguje ako spinner napríklad pre Arkanoid. Napájanie zabezpečuje konektor USB-C na zadnej strane.

Väčšina puzdra sa tlačí z PLA, ozubené kolesá a mechanicky namáhané diely z ABS a gumené nožičky z TPU. Ako zhrnul Hackaday, stavba znamená kúpiť súčiastky, vytlačiť plasty a všetko poskladať.

## Čo na ňom zahráte

Softvér zďaleka nie je obmedzený na jednu hru. Podľa GitHubu Galagone podporuje hry pre PC Engine a TurboGrafx-16, tituly Neo Geo ako Metal Slug, hry pre NES cez jadro nofrendo, klasické arkádovky na šírku aj na výšku, hry so spinnerom a dokonca aj laserdiskové hry ako Dragon's Lair a Space Ace. ROM súbory a ďalšie dáta načítava z karty microSD.

Desktopový nástroj Galagone Maker pre Windows, Mac a Linux prevádza herné súbory do formátov, ktoré firmvér potrebuje. Automat má aj takzvaný „fair mode", ktorý po 30 sekundách nečinnosti v menu spustí náhodnú hru.

Hackaday poznamenal, že kód je napísaný pre Arduino a sčasti v taliančine. Verzia 1.0 softvéru nesie dátum 17. novembra 2026.

## Nadväzuje na staršie projekty

Galagone je nástupcom dvoch starších zariadení zo Survival Hacking, Galagino a Spinnerino. Projekt je zverejnený pod licenciou Creative Commons BY-NC 4.0, ktorá povoľuje šírenie a úpravy s uvedením autora, nie však komerčné využitie.

Autori zverejnili aj dlhé video o stavbe v taliančine:

[Video projektu Galagone](https://www.youtube.com/watch?v=mdvo5AykCnc)

V diskusii pod článkom na Hackaday jeden čitateľ upozornil, že displejový modul používa skorú revíziu čipu ESP32-P4. Autor odpovedal, že displeje s pomerom 4:3 sa hľadajú ťažko, a preto sú čierne pruhy pri niektorých hrách kompromisom.

## Čo to znamená pre vás

Ak chcete na stole malý retro automat, Galagone ukazuje, ako veľmi sa posunuli lacné dosky s mikrokontrolérmi: ESP32-P4 už zvláda emulátory viacerých konzol a arkádových systémov. Na stavbu treba 3D tlačiareň, trochu spájkovania a trpezlivosť pri čítaní dokumentácie, licencia však vylučuje predaj hotových kusov.

Zdroj: [Hackaday](https://hackaday.com/2026/12/07/tabletop-arcade-flips-for-vertical-shooters/), [GitHub: Galagone](https://github.com/SurvivalHacking/Galagone)
