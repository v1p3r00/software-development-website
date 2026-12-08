---
title: "Lekapcsolta az EvilTokens adathalász szolgáltatást a Microsoft"
description: "A szolgáltatással több mint 10 ezer szervezet 12 ezernél több postafiókjába törtek be."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, kártevők]
date: 2026-09-23 11:45
---

A Microsoft lekapcsolta az EvilTokens adathalász szolgáltatást, amely több mint 10 ezer szervezetnél több mint 12 ezer postafiókot kompromittált, és egy MI-csevegőrobottal segítette a bűnözőket a kihasználásukban. Az akciót egy amerikai szövetségi bíróság engedélyezte. A Help Net Security 2026. szeptember 23-án számolt be róla.

## Hogyan működött az EvilTokens

Az EvilTokens 2026 februárjában indult, és Telegramon árulták 1500 dolláros belépési díjjal és 500 dolláros előfizetéssel. Jelszavak ellopása helyett arra vette rá az áldozatokat, hogy a Microsoft valódi bejelentkezési oldalán írjanak be egy hitelesítési kódot, amivel hozzáférést adtak a támadóknak fiókjukhoz. Steven Masada, a Microsoft Digital Crimes Unit jogi igazgatóhelyettese figyelmeztetett, hogy ez a hozzáférés a jelszócsere után is megmaradhat, ha a kapcsolódó munkameneteket és tokeneket nem vonják vissza.

A szolgáltatás tartalmazott egy MI-csevegőrobotot, amely elemezte az ellopott postafiókokat. Összefoglalta és lefordította a leveleket, kiemelte a pénzügyi beszélgetéseket, feltérképezte, ki milyen szerepet tölt be, azonosította a bizalmi kapcsolatokat, és megbízható partnereket megszemélyesítő leveleket fogalmazott. Előre beállított kérések kerestek átutalásokat, beszállítói számlákat és a pénzmozgatásért felelős embereket. Masada szerint az MI segített eldönteni, kit célozzanak és kit személyesítsenek meg.

## Áldozatok és ágazatok

A legnagyobb aktivitás az Egyesült Államokban, Kanadában, az Egyesült Királyságban, Ausztráliában, Indiában és Franciaországban volt. Az érintett ágazatok között volt a nagykereskedelem, az építőipar, a pénzügyi szolgáltatások, a felsőoktatás és az egészségügy.

## A lekapcsolás

A Virginia keleti kerületi szövetségi bíróság engedélyével a Microsoft 50 weboldalt foglalt le, és több mint 150 kapcsolódó domaint tett működésképtelenné. A Health-ISAC-kal, a Cloudflare-rel, a Coinbase-zel, az OpenAI-jal, a Railway-jel, a SpyCloud-dal, a Shadowserver Foundationnel és a TRM Labsszel dolgozott együtt, és visszafejtéssel, valamint MI-eszközökkel térképezte fel az infrastruktúrát. Masada szerint egyetlen szervezet sem tudta volna egyedül megzavarni az EvilTokenst. A Microsoft értesítette az érintett ügyfeleket, és segített biztonságba helyezni fiókjaikat.

Szeptember 11-én a londoni Metropolitan Police letartóztatott két 32 és 38 éves férfit a működéshez kapcsolódó bűncselekmények gyanújával. Mindkettőjüket óvadék ellenében szabadon engedték, a nyomozás folytatódik.

## Mit tegyenek a szervezetek

Masada szerint az EvilTokens infrastruktúráját megzavarták, de az általa bemutatott modell nem tűnik el vele. A fizetési adatok megváltoztatására, pénzek átirányítására vagy szokatlan tranzakciók jóváhagyására vonatkozó kéréseket megbízható második csatornán kell ellenőrizni. Gyanús betörés után a rendszergazdák ne csak a jelszót cseréljék, hanem vonják vissza a munkameneteket és tokeneket is, és fontolják meg a más eszközön megadott egyszeri kódokkal működő bejelentkezések korlátozását.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/09/23/microsoft-eviltokens-phishing-service-disrupted/), 2026. szeptember 23.
