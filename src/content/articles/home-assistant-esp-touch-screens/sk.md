---
title: "Tessera mení lacné dotykové displeje s ESP32 na ovládacie panely pre Home Assistant"
description: "V otvorenom projekte navrhnete panel pre inteligentnú domácnosť presúvaním dlaždíc. Funguje na displejoch od 2,8 do 10,1 palca, bez YAML a MQTT."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Jednodoskový počítač Raspberry Pi 4"
coverCredit: "Foto: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-správy, maker, home-assistant, esp32]
date: 2026-12-27 07:01
image: /articles/home-assistant-esp-touch-screens/share-sk.jpg
---

Tessera je projekt s otvoreným kódom, ktorý z dotykových displejov s čipom ESP32 robí nástenné alebo stolové panely pre Home Assistant, obľúbenú platformu pre inteligentnú domácnosť. Vyvíja ho Max Gramser a podporuje displeje od 2,8 do 10,1 palca. Ovládacie prvky rozmiestnite vo vizuálnom editore. Nemusíte písať súbory YAML ani nastavovať server MQTT.

Projekt 23. novembra podrobne opísal web CNX Software. Kód je na GitHube pod licenciou AGPL-3.0.

## Ako to funguje

Tessera má dve časti. Prvou je firmvér v displeji. Stojí na systéme ESPHome, ktorým sa malé zariadenia bežne pripájajú k Home Assistantu, a rozhranie kreslí pomocou grafickej knižnice LVGL.

Druhou je Tessera Screen Manager, ktorý beží priamo v Home Assistante. Vytvárate v ňom stránky, vyberáte mriežku a nastavujete veľkosť, ikonu a farbu dlaždíc. Zmeny sa do displeja posielajú cez Wi-Fi a firmvér netreba znova inštalovať.

## Čo môže panel zobrazovať

- vypínače a ďalšie ovládanie vašich zariadení
- údaje zo senzorov, spotrebu energie a grafy histórie
- zábery z kamier a zo zvončeka, na výkonnejších doskách aj živé video
- informácie z online služieb, napríklad kvalitu vzduchu, odvoz odpadu a verejnú dopravu

Dosky s mikrofónom a reproduktorom môžu spolupracovať aj s hlasovým ovládaním Home Assistanta. Rozhranie je preložené do 10 jazykov, slovenčina medzi nimi zatiaľ chýba.

## Ako si vybrať displej

Zoznam podporovaných dosiek je dlhý, no mnohé sú označené ako experimentálne alebo nové. Šesť modelov projekt považuje za overené. Úspešnosť pri nich udáva blízko 90 percent, takže problém sa môže vyskytnúť aj tu.

Odporúčané sú tri:

- **Guition 4 palce:** 480 x 480 bodov, podľa projektu ho vyskúšalo viac ako 3 000 používateľov
- **Guition 10,1 palca:** 1280 x 800 bodov, so živým obrazom z kamery
- **reTerminal D1001, 8 palcov:** 1280 x 800 bodov, s reproduktorom a živým obrazom z kamery

Najmenšia je 2,8-palcová doska známa ako CYD s rozlíšením 320 x 240 bodov.

## Inštalácia

Tessera nie je v štandardnom obchode s aplikáciami pre Home Assistant, preto najprv pridáte repozitár projektu. Potom pripojíte displej cez USB, v sprievodcovi vyberiete model a pomenujete ho. Po inštalácii sa prihlási do Wi-Fi a zobrazí sa v editore.

K niektorým modelom existujú stojany na 3D tlač.

## Čo to znamená pre vás

Samostatný panel ocenia členovia domácnosti, ktorí nechcú kvôli zhasnutiu svetla otvárať aplikáciu. Môže vyjsť lacnejšie než tablet na každej stene, aktuálne ceny si však porovnajte.

Začnite jedným z overených modelov a skontrolujte presné číslo verzie, lebo podobné dosky môžu mať rozdielne súčiastky. Premyslite si aj umiestnenie. Kto sa dostane k obrazovke, ovláda všetko, čo je na nej. Na panel pri vchode preto nedávajte zámky dverí ani alarm.

Zdroje: [GitHub](https://github.com/MaxGramser/homeassistant_espscreen), [CNX Software](https://www.cnx-software.com/2026/11/23/tessera-open-source-dashboard-for-home-assistant-runs-on-esp32-touchscreen-devkits/)
