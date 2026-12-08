---
title: "Telefonszámokat és PIN-kódokat tett közzé a Freedom Chat hibája"
description: "A cég visszaállította a PIN-eket és javított appot adott ki."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Térfigyelő kamerák egy tető szélén"
coverCredit: "Fotó: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-hírek, biztonság, adatvédelem, mobil]
date: 2025-12-11 23:15
---

Biztonsági hibák miatt kiszivárogtak a felhasználók telefonszámai és az alkalmazást védő PIN-kódok a Freedom Chatben, egy olyan üzenetküldőben, amely a telefonszámok titokban tartását ígéri. A TechCrunch 2025. december 11-én számolt be a hibákról, amelyeket Eric Daigle biztonsági kutató talált meg, és blogbejegyzésben tett közzé.

## Szivárgó privát üzenetküldő

A Freedom Chat 2025 júniusában jelent meg, és biztonságos üzenetküldőként hirdeti magát. Alapítója Tanner Haas. Az alkalmazásnak nincs nyilvános hibabejelentő csatornája, ezért a TechCrunch e-mailben kereste meg Haast.

## Telefonszámok találgatással

Az első hiba a szervereken volt: bárki milliószámra küldhetett találgatott telefonszámokat, hogy kiderítse, melyik regisztrált. Daigle szerint ez közel 2000 felhasználót érintett. A módszer hasonlít ahhoz, amelyet novemberben a Bécsi Egyetem kutatói írtak le a WhatsAppról, nagyjából 3,5 milliárd fiók adatait gyűjtve.

## PIN-kódok a hálózati forgalomban

A második hiba a PIN-kódokat érintette. Egy nyílt forráskódú forgalomelemző eszközzel Daigle azt találta, hogy az alkalmazás ugyanazon nyilvános csatorna összes többi felhasználójának PIN-kódját elküldte, noha az alkalmazásban ezek nem látszottak. Mivel regisztrációkor mindenki automatikusan feliratkozik az alapcsatornára, mindenki kódja mindenkihez eljutott. Daigle szerint a PIN ismeretében egy ellopott telefonon meg lehet nyitni az alkalmazást.

## A javítás

Haas megerősítette, hogy a cég minden PIN-kódot visszaállított, és új verziót adott ki. Eltávolítják azokat a helyeket, ahol a telefonszámok néha láthatók voltak, és szigorúbb korlátokat vezettek be a tömeges találgatás ellen. A cég szerint üzenetek nem voltak veszélyben, mert a Freedom Chat nem támogat társított eszközöket. Haas korábban egy másik alkalmazását, a Conversót is levette a boltokból, miután hibák miatt privát üzenetek szivárogtak ki.

Forrás: [TechCrunch](https://techcrunch.com/2025/12/11/security-flaws-in-freedom-chat-app-exposed-users-phone-numbers-and-pins/), 2025. december 11.
