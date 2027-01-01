---
title: "Neo98 spúšťa plochu Windows 98 na Macoch s Apple Silicon a v Linuxe bez virtuálneho stroja"
description: "Bezplatný projekt Andreasa Horvatha ponecháva horné vrstvy Windows 98 a spodné nahrádza novým kódom. Potrebujete pôvodnú inštaláciu a produktový kľúč."
cover: "/images/library/lib-retro-computer-2/cover.webp"
coverAlt: "Domáci počítač ZX Spectrum s príslušenstvom"
coverCredit: "Foto: Marcin Wichary from San Francisco, U.S.A. / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ZX_Spectrum_and_peripherals_(2190356060).jpg"
tags: [it-správy, open-source]
date: 2027-01-01 07:08
image: /articles/neo98-windows-98-on-mac/share-sk.jpg
---

Neo98, bezplatný projekt s otvoreným kódom od vývojára Andreasa Horvatha, spúšťa plochu a programy Windows 98 na Macoch s čipmi Apple Silicon a na 64-bitových počítačoch s Linuxom. Virtuálny stroj nepotrebuje. Hackaday ho predstavil 29. decembra 2026, dva dni po vydaní verzie 0.2.39.

Neo98 neobsahuje žiadne súbory Windows. Potrebujete vlastnú kópiu Windows 98 SE a produktový kľúč.

## Starý vrch, nový základ

Emulátor alebo virtuálny stroj zvyčajne napodobňuje celý počítač a na ňom spustí kompletný starý systém. Neo98 delí Windows 98 na dve časti. Prieskumník, plocha a mnohé systémové knižnice zostávajú pôvodné. DOS, grafická vrstva GDI a hlavné knižnice KERNEL32 a USER32 sú odstránené.

Nahrádza ich vlastný kód Neo98, ktorý volania odovzdáva systému macOS alebo Linux. Známy projekt Wine funguje inak, pretože nahrádza celý Windows a jeho kópiu nepotrebuje.

Počítače s Linuxom majú rovnaký typ procesora, pre aký bol Windows 98 napísaný, takže programy na ňom bežia priamo. Čipy Apple používajú architektúru ARM. Tam 32-bitový kód počas behu prekladá komponent FEX a o staršie 16-bitové časti sa stará Unicorn.

## Čo funguje a čo nie

Plocha môže bežať na celej obrazovke alebo v okne. Na Macu možno staré programy spúšťať aj z Findera a zobrazia sa medzi ostatnými oknami. Grafiku hier, ktoré používajú DirectDraw, Direct3D, OpenGL alebo rozhranie Glide kariet 3dfx, vykresľuje moderný systém.

Podľa nemeckého webu BornCity boli vyskúšané napríklad demá hier Max Payne, StarCraft, Age of Empires a Midtown Madness. Verzia 0.2.40 opravila inštalátory hier Worms 2 a Warcraft II a zrýchlila grafiku na Macu. Vo vlastnom teste vývojára stúpol počet snímok pri rozlíšení 1920×1080 zo 174 na 721 za sekundu. Nezávisle tento údaj nikto nepotvrdil.

Známe sú aj obmedzenia:

- Kompatibilita s Windows 98 SE je neúplná a niektoré programy zlyhajú.
- Rozšírenie KernelEx, ktoré umožňuje spúšťať na Windows 98 novšie programy, zatiaľ nefunguje.
- Hry pre DOS, ktoré pristupujú priamo k hardvéru, bežia cez DOSBox.
- Predvolená obnovovacia frekvencia zostáva 60 Hz, pretože od nej závisí rýchlosť niektorých hier.

Horvath uvádza, že projekt vznikol s výraznou pomocou modelu Claude a stále obsahuje chyby. Nefunkčné programy možno hlásiť na GitHube.

## Čo potrebujete

Zoznam je krátky. Patrí doň obraz disku Windows 98 SE v angličtine, nemčine alebo španielčine, produktový kľúč a približne 2 GB voľného miesta. Mac musí mať čip M1 alebo novší. Pri verzii systému sa zdroje líšia. Niektoré správy uvádzajú macOS 15, opis projektu macOS 13.

Kód je dostupný pod licenciou GNU GPL vo verzii 2 alebo novšej, takže ho môže ktokoľvek študovať a upravovať.

## Čo to znamená pre vás

Neo98 sa hodí, ak máte staré hry, výukové programy alebo dokumenty vo formáte, ktorý otvorí iba aplikácia z 90. rokov. Pracujte s kópiami a originály majte uložené inde.

Microsoft ukončil podporu Windows 98 v júli 2006. Nepoužívajte ho na e-maily, prehliadanie webu ani heslá a spúšťajte v ňom iba programy z dôveryhodného zdroja. Ak niečo v Neo98 nefunguje, bežný emulátor celého počítača to ešte môže spustiť, hoci pomalšie.

Zdroj: [Hackaday](https://hackaday.com/2026/12/29/windows-on-arm-try-98-on-apple-silicon/), [BornCity](https://borncity.com/news/neo98-windows-98-desktop-laeuft-auf-apple-silicon-und-linux-ohne-vm/)
