---
title: "Nyilvános bétába lépett Linuxon a Kagi Orion böngészője"
description: "Az adatvédelemre építő böngésző eddig Apple-platformokra korlátozódott."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, böngészők, adatvédelem]
date: 2026-03-16 05:15
---

A Kagi Orion böngészője Linuxon nyilvános béta állapotba jutott. Az OMG! Ubuntu 2026. március 16-án számolt be róla. Addig a linuxos változat januártól csak alfaként volt elérhető a fizető Orion+ előfizetőknek. A béta most a Kagi szavaival „(szinte) mindenki" számára nyitott, és ingyen letölthető.

## Natív WebKit-böngésző

Az Orion a Safari mögött álló WebKit motorra épül, nem a Chromiumra vagy a Firefoxra. A linuxos változat natív alkalmazás, GTK4, libadwaita és WebKitGTK felhasználásával készült, így illeszkedik a GNOME asztalhoz. Az OMG! Ubuntu a szintén erre a motorra épülő GNOME Webhez, más néven Epiphanyhoz hasonlította, de megjegyezte, hogy az Orion szélesebb funkciókészletet céloz.

A Kagi hírlevelében azt írta, tudja, hogy sokan nagyon várták, hogy kipróbálhassák az Orion böngészőt Linuxon.

## Hogyan szerezhető be

A béta Flatpakként érkezik, a GNOME 49 futtatókörnyezetre építve. A letöltési link a Kagi Orion for Linux hírlevelében és a Kagi Discord-szerverének #orion-linux csatornáján, egy kitűzött üzenetben található. Ubuntun a felhasználók a sudo apt install flatpak paranccsal telepítik a Flatpak-támogatást, majd a letöltött fájlt. Az első telepítés nagyjából 700 MB futtatókörnyezetet tölt le, amelyet más Flatpak-alkalmazások is használhatnak.

A béta nem frissíti magát, így minden új buildet kézzel kell letölteni és telepíteni.

## Mi működik és mi nem

Az OMG! Ubuntu Ubuntu 24.04 LTS-en végzett tesztjeiben a legtöbb weboldal betöltődött, és működött az alapvető lapkezelés, a könyvjelzők és a mentett jelszavak. Választható függőleges, normál vagy kompakt lapelrendezés, és a Fókusz mód is működik, bár kilépéskor visszakapcsolja a függőleges lapokat.

Több rész még befejezetlen:

- a címsorban nincs automatikus kiegészítés és előzményajánlás
- a Page Tweaks, amely adott oldalakon színsémát kényszerít vagy elemeket távolít el, megvan, de még nem működik
- az eszköztár zsúfolt az ikonoktól, és közvetlenül nem szabható testre
- a Beállítások oldal levágódott egy Full HD laptopképernyőn 125 százalékos skálázásnál

Az OMG! Ubuntu korai bétának nevezte, amely tesztelésre és hibabejelentésre való, nem napi használatra. Visszajelzést az orionfeedback.org oldalon lehet küldeni.

## Üzleti modell

Az Orion ingyenesen használható. A választható Orion+ előfizetés a fejlesztést támogatja, tesztbuildekhez ad hozzáférést, és nagyobb beleszólást ad a böngésző irányába. A böngésző nem teljesen nyílt forrású, bár a Kagi egyes összetevőit közzétette a GitHubon, és szerinte továbbiak következnek.

## Miért fontos

Szinte minden linuxos böngésző Chromiumra vagy Firefoxra épül. Egy második komoly WebKit-alapú lehetőség egy fizetős, reklámmentes keresőjéről ismert cégtől valódi választékot ad azoknak, akik a két fő motor alternatíváját keresik.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/orion-for-linux-beta-release), 2026. március 16.
