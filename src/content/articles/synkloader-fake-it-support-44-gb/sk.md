---
title: "Falošná IT podpora presunula za 80 minút do cloudu takmer 44 GB firemných dát"
description: "Unit 42 sledoval tri prieniky v jednej organizácii. Zamestnancov presvedčili cez čet a telefón, aby spustili vzdialenú podporu a malvér SynkLoader."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, security]
date: 2027-01-01 07:23
image: /articles/synkloader-fake-it-support-44-gb/share-sk.jpg
---

Útočníci, ktorí sa vydávali za IT podporu, skopírovali z jednej organizácie približne 43,8 GB súborov do cloudového úložiska. Trvalo im to asi 80 minút. Unit 42, výskumný tím spoločnosti Palo Alto Networks, zaznamenal aktivitu od 20. novembra do 10. decembra 2026. BleepingComputer o zisteniach informoval 30. decembra.

Útočníci použili zadné vrátka s názvom SynkLoader. Chybu v softvéri nepotrebovali, pretože ich po správe alebo telefonáte vpustili samotní zamestnanci.

## Jedna organizácia, tri prieniky

Unit 42 opisuje tri prieniky v tej istej organizácii, ktorú nemenuje. So servermi útočníkov komunikovali aj počítače dvoch ďalších organizácií. Celkový počet zasiahnutých firiem nie je jasný.

Všetko sa začínalo správou z externého četovacieho účtu alebo hlasovým hovorom. Volajúci sa predstavil ako IT podpora a žiadal, aby zamestnanec spustil nástroj na vzdialenú pomoc, príkaz alebo inštalátor.

Príkaz z 20. novembra stiahol súbor, ktorého názov pripomínal aktualizáciu Microsoft Defender. Nainštaloval SynkLoader a zabezpečil, aby sa program spúšťal aj neskôr. Pri prieniku z 10. decembra útočníci počas vzdialenej podpory spustili inštalátor, ktorý vyzeral ako bežný program.

## Ako sa dáta dostali von

Útočníci 27. novembra a 10. decembra použili rovnaký príkaz nástroja AzCopy. Je to legitímny program Microsoftu na presun súborov do úložiska Azure. Keďže ho používajú aj firmy, môže jeho činnosť vyzerať ako bežná práca.

Príkaz hľadal 28 typov súborov zmenených od 1. januára 2019. Boli medzi nimi:

- schránky programu Outlook
- dokumenty Office
- zálohy databáz
- účtovné súbory QuickBooks
- výkresy AutoCAD

Výber ukazuje, že útočníci chceli firemné dokumenty, ktoré sa dajú predať alebo použiť na vydieranie. BleepingComputer pripomína, že AzCopy už v minulosti používali vydieračské skupiny. Unit 42 tento prípad s konkrétnou skupinou nespája.

## Čo SynkLoader dokáže

Bezpečnostná firma Expel opísala SynkLoader v auguste 2026. Útočníci vtedy písali zamestnancom cez Microsoft Teams v mene firemnej podpory a ponúkali falošný čistiaci program pre PowerShell.

Podľa analýzy Expelu malvér zbiera údaje o počítači a firemnej sieti, na diaľku spúšťa príkazy a prenáša obraz obrazovky. Vie zobraziť aj falošnú zamknutú obrazovku Windows 11 a ukradnúť tak heslo.

Výskumník Expelu Marcus Hutchins pripúšťa, že nástroj môže slúžiť na prípravu ransomvérových útokov. Ide o hodnotenie založené na tom, že program zisťuje veľkosť firemnej siete.

## Čo to znamená pre vašu firmu

Osemdesiat minút je menej než dlhá porada. Ak sa na upozornenie niekto pozrie až ráno, súbory sú už preč. Prvý krok však závisí od rozhovoru a ten dokáže zastaviť jasné pravidlo.

- **Určte jediný kanál podpory.** Všetkým oznámte, kto poskytuje IT pomoc a ako sa ozýva. Každú inú ponuku majú odmietnuť.
- **Volajte späť.** Koho niekto žiada o inštaláciu, má čet ukončiť a zavolať na známe číslo IT.
- **Obmedzte externé čety.** Správca môže v Microsoft Teams povoliť správy zvonka iba od schválených partnerov.
- **Sprísnite inštaláciu.** Z bežného účtu sa nemajú dať spustiť neznáme inštalátory ani programy na vzdialenú podporu.
- **Sledujte veľké nahrávania.** Požiadajte správcu IT o upozornenie, keď počítač posiela von nezvyčajne veľa dát, a to aj do známych cloudových služieb.
- **Znížte množstvo starých dát.** Súbory z roku 2019 možno ukradnúť len vtedy, ak sú stále na dostupnom disku. Potrebné archivujte a zvyšok vymažte.

Ak sa nečakane objaví zamknutá obrazovka, pred zadaním hesla stlačte Ctrl+Alt+Delete alebo Alt+Tab. Falošná obrazovka je iba program na celú plochu a toto ju môže odhaliť.

Ak už niekto podľa takých pokynov postupoval, odpojte počítač od siete, nechajte ho zapnutý pre odborníkov a hneď volajte IT. Heslo používateľa zmeňte z iného zariadenia. Najviac pomôže človek, ktorý chybu rýchlo ohlási, preto sa nikto nesmie báť trestu.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/fake-it-support-hackers-moved-44-gb-of-data-to-the-cloud-in-80-minutes/), [BleepingComputer, August 2026](https://www.bleepingcomputer.com/news/security/new-synkloader-malware-pushed-in-microsoft-teams-phishing-campaign/)
