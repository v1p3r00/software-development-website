---
title: "Célzott támadásban is használhatták az iPhone mentési hibáját, az iOS 27.3.1 javítja"
description: "A MobileBackup CVE-2026-145459 jelű hibája miatt egy kártékony adatbázis kódot futtathatott mentés közben. A javítás december 21-én érkezett."
cover: "/images/library/lib-mobile-smartphones/cover.webp"
coverAlt: "Öt okostelefon egymás mellett"
coverCredit: "Fotó: Kskhh / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5_different_Smartphones.jpg"
tags: [it-hírek, security, apple]
date: 2026-12-23 07:46
image: /articles/iphone-backup-zero-day-ios-27-3-1/share-hu.jpg
---

Az Apple december 21-én kiadott iOS 27.3.1 frissítése az iPhone biztonsági mentésének olyan hibáját javítja, amelyet már konkrét emberek ellen is bevethettek. Az Apple biztonsági leírása rendkívül kifinomult támadásról ír, számolt be róla a 9to5Mac december 22-én. A kiadáskor a cég még csak annyit közölt, hogy a frissítés biztonsági javításokat tartalmaz.

## Mit tesz lehetővé a hiba

A CVE-2026-145459 azonosítójú hiba a MobileBackup nevű összetevőben van, amely az iPhone és az iPad mentéseit kezeli. Ha a készülék mentés közben egy kártékony SQLite-adatbázist dolgoz fel, a támadó saját kódot futtathat rajta. Az SQLite elterjedt fájlformátum, sok alkalmazás ebben tárolja az adatait.

Az Apple azzal javította a hibát, hogy leszűkítette, mely mappákban dolgozhat fel ilyen adatbázist a MobileBackup. A javítás az iOS 27.3.1-ben és az iPadOS 27.3.1-ben van benne.

A 9to5Mac szerint a jelzett támadás az iOS 27.3-nál régebbi rendszert futtató iPhone-okat érintette. Az iOS 27.3 alig egy héttel korábban, december 14-én jelent meg.

## Kik találták meg

Az Apple két kutatót nevez meg: Maddie Stone-t az OpenAI-tól és Bill Marczakot a Torontói Egyetem Citizen Lab nevű csoportjától. A Citizen Lab az újságírók és aktivisták ellen bevetett kémprogramok vizsgálatáról ismert.

Stone december 21-én az X-en arra kért mindenkit, hogy frissítse az iPhone-ját, és nulladik napi hibának nevezte a sebezhetőséget. Ez azt jelenti, hogy a támadók már a javítás megjelenése előtt használták. Stone szerint az OpenAI GPT-6.2 Cyber modellje is segítette a kutatók munkáját.

## Amit még nem tudni

Az Apple nem árulta el, ki állt a támadás mögött, kik voltak a célpontok, és hány készülékről van szó. Az első két kérdést a Reuters is feltette a cégnek, de nem kapott azonnal választ.

A leírás kevés, gondosan kiválasztott célpontra utal, az iPhone-tulajdonosok elleni tömeges támadásnak egyelőre nincs nyoma. A nyilvánosságra került hibát viszont mások is tanulmányozhatják, és kereshetnek hozzá frissítetlen készülékeket.

## Két további javítás

Az iOS 27.3.1 és az iPadOS 27.3.1 még két biztonsági hibát javít. Az egyik miatt egy támadó lehallgathatta a hálózati forgalmat. A másik az iCloud privát átjátszót érintette, amely elrejti a címedet a weboldalak elől: a hiba miatt az oldalak megtudhatták az IP-címedet. Ez a két javítás az ugyanaznap kiadott macOS Golden Gate 27.3.1-be is bekerült.

## Idén nem ez volt az első

Az Apple szeptember végén a CoreGraphics összetevő egyik nulladik napi hibáját javította, amelyet szintén rendkívül kifinomult, célzott támadással hoztak összefüggésbe. Februárban az iOS 26.3 zárt be egy másik kihasznált rést, amely a The Register szerint évtizedes volt.

## Mit jelent ez a vállalkozásodnak

Nem elég, ha múlt héten feltetted az iOS 27.3-at. Minden céges iPhone-on és iPaden nyisd meg a Beállítások, Általános, Szoftverfrissítés menüt, és ellenőrizd, hogy a 27.3.1 fut-e. Ha központilag kezeled az eszközöket, még az ünnepek előtt engedélyezd ezt a verziót, és adj hozzá határidőt.

Kezdd azokkal, akik a legvalószínűbb célpontok: a vezetőkkel, a pénzügyesekkel, a jogászokkal és azokkal, akik bizalmas tárgyalásokat visznek. Ha egy kollégád fenyegetésről szóló értesítést kap az Apple-től, vedd komolyan, és kérj szakértői segítséget, mielőtt törölnétek a telefont, mert a visszaállítás bizonyítékokat semmisíthet meg.

Források: [9to5Mac](https://9to5mac.com/2026/12/22/ios-27-3-1-iphone-backup-flaw/), [The Register (szeptemberi hiba)](https://theregister.com/security/2026/09/29/apple-patches-coregraphics-zero-day-already-exploited-in-targeted-attacks/5299721), [The Register (iOS 26.3)](https://www.theregister.com/2026/02/12/apple_ios_263/)
