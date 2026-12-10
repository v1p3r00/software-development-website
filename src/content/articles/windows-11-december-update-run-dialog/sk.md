---
title: "Decembrová aktualizácia Windows 11 prináša rýchlejšie vyhľadávanie, nové okno Spustiť a opravu zacyklených štartov"
description: "KB5135566 prestavuje vyhľadávanie na WinUI 3, mení okno Spustiť a opravuje zlyhania štartu spôsobené starým ovládačom PxHlpa64.sys pri zapnutom VBS."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Podsvietená klávesnica notebooku"
coverCredit: "Foto: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-správy, windows, microsoft]
date: 2026-12-10 07:33
---

Posledná veľká aktualizácia Windows 11 v roku 2026 je vonku a okrem bezpečnostných opráv prináša prestavané vyhľadávanie, obnovené dialógové okno Spustiť (Run) a opravu chyby, pre ktorú niektoré počítače uviazli v slučke opráv pri štarte. Kumulatívna aktualizácia KB5135566 vyšla podľa Wccftech 8. decembra v rámci Patch Tuesday pre Windows 11 vo verziách 25H2, 26H2 a podporovaných edíciách 24H2. Obsahuje aj zmeny z novembrovej voliteľnej aktualizácie KB5132057.

Bezpečnostná časť vydania je rozsiahla, tento mesiac bolo v produktoch Microsoftu opravených 1 329 zraniteľností, z toho 811 vo Windowse. Tento článok sa venuje tomu, čo sa mení pre používateľov a správcov.

## Nové vyhľadávanie a nové okno Spustiť

Vyhľadávanie vo Windowse je prestavané na WinUI 3, súčasný rámec používateľského rozhrania od Microsoftu. Microsoft sľubuje rýchlejšie vyhľadávanie a nižšiu spotrebu pamäte. Vyhľadávacie pole dokáže priamo z výsledkov vykonať jednoduché akcie, napríklad zmeniť jas obrazovky, zapnúť Bluetooth alebo prepnúť na tmavý režim bez otvárania Nastavení. V Prieskumníkovi súborov vyhľadávanie spustené z pohľadu "Tento počítač" teraz používa index vyhľadávania Windows, čo ho môže zrýchliť.

Okno Spustiť, ktoré sa otvára skratkou Win + R a desaťročia sa takmer nemenilo, dostáva vizuálnu aj funkčnú úpravu. Správa Wccftech konkrétne zmeny nepopisuje.

Ďalšie novinky:

- Rýchle nastavenia sa dajú otvoriť z režimu Xbox bez opustenia herného rozhrania.
- Nižšia latencia kurzora myši, takže pohyb by mal pôsobiť plynulejšie pri nahrávaní obrazovky a streamovaní hier.
- Windows Hello môže na kompatibilných zariadeniach krátko zvýšiť jas obrazovky, aby rozpoznávanie tváre fungovalo aj pri slabom svetle.
- Omylom aktivovanú skratku funkcie Sticky Keys možno vypnúť priamo z upozornenia.

Microsoft viaceré funkcie zavádza postupne, takže inštalácia aktualizácie nezaručuje, že sa všetky objavia hneď.

## Oprava zacyklených štartov pre staré ovládače napaľovačiek

Najdôležitejšia oprava sa týka počítačov, ktoré sa po nedávnych aktualizáciách Windows 11 nedokázali spustiť. Podľa BleepingComputer problém postihol systémy s Windows 11 24H2 alebo novším a so zapnutým zabezpečením založeným na virtualizácii (VBS), na ktorom stoja funkcie ako Integrita pamäte a Credential Guard.

"This issue occurs on devices with version 3.1.16 or earlier of the PxHlpa64.sys driver," uviedol Microsoft, teda problém sa týka zariadení s ovládačom PxHlpa64.sys vo verzii 3.1.16 alebo staršej. Tento ovládač inštalujú Adobe Photoshop Elements 9 a staršie verzie a staršie verzie napaľovacích programov Roxio, Corel alebo Sonic. Podľa Microsoftu "when virtualization-based security (VBS) is enabled, Windows cannot load the affected driver during startup", teda pri zapnutom VBS Windows nedokáže ovládač pri štarte načítať. Postihnuté počítače skončili v slučke štartov, v automatickej oprave alebo v prostredí obnovy Windows, prípadne zamrzli na logu Windows. Ovládače vo verzii 3.1.17 a novšej postihnuté nie sú.

Microsoft potvrdil, že oprava prichádza s inštaláciou KB5135566. Počítače, ktoré už uviazli, možno obnoviť aktualizáciou KB5143112 pre Quick machine recovery. Po opakovaných neúspešných štartoch by mal Windows prejsť do prostredia obnovy, kde sa aktualizácia nainštaluje automaticky, ak je Quick machine recovery zapnuté a zariadenie je online. Ak zapnuté nie je, dá sa spustiť cez Riešenie problémov, Rozšírené možnosti a Quick machine recovery.

KB5135566 tiež opravuje chyby tlače, problémy s pripojením k SQL Serveru a nesprávne správanie klávesu Copilot a rozširuje zavádzanie obnovených certifikátov Secure Boot.

## Čo to znamená pre vašu firmu

Pre IT tímy táto aktualizácia uzatvára niekoľko problémov, ktoré od októbra generovali požiadavky na podporu. Oprava pripojenia k SQL Serveru a opravy tlače sú dôležité pre kancelárie, ktoré pre ne odkladali staršie aktualizácie. Oprava zacyklených štartov sa týka každej organizácie, ktorá na starších počítačoch zapla funkcie VBS, napríklad Integritu pamäte, a kde môže byť ešte nainštalovaný starý napaľovací softvér.

Dve veci zostávajú otvorené. Microsoft priznal problém so synchronizáciou súborov u používateľov Autodesk Desktop Connector a aktívne zneužívaná zraniteľnosť v Exchange Serveri stále vyžaduje dočasné opatrenie, pretože ju tohtomesačné vydanie neopravuje.

Nové vyhľadávanie a okno Spustiť prichádzajú postupne, takže helpdesk by mal počítať s tým, že ich používatelia uvidia v rôznom čase. Microsoft plánuje obnoviť pravidelné voliteľné ukážkové aktualizácie v januári 2027.

Zdroj: [Wccftech](https://wccftech.com/windows-11s-final-major-update-of-2026-brings-faster-search-a-modernized-run-dialog-over-1300-security-vulnerabilities-addressed-across-microsoft-products/), [BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-fixes-boot-issues-caused-by-recent-windows-updates/)
