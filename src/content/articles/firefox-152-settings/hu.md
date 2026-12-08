---
title: "Megújult beállításoldalt kapott a Firefox 152"
description: "A kiadás június 15-én jelent meg Windowsra, macOS-re és Linuxra."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, linux, nyílt forráskód, web]
date: 2026-06-16 18:45
---

A Mozilla 2026. június 15-én kiadta a Firefox 152-t, amelynek fő újdonsága az újratervezett Beállítások oldal. Az OMG! Ubuntu beszámolója szerint a frissítés Windowsra, macOS-re és Linuxra érhető el, valamint Androidra és iOS-re is megjelent.

## Új Beállítások oldal

Az OMG! Ubuntu szerint az új elrendezés áramvonalasabb szervezést, világosabb csoportosítást és jobb navigációt kínál a könnyebb testreszabáshoz. A hosszú Általános oldal megszűnt, a beállításai konkrétabb részekbe, például a Megjelenés és az Akadálymentesítés alá kerültek. Ha egy beállítás nem található a régi helyén, a keresőmező megtalálja az újon.

A kialakítás a Firefox Novához is igazodik, a böngésző felületének szélesebb körű újratervezéséhez, amelyet a Mozilla előkészít.

## Mindennapi fejlesztések

A Firefox 152 több kisebb funkciót is hoz:

- A privát ablakokban a követők blokkolása szelektíven kikapcsolható, ami segít, ha a blokkolás tönkreteszi a beágyazott tartalmat.
- Linuxon és Windowson a lap helyi menüjéből (Megosztás, majd Hivatkozás másolása) a lapra váltás nélkül is másolható a hivatkozás, akár több kijelölt lapról egyszerre.
- Új „Lap küldése” gomb adható az eszköztárhoz az Eszköztár testreszabása menüben. Alapértelmezetten nem látszik.
- Ha a címsorba beírjuk, hogy „mute”, „shush” vagy „sssh”, megjelenik egy gomb, amely minden hangot lejátszó lapot elnémít, az összes ablakban.
- Beépített helyesírás-ellenőrző szótárak érkeztek horvát, brit angol, grúz, perzsa, szlovén, tádzsik, tamil, tibeti, török, walesi és xhosza nyelvre.

A hibajavítások visszahozzák a Beillesztés lehetőséget néhány oldalon, például az eBay-en, a húzott képek megbízhatóan mentődnek az asztalra, a Firefox névjegy ablaka több monitornál a megfelelő képernyőn nyílik meg, és javult a jobbról balra írt szöveg kijelölése a nyílbillentyűkkel. A nagyítás lépései finomabbak lettek, a jelkulcsok (passkey) pedig a WebAuthn Related Origin Requests révén összetartozó domainek között is használhatók.

## Webfejlesztőknek

A webes értesítések most műveletgombokat is tartalmazhatnak. A Firefox támogatja a CSS `field-sizing` tulajdonságot, amellyel az űrlapmezők a tartalmukkal együtt nőnek, a Pointer Lock API pedig `unadjustedMovement` opciót kapott, amely nyers egéradatokat ad a játékoknak és 3D alkalmazásoknak.

## Biztonság és MI

A kiadás egy sor biztonsági javítást tartalmaz, ezeket az mfsa2026-57 számú közlemény sorolja fel. Új mesterségesintelligencia-funkció nincs. A Smart Window, egy MI-alapú böngészési mód, még fejlesztés alatt áll, és az about:config egy értékének módosításával kipróbálható.

## Frissítés

Windowson és macOS-en a frissítés a böngészőn belül érkezik, újraindítás után. Linuxon a disztribúció csomagkezelője hozza, Ubuntun ez a Snap Store, hacsak nem a Mozilla APT-tárolóját használjuk. A teljes [kiadási jegyzék](https://www.firefox.com/en-GB/firefox/152.0/releasenotes/) a Mozilla oldalán olvasható.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/firefox-152-released), 2026. június 16.
