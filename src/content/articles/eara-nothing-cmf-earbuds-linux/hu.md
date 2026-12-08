---
title: "Linuxon is kezelhetők a Nothing és CMF fülhallgatók az EarA-val"
description: "A nyílt forrású GTK4-es alkalmazás és parancssori eszköz a Nothing Ear (a) és a CMF Buds 2 zajszűrését állítja."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, nyílt forráskód, hang]
date: 2026-10-30 05:15
---

Egy új, nyílt forrású alkalmazás, az EarA lehetővé teszi a linuxosoknak, hogy a Nothing és CMF fülhallgatókat az asztali gépről vezéreljék, a telefonos alkalmazás nélkül. Az alkalmazásról Joey Sneddon írt az OMG! Ubuntun 2026. október 30-án.

## Mit tud

A Nothing és olcsóbb márkája, a CMF olyan vezeték nélküli fülhallgatókat árul, amelyek beállításait általában a Nothing X alkalmazással lehet módosítani Androidon vagy iOS-en. Az EarA ezek közül sokat elhoz Linuxra. Az OMG! Ubuntu és a projektoldal szerint képes:

- váltani a zajszabályozás és az aktív zajszűrés (ANC) szintjei között
- be- és kikapcsolni a személyre szabott ANC-t, a fülbe helyezés érzékelését és az alacsony késleltetésű módot
- beállítani a gesztusokat a támogatott modelleken
- mutatni a fülhallgatók és a tok töltöttségét
- használni a Find My Earbuds funkciót
- hangolni a hangzást 8 sávos hangszínszabályzóval, EQ-előbeállításokkal és basszuskiemeléssel

Parancssoros eszköz is van a terminált kedvelőknek, így a változtatások szkriptelhetők, például billentyűparanccsal is lehet ANC-módot váltani.

## Támogatott fülhallgatók

A fejlesztő, aki a GitHubon oneydef néven teszi közzé a projektet, a Nothing Ear (a) és a CMF Buds 2 modellt tesztelte. A tesztelt eszközök listája a projekt tárolójában található. Más, ugyanazt a Bluetooth-protokollcsaládot használó modelleknek is működniük kell, de egyes beállítások attól függnek, mit támogat az adott modell hardvere.

## Telepítés

Az EarA GTK4-gyel, a GNOME-alkalmazások eszközkészletével készült, így jól illik a GNOME-alapú asztalokra, például az Ubuntuéra. Elérhető Flatpakként a Flathubon, DEB csomagként Ubuntura és AppImage formában. Az AppImage csak 64 bites x86-os gépekre készült.

## Alternatívák

Nem az EarA az egyetlen lehetőség. Az OMG! Ubuntu a szintén a Flathubon elérhető Budslinkre hívja fel a figyelmet, amely a Nothing és CMF fülhallgatók mellett az Apple, a Samsung, a Google, a Redmi, a OnePlus és más gyártók modelljeit is támogatja. Az EarA egyetlen fülhallgatócsaládra összpontosít, és annak beállításait igyekszik mélyebben lefedni.

## Miért fontos

A vezeték nélküli fülhallgatók egyre inkább telefonos alkalmazásokra támaszkodnak az alapbeállításokhoz is, így a linuxos asztali felhasználóknak kevesebb lehetőségük marad. Maga a Bluetooth-hang működik Linuxon, de az olyan funkciókhoz, mint a zajszűrési módok és a hangszínszabályzó-beállítások, általában a gyártó alkalmazása kell. Az EarA-hoz hasonló közösségi projektek, amelyek kiderítik, hogyan kommunikál a fülhallgató az alkalmazással, ezt a hiányt pótolják. Aki Nothing vagy CMF fülhallgatót használ linuxos laptoppal, telefon nélkül válthat módot és nézheti meg az akkumulátort.

Erről írt még az [EarA a Flathubon](https://flathub.org/en/apps/io.github.oneydef.eara).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/cmf-nothing-earbuds-linux-companion-app), 2026. október 30.
