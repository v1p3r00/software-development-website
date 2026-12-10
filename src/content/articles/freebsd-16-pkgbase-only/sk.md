---
title: "FreeBSD 16.0 bude inštalovať základný systém len ako balíky, distribučné sady končia"
description: "FreeBSD Foundation potvrdila, že od verzie 16.0 bude pkgbase jediný podporovaný spôsob nasadenia základného systému. FreeBSD 15 je posledná verzia bez neho."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, open source, freebsd]
date: 2026-12-10 07:15
---

FreeBSD od verzie 16.0 opustí tradičné distribučné sady a základný operačný systém bude dodávať výhradne ako balíky. Rozhodnutie oznámila FreeBSD Foundation v blogovom príspevku 7. decembra, Phoronix o ňom informoval o deň neskôr. Riešenie s názvom pkgbase je od FreeBSD 15.0 dostupné ako technologická ukážka. Podľa Phoronixu sa FreeBSD 16.0 očakáva v decembri 2027.

## Čo pkgbase nahrádza

Inštalácia FreeBSD dlho stála na distribučných sadách, teda veľkých archívoch ako base, kernel či lib32, ktoré inštalátor rozbalí na disk. Softvér tretích strán naopak prichádza ako balíky spravované nástrojom pkg z Ports Collection. pkgbase uplatňuje rovnaký model na samotný operačný systém. Foundation to opisuje takto: "a packaged base system means that the base system is provided as a group of packages", teda zabalený základný systém sa dodáva ako skupina balíkov.

Podľa príspevku nadácie zmenu vedie tím Release Engineering s podporou tímov Core, Source Manager a Security. Hlavným argumentom je flexibilita: "Installing FreeBSD with distribution sets is inflexible as the users must take all possible components", teda s distribučnými sadami musí používateľ prevziať všetky možné komponenty. S balíkmi sa dajú nepotrebné časti vynechať, napríklad podpora 32-bitových aplikácií sa stáva voliteľnou. Foundation dodáva, že vopred pripravené sady balíkov pre bežné použitie môžu zmenšiť základný systém a uľahčiť napríklad inštalácie do kontajnerov OCI.

Mení sa aj aktualizácia. Menšie a bezpečnostné aktualizácie doteraz dodával freebsd-update ako binárne rozdiely, ktoré museli tímy Release Engineering a Security pripravovať osobitne. S pkgbase sa vymieňajú celé balíky, čo je podľa nadácie výrazne rýchlejšie. Projekty a výrobcovia, ktorí stavajú produkty na FreeBSD, si navyše môžu zostaviť vlastné upravené základné balíky.

## Čo sa mení pre používateľov a kedy

Inštalátor FreeBSD 15.0 ponúka distribučné sady popri balíkovej možnosti. Verzia 16.0 už ponúkne len inštaláciu z balíkov. FreeBSD 15 nadácia označuje za "the last supported non-packaged base version", teda poslednú podporovanú verziu bez zabaleného základu, a jej podpora skončí v decembri 2029. Kto chce používať 16.0 alebo novšiu verziu, musí prejsť na zabalený základný systém.

Existujúce systémy bude potrebné jednorazovo previesť nástrojom pkgbasify, ktorý projekt ešte vylepšuje. Príkaz freebsd-update pravdepodobne zostane, no od 16.0 bude na pozadí ovládať pkg. Táto práca nie je hotová a nadácia upozorňuje, že používatelia môžu naraziť na rozdiely. Zostavovanie zo zdrojových kódov vrátane make installworld zostáva podporované a pre tých, ktorí si systém zostavujú sami, je pkgbase voliteľný.

Projekt otvorene priznáva aj nedostatky. Postup s pkg zatiaľ nerieši konflikty pri zlučovaní konfiguračných súborov a stále sa dopĺňajú poistky, aby nezvyčajné postupy aktualizácie, napríklad zmazanie všetkých portov pred aktualizáciou, omylom neodstránili časti základného systému. Medzi otvorené úlohy patrí aj nástroj podobný freebsd-update postavený na pkg a lepšia podpora vlastných jadier. Veľkú časť práce financuje investícia od Sovereign Tech Agency a vykonáva ju Foundation.

## Čo to znamená pre vašu firmu

Firmy, ktoré prevádzkujú FreeBSD na serveroch, firewalloch alebo zariadeniach, majú zhruba rok do vydania 16.0 a tri roky do konca podpory FreeBSD 15. To stačí na otestovanie pkgbase na vetve 15.x, ktorá ho už podporuje, a na úpravu provisioning skriptov, vzorových obrazov a postupov aktualizácie. Tímy s vlastnými postupmi aktualizácie by si mali overiť, ako pkg zaobchádza so základnými balíkmi, a kto sa spolieha na lokálne úpravy konfiguračných súborov, mal by sledovať riešenie konfliktov pri zlučovaní. Výrobcovia produktov na FreeBSD získajú čistejší spôsob dodávania zoštíhlených a upravených systémov, ale budú musieť prestavať svoje nástroje na vydávanie okolo balíkov. Spätnú väzbu je možné posielať do mailing listu pkgbase.

Zdroj: [Phoronix](https://www.phoronix.com/news/FreeBSD-16-pkgbase), [FreeBSD Foundation](https://freebsdfoundation.org/blog/pkgbase-a-new-way-to-install-update-and-manage-freebsd/)
