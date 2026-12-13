---
title: "Linus Torvalds 1 kB-os felső határt javasol a fájl- és könyvtárnevek hosszára"
description: "Egy FUSE-javítás nyomán Linus Torvalds azt javasolta, hogy a Linux VFS rétege utasítsa el az 1 kB-nál hosszabb fájl- és könyvtárneveket."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, kernel, fájlrendszerek]
date: 2026-12-13 07:41
image: /articles/torvalds-file-name-length-limit/share-hu.jpg
---

Linus Torvalds azt javasolja, hogy a Linux-kernel szabjon kötelező felső határt egyetlen fájl- vagy könyvtárnév hosszának. A javaslat december 11-én, pénteken hangzott el a kernel levelezőlistáján, amikor Torvalds a Linux 7.4-hez szánt FUSE-javításokat vette át. Szerinte a kernel virtuális fájlrendszer-rétegének (VFS) el kellene utasítania minden 1 kB-nál hosszabb útvonalelemet, a lezáró nulla bájtot is beleszámítva.

## Mi indította el a vitát

Az aznap beolvasztott FUSE-javítások olyan könyvtárlistázásokkal foglalkoztak, amelyekben nagyon hosszú fájlnevek szerepelnek. A FUSE segítségével fájlrendszerek futhatnak felhasználói térben. A Phoronix, amely beszámolt a levélváltásról, megjegyzi, hogy ilyen hosszú nevek a gyakorlatban aligha fordulnak elő.

Torvalds magukat a javításokat nem kifogásolta, és meg is erősítette, hogy átvette őket. Azt viszont kifejtette, hogy a kernelnek eleve nem kellene elfogadnia ilyen neveket. „Mellékesen: szerintem egyáltalán nem kellene elfogadnunk ilyen őrült útvonalelemeket” (Side note: I think we should not accept insane path components like this at all), írta. „Kezdjünk el valódi korlátot érvényesíteni ahelyett, hogy ilyesmiket csinálunk.”

Hozzátette: „Semmi haszna nincs annak, ha butaságból elfogadunk irreális szemetet” (There is no upside in being silly and accepting garbage that isn't realistic).

## Miért 1 kB, és miért nem 255 bájt

A Linux már most is definiálja a `NAME_MAX` állandót 255 bájtos értékkel a `linux/limits.h` fejlécfájlban. Ez egy fájlnév vagy könyvtárelem maximális hosszát írja le. A Phoronix szerint azonban a VFS réteg ezt jellemzően nem kényszeríti ki, bár a felhasználói programok gyakran emiatt utasítják el a hosszabb neveket. Az egyes fájlrendszerek így ennél jóval hosszabb nevekkel is találkozhatnak.

Torvalds számának a Windows az oka. A Windows UCS-2 kódolásban legfeljebb 255 karakteres neveket enged. Ezek UTF-8-ra alakítva nagyjából 765 bájtra nőhetnek. A VFS szintű korlátnak efölött kell lennie, hogy a Windows-fájlrendszerekről érkező nevek Linuxon is működjenek.

„Másképp fogalmazva: szerintem a VFS rétegben erre kellene korlátozni az útvonalelemeket” (Put another way: I think we at the VFS layer should limit path components to that), írta Torvalds. „És mivel a 765 bájt elég furcsa határ, legyen inkább 1 kB a lezáró nulla bájttal együtt.”

## Hogyan tovább

A javaslat egyelőre csak egy levelezőlistás felvetés. Javítócsomagot még nem olvasztottak be, és a Phoronix szerint kérdés, hogy a változtatás elkészül-e a Linux 7.5 beolvasztási ablakára, amely a 7.4-es kiadás után nyílik meg.

Ha bekerül, a VFS szintű korlát minden fájlrendszerre vonatkozna, a FUSE-ra, a hálózati fájlrendszerekre és az idegen formátumok meghajtóira is. A kernelkód így egyetlen rögzített felső határra támaszkodhatna, nem kellene minden fájlrendszer helyes viselkedésére építenie.

## Mit jelent ez neked

A felhasználók és fejlesztők túlnyomó többségének semmi sem változik. Az 1 kB-nál hosszabb fájlnevek rendkívül ritkák, és sok eszköz már most is elutasít mindent, ami 255 bájt fölött van. Akik FUSE-fájlrendszert, archiváló vagy szinkronizáló szoftvert fejlesztenek, és más rendszerekből érkező szokatlan nevekkel találkozhatnak, érdemes követniük a vitát, mert egy későbbi kernel hibát adhat ott, ahol eddig elfogadta a nevet.

Forrás: [Phoronix](https://www.phoronix.com/news/Torvalds-File-Length-Limit)
