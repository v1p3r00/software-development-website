---
title: "Firefox 159 prináša opravy pre Wayland a bočný panel s heslami"
description: "Správca hesiel sa teraz predvolene zobrazuje v bočnom paneli."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, open source, web]
date: 2026-10-27 03:45
---

Mozilla vydala 27. októbra 2026 Firefox 159. Aktualizácia predvolene presúva nástroj Heslá do bočného panela, pridáva klávesovú skratku na vyhľadávanie v otvorených kartách a opravuje viacero chýb na Linuxe vrátane dvoch problémov s kartami pod Waylandom. OMG! Ubuntu o vydaní informoval v ten istý deň.

## Heslá v bočnom paneli

Firefox 145 prvýkrát ponúkol správcu uložených hesiel ako voliteľný nástroj bočného panela. Vo Firefoxe 159 sa v bočnom paneli zobrazuje predvolene, takže používatelia môžu vyhľadať alebo skopírovať prihlasovacie údaje bez otvárania samostatnej stránky nastavení.

## Nová skratka a jedna presunutá

Ctrl+Shift+A na Windowse a Linuxe teraz otvára vyhľadávanie v kartách. Presunie kurzor do panela s adresou a hľadá v otvorených kartách na aktuálnom zariadení aj na synchronizovaných zariadeniach. Funkcia existovala aj predtým cez tlačidlo Zoznam všetkých kariet. Stránka Doplnky a témy sa preto presunula z Ctrl+Shift+A na Ctrl+Shift+F, čo môže zmiasť používateľov zvyknutých na starú skratku.

## Opravy pre Linux a Wayland

Vydanie opravuje viacero problémov, ktoré hlásili používatelia Linuxu:

- pod Waylandom mohlo obyčajné kliknutie oddeliť kartu do samostatného okna
- pod Waylandom ťahanie karty smerom hore kartu neoddelilo
- na linuxových systémoch s grafikou AMD používali stránky s mapami Mapbox GL JS, napríklad ChatGPT, príliš veľa pamäte
- opravy zlepšujú dekódovanie videa cez Vulkan v pribalenej knižnici ffvpx

## Ďalšie zmeny

Firefox 159 pridáva podporu CSS animácií riadených posúvaním, ktorými môžu weboví vývojári naviazať animácie na posúvanie stránky bez JavaScriptu. Záložky sa teraz správne importujú z prihlásených profilov Google Chrome. Dialóg na nahrávanie súborov sa už neotvára v priečinku, kam bol naposledy uložený súbor. Animácie rozhrania sa vypnú, keď je v operačnom systéme zapnuté obmedzenie pohybu. Niektoré stránky vrátane Slacku sa nenačítali cez HTTP/2, aj to je opravené. Vydanie obsahuje aj bezpečnostné opravy, ktoré uvádza [bulletin Mozilly MFSA 2026-117](https://www.mozilla.org/en-GB/security/advisories/mfsa2026-117/).

Pri funkciách AI teraz voľba Zhrnúť v bočnom paneli posiela zvolenému poskytovateľovi AI iba adresu stránky, nie jej text. Testeri funkcie Smart Window dostávajú príkaz `/watch`, ktorý sleduje zmeny na stránke, napríklad pokles ceny.

## Ako ho získať

Existujúci používatelia dostanú aktualizáciu automaticky na Windowse, macOS aj Linuxe. Na Ubuntu prichádza Firefox ako automatická aktualizácia na pozadí zo Snap Store. Firefox 160 má vyjsť 10. novembra 2026.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/firefox-159-released), 27. októbra 2026
