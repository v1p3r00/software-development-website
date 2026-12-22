---
title: "A Linux 7.5 8 és 21 százalék közötti mértékben gyorsabban listázza a nagy könyvtárakat"
description: "Linus Torvalds beolvasztotta a könyvtárolvasást gyorsító változtatásokat. Btrfs-en egyetlen lépés 200 000 bejegyzésnél harmadával csökkenti az időt."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, open-source, teljesítmény]
date: 2026-12-22 07:11
image: /articles/linux-7-5-faster-directory-listing/share-hu.jpg
---

Érezhetően kevesebb idő alatt listázza majd a nagy könyvtárak tartalmát a Linux 7.5. Linus Torvalds beolvasztotta a könyvtárakat olvasó kód változtatásait, amelyekkel a sok fájlt tartalmazó könyvtáraknál 8 és 21 százalék közötti a nyereség. A Phoronix december 21-én írt róla, egy nappal a Linux 7.4 megjelenése után, amikor már érkeztek a következő verzió első módosításai.

## Mi lesz gyorsabb

Amikor egy program, például az ls, egy fájlkezelő vagy egy mentőeszköz meg akarja tudni, mi van egy könyvtárban, a kerneltől kéri el a bejegyzéseket. Ezt a műveletet readdirnek hívják. Az új kód a virtuális fájlrendszerben gyorsít, vagyis abban a közös rétegben, amely az egyes fájlrendszerek fölött helyezkedik el. Így ugyanabból a változtatásból többféle fájlrendszer is profitálhat.

A beolvasztott sorozat leírása így fogalmaz: „A nagy könyvtárak listázása 8-21%-kal gyorsabb ezzel a sorozattal, egy 100 bejegyzéses könyvtáré 15%-kal.” Üres könyvtárnál a sebesség nagyjából ugyanaz marad.

## Miből jön össze a nyereség

Több kisebb lépés adja ki az eredményt:

- **Egyszeri névellenőrzés:** a kernelnek meg kell győződnie arról, hogy egyik fájlnévben sincs perjel. Eddig minden néven kétszer ment végig, előbb ellenőrizte, aztán másolta. Most egy menetben végzi el a kettőt, és ez önmagában 6 és 14 százalék közötti időt takarít meg.
- **Nagyobb adagok:** a könyvtárbejegyzéseket a programoknak átadó hívást már nem vágják le egy memórialap méreténél.
- **Kevesebb várakozás:** a fájlrendszerek mostantól tudják, mikor biztos, hogy a fogadó kód nem altatja el magát. Btrfs-en ez egy 200 000 bejegyzéses könyvtárnál 33 százalékkal csökkentette az időt.
- **Másolás egyben:** Torvalds saját kódja egy kernelbeli pufferből másolja át a könyvtárbejegyzéseket.

## Mikor érkezik

A változtatások a virtuális fájlrendszer Linux 7.5-höz készült nagyobb frissítéscsomagjának részei. Az új funkciókat befogadó beolvasztási időszak éppen csak megkezdődött. Ezután többhetes tesztidőszak jön kiadásra jelölt verziókkal, ekkor még kiderülhetnek hibák, és egyes módosításokat vissza is vonhatnak.

Egy kernelciklus általában kilenc-tíz hétig tart. A Linux 7.4 december 20-i megjelenésétől számolva a végleges 7.5 így február végén vagy 2027 márciusának elején jöhet. Ez becslés, bejelentett dátum nincs.

## Mit jelent ez neked

Egy átlagos saját mappánál alig veszed észre a különbséget, hiszen a listázás eddig is a másodperc törtrésze volt. Ott számít többet, ahol egy könyvtárban több tízezer fájl van. Ilyenek a levelezőszerverek, a fotóarchívumok, a fordítógépek és a teljes könyvtárfákat bejáró mentések.

A számok csak a könyvtár beolvasására vonatkoznak. Ha egy program minden fájlt meg is nyit, vagy lekérdezi a méretét és a dátumát, az a rész ugyanannyi ideig tart, mint korábban. Beállítani semmit sem kell, a gyorsulás az új kernellel együtt érkezik.

Forrás: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Listing-Big-Directory)
