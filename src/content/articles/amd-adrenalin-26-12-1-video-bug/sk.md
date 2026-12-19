---
title: "AMD Adrenalin 26.12.1 podľa používateľov kazí hardvérovo akcelerované prehrávanie videa"
description: "Po inštalácii ovládača AMD zo 16. decembra hlásia používatelia sekanie a opakujúce sa snímky v Chrome, Firefoxe, Edge, VLC a PotPlayeri. Pomáha návrat na 26.11.2."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Grafická karta pre stolový počítač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-správy, hardvér, amd, ovládače]
date: 2026-12-19 07:12
image: /articles/amd-adrenalin-26-12-1-video-bug/share-sk.jpg
---

Najnovší grafický ovládač Radeon od AMD, Adrenalin 26.12.1, podľa všetkého priniesol chybu do hardvérovo akcelerovaného prehrávania videa vo Windows. Používatelia na Reddite hlásia výrazné sekanie a snímky, ktoré sa opakujú v slučke, zatiaľ čo zvuk hrá normálne ďalej, informoval 18. decembra 2026 Wccftech. Problém sa prejavuje v prehliadačoch aj v samostatných prehrávačoch. AMD ho v čase písania článku neuvádzalo medzi známymi chybami.

## Čo používatelia vidia

Podľa príspevkov v subredditoch r/AMDHelp a r/Amd, na ktoré sa Wccftech odvoláva, je prehrávanie trhané a v niektorých prípadoch sa krátka sekvencia snímok opakuje donekonečna. Medzi zasiahnutými aplikáciami sú Google Chrome, Mozilla Firefox, Microsoft Edge, VLC a PotPlayer. Keďže sa chyba objavuje v toľkých programoch, spoločným menovateľom je ovládač. Najľahšie sa vraj prejaví, keď sa naraz prehráva viac videí.

V hláseniach je menovite uvedený len jeden model, Radeon RX 7900 XTX. Nie je jasné, koľko ďalších kariet je zasiahnutých.

Viaceré bežné riešenia podľa hlásení nepomohli: vymazanie vyrovnávacej pamäte shaderov, zmena nastavení Multiplane Overlay (MPO) vo Windows ani čistá inštalácia ovládača.

## Čo mal ovládač opraviť

Adrenalin 26.12.1 vyšiel 16. decembra. Podľa poznámok k vydaniu od AMD pridáva podporu hier Warhammer 40,000: Dawn of War 4, Rayman Legends Retold a Silver Palace a podporu kompilátora Microsoft DirectX Compute Graph Compiler na kartách Radeon RX 9070 a 9060, modeloch Radeon AI PRO R9700 a procesoroch Ryzen AI MAX.

Medzi opravami je únik pamäte jadra pri opakovanom otváraní a zatváraní aplikácií na kartách Radeon RX 5000 a novších a výpadky snímok pri prehrávaní YouTube na celú obrazovku v prehliadači Naver Whale so zapnutým FreeSync. Ďalšie opravy riešia pády a časové limity ovládača v hrách ako Crimson Desert, Delta Force a Cyberpunk 2077 a pri streamovaní cez OBS na kartách RX 7000. Zoznam známych problémov uvádza chyby v Assassin's Creed Black Flag Resynced, Sea of Thieves, Overwatch 2 a tituloch Call of Duty, o všeobecnom prehrávaní videa však nič.

## Náhradné riešenia

Wccftech uvádza tri možnosti pre zasiahnutých používateľov:

- Návrat k predchádzajúcemu ovládaču Adrenalin 26.11.2. Na dôkladné odstránenie aktuálnej verzie web odporúča nástroj Display Driver Uninstaller (DDU) od Wagnarda.
- Vypnutie hardvérovej akcelerácie v zasiahnutých prehliadačoch a prehrávačoch. Dekódovanie potom preberá procesor, čo môže pri prehrávaní zvýšiť jeho záťaž a spotrebu.
- Vypnutie hardvérovo akcelerovaného plánovania GPU (HAGS) vo Windows 11 v ceste Nastavenia, Systém, Obrazovka, Grafika, Rozšírené nastavenia grafiky a reštart. Wccftech upozorňuje, že to môže zhoršiť plynulosť snímok a zvýšiť trhanie obrazu pri AMD FSR Frame Generation, pre ktoré AMD odporúča mať HAGS zapnuté.

Pre tých, ktorí nepotrebujú novú podporu hier ani konkrétne opravy z 26.12.1, je podľa Wccftech lepšou voľbou návrat k staršej verzii.

## Čo bude ďalej

Podľa Wccftech AMD zatiaľ nevydalo oficiálne vyhlásenie. Ďalším krokom bude, či AMD pridá chybu do zoznamu známych problémov verzie 26.12.1 a či ju opraví rýchla oprava alebo nasledujúci riadny ovládač. Zasiahnutí používatelia môžu poslať podrobnosti cez nástroj na hlásenie chýb, ktorý je súčasťou softvéru Adrenalin, a dať tak AMD údaje na reprodukciu chyby.

## Čo to znamená pre vašu firmu

Firmy, ktoré používajú pracovné stanice alebo počítače s grafikou Radeon na videokonferencie, školiace videá alebo prácu s médiami, by mali na spravovaných zariadeniach verziu 26.12.1 zatiaľ zadržať, kým AMD chybu nepotvrdí alebo neopraví. Tam, kde už ovládač beží a používatelia hlásia sekajúce video, je návrat na 26.11.2 najčistejším riešením, pretože vypnutie hardvérovej akcelerácie zvyšuje záťaž procesora a vypnutie HAGS môže ovplyvniť aj iné aplikácie. Je to ďalší príklad, prečo sa grafické ovládače na firemných počítačoch oplatí nasadzovať s krátkym odstupom, nie v deň vydania.

Zdroj: [Wccftech](https://wccftech.com/amds-latest-adrenalin-26-12-1-driver-reportedly-breaks-hardware-accelerated-video-playback-causing-stuttering-and-endless-frame-loops/), [poznámky k vydaniu AMD](https://www.amd.com/en/resources/support-articles/release-notes/RN-RAD-WIN-26-12-1.html)
