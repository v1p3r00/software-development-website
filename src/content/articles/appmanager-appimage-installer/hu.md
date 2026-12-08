---
title: "Könnyebben telepíthetők az AppImage-ek Ubuntun az AppManagerrel"
description: "A GTK4-es alkalmazás az uruntime-mal csatolja fel őket, így nem kell a libfuse2t64 csomag."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, alkalmazások, nyílt forráskód]
date: 2026-07-15 02:15
---

Az AppManager új, nyílt forráskódú eszköz, amellyel a Linuxos AppImage alkalmazások inkább úgy viselkednek, mint a Mac alkalmazásai. Az OMG! Ubuntu 2026. július 14-én mutatta be, és egyszerű módszernek nevezte AppImage-ek telepítésére, frissítésére és eltávolítására Ubuntun és a legtöbb más asztali disztribúción. A projektet Arnis K fejleszti, és a GitHubon kem-a/AppManager néven érhető el.

## Milyen problémát old meg

Az AppImage népszerű módja annak, hogy egy Linux-program egyetlen, telepítés nélkül futtatható fájlként terjedjen. A kényelemnek ára van. A letöltött AppImage nem jelenik meg az alkalmazásmenüben, nincs ikonja, nem frissíti magát, és könnyen elvész a Letöltések mappában. Az újabb Ubuntu-kiadások ráadásul már nem tartalmazzák a FUSE 2-t, amelyre sok AppImage-nek szüksége van az induláshoz, így a felhasználóknak gyakran kézzel kell telepíteniük a libfuse2t64 csomagot.

## Hogyan működik

Az AppManager GTK4 és libadwaita alapú alkalmazás. Ha a felhasználó duplán kattint egy .AppImage fájlra, macOS-stílusú ablak nyílik: az alkalmazás ikonját egy Applications mappára kell húzni, és kész a telepítés. A fájl a ~/Applications vagy egy választott mappába kerül, és létrejön hozzá az indító és a menübejegyzés.

Az OMG! Ubuntu szerint az eszköz ezeket is tudja:

- AppImage-ek indítása FUSE 2 nélkül, az uruntime nevű alternatív AppImage-futtatókörnyezettel.
- SquashFS és DwarFS alapú AppImage-ek támogatása.
- Meglévő AppImage-ek importálása egyenként vagy egy egész mappából.
- Alkalmazásonkénti beállítások parancssori argumentumokhoz, hordozható home és konfigurációs mappákhoz, a $PATH-hoz, környezeti változókhoz, ikonokhoz és indító kulcsszavakhoz.
- Frissítések keresése GitHub vagy GitLab kiadásokból, igény szerint ütemezve, zsync különbségi frissítéssel, ahol az alkalmazás támogatja.
- Az alkalmazás tartalmának kicsomagolása a gyorsabb indulás érdekében, több lemezhely árán. Az OMG! Ubuntu szerint ez a lépés nem vonható vissza könnyen.
- Mellékelt parancssori eszköz a telepítéshez és frissítéshez.

Az eltávolításhoz elég kijelölni az alkalmazást az AppManagerben, és a „remove” gombra kattintani.

## Hol a helye

Az OMG! Ubuntu az Ubuntu 26.04 LTS-en tesztelte az AppManagert. A fejlesztő szerint szinte bármely asztali Linux-disztribúción működik, a régebbieken is. A Gear Lever és az AppImageLauncher versenytársa. A cikk szerint a fő különbség az, hogy az AppManagernek egyáltalán nincs szüksége FUSE-ra.

## Miért fontos

A Linuxon három egymással versengő formátum létezik asztali alkalmazások terjesztésére a disztribúció saját csomagjain kívül: a Flatpak, a Snap és az AppImage. A Flatpak és a Snap beépített áruházzal, frissítéssel és asztali integrációval érkezik. Az AppImage ehhez eddig külön segédprogramokra szorult. Egy kiforrott eszköz, amely kezeli a telepítést, frissítést és eltávolítást, nagyrészt bezárja ezt a rést azoknak, akik az egyfájlos alkalmazásokat kedvelik.

Az AppManager a projekt GitHub kiadási oldaláról tölthető le.

Erről írt még az [AppManager a GitHubon](https://github.com/kem-a/AppManager).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/appmanager-appimage-installer-linux), 2026. július 15.
