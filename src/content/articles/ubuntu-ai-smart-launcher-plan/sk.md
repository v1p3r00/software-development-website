---
title: "Ubuntu chce nahradiť mriežku aplikácií spúšťačom s voliteľnou lokálnou AI"
description: "Didier Roche z Canonicalu opísal jeden spúšťač pre aplikácie, súbory a voliteľné AI funkcie s textovým aj hlasovým vstupom."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie, AI]
date: 2026-11-25 06:45
---

Canonical pracuje na novom spúšťači pre pracovnú plochu Ubuntu, ktorý otvára aplikácie a hľadá súbory a môže úlohy odovzdať aj modelom AI bežiacim lokálne v počítači, no len keď o to používateľ požiada. O pláne informoval web OMG! Ubuntu 25. novembra 2026 v článku s podpisom Joey Sneddon, na základe príspevku Didiera Rocha (inžinier desktopu v Canonicale) na Ubuntu Discourse.

## Čo Canonical plánuje

Ide o jeden vstupný bod pre pracovnú plochu. Mal by vedieť viac ako nahradiť mriežku aplikácií: používateľ napíše alebo vysloví požiadavku a spúšťač otvorí aplikáciu, nájde súbor alebo na požiadanie pomôže s úlohou cez model AI. Hlasový vstup bude pravdepodobne používať nástroj Myna na prevod reči na text. Roche píše, že v posledných mesiacoch tím diskutoval o tom, ako by mala inteligencia a moderné pracovné postupy zapadnúť do Ubuntu.

## Štyri pravidlá

Podľa Rocha sa práca riadi štyrmi princípmi, o ktorých sa nevyjednáva: súhlas, súkromie, bezpečnosť a prednosť lokálneho spracovania. Podľa článku bude spúšťač používať modely AI šetrné k súkromiu, ktoré bežia priamo v počítači používateľa. AI sa spustí len na výslovnú požiadavku. Kto AI nechce, môže spúšťač používať ako bežný spúšťač aplikácií, bez vyskakovacích ponúk v štýle Clippy, ako píše článok.

## Prvý pohľad

V októbri 2026 vyšiel od Rocha poloreaktívny prototyp ako snap s názvom warty-prototype. Simuloval úlohy, napríklad zostavenie itinerára v kalendári z položiek histórie schránky. Článok zdôrazňuje, že išlo o simulácie, nie funkčný kód. Canonical plánuje v januári zverejniť viac o architektúre spolu s inštalovateľnou verziou, ktorú môžu používatelia vyskúšať a pripomienkovať. Konkrétne vydanie Ubuntu zatiaľ nebolo uvedené.

## Prečo na tom záleží

Windows a macOS zabudovali AI asistentov hlboko do pracovnej plochy, často so spracovaním v cloude a funkciami zapnutými v predvolenom stave. Canonical skúša inú cestu s lokálnymi modelmi a výslovným súhlasom, čo zodpovedá očakávaniam mnohých používateľov Linuxu. Či to komunita prijme, bude závisieť od toho, ako prísne sa tie štyri princípy udržia, keď príde skutočný kód. Vlákno na Discourse je otvorené pre spätnú väzbu.

Písali o tom aj [Ubuntu Discourse](https://discourse.ubuntu.com/t/beyond-a-launcher-a-new-way-to-interact-with-ubuntu/92365).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/ubuntu-ai-launcher-details), 25. novembra 2026
