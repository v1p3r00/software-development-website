---
title: "Intel Arc B580 je na Linuxe o 55 percent rýchlejšia než pred rokom, ukázal test Phoronixu"
description: "Rovnakú grafickú kartu a počítač otestovali so štyrmi verziami softvéru v Ubuntu. Rozdiel priniesli nové jadro, ovládače Mesa a kompilátor Jay."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Pasívne chladená grafická karta s výstupom HDMI"
coverCredit: "Foto: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-správy, hardware, linux]
date: 2027-01-02 07:34
image: /articles/intel-arc-b580-55-percent-faster-linux/share-sk.jpg
---

Grafická karta Intel Arc B580 je na Linuxe o 55 percent rýchlejšia než so softvérom spred roka. Taký je celkový výsledok porovnania, ktoré 31. decembra 2026 vyšlo na webe Phoronix. Autorom je Michael Larabel. Karta aj počítač zostali po celý čas rovnaké, rozdiel teda prinieslo jadro systému a grafické ovládače.

Záver článku je stručný: „Výkon Intel Arc B580 za posledný rok vzrástol o 55 %.“

## Štyri verzie softvéru, jeden počítač

V testovacom počítači bol procesor Intel Core Ultra 7 270K Plus a karta Arc B580. Porovnávali sa štyri zostavy:

- **Ubuntu 25.10** s Linuxom 6.17 a Mesa 25.2, teda východiskový stav
- **Ubuntu 26.04 LTS** s Linuxom 7.0 a Mesa 26.2
- **Ubuntu 26.10** s Linuxom 7.3 a Mesa 26.2
- **ručne aktualizované Ubuntu 26.10** s vývojovou verziou Linuxu 7.5 a Mesa 26.3

Podľa Phoronixu bolo Ubuntu 25.10 prvým vydaním, v ktorom karty Intel radu B fungovali dobre bez ďalších úprav. Porovnanie teda nevychádza z pokazeného ovládača.

## Zisk sa líši podľa programu

Grafy zhrnul web Wccftech. Toto sú hlavné výsledky v rozlíšení 4K, keď sa najnovší softvér porovná s Ubuntu 25.10:

- **Cyberpunk 2077:** o 30 až 40 percent rýchlejšie podľa nastavení
- **HITMAN 3:** o 44 percent rýchlejšie na úrovni Ultra, v priemere 81,28 FPS
- **test sledovania lúčov cez Vulkan:** 2,36-násobok pôvodného výsledku

Výrazne sa zlepšili aj DDraceNetwork a YQuake2. Program ParaView na zobrazovanie vedeckých dát získal menej.

Výnimkou bola hra Batman: Arkham Knight. S najnovším softvérom sa v nej objavili chyby shaderov a rýchlejšia nebola. Najlepší výsledok, 78,36 FPS, dosiahla v bežnom Ubuntu 26.10. Larabel pripúšťa, že ide o zvyšnú chybu v novom kompilátore shaderov Jay.

## Odkiaľ sa rýchlosť vzala

Dôvodom testu bol práve Jay. Kompilátor shaderov prekladá malé programy, ktoré používajú hry, na pokyny pre grafický čip. Od verzie Mesa 26.3 Jay predvolene nahrádza starší BRW a oba sme už [porovnali v samostatnom článku](/sk/articles/intel-jay-compiler-linux-gaming/).

Celých 55 percent však nie je zásluhou samotného Jay. Test zahŕňa celý rok práce na jadre a ovládačoch Mesa a podiel jednotlivých častí neoddeľuje.

Číslo nevypovedá ani o Windowse. ComputerBase v decembri porovnal [ovládače pre Windows za dva roky](/sk/articles/intel-arc-b580-two-years-drivers/) a v hrách bez sledovania lúčov nameral priemerný nárast 16 percent. Hry, nastavenia aj východiskový stav boli iné, takže sa obe čísla nedajú priamo porovnať.

## Čo bude nasledovať

Larabel očakáva v roku 2027 ďalšie optimalizácie. Príde aj nový hardvér vrátane procesorov Nova Lake s grafikou Xe3P a jeho podpora pre Linux vzniká v tých istých ovládačoch.

Linux 7.5 bol v čase testu ešte vo vývoji. Bežní používatelia ho dostanú až po finálnom vydaní a výsledky sa dovtedy môžu mierne zmeniť.

## Čo to znamená pre vás

Ak máte Arc B580 a používate Linux, skontrolujte si verziu Mesa skôr, než začnete uvažovať o novej karte. Zobrazí ju príkaz `glxinfo -B`. Jay je predvolene zapnutý od verzie 26.3.

Nové verzie sa najskôr dostanú do distribúcií s rýchlymi aktualizáciami. V Ubuntu LTS je bezpečnejšie počkať na oficiálne aktualizácie pre hardvér než inštalovať vývojové jadro na počítač, na ktorom pracujete.

Ak po aktualizácii uvidíte v hre chyby obrazu, ako sa to v tomto teste stalo pri Batman: Arkham Knight, vráťte sa k staršej verzii a problém nahláste projektu Mesa.

Zdroj: [Phoronix](https://www.phoronix.com/review/intel-arc-battlemage-linux-2026), [Wccftech](https://wccftech.com/intel-arc-b580-gained-55-performance-in-one-year/)
