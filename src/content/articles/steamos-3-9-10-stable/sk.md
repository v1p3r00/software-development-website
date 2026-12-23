---
title: "SteamOS 3.9.10 je stabilný, beta 3.10.3 prináša funkcie HDMI 2.1 a Linux 7.3"
description: "Stabilná verzia opravuje varovania o nabíjačke a chybu ovládačov. Beta má nové jadro, HDMI 2.1 na AMD a lepšiu podporu kariet NVIDIA."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, steam]
date: 2026-12-23 07:20
image: /articles/steamos-3-9-10-stable/share-sk.jpg
---

Valve vydal SteamOS 3.9.10 pre všetkých používateľov stabilného kanála a oveľa väčší SteamOS 3.10.3 presunul do bety. O oboch vydaniach písal 22. decembra GamingOnLinux. Stabilná aktualizácia prináša niekoľko opráv, beta má nové jadro, novšie pracovné prostredie a funkcie HDMI 2.1 pre grafiku AMD.

## Čo opravuje stabilná verzia

Zoznam zmien v SteamOS 3.9.10 je krátky:

- menej falošných varovaní o pomalej nabíjačke, najmä pri nastavenom limite nabíjania alebo s adaptérom, ktorého výkon len tesne stačí
- oprava pre niektoré Xbox ovládače Victrix, ktoré mali problém od verzie 3.9.8
- bezpečnostné aktualizácie a vyššia stabilita

## HDMI 2.1 a novší základ v bete

SteamOS 3.10.3 stojí na Linuxe 7.3 a aktualizovanom základe Arch Linuxu. Na grafike AMD podporuje tri súčasti HDMI 2.1: premenlivú obnovovaciu frekvenciu (VRR), automatický režim nízkej odozvy (ALLM) a rýchlejšie spojenie FRL, potrebné pre vysoké rozlíšenia a frekvencie. Najviac to oceníte, ak máte počítač pripojený k televízoru. Externé displeje s frekvenciou 240 Hz a viac už nie sú obmedzené tesne pod svojou skutočnou hodnotou.

Režim pracovnej plochy prechádza z Plasmy 6.7.3 na 6.8.2. Na hovorenie po stlačení klávesu môžete použiť aj samotný Control alebo Alt a panel Bluetooth opäť zobrazuje stav batérie ovládačov DualShock 4 a DualSense.

## Handheldy, Steam Machine a Steam Frame

Viaceré opravy sa týkajú konkrétnych zariadení:

- **ASUS ROG Xbox Ally X20:** HDR, nastavenie jasu a funkčný zvukový výstup
- **MSI Claw A8:** podpora vstavaného mikrofónu
- **Legion Go 2 a ďalšie zariadenia s AMD:** vyšší grafický výkon pri zapnutom IOMMU
- **Steam Machine:** lepšia spolupráca s niektorými zvukovými zostavami cez HDMI ARC a eARC a oprava pomalého vypínania v niektorých konfiguráciách
- **Steam Frame:** vyššia priepustnosť a nižšia odozva bezdrôtového spojenia

Pri premenlivej obnovovacej frekvencii je časovanie snímok s obmedzovačom plynulejšie a rozhranie Steamu menej bliká. Opravené sú aj chyby zobrazenia v hrách ako Minecraft, Control a UBOAT.

## Pokrok na kartách NVIDIA

Beta zlepšuje celkovú stabilitu a výkon na kartách NVIDIA a na generácii Turing a novších pridáva podporu mesh shaderov. Odstraňuje aj poškodený obraz v hrách Shadow of the Tomb Raider a The Surge 2.

Zmeny sú aj pod povrchom. Starší ovládač ntfs-3g nahrádza podpora NTFS priamo v jadre a pokračuje práca na experimentálnom šifrovaní domovského priečinka. Zoznam uvádza opravy ôsmich očíslovaných bezpečnostných chýb, chyby jadra do toho nepočíta.

## Čo to znamená pre vás

Ak vaše zariadenie funguje dobre, zostaňte na stabilnom kanáli a nainštalujte si 3.9.10. Ak máte nový handheld, počítač s AMD pri televízore s HDMI 2.1 alebo kartu NVIDIA, beta môže vyriešiť problém, ktorý naozaj máte. Prepnete sa v ponuke Settings, System, System Update Channel.

Beta môže priniesť nové chyby, preto na ňu neprechádzajte tesne pred cestou alebo dlhým herným večerom. Najprv si overte, že máte uložené pozície v cloude. Dátum stabilnej verzie 3.10 zverejnené poznámky neuvádzajú.

Zdroj: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/steamos-3-9-10-and-steamos-3-10-3-beta-released-with-major-upgrades/)
