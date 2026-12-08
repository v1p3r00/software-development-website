---
title: "Kevesebb mint 8 másodperc alatt használták ki a botok egy Docker-képbe szivárgott AWS-kulcsot"
description: "A Stony Brook kutatói 300 csalikép-fájlt tettek nyilvános tárolókba a méréshez."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, DevOps]
date: 2026-11-25 13:45
---

A Stony Brook University kutatóinak tanulmánya szerint egy nyilvános Docker-képfájlban kiszivárgott AWS-kulcsot a botok már 7,86 másodperccel a közzététel után használni kezdték. A tanulmányt Sinisa Markovic foglalta össze a Help Net Securityn 2026. november 25-én.

## A kísérlet

Billy Tsouvalas és Nick Nikiforakis négy hónapon át a hivatalos nginx képfájl 300 másolatát tette közzé nyolc konténer-regisztrációs adatbázisban, köztük a Docker Hubon, az Amazon ECR-en és a Red Hat Quayen. Mindegyik másolat csali AWS-, OpenAI- és Anthropic-kulcsokat tartalmazott. A képfájlokat sehol nem reklámozták. A második körben 200 képfájl szerepelt változatos nevekkel, egyesek semlegesek voltak, mások érzékeny infrastruktúrára utaltak.

## Milyen gyorsan használták a kulcsokat

Az AWS-kulcsok több mint 140 000 API-hívást kaptak több mint 5000 IP-címről. Az első körben a Docker Hubon az AWS-kulcsok több mint felét egy percen belül, 93 százalékát öt percen belül, mindegyiket 15 percen belül használták. Az első hívásig eltelt idő mediánja 51 másodperc volt. A kutatók szerint a közzététel és a kompromittálódás gyakorlatilag ugyanaz az esemény.

Rejtett visszahívások mutatták, hogy szinte senki nem futtatta a képfájlokat. A kutatók szerint a botok a Docker Hub katalógusvégpontjáról kérdezik le az új képfájlokat, csak a hitelesítő adatokat valószínűleg tartalmazó rétegeket töltik le, és kulcsszerű karakterláncokat keresnek bennük, mindezt néhány másodperc alatt. A Docker Hub letöltésszámlálója öt-hat percet késik, így egy azt figyelő tulajdonos túl későn reagálna.

## Ellenőrzés, várakozás, kihasználás

Szinte minden bot először egy "ki vagyok én" hívással ellenőrizte az AWS-kulcsot, és nagyjából a felük itt meg is állt. Az OpenAI- és Claude-kulcsoknál más volt a minta: néhány teszthívás, majd hetekig csend. Körülbelül egy hónappal az utolsó feltöltés után egy OpenAI-kulcs kevesebb mint 24 óra alatt 143 kérést kapott, több mint 18 millió bemeneti tokent használt el, és kiürítette a fiókot. A kutatók gyanúja szerint az ellenőrzött kulcsokat továbbadják, és addig pihennek, amíg egy vevő fel nem használja őket. A korlátozott jogosultságú kulcsokhoz nem nyúltak, egyik sem kapott tokenfogyasztó hívást.

## Min kellene változtatni

A kutatók azt javasolják, hogy a regisztrációs adatbázisok feltöltéskor ismert kulcsformátumokat keressenek a képfájlokban, és figyelmeztessék a feltöltőt. Szerintük ez nem oldja meg a problémát, de lezárja a véletlen kiszivárgás messze leggyakoribb esetét. Azt is megkérdőjelezik, szükség van-e a legújabb képfájlok nyilvános, hitelesítés nélküli listájára. A Docker visszaigazolta a bejelentést, és vizsgálta azt. A fejlesztőknek a tanulság egyszerű: titkot soha ne építsenek képfájlba, és a lehető legszűkebb jogosultságú kulcsokat használják.

Erről írt még a [kutatási cikk (ACM)](https://dl.acm.org/doi/epdf/10.1145/3830454.3846791).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/11/25/docker-aws-key-exposure-bots/), 2026. november 25.
