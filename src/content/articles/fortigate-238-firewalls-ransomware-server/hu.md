---
title: "Egy nyitva hagyott zsarolóvírus-szerver 238 feltört FortiGate tűzfalat leplezett le 27 országban"
description: "A SOCRadar egy rosszul beállított támadói szervert talált ellopott FortiGate-konfigurációkkal, munkamenet-sütikkel és Contracon zsarolóvírus-eszközökkel."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, fortinet, ransomware]
date: 2026-12-12 07:21
image: /articles/fortigate-238-firewalls-ransomware-server/share-hu.jpg
---

Egy zsarolóvírus-üzemeltető rosszul beállított szervere felfedte egy Fortinet tűzfalak elleni kampány méretét: 238 feltört FortiGate eszköz került elő 27 országból. A nyitva hagyott előkészítő (staging) szervert a SOCRadar fenyegetéselemző cég azonosította, a megállapításokról a BleepingComputer számolt be a héten, majd december 11-én, pénteken az SC Media is. A szerveren ellopott tűzfalkonfigurációk, munkamenet-sütik és a támadó saját zsarolóvírus-eszközei voltak.

A beszámolók szerint a szerveren lévő adatokat 2026. október 3. és 7. között gyűjtötték. Országonkénti bontást és az érintett szervezetek nevét nem közölték.

## Mi volt a szerveren

Az előkészítő szerver a művelet munkakönyvtáraként szolgált. Az ellopott FortiGate-konfigurációs fájlok mellett, amelyek jellemzően hálózati felépítést, VPN-beállításokat és fiókadatokat tartalmaznak, munkamenet-sütiket is tárolt, amelyekkel a támadó jelszó nélkül használhatta újra a hitelesített munkameneteket.

A támadó eszközkészlete is ott volt. A zsarolóvírus neve Contracon, és a leírás szerint a The Gentlemen nevű zsarolóvírus-csoport titkosítójának módosított változata. A szerveren a Krybit néven ismert művelethez köthető adatlopó eszközök is voltak. Ezeken az eszközkapcsolatokon túl a megállapítások nem kötik a kampányt megnevezett csoporthoz.

## Hogyan maradt bent a támadó

A védekezők számára a legaggasztóbb részlet az, ahogyan a támadó megtartotta a hozzáférését. A feltört tűzfalakon jogosulatlan adminisztrátori fiókokat hozott létre, köztük egy „forticloud-sync” nevűt, amelyet úgy választott, hogy beleolvadjon a Fortinet valódi felhőfunkcióiba.

Ezután a FortiOS Automation Stitches funkciójával élt vissza. Ez a beépített szolgáltatás bizonyos események bekövetkeztekor automatikusan végrehajt műveleteket, a támadó pedig arra használta, hogy újra létrehozza a fiókokat, ha egy rendszergazda törölte őket. Vagyis egy gyanús fiók egyszerű eltávolítása nem elég az eszköz megtisztításához.

Hogy a támadó eredetileg hogyan jutott be, nem tisztázott. A kutatók olyan hitelesítés-megkerülési sérülékenységek kihasználására gyanakszanak, amelyeket a Fortinet 2025 elején javított, CVE-azonosítókat azonban nem közöltek.

## A tűzfaltól a belső hálózatig

Miután átvette az irányítást egy tűzfal felett, a támadó VPN-kapcsolatokon keresztül jutott be a belső hálózatokba. Ott a Windows-tartományokat, a VMware vCenter szervereket és a Veeam mentési infrastruktúrát vette célba. Ez a zsarolóvírus-csoportok jellemző mintája: megszerzik az identitásrendszereket, elérik a virtualizációs réteget, ahol a szerverek tömegesen titkosíthatók, és a mentéseket is támadják, hogy az áldozat ne tudjon könnyen helyreállni.

## Mit jelent ez a vállalkozásodnak

A tűzfalak és VPN-átjárók továbbra is a vállalati hálózatok egyik leggyakoribb bejáratai, és ez az eset megmutatja, hogy egy frissített eszköz is fertőzött lehet, ha a támadó korábban bejutott és tartós hozzáférést rendezett be. Ha FortiGate-et üzemeltetsz, minden eszközön keresd meg az ismeretlen adminisztrátori fiókokat, főleg azokat, amelyek neve Fortinet-szolgáltatásokat utánoz. Nézd át az összes Automation Stitchet, és töröld azokat, amelyeket nem te hoztál létre.

A SOCRadar azt javasolja, hogy cseréld le a tűzfalon tárolt vagy általa használt összes hitelesítő adatot, a VPN-fiókokat is beleértve, és korlátozd a felügyeleti felület elérését. A célpontok ismeretében érdemes a vCenter és a Veeam naplóiban is váratlan bejelentkezések után nézni, és gondoskodni arról, hogy legalább egy mentési példány offline vagy módosíthatatlan legyen. Ha 2025-ben javítatlan FortiGate-eszközeid voltak nyilvánosan elérhetők, kezeld őket potenciálisan feltörtként, amíg az ellenkezője be nem bizonyosodik.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/exposed-ransomware-server-reveals-238-compromised-fortigate-firewalls/), [SC Media](https://www.scworld.com/brief/exposed-server-reveals-campaign-targeting-fortinet-firewalls-with-contracon-ransomware)
