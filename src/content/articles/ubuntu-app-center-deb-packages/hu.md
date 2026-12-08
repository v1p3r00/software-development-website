---
title: "Deb csomagokat is kezel az Ubuntu App Center"
description: "A felhasználók az Ubuntu tárolóiból telepített csomagokat is láthatják és kezelhetik, nem csak a snapeket."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-03-26 17:45
---

Az Ubuntu App Center mostantól a snapek mellett a telepített Deb csomagokat is listázza és kezeli. Az OMG! Ubuntu 2026. március 26-án számolt be a változásról. A funkció az áprilisban érkező Ubuntu 26.04 LTS-hez készült, de korábbi Ubuntu-verziókra is eljuthat, mert az App Center snapként frissül.

## Mi változik

Eddig az App Center Kezelés részében csak a telepített snapek jelentek meg. Az Ubuntu tárolóiból Deb csomagként telepített alkalmazások hiányoztak a listáról. A frissítéssel ezek a snapek mellett megjelennek a Telepített alkalmazások fejléc alatt.

Egy új Csomagtípus legördülő menüvel csak a snapek, csak a Debek vagy mindkettő mutatható, alapból mindkettő. A Deb csomagok rendezhetők a legutóbbi vagy legrégebbi frissítés, a méret vagy a telepítés dátuma szerint.

Technikailag a funkció a PackageKitet és az AppStreamet használja, két szabványos Linux-összetevőt a csomagok és az alkalmazásadatok kezelésére. A munka az App Center tárolójának 2046-os pull requestje.

## Egy régi hiány pótlása

Az App Center az Ubuntu 23.10-ben érkezett a korábbi Ubuntu Software, a GNOME Software egy leágazása helyett. Kezdettől kereshetett és telepíthetett Deb alkalmazásokat. Az eltávolításukhoz azonban grafikus felületen minden alkalmazás saját oldalára el kellett menni, mert nem volt lista a telepített Debekről. Az új nézet ezt oldja meg.

## Snapes változások is

Ugyanez a frissítés kisebb változásokat hoz a snapekhez. A telepített snapek oldalán megjelenik egy Megnyitás gomb, a legördülő menüben pedig egy Visszaállítás lehetőség, amely a snap előző verziójára áll vissza. Egy külön javaslat, a 2057-es pull request a snap eltávolításakor az alkalmazás adatait is törölné, de akkor még nem olvasztották be.

## Van még mit javítani

Az OMG! Ubuntu szerzője, Joey Sneddon üdvözölte a funkciót, de bírálta az App Center kialakítását. Az alkalmazás GTK helyett Flutterrel és Darttal készült, ezért vizuálisan eltér a GNOME asztal többi részétől, és fél képernyőre igazítva sem méreteződik jól. Flatpak-támogatás nem része a változásnak.

## Miért fontos

A legtöbb Ubuntu-felhasználó gépén snapek és Debek is vannak. Ha mindkettő egy helyen látható és eltávolítható, az alapértelmezett alkalmazásbolt teljesebb eszközzé válik, és egyszerű feladatokhoz kevésbé kell a terminál.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/ubuntu-app-center-deb-management), 2026. március 26.
