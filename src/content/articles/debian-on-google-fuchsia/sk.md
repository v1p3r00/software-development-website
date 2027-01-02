---
title: "Experimentálny projekt spúšťa celý Debian na systéme Fuchsia od Googlu"
description: "Nezávislý projekt spúšťa na Fuchsii neupravené programy z Debianu vrátane Firefoxu a Chromia. Beží v emulátore a vyskúšate ho aj na bežnom počítači."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, open-source]
date: 2027-01-02 07:13
image: /articles/debian-on-google-fuchsia/share-sk.jpg
---

Projekt s otvoreným kódom Debian-On-Fuchsia dokáže spustiť bežné programy z Debianu s grafickou plochou na Fuchsii, operačnom systéme od Googlu. Phoronix o ňom píše 31. decembra 2026. Projekt je experimentálny a nemá spojenie s Googlom ani s oficiálnym projektom Debian.

Fuchsia nepoužíva jadro Linuxu. Stojí na vlastnom jadre Googlu s názvom Zircon, takže linuxové programy sa na nej za normálnych okolností nedajú priamo spustiť.

## Vrstva, ktorá to umožňuje

Kľúčom je Starnix, súčasť Fuchsie, ktorá umožňuje beh neupravených linuxových programov. Keď program žiada jadro Linuxu napríklad o otvorenie súboru, požiadavku prijme Starnix a vybaví ju prostriedkami Fuchsie.

Projekt na túto vrstvu kladie celý systém Debian v kontajneri. Stránka na GitHube zhŕňa cieľ takto: „Spustiť neupravené používateľské prostredie Debianu graficky na Fuchsii.“ Používateľské prostredie je všetko nad jadrom: príkazy, knižnice, plocha aj aplikácie.

## Čo funguje

Podľa stránky projektu už fungujú tieto veci:

- Debian sa spúšťa s obvyklým správcom služieb systemd
- grafická plocha so serverom Xorg, správcom okien a terminálom
- inštalácia balíkov príkazom `apt install`
- prehliadanie webu vo Firefoxe alebo Chromiu
- zvuk cez zvukový ovládač Fuchsie
- vzdialené prihlásenie cez SSH

Phoronix ukazuje aj snímku obrazovky s hrou. K dispozícii sú zostavenia pre bežné 64-bitové počítače aj pre procesory Arm. Opis neuvádza podrobné údaje o výkone a pri známych chybách odkazuje na samostatný dokument pre vývojárov.

## Ako si ho vyskúšať

Zariadenie s Fuchsiou nepotrebujete. Projekt ponúka hotový balík pre emulátor QEMU. Na počítači s Debianom alebo Ubuntu nainštalujete QEMU, stiahnete archív z najnovšieho vydania, rozbalíte ho a spustíte priložený skript. Kód má licenciu MIT.

Nechajte si ho iba na vlastnom počítači. Kontajner má verejne známe meno aj heslo a súkromný kľúč SSH je uložený priamo v repozitári. Opis varuje, že je to „bezpečné iba na localhoste“. Jeho port neotvárajte do siete a nedávajte doň osobné údaje.

## Debian bez Linuxu nie je nový nápad

Debian poznáme ako linuxovú distribúciu, no existovali aj verzie s iným jadrom. Debian GNU/kFreeBSD používal jadro FreeBSD a Debian GNU/Hurd beží na systéme Hurd z projektu GNU. Balíky sa pre ne museli zostaviť nanovo. Debian-On-Fuchsia ide inou cestou: používa tie isté balíky ako bežný linuxový počítač a preklad necháva na Starnix.

Samotná Fuchsia je známa najmä z inteligentných displejov Google Nest Hub. Google ju verejnosti neponúka ako systém pre stolové počítače a tento projekt na tom nič nemení.

## Čo to znamená pre vás

Na každodennú prácu je rozumnou voľbou naďalej Debian na Linuxe. Emulátor a vrstva kompatibility systém spomaľujú a môžu spôsobiť chyby. Dlhodobú podporu tu nikto nesľubuje.

Projekt je užitočný pre vývojárov, ktorí chcú Fuchsiu spoznať. Ukazuje, koľko skutočných programov už Starnix zvládne. Webový prehliadač je náročná skúška, pretože využíva veľa funkcií jadra.

Zaujať môže aj ľudí, ktorí pracujú s kontajnermi a vrstvami kompatibility. Na podobnom princípe fungovala prvá verzia Windows Subsystem for Linux, ktorá prekladala linuxové požiadavky pre jadro Windows. Ak chcete experimentovať, vyhraďte si večer a náhradný počítač a chyby nahláste na GitHube.

Zdroj: [Phoronix](https://www.phoronix.com/news/Debian-On-Fuchsia), [GitHub](https://github.com/flamecoals/debian-on-fuchsia)
