---
title: "Bemutatta új Cinnamon zárolási képernyőjét a Linux Mint"
description: "Akkumulátort, médiavezérlőt és értesítéseket is mutat."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-03-04 19:15
---

A Linux Mint bemutatta a Cinnamon asztali környezet újratervezett zárolási képernyőjét és képernyővédőjét, amely közvetlenül a Cinnamonba épül, és Waylanden is működik. A projektet vezető Clement Lefebvre a 2026. március 4-én közzétett februári havi hírekben írt a fejlesztésről, az OMG! Ubuntu pedig még aznap bemutatta a terveket.

## Mit mutat az új zárolási képernyő

A tervek szerint az új zárolási képernyő megjeleníti az akkumulátor töltöttségét, az időt és a dátumot, a médialejátszó vezérlőit és az olvasatlan értesítések számát. A zárolt képernyőről be lehet kapcsolni a képernyő-billentyűzetet, ujjlenyomattal lehet feloldani, és elérhető a felhasználóváltó is.

## Miért építették újra

Eddig a Cinnamonban a zárolást egy külön csomag, a cinnamon-screensaver végezte, saját folyamatként. Pythonban és C-ben írták, GTK-t használt, és Xorgra tervezték. A Mint blogja szerint az új képernyővédő már nem külön folyamat, hanem maga a Cinnamon kezeli közvetlenül a feladatot. Így ugyanazt a felületi eszközkészletet és ugyanazokat az elemeket használja, mint az asztal többi része, natív megjelenéssel és simább átmenettel az asztal és a zárolási képernyő között. A csapat ezzel a GNOME 2 korszakból örökölt kódtól is megszabadulhat.

A régi képernyővédő nem működött Waylanden. A bejegyzés szerint az új képernyővédővel a következő Cinnamon-kiadás már Wayland-kompatibilis lesz. A Linux Mint továbbra is Xorg munkamenettel indul alapból, és a blog egyértelművé tette, hogy az alapértelmezés Waylandre váltása külön kérdés. Az OMG! Ubuntu szerint Lefebvre nyitva akarja tartani ezt a lehetőséget, de nem siet vele.

## A biztonság az első

A csapat kijavított egy régóta fennálló hibát, amely miatt felébresztéskor vagy a laptop fedelének felnyitásakor egy pillanatra látszódhatott a munkamenet, mielőtt a zárolási képernyő megjelent. A hiba oka egy megjelenítési probléma volt: amikor az energiatakarékosság kikapcsolja a kijelzőt, az Xorg nem rajzolja ki a képkockákat. A javítás az új képernyővédőre vonatkozik, de a régibe is visszaportolták. Egy külön folyamat továbbra is elrejti a képernyőt, ha a képernyővédő összeomlik, így a munkamenet zárolva marad. Az új zárolási képernyőt Xorg és Wayland munkamenetben is tesztelik, hogy kiszűrjék azokat a ritka eseteket, amelyek felfedhetnék a képernyő tartalmát.

Lefebvre azt írta a képernyővédőkről, hogy jól kell kinézniük, jól kell működniük, és semmilyen körülmények között nem mulaszthatják el a felhasználó magánszférájának védelmét.

## Mikor érkezik

A következő Cinnamon-kiadás ugyanazokkal a beállításokkal hozza az új képernyővédőt, a régit pedig tartalékként megtartja. Az azt követő kiadás elhagyja a régi képernyővédőt, és egyszerűsíti, mikor és hogyan zárolódik a képernyő. Az új zárolási képernyő a 2026 későbbi részére várt, Ubuntu 26.04 LTS-re épülő Linux Mint 23-ban, valamint az új Cinnamont csomagoló más disztribúciókban jut el a felhasználókhoz.
Erről írt még: [The Linux Mint Blog](https://blog.linuxmint.com/?p=5010)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/linux-mint-cinnamon-lock-screen-screensaver), 2026. március 4.
