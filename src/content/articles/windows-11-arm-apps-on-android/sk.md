---
title: "PocketNT spúšťa programy pre Windows 11 Arm na telefónoch s Androidom bez rootu a virtuálneho stroja"
description: "Otvorená aplikácia na niektorých telefónoch spustí Notepad++, 7-Zip aj Edge. Je to veľmi skorá verzia s pomalou grafikou a slabšou ochranou."
cover: "/images/library/lib-mobile-android/cover.webp"
coverAlt: "Tri smartfóny s Androidom"
coverCredit: "Foto: Samsung Galaxy Note 10 & Google / Wikimedia Commons, CC BY 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Android_phones.jpg"
tags: [it-správy, software, android, windows-11]
date: 2026-12-27 07:21
image: /articles/windows-11-arm-apps-on-android/share-sk.jpg
---

Nová aplikácia PocketNT s otvoreným kódom spúšťa programy pre Windows 11 priamo na telefónoch s Androidom. Nepotrebuje root, virtuálny stroj ani emuláciu. Za projektom stojí Everett. Prvá verejná verzia vyšla 25. decembra a do niekoľkých hodín nasledovali dve aktualizácie, napísal Notebookcheck.

Funguje len s programami pre procesory Arm, teda pre typ čipov, aký majú telefóny. Bežné programy pre počítače s procesormi Intel a AMD nespustí a Everett ich podporu neplánuje.

## Ako to funguje

Program pre Windows žiada jadro systému o súbory, pamäť alebo okno na obrazovke. Túto úlohu preberá PocketNT. Program aj systémové súbory Microsoftu načíta ako procesy Androidu a odpovedá na ich požiadavky.

Čip v telefóne rozumie programom pre Arm priamo, preto netreba nič prekladať. Inšpiráciou bol podľa Everetta projekt iDroid, ktorý prináša softvér z iOS na Android.

Samotná aplikácia súbory Windows neobsahuje. Verzia 0.1.2 si od Microsoftu stiahne Windows 11 Pro pre Arm, v angličtine má približne 4,5 GB.

## Čo beží a kde

Podľa poznámok k vydaniu fungujú Notepad++, 7-Zip, PuTTY, PowerShell a Microsoft Edge. Everett uvádza testy len na telefóne Pixel 10 Pro a v emulátore Androidu. Skúsenosti používateľov sa líšia:

- Galaxy S25: fungovalo všetko, čo sa skúšalo.
- Xiaomi 14: podľa jedného hlásenia tiež v poriadku.
- Poco X7 Pro: veľké sekanie a občasné zamrznutie.
- Redmi Note 9 Pro Max: iba prázdna modrá obrazovka.

V ďalšom hlásení sa Edge otváral asi 20 sekúnd. Na telefónoch Galaxy, Xiaomi a Poco sa nedal použiť grafický čip, takže všetko vykresľuje procesor. Programy s 3D grafikou sú preto pomalšie.

## Čo chýba

Aplikácie z Microsoft Store ani Nastavenia Windows nefungujú a mnohé programy pre Arm sa zatiaľ nespustia.

Najviac pozornosti si zaslúži bezpečnosť. Windows bežne oddeľuje programy od seba, PocketNT však toto oddelenie nevynucuje. Everett neodporúča spúšťať softvér, ktorému nedôverujete.

Potrebujete 64-bitový čip Arm, Android 12 alebo novší, približne 11 GB voľného miesta a licenciu na Windows 11. Telefóny s pamäťovými stránkami veľkosti 16 KB aplikáciu nespustia.

## Čo to znamená pre vás

Zatiaľ je to vec na skúšanie, najlepšie na náhradnom telefóne. V prehliadači Edge v PocketNT sa neprihlasujte do banky ani do pracovných účtov, pretože chýba ochrana, na ktorú ste zvyknutí z počítača. Aplikáciu sťahujte len z oficiálnej stránky projektu.

Ak na cestách potrebujete konkrétny program pre Windows, spoľahlivejšie je dnes vzdialené pripojenie k vlastnému počítaču. Spustíte tak aj programy pre Intel a AMD.

Nápad sa aj tak oplatí sledovať. Mnohé telefóny sa dajú pripojiť k monitoru a klávesnici. Ak na nich pobeží niekoľko programov z počítača, na krátkych cestách môžu nahradiť notebook. Dôležitým krokom bude funkčná grafická akcelerácia a dlhší zoznam programov, ktoré sa spustia.

Zdroj: [Notebookcheck](https://www.notebookcheck.net/Open-source-app-runs-Windows-11-Arm-programs-on-Android-phones-without-emulation-or-root.1488678.0.html)
