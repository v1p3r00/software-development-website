---
title: "A systemd leírta, mi számít nála biztonsági résnek, és mi nem"
description: "Az új dokumentum felsorolja, milyen határokat véd a systemd a linuxos gépeken. A root, a megerősítés hiányai és a sudo parancslistái nem tartoznak ide."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, security]
date: 2027-01-02 07:10
image: /articles/systemd-security-model/share-hu.jpg
---

A systemd projekt dokumentumban rögzítette, milyen biztonsági határokat véd a szoftvere, és mely hibákat kezeli sebezhetőségként. A munkát Lennart Poettering kezdte el, a Phoronix 2027. január 1-jén számolt be róla.

A legtöbb nagy Linux-disztribúción a systemd indítja és kezeli a szolgáltatásokat, ezért rengeteg szervert érint, hogy mit tekint biztonsági hibának. A Phoronix szerint a leírás segíthet az AI-hoz és a nagy nyelvi modellekhez köthető, mostanában megszaporodott aktivitás kezelésében, mert egyértelművé teszi, mi a valódi sebezhetőség.

## Három külön fogalom

A dokumentum három gyakran összekevert dolgot választ szét:

- A biztonsági határ eltérő jogosultságú felek között húzódik. Sebezhetőség az, ha a gyengébb fél olyat tehet az erősebbel, amit nem volna szabad.
- A megerősítés (hardening) megnehezíti a támadást. Ha hiányos, az „közönséges hiba, nem sebezhetőség”.
- A védőfunkciók (safety) a balesetektől és a saját tévedéseidtől óvnak. Nem arra készültek, hogy megállítsanak egy célzottan támadó embert.

## Miben bízik meg a systemd

A projekt megbízik abban, hogy a Linux-kernel betartja, amit ígér. A rootban is teljesen megbízik. A root és a rendszer első folyamata között nincs határ, ezért az a hiba, amelyet csak root tud kiváltani, alapesetben nem számít. A nevesített kivétel a Secure Boot, a kezdeti indítókörnyezet és a gyári visszaállítás.

Az /etc és az /usr alatti beállítások megbízhatók, mert oda csak a root írhat. A saját könyvtárak és a /tmp nem azok. Az indítópartíció sem megbízható, mert nincs rajta hozzáférés-védelem, és a gépre telepített másik operációs rendszerből is módosítható.

A systemd által védett határok közé tartozik a közönséges felhasználó és a rendszer, két felhasználó, a gazdagép és a virtuális gép, valamint a hálózat és a rendszer közötti határ. A konténerek akkor tartoznak ide, ha felhasználói névteret használnak.

## Figyelmeztetések üzemeltetőknek

Több rész akkor is hasznos, ha soha nem jelentesz be hibát. A leírás szerint Linuxon a felhasználói azonosító az igazi határ. Az azonos fiókban futó programok beleavatkozhatnak egymás működésébe. Ha olyan szoftvert futtatsz, amelyben nem bízol, abból a fiókból ne használj sudót vagy a systemd saját run0 eszközét.

Ugyanilyen egyenes a szöveg azokról a beállításokról, amelyek sudóval csak kiválasztott parancsokat engednek, például egyetlen szolgáltatás állapotának lekérdezését. A szerzők így fogalmaznak: „Szerintünk ez a modell hibás, és semmit sem garantálunk vele kapcsolatban.” A programok szerkesztőt, lapozót és más segédprogramot indíthatnak, és ezeken keresztül meg lehet kerülni a korlátozást.

A Phoronix szerint önmagában a memóriahiba, a meghiúsult assertion, a kísérletiként jelölt funkció hibája és a systemd felületeit rosszul használó külső program sem számít sebezhetőségnek.

## Szigorúbb bejelentési szabályok

A projekt bejelentési útmutatója már az új dokumentumra hivatkozik. Az érvényes bejelentéshez teljes, az aktuális fejlesztői változaton működő példa kell, és annak igazolnia kell, hogy tényleg átlépi valamelyik határt. Az útmutató megjegyzi, hogy a karbantartók többsége önkéntes, és így is rengeteg átnéznivalójuk van.

A szöveg élő dokumentumnak nevezi magát, és jelzi, hogy nem teljes. Ha valami hiányzik belőle, az egyik irányban sem dönti el a kérdést.

## Mit jelent ez a vállalkozásodnak

Ha Linux-szervereket üzemeltetsz, használd ellenőrzőlistaként a dokumentumot. Nézd át azokat a sudo-szabályokat, amelyek egy-egy parancsot engedélyeznek, mert kevésbé védhetnek, mint gondolnád. A szolgáltatásoknak adj külön fiókot, hiszen a systemd a felhasználói azonosítók szétválasztására épít.

Akkor is jól jön a szöveg, ha egy vizsgálóprogram vagy tanácsadó systemd-hibát jelez. Kérdezd meg, melyik határt lépi át a talált probléma. A hiányzó megerősítést érdemes pótolni, de ez ráér a szokásos karbantartásig. A valódi jogosultságszerzés nem ér rá.

Forrás: [Phoronix](https://www.phoronix.com/news/systemd-Security-Model), [systemd Security Model](https://raw.githubusercontent.com/systemd/systemd/main/docs/SECURITY_MODEL.md), [systemd bejelentési útmutató](https://systemd.io/SECURITY/)
