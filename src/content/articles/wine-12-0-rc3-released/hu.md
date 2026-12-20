---
title: "Megjelent a Wine 12.0-rc3, 50 hibajavítással, köztük egy 19 éves hibával"
description: "A Wine 12.0 harmadik kiadásra jelöltje 50 ismert hibát javít, köztük egy 2007-es bejelentést a Reason menüiről. A stabil változat januárban jöhet."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt forráskód, wine]
date: 2026-12-20 07:24
image: /articles/wine-12-0-rc3-released/share-hu.jpg
---

A Wine projekt kiadta a Wine 12.0-rc3-at, a Wine 12.0 stabil változatához vezető út harmadik heti kiadásra jelöltjét. A december 18-án megjelent verzió a Phoronix szerint 50 ismert hibát javít az előző jelölt óta. Az egyiket 2007-ben jelentették be, vagyis 19 éves hibáról van szó.

## Egy 2007-es hiba

A mostani kör legrégebbi javítása a 10845-ös számú hiba. Ez arról szól, hogy nem működött az alkalmazásmenü a Propellerhead Reason nevű digitális hangszerkesztő programjában. A Phoronix szerint a problémát valójában megoldó kódmódosítás már október végén bekerült a Wine win32u komponensébe. A fejlesztők csak most vették észre, hogy ez a régi bejelentést is lezárta, így az rc3 listáján szerepel.

Az ilyen régóta nyitott bejelentések nem ritkák a Wine-nál. A projekt célja, hogy a Windows működését olyan pontosan újraalkossa, hogy a Windows-programok módosítás nélkül fussanak Linuxon, macOS-en és más rendszereken. A régebbi alkalmazások gyakran a Windows nehezen utánozható részleteire támaszkodnak, és a kód egyik részén végzett javítás észrevétlenül megoldhat évekkel korábban bejelentett gondokat.

## Mi javult még

A további 49 javítás sokféle szoftvert érint. A Phoronix felsorolása szerint rendbe tettek MSYS-problémákat, az Adobe Creative Cloud telepítési hibáit, játékvezérlőkkel kapcsolatos gondokat és Ubisoft Connect-hibákat. Javították, hogy az Alt+Tab nem működött a Guild Warsban, és hogy a Sony Vegas 13 nem indult el. Kezelték az Euro Truck Simulator XWayland alatti problémáit, valamint több kisebb hibát is.

A Wayland-támogatás is kapott figyelmet. A javítások érintik a billentyűzetes menünavigációt és -aktiválást az e-Racer nevű autós játékban, valamint egy hibát, amely a Steam kliensnél jelentkezett XWayland alatt. A Wayland számos Linux-disztribúcióban már az alapértelmezett megjelenítőszerver, így ezek a javítások egyre több asztali felhasználót érintenek.

Összehasonlításként: az előző jelölt, a Wine 12.0-rc2 29 hibajavítást hozott. Az első kiadásra jelölt december elején jelent meg. A jelöltek időszakában a projekt új funkciók helyett a hibák javítására koncentrál.

## Mikor jön a Wine 12.0

A kiadásra jelöltek hetente követik egymást, amíg a Wine 12.0 el nem készül. A Phoronix 2027 januárjára várja a stabil kiadást, ami illik a projekt szokásához, hogy minden év elején új stabil verziót ad ki. Az rc3 teljes változáslistája a WineHQ GitLab kiadási oldalán érhető el.

## Mit jelent ez neked

A legtöbb felhasználó számára a kiadásra jelöltek előzetest jelentenek. Aki Wine-on vagy az erre épülő eszközökön keresztül futtat Windows-szoftvert Linuxon, már most kipróbálhatja az rc3-at, ellenőrizheti, működnek-e az alkalmazásai, és a stabil kiadás előtt jelezheti a visszalépéseket. Akik például a Reasont, a Sony Vegast, a Guild Warst vagy az Euro Truck Simulatort használják, észrevehetik a konkrét javításokat. Aki stabil környezetet szeretne, megvárhatja a januári Wine 12.0-t, amikor a disztribúciók és az erre épülő projektek általában átveszik az új verziót.

Forrás: [Phoronix](https://www.phoronix.com/news/Wine-12.0-rc3-Released)
