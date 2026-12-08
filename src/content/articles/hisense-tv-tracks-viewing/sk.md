---
title: "Televízor Hisense sleduje, čo pozeráte, aj s vypnutými reklamami"
description: "Rozbor britského modelu 55U65QEVS s VIDAA U09.60 ukázal, že posiela odtlačky obsahu reklamnej firme."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Bezpečnostná kamera na stĺpe"
coverCredit: "Foto: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-správy, bezpečnosť, súkromie]
date: 2026-12-05 21:45
---

Smart televízor Hisense posielal reklamnej firme údaje o tom, čo bežalo na obrazovke, aj potom, čo majiteľ vypol personalizované reklamy. Zistil to softvérový inžinier Gabriel Werneck. Svoje zistenia zverejnil na GitHube a Sinisa Markovic z Help Net Security o nich písal 7. decembra 2026.

## Čo televízor posiela

Werneck rootol britský Hisense 55U65QEVS so systémom VIDAA U09.60, ktorý Hisense používa vo svojich televízoroch. Našiel v ňom softvér na automatické rozpoznávanie obsahu (ACR) od reklamnej firmy Nexxen, predtým známej ako Tremor a Unruly. Nexxen zabezpečuje predaj reklamy pre VIDAA v Severnej Amerike a má exkluzívne práva na údaje o sledovaní.

Približne každé 2,7 sekundy televízor poslal Nexxenu dávku zvukových odtlačkov spolu s ID zariadenia a názvom aplikácie na obrazovke. Nexxen odpovedal zhodou a žánrom. Keď Werneck porovnal odtlačky so zvukovou stopou otvoreného filmu, zhodovali sa s 88 percentami výstupu televízora. ID zariadenia sa nemení a je viazané na prihlásenie v televízore.

Keďže systém pracuje so zvukom, môže pokryť viac než vstavané aplikácie. Podľa Wernecka počúva zvukový výstup, takže mu je jedno, odkiaľ obraz pochádza. Myslí si, že by zachytil aj zdroje cez HDMI, napríklad herné konzoly, hoci zachytená prevádzka pochádzala z testovacieho videa, nie z HDMI vstupu.

## Dva samostatné prepínače

Kľúčové zistenie sa týka nastavení. Vypnutie personalizovaných reklám prevádzku nezastavilo. Zastavila sa až vtedy, keď Werneck odvolal súhlas pre funkciu Enhanced Viewing Service. Upozorňuje, že personalizované reklamy a sledovanie sú dva samostatné prepínače. Sledovací program aj potom bežal na pozadí bez odosielania údajov a podľa neho ho môže aktualizácia alebo znova zaškrtnuté políčko opäť zapnúť.

Našiel aj hlasovú službu, ktorá drží vstavaný mikrofón otvorený, hoci z nej nevidel žiadnu odchádzajúcu prevádzku. Poznamenal, že je to stále mikrofón v obývačke, ktorý sa neustále číta. Logovacia služba Hisense hlási aktivitu aplikácií označenú sériovým číslom, MAC adresou a ID zariadenia. Podľa Wernecka nič z toho nie je náhoda.

## Súvislosti

Reklamná dohoda Nexxenu s VIDAA vraj platí minimálne do roku 2029 a Nexxen do VIDAA údajne investoval približne 60 miliónov dolárov. O rok skôr generálny prokurátor Texasu [zažaloval Hisense, Samsung, LG, Sony a TCL](https://www.texasattorneygeneral.gov/news/releases/attorney-general-paxton-sues-five-major-tv-companies-including-some-ties-ccp-spying-texans) pre ACR a proti Hisense vydali dočasný zákaz. Kto chce sledovanie obmedziť, mal by hľadať nastavenie Enhanced Viewing Service, nielen nastavenia reklám.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/12/07/hisense-tv-tracking-vidaa/), 7. decembra 2026
