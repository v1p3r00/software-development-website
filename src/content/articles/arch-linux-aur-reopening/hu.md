---
title: "Nincs dátum az AUR újranyitására, az Arch Linux szerint akkor tér vissza, ha kész lesz"
description: "A felhasználói csomagtárat az idei kártevőhullámok után zárták le. Megbízható közzététel, jelentés gomb és szigorúbb átvételi szabályok készülnek."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, security]
date: 2026-12-24 07:11
image: /articles/arch-linux-aur-reopening/share-hu.jpg
---

Az Arch Linux csapata nem tűzött ki dátumot az Arch User Repository újranyitására. A novemberi havi jelentés szerint az AUR akkor nyílik meg újra, amikor elkészül. A jelentésről december 22-én írt a Phoronix.

Az AUR felhasználók által készített csomagleírások gyűjteménye. Az Archot használók innen szerzik be azokat a programokat, amelyek hiányoznak a hivatalos tárolókból. Bárki hozzájárulhatott, ettől volt hasznos, és ettől volt könnyű visszaélni vele.

## Miért zárták be

A támadók idén sok AUR-csomagot törtek fel, és több hullámban kártevőt terjesztettek velük. A felhasználók által beküldött csomagokban spam és trágárság is megjelent. A csapat leállította a csomagok átvételét, és a hozzáférést is lezárta.

Az átvétel azt jelenti, hogy valaki magára vállal egy csomagot, amelynek nincs már karbantartója. Az ilyen csomagban a közösség addigra megbízhat, ezért vonzó célpont.

A jelentés szerint a csapat azért alakítja át a folyamatot, hogy visszatartsa az év korábbi részében hullámokban érkező kártevőáradatot. Türelmet kér, és a hibakövetőre mutat, ahol nyomon követhető a munka.

## Mi készül

A Phoronix több, fejlesztés alatt álló változást sorol fel:

- védelem a commitokban szereplő hamis e-mail-címek ellen
- megbízható közzététel (trusted publishing)
- az elavult csomagok automatikus megjelölése
- a kiemelten fontos csomagok átvételének letiltása
- gomb a kártékony csomagok jelentésére

Azt nem tudni, melyiknek kell elkészülnie az újranyitás előtt.

## Mi van még a jelentésben

A hónap fő témája a biztonság volt. A csapat több sürgős sebezhetőséget javított, köztük a java4shell nevűt, és a lehető leghamarabb kiadta a javításokat. Az Arch átállt az OpenSSL 4.0-ra is. Ezt a könyvtárat sok program használja titkosított kapcsolatokhoz.

Allan McRae, az Arch és a Pacman csomagkezelő régi fejlesztője távozott a projektből. A jelentés megköszöni a munkáját.

Sokat kellett várniuk azoknak, akik GitLab-fiókot kértek a projekthez. A csapat ezen a folyamaton is dolgozik.

## Mit jelent ez neked

A lezárás az AUR-t érinti, a hivatalos Arch-tárolókba továbbra is érkeznek a frissítések. Ha Archot vagy arra épülő rendszert használsz, most ezeket érdemes megtenned:

- A `pacman -Qm` paranccsal listázd ki azokat a csomagokat, amelyek nem a hivatalos tárolókból származnak.
- Töröld, amelyikre már nincs szükséged. Amíg az AUR zárva van, onnan nem kapnak frissítést.
- A többihez keress változatot a hivatalos tárolókban, Flatpakként vagy közvetlenül a fejlesztőnél.
- Óvatosan bánj az AUR nem hivatalos másolataival. Ugyanazok a rossz csomagok lehetnek bennük.

Ha az AUR visszatér, minden telepítés előtt olvasd el a csomag leírófájlját. Az új ellenőrzések csökkentik a kockázatot, de a tartalom továbbra is felhasználóktól jön majd.

Források: [Phoronix](https://www.phoronix.com/news/Arch-Linux-AUR-When-Ready), [az Arch Linux havi jelentése](https://monthly-reports.archlinux.page/2026/11/)
