---
title: "Évek után új verzió: Hedgewars 1.1.0 új térképgenerátorral, Monarchy móddal és Rust szerverrel"
description: "Az ingyenes, Worms-stílusú tüzérségi játék HiDPI-grafikát, Qt6-os felületet, jobb gépi ellenfeleket és újracsatlakozást segítő játékszervert kapott."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Gamer PC monitorral, billentyűzettel és hangszórókkal"
coverCredit: "Fotó: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-hírek, gaming, open-source, stratégia]
date: 2026-12-22 07:07
image: /articles/hedgewars-1-1-0/share-hu.jpg
---

Sok év után új verziója jelent meg a Hedgewarsnak, a harcos sünökről szóló ingyenes, nyílt forráskódú tüzérségi játéknak. Az 1.1.0 kiadásáról a GamingOnLinux december 21-én számolt be. Új térképgenerátor, új többjátékos stílus és egy kísérleti fegyver érkezett, a technikai változások pedig a mai kijelzőkhöz és rendszerekhez igazítják a játékot.

## Milyen játék ez

A Hedgewars a Worms klónjaként indult. A csapatok felváltva lépnek egy kétdimenziós pályán, és a hétköznapitól az abszurdig terjedő fegyverekkel próbálják kiütni az ellenfél sünjeit. A játék saját leírása „öntudatos rózsaszín sünöket” ígér, és csatákat „a pokol mélyétől az űr mélyéig”. A GamingOnLinux 2006 novemberére teszi a megjelenését, vagyis a játék 20 éves.

## Új tartalom

- **Térképgenerátor:** az új lehetőség a Wavefront Collapse módszerrel készít pályát. Ez kis darabokból rakja össze a terepet, és szabályok döntik el, melyik darab kerülhet a másik mellé.
- **Monarchy:** új többjátékos stílus. A szabályait a cikk nem ismerteti.
- **Sentry Bot:** új fegyver, egyelőre kísérleti jelöléssel.
- **Gépi ellenfelek:** a gép több mint tíz fegyvert és játékmódosítót kezel jóval ügyesebben.
- **Apróságok:** új kalap, sírkövek és zászlók kerültek a játékba, és elkészült a norvég (bokmål) fordítás.

## Élesebb kép, új szerver

A játék és a menü is teljesen támogatja a nagy felbontású (HiDPI) kijelzőket, így egy 4K-s monitoron sem lesznek aprók a feliratok és a gombok. A menüprogram átkerült a Qt6-ra, az eszközkészlet jelenlegi generációjára. A játék közbeni csevegés mérete állítható, és a képernyőn megjelenő kijelzések is javultak.

A játékszervert Rustban írták újra. Kezeli az IPv6-ot, eltárolja a visszajátszásokat, és újracsatlakozási tokeneket használ, amelyekkel a játékos a kapcsolat megszakadása után visszatérhet a meccsbe.

Az 1.1.0-ból az 1.0.0-val létrehozott szobákba is be lehet lépni. Egy kis közösségben ez sokat számít, hiszen nem mindenki ugyanazon a napon frissít, és a Linux-disztribúciókba gyakran később érkeznek meg az új csomagok.

## Mit jelent ez neked

A Hedgewars ingyenes, és van natív linuxos változata. A GamingOnLinux a Steam Decken játszhatónak jelöli. Mivel a játékosok egymás után lépnek, eltérő tudású barátokkal is jól működik egy közös estén, a jobb gépi ellenfelek pedig akkor jönnek jól, ha egyedül játszol.

Telepítés előtt nézd meg a verziószámot. A disztribúciód csomagja még lehet az 1.0.0, ilyenkor a projekt honlapján érdemes keresned az új kiadást. Ha 4K-s monitorod vagy kicsi, nagy felbontású laptopod van, már a méretezés miatt is megéri frissítened. A Sentry Botot tekintsd tesztfunkciónak, és hagyd ki azokból a meccsekből, ahol számít az eredmény.

Forrás: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/classic-free-and-open-source-worms-clone-hedgewars-1-1-0-brings-major-new-features/)
