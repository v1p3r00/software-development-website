---
title: "Microsoft potvrdil, že Správca úloh vo Windows 11 ukazuje nesprávnu frekvenciu CPU"
description: "Po novembrovej aktualizácii KB5132057 môže Správca úloh zobrazovať zamrznutú alebo nízku frekvenciu procesora. Ide len o chybu zobrazenia."
cover: "/images/library/lib-hw-cpu-2/cover.webp"
coverAlt: "Procesorový modul s rozvádzačom tepla"
coverCredit: "Foto: Thomas Schanz / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:HP-HP9000-PARISC-PA8000-CPU_005.jpg"
tags: [it-správy, softvér, windows]
date: 2026-12-13 07:39
image: /articles/windows-task-manager-cpu-clock-bug/share-sk.jpg
---
Microsoft potvrdil, že Správca úloh vo Windows 11 môže po posledných aktualizáciách zobrazovať nesprávnu frekvenciu procesora. Firma problém v sobotu 12. decembra zaradila do zoznamu známych chýb Windows 11 a zdôrazňuje, že ide iba o chybu zobrazenia. Procesory naďalej normálne zvyšujú takt a skutočný výkon neklesá.

Podľa webu Pureinfotech sa chyba najprv spájala s voliteľnou novembrovou aktualizáciou KB5132057, ktorá posunula Windows 11 na zostavy 26300.10075 (26H2) a 26200.10075 (25H2). Používatelia hlásia, že problém pretrváva aj po neskorších aktualizáciách vrátane decembrovej bezpečnostnej aktualizácie KB5135566.

## Čo používatelia vidia

Na postihnutých počítačoch zostáva hodnota „Rýchlosť“ na karte procesora v Správcovi úloh na základnej frekvencii alebo na nízkej pevnej hodnote, aj keď čip pracuje naplno. Nástroje HWiNFO a CPU-Z na tých istých strojoch ukazujú bežné zvyšovanie taktu.

Podľa zhrnutia Pureinfotech Microsoft opisuje, že postihnuté zariadenia môžu zobrazovať základnú frekvenciu procesora alebo pevnú nízku hodnotu. Hlásenia sa týkajú procesorov Intel aj AMD a verzií Windows 11 24H2, 25H2, 26H1 a 26H2.

Wccftech chybu zopakoval na hernom notebooku MSI Vector 16 HX s procesorom Intel Core i9-14900HX. Počas hrania Správca úloh ukazoval 1,90 GHz, zatiaľ čo RivaTuner Statistics hlásil približne 3,50 GHz. Podľa webu chyba pretrvala aj po núdzovej oprave KB5143579 z 10. decembra a objavila sa na notebookových procesoroch Intel aj AMD.

## Hlásenia sa kopia mesiac

Prvé hlásenie od používateľa sa na fóre Microsoft Tech Community objavilo 23. novembra. Dňa 4. decembra už poznámky k zostave 26340.10147 v kanáli Experimental uvádzali podobnú chybu ako vyšetrovanú. Oficiálne potvrdenie prišlo tento týždeň.

Microsoft sľubuje opravu v niektorej z budúcich aktualizácií, dátum však neuvádza. Chyba je nepríjemná hlavne tým, že zavádza. Kto vidí notebook zaseknutý na 1,90 GHz, ľahko začne podozrievať prehrievanie, nastavenie napájania alebo poruchu hardvéru.

## Ako to obísť

Kým nepríde oprava, je najlepšie hodnotu rýchlosti v Správcovi úloh ignorovať a použiť iný nástroj:

- HWiNFO64 ukazuje správne frekvencie aj podrobné údaje zo senzorov.
- CPU-Z zobrazuje skutočný takt jadier.
- ThrottleStop, ktorý odporúča Wccftech, ukazuje správne hodnoty v každom režime napájania.

Niektorí používatelia uvádzajú, že odinštalovanie KB5132057 zobrazenie opraví. Microsoft tento postup nepotvrdil ani neodporúča a s aktualizáciou zmiznú aj jej bezpečnostné opravy.

## Čo to znamená pre vašu firmu

IT tímy často dostávajú hlásenia o „pomalom“ počítači na základe snímok zo Správcu úloh. Táto chyba môže vyvolať falošné poplachy v celom vozovom parku počítačov.

- Upozornite helpdesk, že nízka zamrznutá frekvencia CPU na aktualizovaných strojoch s Windows 11 je známa chyba zobrazenia.
- Pred výmenou hardvéru alebo zmenou politík napájania overte skutočný takt cez HWiNFO alebo nástroje na správu koncových zariadení.
- Neodinštalúvajte kvôli tomuto kozmetickému problému bezpečnostné aktualizácie. Sledujte stránku Windows release health.

Zdroj: [Pureinfotech](https://pureinfotech.com/windows-11-task-manager-cpu-speed-bug/), [Wccftech](https://wccftech.com/windows-11-task-manager-bug-displays-underclocked-cpu-speeds/)
