---
title: "Wine-javítások révén újabb Photoshop-verziók is telepíthetők Linuxra"
description: "A javítások a Creative Cloud telepítőjét hozzák rendbe."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Grafikus rajzol egy tollas kijelzőn"
coverCredit: "Fotó: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-hírek, kreatív eszközök, grafika, Wine]
date: 2026-01-18 22:15
---

Egy Wine-javításcsomaggal Linuxon is működik az Adobe Creative Cloud telepítője, és vele a Photoshop. Az OMG! Ubuntu 2026. január 18-án azt írta, hogy egy PhialsBasement néven ismert fejlesztő a javításokkal a Photoshop 2021-et és a Photoshop 2025-öt is telepítette a Wine-on keresztül, amely Windows-programokat futtat Linuxon.

## Miért nem működött a telepítő

Az Adobe alkalmazásai évek óta változó sikerrel futnak Wine alatt, de a telepítő akadályt jelentett. Az OMG! Ubuntu szerint 2018 óta, amikor az Adobe átalakította, nem működött. A telepítő egy beágyazott Internet Explorer-komponensre támaszkodik, amelyet a Wine nem támogat teljesen.

A Neowin a fejlesztő jegyzeteire hivatkozva két fő problémát írt le. A Wine bizonyos JavaScript-eseményeket és azonosítókat másként kezelt, mint amit a telepítő várt, ezért megszakadt a kapcsolata a rendszerrel. A javítások után a Wine úgy viselkedik, ahogy az Internet Explorer 9. A második gond az XML volt: az Adobe telepítője lazán formázott XML-t állít elő, amelyet a Windows elfogad, a Wine által Linuxon használt libxml2 könyvtár viszont szigorú. A javítás bizonyos Adobe-adatokat CDATA szakaszokba csomagol, így a libxml2 elfogadja őket.

## Mennyire működik

A fejlesztő szerint a Photoshop 2021 vajsimán fut, bár a fogd és vidd még nem működik tökéletesen, talán a Wayland miatt. A Photoshop 2025 is telepíthető, de más tesztelők szerint ott több a gond.

## Még nincs a Wine-ban

A javítások nem részei a Wine-nak. Először pull requestként küldték be a Valve GitHubon lévő Wine-változatába, amelyből a Proton is épül, a hozzászólók pedig azt javasolták, hogy a fő WineHQ projektbe is küldjék be, hogy minden Wine-felhasználó hasznát vegye. Egyelőre aki ki akarja próbálni, annak forrásból kell lefordítania a Wine-t a javításokkal.

A fejlesztő a munkát a GitHubon, a wine-photoshop-installers tárolóban tette közzé.
Erről írt még: https://www.neowin.net/news/linux-closes-the-professional-gap-as-adobe-creative-cloud-installer-finally-runs-on-wine/

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/01/adobe-creative-cloud-linux-wine-patches), 2026. január 18.
