---
title: "Open source HedgehogWSI skracuje čakanie na zobrazenie snímky v macOS pri hrách na Vulkane o 72 percent"
description: "Nástroj s licenciou MIT obchádza úzke hrdlo CAMetalLayer. Na M4 Mac mini stúpol Quake3e v testoch vývojára zo 120 na 2 094 FPS."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Herný monitor zobrazujúci testovací obrazec"
coverCredit: "Foto: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-správy, gaming, macos, open source]
date: 2026-12-20 07:30
image: /articles/hedgehogwsi-macos-input-lag/share-sk.jpg
---

Nový open source projekt HedgehogWSI sa zameriava na jeden z menej viditeľných problémov hrania na Macu: oneskorenie medzi hotovou snímkou a chvíľou, keď sa objaví na obrazovke. Za kódom zverejneným na GitHube pod licenciou MIT stojí Aleksandr Oreshkin zo štúdia CYBERFRACTURE.COM. Wccftech 19. decembra informoval, že nástroj podľa svojich tvorcov znižuje oneskorenie vstupu v hrách na macOS o 72 percent. Na základnom Mac mini s čipom M4 namerali v Quake3e nárast zo 120 na 2 094 snímok za sekundu.

## Úzke hrdlo

Nástroj pochádza z enginu hry SHADOWFRAG, súťažnej arénovej strieľačky. Podľa popisu projektu bežia hry na Vulkane v macOS cez prekladové vrstvy, napríklad MoltenVK alebo KosmicKrisp z projektu Mesa, ktoré si plochu na kreslenie žiadajú volaním nextDrawable na CAMetalLayer. K dispozícii sú len asi tri takéto plochy a vykresľovacia slučka môže na jednu z nich čakať približne 6 až 8 ms na snímku, aj pri vypnutom VSync. Na testovacom stroji to obmedzuje výkon okolo 120 FPS, aj keď by GPU zvládla snímku za menej ako milisekundu.

## Ako HedgehogWSI funguje

Pri vypnutom VSync hra vykresľuje do vlastného kruhu textúr mimo obrazovky. Samostatný zobrazovač Metal 3 na vlákne s vysokou prioritou ukáže najnovšiu hotovú snímku vždy, keď macOS sprístupní plochu na kreslenie. Pri zapnutom VSync sa časovač naučí rytmus displeja a pred čítaním vstupu počká, takže hra načíta pohyb čo najneskôr. Wccftech princíp prirovnáva k NVIDIA Reflex. Projekt pridáva aj spracovanie surového vstupu z myši.

Balík obsahuje SDK v jazyku C11, vrstvu pre Vulkan a nástroj na meranie, ako aj záplaty pre MoltenVK, KosmicKrisp a SDL3. Neskoršia aktualizácia pridala podporu CrossOveru, komerčného nástroja na spúšťanie hier pre Windows v macOS. Ak premenné prostredia nie sú nastavené, všetko funguje ako predtým.

## Čo znamená 72 percent

Hlavné číslo potrebuje kontext. Podľa popisu projektu sa na MoltenVK skrátilo čakanie po vstupe o 72,2 percenta, zo 6,50 na 1,81 ms, pri snímkovaní uzamknutom na 120 FPS. Pri KosmicKrisp je to 66,8 percenta. Údaje pochádzajú z časovania vo vrstve Vulkan a záznamov jednotlivých snímok, nie z hardvérového merania celého oneskorenia od myši po obrazovku. Overenie fotodiódou je v pláne do budúcnosti.

Nárast snímkovania je veľký pri nenáročných hrách. Na M4 Mac mini so systémom macOS 27.2.1 stúpol Quake3e v rozlíšení 720p zo 120,0 na 2 093,7 FPS na MoltenVK. vkQuake vyskočil zo 120 na 507,5 FPS na MoltenVK a na 945,6 FPS na KosmicKrisp. Jeden používateľ Redditu hlási zlepšenie aj v Doom 2016 cez projekt DOOM-Recomp na M1 Max.

## Obmedzenia

HedgehogWSI nenahrádza MoltenVK ani neprekladá shadery. Hry limitované výkonom GPU snímky nepridajú a popis upozorňuje, že neobmedzené vykresľovanie zvyšuje spotrebu a zahrievanie, preto sa na batérii odporúča obmedziť snímkovanie. Aplikácie s Hardened Runtime, ktoré linkujú MoltenVK priamo, potrebujú voliteľné záplaty. Všetky výkonové údaje pochádzajú z vlastných meraní projektu.

## Čo to znamená pre vás

Ak hráte rýchle strieľačky alebo staršie hry na Vulkane na Macu s Apple Silicon, najmä s displejom s vysokou obnovovacou frekvenciou, HedgehogWSI môže hru urobiť citeľne svižnejšou. Nastavenie zatiaľ vyžaduje zostavenie upravených knižníc a nastavenie premenných prostredia, takže je určené skôr technicky zdatným používateľom. Veľké AAA hry, ktoré aj tak bojujú o 60 FPS, z neho veľa nezískajú. Širší dosah závisí od toho, či MoltenVK a KosmicKrisp záplaty prevezmú.

Zdroj: [Wccftech](https://wccftech.com/hedgehogwsi-reduces-macos-gaming-input-lag-72-percent/), [GitHub](https://github.com/masterhej/HedgehogWSI)
