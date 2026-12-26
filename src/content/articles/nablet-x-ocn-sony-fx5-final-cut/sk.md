---
title: "Bezplatné rozšírenie nablet otvorí zábery X-OCN zo Sony FX5 vo Final Cut Pro"
description: "Verzia 1.3.1 rozšírenia pre macOS podporuje formáty C1 a C2 z FX5 a opravuje načítanie expozície. Najprv si overte verziu macOS aj Final Cut Pro."
cover: "/images/library/lib-creative-camera/cover.webp"
coverAlt: "Telo bezzrkadlového fotoaparátu s plnoformátovým snímačom"
coverCredit: "Foto: Franz van Duns / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Sony_Alpha_7R_IV_elevated_front_view_of_camera_body_with_exposed_sensor.jpg"
tags: [it-správy, video-production, sony]
date: 2026-12-26 07:11
image: /articles/nablet-x-ocn-sony-fx5-final-cut/share-sk.jpg
---

Majitelia kamery Sony FX5 môžu jej zábery X-OCN strihať priamo vo Final Cut Pro pomocou bezplatného rozšírenia od firmy nablet. Podľa CineD priniesla podporu kamery verzia 1.3.0 rozšírenia nablet X-OCN Media Extension a aktuálna verzia 1.3.1 upravuje aj to, ako sa pracuje s expozíciou importovaných klipov.

## Čo rozšírenie robí

X-OCN je komprimovaný záznamový formát Sony, ktorý ponecháva priestor na úpravu expozície a farieb po nakrúcaní. Final Cut Pro ho sám neotvorí. Rozšírenie nablet pridáva podporu na úrovni macOS, takže klipy sa dvojitým kliknutím otvoria aj v QuickTime Playeri a v ďalších programoch, ktoré podporujú Apple Media Extensions. Súbory musia byť v kontajneri MXF.

FX5 zaznamenáva v troch úrovniach kvality, X-OCN LT, C1 a C2, a zvládne aj 32-bitový zvuk s pohyblivou rádovou čiarkou. Podľa údajov Sony, ktoré uvádza CineD, sú súbory C1 o 25 percent menšie než LT a súbory C2 o ďalších 20 percent menšie než C1.

Rozšírenie pracuje aj so zábermi z kamier VENICE, BURANO, F65, F55 a F5. Staršie súbory Sony RAW podporuje od verzie 1.1.0.

## Skontrolujte expozíciu starších projektov

Zmena vo verzii 1.3.1 je dôležitá pre tých, ktorí nakrúcajú v režime Cine EI s expozičným indexom odlišným od základnej hodnoty ISO kamery. Rozšírenie teraz pri importe použije pôvodnú hodnotu. Ak ste také klipy vložili do Final Cut Pro so staršou verziou, pred odovzdaním projektu ich expozíciu znova skontrolujte.

## Nastavenia vo Final Cut Pro

Tlačidlo Edit RAW Properties v paneli Info otvorí tieto ovládacie prvky:

- **Teplota farieb:** 2 000 až 15 000 K
- **Odtieň:** -100 až +100
- **Expozičný index:** ISO 80 až 32 000 a posun najviac o jeden stupeň v oboch smeroch
- **Ostrosť:** iba pre X-OCN, nie pre staršie súbory RAW
- **Výstupný farebný priestor:** Scene Linear / 2020, S-Log3 / S-Gamut3 alebo S-Log3 / S-Gamut3.Cine

CineD pripomína aj odporúčanie Apple. Pri importe vypnite vytváranie optimalizovaných a proxy médií. Inak treba prekódované súbory pred zmenou nastavení RAW vymazať.

## Ktoré verzie potrebujete

Základné formáty X-OCN, teda XT, ST a LT, vyžadujú macOS 15.6 Sequoia a Final Cut Pro 11.1. Pre C1, C2 a 32-bitový zvuk z FX5 uvádza stránka produktu macOS 26 Tahoe a Final Cut Pro 12.4. CineD si však všíma, že iná časť príručky spomína Final Cut Pro 13 alebo novší. Kým to nablet neobjasní, vyskúšajte najprv krátky klip.

Dostatočne rýchly musí byť aj počítač, pretože spracovanie X-OCN je výpočtovo náročné. Dôležité je aj úložisko. FX5 zaznamenáva 5K open gate pri 24 snímkach za sekundu v kvalite LT rýchlosťou 721 Mb/s, teda asi 90 MB za sekundu. Podľa nášho výpočtu je to približne 325 GB za hodinu.

## Inštalácia

Rozšírenie je bezplatné. Odkaz na stiahnutie posiela nablet e-mailom a účet nepotrebujete. Po inštalácii zapnite v Systémových nastaveniach v časti Login Items & Extensions položky nablet X-OCN Decoder aj Processor a reštartujte Final Cut Pro. Aktuálny by mal byť aj balík Pro Video Formats od Apple.

## Čo to znamená pre vás

Ak nakrúcate na FX5 a striháte vo Final Cut Pro, klipy X-OCN už nemusíte najprv konvertovať v inom programe. Pred platenou zákazkou si s krátkou skúšobnou nahrávkou prejdite celý postup: import, farby, zvuk a export.

Neaktualizujte macOS ani Final Cut Pro uprostred projektu len pre toto rozšírenie. Ak pracujete v DaVinci Resolve, nepotrebujete ho, pretože verzia 21.0.4 podporuje FX5 už od leta. Pre Avid Media Composer ponúka nablet samostatný doplnok, ktorý aktualizoval v auguste.

Zdroj: [CineD](https://www.cined.com/nablet-x-ocn-media-extension-final-cut-pro-sony-fx5/)
