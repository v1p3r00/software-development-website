---
title: "Neveken és e-mail-címeken kívül alig kellett más a hamis IT-ügyfélszolgálatosoknak"
description: "A Cisco Talos szerint a dolgozók távoli munkamenetet nyitottak a hívóknak, és egy eset zsarolóvírussal végződött."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, biztonság, zsarolóvírus]
date: 2026-10-30 08:45
---

Az informatikai ügyfélszolgálat munkatársainak kiadó támadóknak alig kellett több, mint az alkalmazottak neve és e-mail-címe ahhoz, hogy rávegyék őket egy távoli hozzáférési munkamenet megnyitására. Ez derül ki a Cisco Talos Incident Response 2026 harmadik negyedévéről szóló jelentéséből. Az egyik esetben a hozzáférés zsarolóvírus-támadáshoz vezetett. Az eredményekről Mirko Zorz írt a Help Net Securityn 2026. október 30-án.

## Hogyan működtek a csalások

A támadók telefonon, e-mailben és Microsoft Teamsen keresték meg az alkalmazottakat, belső informatikai támogatásnak kiadva magukat. Aliza Johnson, a Talos kutatója a Help Net Securitynek elmondta, hogy a hívók láthatóan ismerték az alkalmazottak nevét és e-mail-címét, és valódi ügyfélszolgálatosokat utánzó személyazonosságot használtak, de a cégek vagy az áldozatok mélyebb feltérképezésének nem volt egyértelmű nyoma.

A célpontok szervezetek között és szervezeteken belül is változtak. A támadók láthatóan bárkit kerestek, aki bedől a hívásnak, nem kifejezetten kiemelt jogosultságú munkatársakat, így a rendszergazdákra és vezetőkre összpontosító védelem sokukat nem fogta volna meg. Egyes támadások alkalmi jellegűek voltak. Az egyikben az áldozat egy általános böngészős csaló felugró ablakban látott hamis ügyfélszolgálati számot hívott fel, amely nem is utánozta a szervezetet.

## A VYPR zsarolóvírus esete

A zsarolóvírusos esetben egy telefonos adathalász hívás rávett egy felhasználót, hogy indítson el egy Microsoft Quick Assist munkamenetet. A hálózaton már meglévő távfelügyeleti szoftver ezután PowerShell-parancsokat futtatott, amelyek egy távoli IP-címről letöltöttek és telepítettek egy telepítőcsomagot.

A Talos a VYPR-t új, még kiforratlan zsarolóvírus-családnak tartja. Régebbi, kiszivárgott, a Contiból származó forráskódot használ alig módosítva. Az üzemeltetők sérülékeny meghajtóprogramokat töltöttek be, hogy kernelszintű hozzáférést szerezzenek, és kikapcsolják a végpontvédelmi eszközöket. Ez a „bring your own vulnerable driver” néven ismert módszer. Az adatokat több napon át lopták, ami a Talos szerint szokatlan. A csoportnak a vizsgálat lezárásáig nem volt kiszivárogtató oldala.

## MI-kódolóeszközök az esetekben

A Talos MI-alapú fejlesztői eszközöket is látott az eseteiben. Egy fertőzött Macen a támadó szkriptje a kulcskarikában Claude Code hitelesítő adatokat keresett, bár annak nem volt nyoma, hogy felhasználták volna őket. Egy másik esetben egy hamis adatokkal felvett belső munkatárs telepítette a GitHub Copilot CLI-t és a Claude Code-ot. A vizsgálók nem találtak kártékony tevékenységet, de megjegyezték, hogy a hozzáférés automatizált visszaélést is lehetővé tehetett volna.

## A számok

A negyedévben a zsarolóvírusok aránya 27%-ra nőtt a Talos incidenskezelési eseteiben. Azokban az esetekben, ahol ismert volt a behatolási pont, az adathalászat 37%-ot tett ki, szemben az előző negyedév több mint felével. A nyilvánosan elérhető alkalmazások kihasználása, a hitelesítő adatok és titkok kezelésének hibái, valamint a gyenge hitelesítés vagy MFA egyaránt 33%-on állt. A leggyakoribb gyengeség a hiányos naplózás volt, az esetek több mint 40%-ában.

## Mit javasol a Talos

A Talos adathalászatnak ellenálló többfaktoros hitelesítést javasol, például FIDO2 vagy WebAuthn hardverkulcsot push értesítés vagy SMS helyett, valamint ügyfélszolgálati ellenőrzést, mielőtt az alkalmazottak új MFA-módot regisztrálhatnak. A szervezeteknek legalább 90 napnyi központi naplót érdemes megőrizniük, minden eszközről továbbítva, hogy a manipulációt és az újratelepítést is túléljék.

Erről írt még a [Cisco Talos](https://talosintelligence.com/IR).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/10/30/cisco-talos-it-help-desk-vishing/), 2026. október 30.
