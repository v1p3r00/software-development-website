---
title: "PaperCut hlási zero-day útoky vytvorené pomocou AI, oprava príde 28. decembra"
description: "Útočníci zneužívajú neopravené chyby v serveroch PaperCut NG a MF dostupných z internetu. Výrobca žiada, aby ich zákazníci do vydania opravy odpojili."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, security, vulnerabilities]
date: 2026-12-25 07:44
image: /articles/papercut-ai-zero-day-attacks/share-sk.jpg
---

PaperCut žiada zákazníkov, aby servery na správu tlače NG a MF odpojili od internetu. Útočníci totiž zneužívajú chyby, na ktoré ešte nie je dostupná oprava. Upozornenie z 24. decembra 2026 hovorí o zložitých viacstupňových útokoch vytvorených pomocou umelej inteligencie. Aktualizácia má vyjsť 28. decembra o 23:00 UTC.

## Čo je známe

Podľa spoločnosti PaperCut ide o cielené útoky na servery dostupné z internetu. O chybách ju dôverne informovali skupiny zamerané na bezpečnostné hrozby a spoločnosť Anthropic. Jej výskumníci si podľa PaperCutu všimli podozrivú aktivitu, pomocou modelu Claude našli možné spôsoby zneužitia a zopakovali ich v laboratóriu.

Identifikátory CVE, technické podrobnosti, totožnosť útočníkov ani počet napadnutých serverov firma nezverejnila. Viac informácií sľubuje po vydaní aktualizácií.

PaperCut predpokladá, že si útočníci zámerne vybrali koncoročné sviatky, keď je v IT tímoch menej ľudí.

## Ktorých verzií sa to týka

- Opravené vydania NG a MF budú 26.0.8 a 25.0.15.
- Nedávno vydané verzie 26.0.7 a 25.0.14 sú zraniteľné a treba ich aktualizovať tiež.
- Verzia 24 a staršie opravu nedostanú. PaperCut tvrdí, že to technicky nie je možné, a odporúča čo najskôr prejsť na novšiu vetvu.
- PaperCut Hive, PaperCut Pocket, Mobility Print a Print Deploy dotknuté nie sú.

## Čo robiť do vydania opravy

Výrobca žiada zablokovať každý prístup k serverom z verejného internetu, a to aj cez reverzný proxy server. Pripúšťa, že odstavenie môže narušiť prevádzku. Zároveň treba hľadať stopy prieniku:

- neznáme účty správcov alebo účty, ktoré niekto vytvoril a hneď zmazal
- neočakávané zmeny oprávnení, skenovacích akcií alebo nastavení Site Server
- neznáme doplnky v priečinku server/lib-ext
- chýbajúce, skrátené alebo upravené súbory server.log
- nevysvetliteľné reštarty služieb a odchádzajúce spojenia na neznáme adresy

Pri podozrení na napadnutie treba spustiť riešenie incidentu, aplikačný server úplne vymazať a obnoviť ho z čistej zálohy.

## Druhá vlna za pár mesiacov

Ide už o druhú sériu útokov s pomocou AI na zákazníkov PaperCutu v posledných mesiacoch. V auguste sme písali, ako útočníci [inštalovali na servery PaperCut nástroje na vzdialený prístup](/sk/articles/papercut-servers-remote-access/). Spoločnosť GreyNoise neskôr oznámila, že pravdepodobne rusky hovoriaci aktér použil stovky AI agentov a napadol najmenej 440 inštalácií v 48 krajinách. Či obe vlny súvisia, nie je jasné.

Ponáhľať sa treba aj po vydaní opravy. Automatizované boty podľa PaperCutu dokážu záplatu spätne rozobrať a zneužiť do 24 až 48 hodín.

## Čo to znamená pre vašu firmu

Ak používate PaperCut NG alebo MF, ešte dnes overte, či je jeho webové rozhranie dostupné zvonka, a prístup zatvorte. Určte človeka, ktorý aktualizáciu nainštaluje hneď, ako sa objaví vo funkcii na vyhľadanie aktualizácií. U nás to bude o polnoci z 28. na 29. decembra. Ak máte verziu 24 alebo staršiu, naplánujte najprv prechod na verziu 26, inak sa k vám oprava nedostane.

Zdroje: [BleepingComputer](https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/), [The Hacker News](https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html)
