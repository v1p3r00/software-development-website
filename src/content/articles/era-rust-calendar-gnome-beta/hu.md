---
title: "Bétába lépett az Era, a GNOME Rustban írt naptára"
description: "Az alkalmazás a Flathubról telepíthető."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, nyílt forráskód, asztali környezet]
date: 2026-09-26 06:15
---

Bétába lépett az Era, egy Rustban írt új naptáralkalmazás a GNOME asztali környezethez, és már elérhető a Flathubon. A projekt szép és gyors alkalmazásként írja le magát, felülete GTK4-re és libadwaitára épül, és alkalmazkodik a különböző ablakméretekhez. Az OMG! Ubuntu 2026. szeptember 26-án számolt be a bétáról.

## Mit tud az Era

Az Era lefedi egy asztali naptár fő feladatait. Lehet benne dátumok között lapozni, eseményeket felvenni, szerkeszteni és keresni, valamint online szolgáltatókkal szinkronizálni. Éves, havi és napirend nézetet kínál, valamint egy oldalsávot több naptár kezeléséhez. Az eseményszerkesztőben megadható az esemény neve, ideje és hossza, hogy ismétlődik-e vagy egyszeri, valamint a helyszín vagy a videokonferencia linkje.

Az OMG! Ubuntu szerint a felület nagyon letisztult és jól alkalmazkodik. Mivel libadwaitát használ, az Era követi a GNOME tervezési irányelveit, és keskeny ablakokhoz is igazítja az elrendezést, így GNOME-alapú környezetet futtató linuxos telefonokon is használható.

## Hogyan tárolja az eseményeket

Az Era nem közvetlenül kommunikál a naptárszolgáltatásokkal. Az Evolution Data Servert (EDS) használja, ugyanazt a háttérrendszert, amelyet a GNOME Naptár és más GNOME alkalmazások, mégpedig egy Clepsydre nevű köztes rétegen keresztül. Ez a réteg azt szolgálja, hogy később más háttérrendszerek is beköthetők legyenek. Az események tárolhatók helyben, importálhatók .ics fájlokból, vagy szinkronizálhatók az EDS által támogatott szolgáltatókkal.

## Ki áll mögötte

A projekt a GNOME GitLabján található, a TitouanReal fiók alatt. A béta a Flathubról telepíthető, az org.gnome.gitlab.TitouanReal.Era azonosítóval.

## Miért fontos

A GNOME-nak már van saját Naptár alkalmazása, és Linuxra több más naptárkliens is létezik. Az Era a Rustban írt új GNOME alkalmazások hullámába tartozik. A nyelv a memóriabiztonsága és a jó GTK kötései miatt népszerű lett a GNOME közösségben. Bétaként még lehetnek benne hibák, de a GNOME felhasználóknak újabb lehetőséget ad egy letisztult, gyors naptárra, amely illeszkedik az asztal mai dizájnjához.

Erről írt még: [Flathub](https://flathub.org/en/apps/org.gnome.gitlab.TitouanReal.Era)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/era-rust-calendar-gnome-beta), 2026. szeptember 26.
