---
title: "Összevetette a CodeRabbit az MI-vel közösen írt és az emberi kódot"
description: "A vizsgálat több száz nyílt forrású projekt hibáit követi."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, fejlesztőeszközök, AI]
date: 2025-12-23 08:15
---

A mesterséges intelligencia segítségével írt pull requestekben nagyjából 1,7-szer annyi hiba van, mint a csak emberek által írtakban, derül ki a CodeRabbit tanulmányából. A cég MI-alapú kódellenőrzést árul. A Help Net Security 2025. december 23-án számolt be az eredményekről.

## A minta

A CodeRabbit több száz nyílt forráskódú projekt 470 GitHub-os pull requestjét elemezte automatikus eszközökkel. Közülük 320-at MI-vel közösen írtként, 150-et emberi munkaként kezeltek. Az összevetéshez az eredményeket 100 pull requestre vetítették.

## Több és súlyosabb hiba

Az MI-vel írt pull requestekben átlagosan 10,83 hibát találtak, az emberiekben 6,45-öt. A 90. percentilisnél az MI-s változtatások 26 hibát tartalmaztak, az emberi érték több mint kétszeresét. 100 pull requestre vetítve a kritikus hibák száma 240-ről 341-re nőtt, ez nagyjából 40%, a súlyos hibáké 257-ről 447-re, nagyjából 70%.

## Logika és olvashatóság

A legnagyobb különbség a logikai és helyességi hibáknál volt, nagyjából 75%-kal több ilyen akadt az MI-s kódban. Az algoritmusok és az üzleti logika hibái több mint kétszer olyan gyakoriak voltak, a hibakezelés hiányosságai közel kétszer. Az olvashatósági gondok több mint háromszor, a formázási hibák közel háromszor gyakrabban fordultak elő.

## Biztonság és teljesítmény

A biztonsági hibák nagyjából 1,5-szer gyakoribbak voltak, a jelszavak hibás kezelése, például a kódba égetett hitelesítő adatok, közel kétszer. A felesleges I/O műveletek, például ismételt fájlolvasások, közel nyolcszor gyakrabban jelentek meg. Az emberi kódban viszont valamivel több volt a helyesírási és tesztelhetőségi hiba.

David Loker, a CodeRabbit MI-részlegének vezetője szerint az MI-s kódolóeszközök növelik a termelést, de kiszámítható, mérhető gyengeségeket is hoznak.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2025/12/23/coderabbit-ai-assisted-pull-requests-report/), 2025. december 23.
