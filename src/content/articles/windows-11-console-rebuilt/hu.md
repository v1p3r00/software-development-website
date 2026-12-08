---
title: "Regex-keresést, Sixel-képeket és tízszeres sebességet kap a Windows 11 konzolja"
description: "A változások a Canary csatorna 29558-as buildjében jelentek meg."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, Windows, fejlesztőeszközök]
date: 2026-03-31 16:15
---

A Microsoft évek óta a legnagyobb átalakítást végzi a Windows beépített konzolján. A Windows 11 Insider Preview Build 29558.1000, amely 2026. március 30-án jelent meg a Canary csatornán, gyorsabb szövegkiírást, új megjelenítőmotort, beágyazott képeket és jobb akadálymentességet hoz a klasszikus konzolablakba. A Help Net Security 2026. március 31-én számolt be a változásokról.

## Kód a Windows Terminalból

A konzolablak az az ablak, amely a Parancssorhoz, a PowerShellhez és más parancssori programokhoz nyílik meg, ha nem a Windows Terminalt használjuk. Kódja a nyílt forrású Windows Terminal projekt része a GitHubon. A Microsoft most a projekt számos közösségi hozzájárulását átviszi a Windowsszal szállított változatba.

## Mi az új

- Új, opcionális, Atlas és Direct3D alapú megjelenítési útvonal. A HKCU\Console alatt a UseDx=1 (DWORD) beállítással kapcsolható be. Az eredeti megjelenítő félkövér betűtípus-támogatást kap.
- A görgetett szöveg kiírása egyes esetekben nagyjából tízszer gyorsabb a kapcsolódó GitHub-módosítás szerint.
- A Keresés párbeszédablak támogatja a reguláris kifejezéseket.
- Beillesztéskor már nem vesznek el azok a karakterek, amelyeket a kimeneti kódlap nem tud ábrázolni. Ez régóta fennálló hiba volt.
- OSC 52 támogatás, amellyel a parancssori programok közvetlenül a vágólapra írhatnak.
- Sixel képek jeleníthetők meg a szövegben. A Microsoft példája a WinGet csomagkezelő, amely alkalmazásikonokat mutat a konzolban.

## Akadálymentesség és javítások

A Microsoft újraírta a régi Microsoft Active Accessibility integrációt és a UI Automation egyes részeit. Az F7 parancselőzmény-ablakot, valamint az F2 és F4 sorszerkesztő ablakokat úgy tervezték át, hogy jobban működjenek a képernyőolvasókkal és más terminálemulátorokkal. A „Snap on input” mostantól alapból csak akkor aktív, ha a virtuális terminálfeldolgozás be van kapcsolva, és megbízhatóbban működik WSL-ben és PowerShellben. Az Alt és a numerikus billentyűzet kombinációja már nem fordítja félre a 936-os kódlap szövegét, és a Szerkesztés, Kijelölés menüből indított téglalap alakú másolás is ismét helyesen működik.

## További változások a buildben

A build javít egy Azure Virtual Desktop hitelesítési hibát, gyorsítja az energiabeállításokat a Rendszer, Energia és akkumulátor alatt, lehetővé teszi, hogy a chkdsk idézőjelek között szóközt tartalmazó kötetútvonalakat is elfogadjon, és megszüntet egy hibaüzenetet a Csoportházirend-szerkesztőben.

## Csak bátraknak

A Canary csatorna a Microsoft legkorábbi és legkevésbé stabil tesztköre. Az itt megjelenő funkciók talán soha nem jutnak el a nyilvános kiadásig, és a csatorna elhagyásához tiszta Windows 11 telepítés szükséges.

## Miért fontos

Sok fejlesztő és rendszergazda még mindig naponta használja a klasszikus konzolt, gyakran észre sem véve, például amikor egy eszköz saját ablakot nyit. A gyorsabb kiírás, a modern terminálfunkciók és a jobb képernyőolvasó-támogatás közelebb hozzák a Windows Terminalhoz, miközben megmarad a kompatibilitás a konzolablakra épülő régi programokkal.
Erről írt még: [Windows Insider Blog](https://blogs.windows.com/windows-insider/2026/03/30/announcing-windows-11-insider-preview-build-for-canary-channel-29558-1000/)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/windows-11-console-upgrade-speed-boost/), 2026. március 31.
