---
title: "A GNOME 50-ből kikerült a Google Drive elérése"
description: "Eltűnt a kapcsoló, amely a Nautilusba csatolta a Google Drive-ot, a levelezés, a naptár és a névjegyek továbbra is szinkronizálnak."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, GNOME]
date: 2026-03-31 02:15
---

A GNOME 50-ben már nem lehet csatolni a Google Drive-ot a Fájlok alkalmazásban. Eltűnt a lehetőség, hogy a GNOME Online fiókokon keresztül a Nautilus oldalsávjából böngésszük a Drive-ot, az ok pedig egy karbantartatlan könyvtár. Az OMG! Ubuntu 2026. március 30-án számolt be a változásról. Mindenkit érint, aki az Ubuntu 26.04 LTS-re frissít, mert az a GNOME 50-et használja.

## Mi változott

A felhasználók továbbra is bejelentkezhetnek Google-fiókjukba a GNOME Online fiókokban levelezéshez, névjegyekhez és naptárhoz. A „Fájlok” kapcsoló viszont, amely a Google Drive-ot a Nautilusba illesztette, megszűnt. Az Ubuntu 26.04 bétában a kapcsoló még megjelenhet, de nem működik: a Drive megnyitása a Nautilusban hozzáférési hibát ad. A kapcsolót elrejtő frissített csomagok már érkeznek az Ubuntu fejlesztői buildjeibe.

A korábbi GNOME-verziók, köztük az Ubuntu 24.04 LTS-ben lévő, még támogatják a Drive-ot. Akik 24.04-ről 26.04-re frissítenek, elveszítik ezt az integrációt.

## Az ok: libgdata

A GNOME Drive-támogatása a libgdata könyvtárra épült, amely a GNOME-alkalmazásokat a Google API-jaihoz kapcsolja. Közel négy éve nincs aktív karbantartója. 2022 decemberében Michael Catanzaro GNOME-fejlesztő önkénteseket keresett, és figyelmeztetett, hogy az integrációk leállnak, ha senki nem vállalja. Senki nem vállalta.

2025-ben a GVFS, amely a Nautilusnak hozzáférést ad a távoli tárolókhoz, megszüntette a libgdata-függőséget. A GVFS fejlesztői azt írták, hogy a libgdata karbantartatlan, és már csak ez tartja a GNOME-ban a libsoup2-t. A régi libsoup2 HTTP-könyvtár maga is karbantartatlan, és a Debian biztonsági nyilvántartása szerint ismert sebezhetőségei vannak. Az eltávolítás biztonsági döntés volt.

## Nincs könnyű visszaút

A GNOME Discourse fórumán Emmanuele Bassi GNOME-fejlesztő megerősítette, hogy a funkció már nem támogatott, és azt javasolta, hogy aki vissza szeretné kapni, keresse meg a GVFS karbantartóját. Catanzaro hozzátette, hogy annyi idő telt el, hogy a libgdata már archivált, így akkor sem lehet hozzájárulni, ha valaki szeretne. A funkció visszahozásához valószínűleg a libgdata forkjára lenne szükség. Hivatalos pótlás nincs tervben, és a Google sem kínál natív Drive-klienst Linuxra.

## Mit használjunk helyette

Egyelőre a legegyszerűbb alternatíva az rclone. A parancssori eszköz elérhető az Ubuntu tárolóiban, helyi mappaként tudja csatolni a Google Drive-ot, és egyszeri beállítást igényel a GNOME Online fiókokon kívül. Akik nem szeretnék a terminált használni, azoknak grafikus felületek is léteznek az rclone-hoz.

## Miért fontos

A fájlkezelőbe épített Google Drive azon kényelmi funkciók egyike volt, amelyektől a GNOME a mindennapi felhőszolgáltatásokkal integráltnak érződött. Eltávolítása megmutatja, mibe kerül az önkéntesek által karbantartott könyvtárakra támaszkodni: ha egy komponenst senki nem tart karban, idővel biztonsági kockázattá válik, és mennie kell.
Erről írt még: [GNOME Discourse](https://discourse.gnome.org/t/google-drive-in-gnome-50/34417/2)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/google-drive-not-working-nautilus-ubuntu-26-04), 2026. március 31.
