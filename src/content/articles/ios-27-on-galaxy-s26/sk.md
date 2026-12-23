---
title: "iOS 27 beží na Samsungu Galaxy S26 cez aplikáciu iDroid, bez emulátora aj bez rootu"
description: "Otvorený projekt iDroid spúšťa iOS 27 ako aplikáciu na telefónoch s Androidom. Fotoaparát funguje, iCloud a App Store nie."
cover: "/images/library/lib-mobile-smartphones-2/cover.webp"
coverAlt: "Smartfóny s rôznymi operačnými systémami"
coverCredit: "Foto: Carlos Varela / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Various_smartphones_-_Android,_Blackberry,_Windows_Phone,_and_iOS.jpg"
tags: [it-správy, reverse-engineering, apple, android]
date: 2026-12-23 07:37
image: /articles/ios-27-on-galaxy-s26/share-sk.jpg
---

Systém iOS 27 od Applu sa dá spustiť na telefóne Samsung Galaxy S26, akoby išlo o bežnú aplikáciu pre Android. Umožňuje to projekt iDroid s otvoreným kódom. Skúsenosti s ním na tomto telefóne opisuje Filipe Esposito z Macworldu, web 9to5Mac o nich informoval 22. decembra. Netreba emulátor, upravenú ROM ani root, viaceré služby Applu však nefungujú.

## Ako iDroid funguje

Podľa dokumentácie projektu beží neupravená kópia iOS priamo na procesore arm64 v telefóne. Túto architektúru používajú iPhony aj telefóny s Androidom, takže inštrukcie netreba emulovať.

V telefóne s Androidom chýba jadro XNU od Applu, teda základ operačného systému. iDroid ho nahrádza malým programom ikernel. Ten zachytáva požiadavky, ktoré iOS posiela jadru, a odpovedá na ne. Na podporovaných grafických čipoch sa príkazy rozhrania Metal od Applu prekladajú do rozhrania Vulkan, ktoré používa Android. Dokumentácia zdôrazňuje, že projekt nepoužíva emuláciu procesora ani hypervízor.

Esposito opisuje aplikáciu tak, že kód iOS prekladá pomocou umelej inteligencie. Dokumentácia projektu AI nespomína, preto nie je jasné, akú má presne úlohu.

## Čo funguje a čo nie

Systém iOS na Galaxy S26 označuje zariadenie ako iPhone 14. Podľa Esposita funguje väčšina vecí vrátane prepínania medzi fotoaparátmi telefónu v pôvodnej aplikácii Applu. Po zatvorení iDroidu sa vrátite do Androidu.

Hlavné obmedzenia:

- iCloud nefunguje
- App Store nefunguje ani s účtom Apple
- chýba zamknutá obrazovka
- aplikácie stiahnuté z App Store sú šifrované a nespustia sa, nainštalovať možno len nešifrované súbory aplikácií

Aj vývojári uvádzajú, že na projekte sa stále pracuje a že treba počítať s nedostatkami a chýbajúcimi funkciami.

## Aký telefón potrebujete

iDroid vyžaduje telefón s Androidom, procesorom arm64 a aspoň 6 GB pamäte, odporúča sa 8 GB. Potrebných je aj 50 GB voľného miesta. Na použiteľnú grafiku treba Android 11 alebo novší a podporovaný grafický čip. Bez neho kreslí obraz procesor, čo je pomalé.

Prvé spustenie trvá niekoľko minút. Potom sa podľa dokumentácie domovská obrazovka zobrazí do minúty. Zverejnená verzia používa firmvér iOS 27.2.1 pre iPhone 14.

## Právna stránka

Projekt uvádza, že jeho repozitár neobsahuje firmvér ani kód Applu. Aplikácia sťahuje firmvér pri nastavovaní priamo zo serverov Applu. Dokumentácia zároveň upozorňuje, že na jeho používanie sa vzťahuje licencia Applu a za jej dodržanie zodpovedá používateľ. iDroid nie je spojený s Applom ani s Googlom. Reakciu Applu článok 9to5Mac neuvádza.

## Čo to znamená pre vás

iDroid je zatiaľ technický experiment pre zvedavých. Bez iCloudu a App Store iPhone nenahradí. Ak ho chcete vyskúšať, použite náhradný telefón a nemajte v ňom dôležité údaje. Aplikáciu sťahujte iba zo stránky projektu na GitHube, pretože pri takýchto populárnych projektoch sa často objavujú falošné kópie.

Ak vyvíjate aplikácie, testujte ich naďalej na skutočných iPhonoch. Náhradné jadro a prekladaná grafika sa môžu správať inak než hardvér Applu.

Zdroje: [9to5Mac](https://9to5mac.com/2026/12/22/ios-27-running-on-a-samsung-galaxy-s26-without-an-emulator/), [Dokumentácia iDroid na GitHube](https://raw.githubusercontent.com/tiann/iDroid/main/README.md)
