---
title: "Neoficiálny firmvér vytvorený s ChatGPT pridáva skryté režimy OLED monitoru MSI MPG 322URX"
description: "S23 ponúka tri úrovne proti blikaniu a jasnejšie svetlé miesta v SDR. Testovaný bol na jednom kuse a overená cesta späť po neúspešnej inštalácii chýba."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Herný monitor zobrazujúci testovací obrazec"
coverCredit: "Foto: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-správy, hardware, modding]
date: 2026-12-28 07:19
image: /articles/msi-qd-oled-chatgpt-firmware/share-sk.jpg
---

Pre herný monitor MSI MPG 322URX vznikol neoficiálny firmvér, na ktorom sa podieľali ChatGPT a Codex od OpenAI. Verzia S23 pridáva funkciu proti blikaniu a režimy SDR s oveľa jasnejšími svetlými miestami. Wccftech o nej písal 27. decembra. Projekt je zverejnený na GitHube pod prezývkou bufaritza-pixel.

Model 322URX má 32-palcový 4K panel QD-OLED s frekvenciou 240 Hz a predáva sa od decembra 2024. S23 je upravená podoba firmvéru FW.024 priamo od MSI.

## Menej blikania pri premenlivej frekvencii

Monitory OLED môžu viditeľne blikať, keď je zapnutá premenlivá obnovovacia frekvencia (VRR) a počet snímok kolíše. Najviac to vidno v tmavých scénach. S23 zvyšuje najnižšiu frekvenciu, ktorú monitor prijme cez DisplayPort:

- Vypnuté: 48 až 240 Hz
- Úroveň 1: 60 až 240 Hz
- Úroveň 2: 100 až 240 Hz
- Úroveň 3: 120 až 240 Hz

Ak hra klesne pod hranicu, grafická karta môže snímky opakovať, aby sa udržala v rozsahu. Projekt preto upozorňuje, že vyššia úroveň nemusí byť lepšia. Zníženie blikania bolo posúdené iba okom, nie prístrojom.

## Jasnejšie svetlé miesta v SDR

Nové režimy Dynamic a Dynamic High používajú príkazy panela, ktoré MSI bežne vyhradzuje pre HDR. Meranie prebehlo svetelným senzorom telefónu. Keď biela plocha zaberala 5 % obrazovky, štandardný režim dosiahol 603 luxov a Dynamic High 1 833, teda približne trojnásobok. Pri celej bielej obrazovke rozdiel prakticky nebol.

Ide o porovnávacie hodnoty z jedného kusa. Jas v nitoch z nich určiť nemožno, čo pripúšťa aj samotný projekt.

S23 pridáva aj jemnejšie nastavenia farieb a gamy, viac skratiek pre joystick monitora a skúšobný režim pre rovnomernejší jas v rohoch.

## Čo urobila AI

ChatGPT a Codex pomáhali s reverzným inžinierstvom, písaním úprav a testovaním mimo monitora. Podľa opisu projektu bola väčšina kódu na spracovanie obrazu už vo firmvéri MSI, len k nej používatelia nemali prístup. Nové sú najmä ponuky, profily DisplayPort, skratky a ukladanie nastavení. Pred prvou inštaláciou na skutočný monitor prebehlo 61 sád testov.

Je to druhý taký prípad za pár dní. Dňa 26. decembra sme písali o [OLED monitore Gigabyte](/sk/articles/gigabyte-oled-ai-firmware/), pri ktorom iný AI model pomohol sprístupniť zablokovaný prepínač stmievania.

## Riziká

Stránka projektu ich pomenúva otvorene. Varuje, že po neúspešnej inštalácii môže byť monitor nepoužiteľný, a uvádza, že návrat k pôvodnej verzii ani obnova cez USB nie sú overené.

- Firmvér bol testovaný na jednom monitore a len cez DisplayPort. HDMI a USB-C overené nie sú.
- Vplyv skúšobných režimov na opotrebovanie a vypálenie obrazu je neznámy.
- MSI ho neschválilo a môže ovplyvniť záruku.
- Je určený iba pre MPG 322URX QD-OLED. Na podobné modely, napríklad 321URX, sa inštalovať nesmie.

## Čo to znamená pre vás

Ak vám prekáža blikanie pri VRR, začnite bezpečnými krokmi. Obmedzte počet snímok na stabilnú hodnotu, nastavte užší rozsah VRR v ovládači grafickej karty, ak to dovoľuje, alebo VRR vypnite v hrách, kde blikanie vidíte. Pozrite sa aj, či MSI nemá novší oficiálny firmvér.

Inštalácia S23 má zmysel len pre ľudí, ktorí sa vedia zmieriť so stratou monitora. Pre ostatných je užitočnejšia informácia, že hardvér dokáže viac, než ukazuje jeho ponuka. Je to dobrý dôvod požiadať MSI o oficiálnu verziu týchto volieb.

Zdroje: [Wccftech](https://wccftech.com/modder-uses-chatgpt-codex-to-unlock-hidden-msi-qd-oled-monitor-features-tripling-sdr-highlight-brightness-reducing-vrr-flicker/), [MPG-322URX-S23 na GitHube](https://github.com/bufaritza-pixel/MPG-322URX-S23)
