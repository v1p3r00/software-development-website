---
title: "PHP vydáva ďalšiu bezpečnostnú aktualizáciu, opravuje štyri chyby umožňujúce vzdialené spustenie kódu"
description: "Decembrové aktualizácie PHP opravujú štyri pamäťové chyby so skóre 9.2, eskaláciu práv v PHP-FPM a chybu, ktorá môže zaplniť disk."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, php, webový-vývoj]
date: 2026-12-18 07:42
image: /articles/php-security-release-rce-flaws/share-sk.jpg
---

Projekt PHP zverejnil ďalšie bezpečnostné aktualizácie, už tretie významné bezpečnostné vydanie za približne dva mesiace. Podľa správy The Hacker News zo 17. decembra 2026 opravy pokrývajú šesť zraniteľností: štyri môžu viesť k vzdialenému spusteniu kódu, jedna umožňuje eskaláciu práv v PHP-FPM a jedna môže zaplniť disk. Správcom PHP na verejných webových serveroch sa odporúča aktualizovať čo najskôr.

## Chyby

Štyri chyby majú skóre CVSS 9.2:

- **CVE-2026-129481**: chyba typu use-after-free pri čistení relácií. The Hacker News ju opisuje ako neúplnú opravu CVE-2026-109619, chyby z októbrového vydania, ktorá je v obmedzenej miere aktívne zneužívaná.
- **CVE-2026-129496**: use-after-free v cache časových pásiem, dostupná aj pre neautentifikovaného vzdialeného útočníka. Zneužitie vyžaduje konkrétnu diagnostiku pri štarte, zapisovanie chýb do súboru a skorú diagnostiku požiadavky.
- **CVE-2026-129182**: use-after-free spôsobená opätovným naplnením výpisu volaní poslednej fatálnej chyby. Týka sa PHP 8.5.
- **CVE-2026-150691**: neúplné upratovanie, ktoré vedie k poškodeniu pamäte, ak je proces ukončený počas kompilácie kódu.

Zoznam dopĺňajú ďalšie dve. **CVE-2026-129291** (CVSS 8.8) je use-after-free, cez ktorú útočník ovládajúci neprivilegovaný worker PHP-FPM môže spúšťať príkazy ako hlavný proces FPM, ktorý zvyčajne beží pod rootom. **CVE-2024-8928** (CVSS 8.7) umožňuje neautentifikovaným požiadavkám zmariť štart a nechať za sebou dočasné súbory, ktoré môžu zaplniť disk alebo minúť inody.

## Ktoré verzie nainštalovať

Opravy sú rozložené do viacerých čiastkových vydaní. Najnovšie verzie uvedené v bulletinoch sú PHP 8.2.37, 8.3.38, 8.4.29, 8.5.14 a 8.6.1. The Hacker News upozorňuje, že pre nepodporovanú vetvu 8.1, konkrétne verzie 8.1.20 až 8.1.34, nie je pre CVE-2026-129291 uvedená oprava. Projekt PHP o aktívnom zneužívaní šiestich nových chýb neinformuje.

## Rušná jeseň pre bezpečnosť PHP

Toto vydanie nasleduje po dvoch ďalších. Dňa 21. októbra PHP urýchlilo núdzové vydanie, pretože podrobnosti unikli o deň skôr. Aktualizácia opravila dve kritické chyby CVE-2026-109618 a CVE-2026-109619 so skóre 9.2, ktoré v auguste nahlásil tím Wiz Research. Podľa Notebookcheck boli najviac zasiahnuté servery s PHP ako modulom Apache (mod_php), pretože PHP potvrdilo úplné spustenie kódu na mod_php pri predvolených limitoch pamäte a vstupu.

O mesiac neskôr, 19. novembra, verzie PHP 8.5.13, 8.4.28, 8.3.37 a 8.2.36 podľa BleepingComputer opravili 18 CVE vrátane kritickej chyby request smuggling v PHP-FPM. Jedna z decembrových chýb teraz dopĺňa skoršiu opravu.

## Čo to znamená pre vašu firmu

- PHP stále poháňa veľkú časť webov, e-shopov a interných nástrojov. Skontrolujte všetky servery a obrazy kontajnerov, nielen hlavný webový server.
- Aktualizujte na najnovšie vydanie vo svojej vetve. Linuxové distribúcie často prenášajú opravy pod staršími číslami verzií, preto v zozname zmien hľadajte identifikátory CVE.
- Systémy na PHP 8.1 alebo staršom už podporu nemajú. Naplánujte prechod alebo využite dodávateľa, ktorý poskytuje spätne prenesené záplaty.
- Nenechávajte PHP-FPM dostupné z nedôveryhodných sietí a preverte, či sú v produkcii zapnuté diagnostické a logovacie voľby.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/php-patches-four-potential-rce-flaws.html), [Notebookcheck](https://notebookcheck.net/PHP2Shell-Critical-PHP-flaws-hit-mod_php-servers-hardest.1430514.0.html), [BleepingComputer](https://bleepingcomputer.com/news/security/php-security-updates-fix-18-flaws-including-critical-rce-bugs)
