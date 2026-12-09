---
title: "Az Alpine Linux 3.25 már kifejezetten engedi az MI segítségével írt kódot"
description: "Az Alpine Linux új szabályzata elfogadja az MI-vel segített hozzájárulásokat, de tiltja az MI-eszközök feltüntetését a commitokban."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, open-source, ai]
date: 2026-12-09 07:26
---

Az Alpine Linux, az a kis disztribúció, amelyre a világ konténerképeinek jelentős része épül, írásos szabályzatot fogadott el, amely kifejezetten megengedi az MI segítségével készült hozzájárulásokat. A szabályzat az Alpine Linux 3.25-tel együtt jelent meg. Az új kiadás a 7.3-as Linux kernellel érkezett, és alapértelmezett adatbázis-verziója a PostgreSQL 19 lett.

Az Alpine-nak eddig nem volt kifejezett álláspontja a nagy nyelvi modellek segítségével írt kódról. A karbantartók és a fejlesztők a levelezőlistákon, valamint a projekt IRC- és Matrix-csatornáin vitatkoztak a kérdésről.

## Mit mond a szabályzat

Az új szabályok elfogadják az MI-eszközökkel készült hozzájárulásokat, egy figyelemre méltó feltétellel. A fejlesztők nem tüntethetik fel az eszközöket a commitüzenetekben. A szabályzat szövege szerint: „Ne tüntesd fel az MI-eszközöket a commitüzenetekben Co-authored-by, Assisted-by vagy hasonló megjelöléssel.”

Ez szembemegy azzal a gyakorlattal, amelyet más projektek követnek: néhol éppen ezekben a sorokban kérik az MI használatának jelzését. Az Alpine megközelítése a beküldő emberre teszi a felelősséget, hiszen csak az ő neve jelenik meg a változtatáson. A szabályzatról elsőként beszámoló The Register szerint a döntés vitát kavarhat.

A szabályzat nem írja le, milyen eljárásban fogadták el, és a közzétett szöveg elfogadási dátumot sem tartalmaz.

## Nem mindenki ért egyet

A döntés már most megosztja az Alpine-családot. A korábban postmarketOS néven ismert okostelefonos Linux-disztribúció, a Nura az Alpine-ra épül, mégis ellenkező irányba ment. A Nura tiltja az MI által generált hozzájárulásokat, és azt is, hogy a közösségben generatív MI-eszközöket ajánljanak problémák megoldására. Ezen felül a Nura, az Alpine-nal ellentétben, systemd-t használ.

Néhány fejlesztőnek ez személyes ügy. Ariadne Conill, aki az Alpine-on és a Nurán is dolgozik, májusban a Mastodonon azt írta, hogy akár forkolhatja is a disztribúciót, ha az Alpine nem tiltja le a nyelvi modellekkel generált kódot. Egyelőre nincs nyilvános jele annak, hogy ez megtörténne.

A kérdés az egész nyílt forrású világban napirenden van. A projektek az elmúlt két évben nagyon eltérő álláspontra jutottak a teljes tiltástól a jelölési szabályokkal kísért elfogadásig, és az Alpine most a megengedő oldalon áll, jelölési kötelezettség nélkül.

## Mi van még az Alpine 3.25-ben

Maga a kiadás szokásos frissítés. A 7.3-as kernelre vált, egy olyan csomagnévvel, amelyben szerepel az „LTS”, holott a 7.3 még nem hivatalos hosszú távú támogatású kernel. A legújabb hivatalos LTS kernel a 6.18. Alapértelmezett lett a PostgreSQL 19, és frissültek az asztali környezetek csomagjai is.

## Mit jelent ez neked

Ha Alpine-alapú konténereket építesz, a szabályzat miatt semmi sem változik a képeidben. A csomagokat ugyanúgy átnézik a karbantartók. Az változik, hogy a jövőbeli Alpine-csomagok egy részét MI segítségével írhatták, és ez a commitelőzményekből nem fog kiderülni. Azoknak a csapatoknak, amelyek nyomon követik a szoftverellátási láncuk eredetét, érdemes számolniuk azzal, hogy ezt az információt az Alpine commitüzeneteiből nem kapják meg.

Forrás: [The Register](https://www.theregister.com/os-platforms/2026/12/08/alpine-linux-gives-the-all-clear-for-ai-assisted-code/5315100), [Phoronix](https://phoronix.com/news/Alpine-Linux-3.25), [Linuxiac](https://linuxiac.com/alpine-linux-3-25-lands-with-kernel-7-3-lts-and-updated-desktops/)
