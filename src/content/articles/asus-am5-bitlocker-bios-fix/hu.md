---
title: "BitLocker-hibát javító BIOS-t adott ki AM5-ös lapjaira az ASUS"
description: "A 2102-es béta BIOS a 600-as és 800-as sorozatot érinti."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Asztali számítógép videokártyája"
coverCredit: "Fotó: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-hírek, hardver, alaplapok, biztonság]
date: 2026-02-25 23:15
---

Az ASUS új béta BIOS-t adott ki AM5-ös alaplapjaihoz, amely kijavítja azt a hibát, amely miatt a Windows minden indításkor a BitLocker helyreállítási kulcsát kérte. A Wccftech 2026. február 25-én számolt be arról, hogy a 2102-es béta BIOS megoldja a problémát az AMD Ryzen processzorokhoz készült 600-as és 800-as sorozatú lapokon. Az ASUS a ROG fórumán egy témában elismerte a hibát.

## Mi romlott el

ASUS AM5-ös alaplapok tulajdonosai arról számoltak be, hogy a firmware frissítése után a gépük minden indításkor megállt a BitLocker helyreállítási képernyőjén. A BitLocker a Windows beépített meghajtótitkosítása. Ha a rendszerindítási környezetben olyan változást észlel, amelyben nem bízik, zárolja a meghajtót, és egy 48 számjegyű helyreállítási kulcsot kér. Akinek ez a kulcs nem volt elmentve, elveszíthette a hozzáférést az adataihoz.

A Wccftech szerint a hibát a beszámolók alapján a 2101-es béta BIOS okozta. Ez a verzió hozta el a lapokra az AMD AGESA 1.3.0.0a firmware-csomagját.

## A szokásos megoldások nem segítettek

Sok érintett felhasználó végigpróbálta a szokásos lépéseket, de a kérés megmaradt. Ilyen volt a BitLocker kikapcsolása a BIOS frissítése előtt, visszatérés egy régebbi BIOS-ra, egy korábbi verzió újbóli felírása, a TPM biztonsági chip törlése, a Secure Boot kulcsok törlése és a teljes CMOS-törlés. A Wccftech szerint az, hogy ezek a lépések nem segítettek, inkább sérült Secure Boot naplókra utalt, mint egy egyszerű beállításra.

## A javítás

Az új, 2102/1642 jelölésű béta BIOS megtartja a 2101-es verzió AGESA 1.3.0.0a frissítését, és megszünteti a BitLocker-kéréseket. A cikk képaláírásai többek között a ROG Strix X670E-E lapot, valamint a ROG Crosshair, Strix, ProArt és TUF X870 sorozatot említik.

## Mit tegyenek a felhasználók

Azoknak az ASUS AM5-tulajdonosoknak, akik a 2101-es verziót telepítették, és ismétlődő helyreállítási kérést látnak, érdemes a 2102-re váltaniuk. Általános szabály, hogy aki BitLockert használ, mentse el a helyreállítási kulcsot, például a Microsoft-fiókjába vagy papírra, és BIOS-frissítés előtt függessze fel a BitLockert. Mivel a 2102 még béta, akit nem érint a hiba, megvárhatja a végleges kiadást.

Forrás: [Wccftech](https://wccftech.com/asus-rolls-out-new-bios-to-fix-bitlocker-recovery-issues-on-its-am5-motherboards/), 2026. február 25.
