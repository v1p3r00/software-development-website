---
title: "Kritikus Proxmox VE-hiba: a konténerkonzolról root jogot lehet szerezni a gazdagépen"
description: "A CVE-2026-157312 a spiceterm konzolprogramban van. A javítás a december 22-én kiadott spiceterm 3.4.3 és vncterm 1.9.3. Mutatjuk, mit ellenőrizz."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, security, linux]
date: 2026-12-28 07:43
image: /articles/proxmox-spiceterm-root-flaw/share-hu.jpg
---

Kritikus hibát javított a Proxmox a virtualizációs platformja, a Proxmox VE konzoljában. Aki egyetlen konténer konzolját megnyithatta, rootként futtathatott parancsokat a gazdagépen, vagyis azon a fizikai szerveren, amelyen az összes többi konténer és virtuális gép is fut. A javított csomagok december 22-én jelentek meg, a StepSecurity biztonsági cég két nappal később közölte az elemzését.

A hiba azonosítója CVE-2026-157312. A számot kiosztó VulnCheck 9,9 pontot adott rá a 10-es CVSS 3.1 skálán. A Proxmox saját közleményében (PSA-2026-00144-1) nincs pontszám.

## Mi a gond

A hiba a spiceterm programban van, amely a konténer terminálját SPICE-ablakban jeleníti meg. Ez a gazdagépen root jogokkal fut. Ha a felhasználó átméretezi az ablakot, a program megkapja az új méretet, és eddig nem ellenőrizte, hogy az értelmes-e.

Egy szélsőségesen nagy méretnél a memóriaszámítás túlcsordul. A program ekkor túl kevés memóriát foglal, a konténer termináljának szövege pedig ezen túlra íródik. Így egy root jogú folyamat memóriája sérül.

A StepSecurity szerint a támadónak három dolog kell: `VM.Console` jogosultság egy konténerhez, parancssor ebben a konténerben, valamint hálózati elérés a 8006-os és a 3128-as porthoz. A virtuális gépek SPICE-konzolját és az xterm.js konzolt ez a hiba nem érinti. Az viszont nem véd meg, ha te az xterm.js-t használod, mert egy fiókkal rendelkező támadó a programozási felületen keresztül SPICE-konzolt is kérhet.

A tévedés egy 2013. októberi módosításra megy vissza. A Wargannál dolgozó John Jean találta meg, és 2026. december 17-én jelentette a Proxmoxnak.

## Kihasználták-e már

A StepSecurity december 25-ig nem talált támadásról szóló jelentést, és a hiba az amerikai CISA kihasznált sebezhetőségeket gyűjtő listáján sem szerepelt. A cég tesztkörnyezetben előidézte a memóriasérülést, és igazolta, hogy a javítás működik. Kódot nem próbált futtatni rajta keresztül.

A műszaki részletek már nyilvánosak, ezért a nyugalom rövid ideig tarthat.

## Mely verziók biztonságosak

- `spiceterm` 3.4.3 vagy újabb
- `vncterm` 1.9.3 vagy újabb

Az új `vncterm` egy másik hibát is bezár. A CVE-2026-157866 a LibVNCServer összetevőben van, 9,8 pontos, és a 8006-os porton keresztül érhető el. A francia IT-Connect szerint ehhez a támadónak még a konténerbe sem kell bejelentkeznie. A virtuális gépeket is érinti, ha a kijelzőjük soros terminálra van állítva, ami a Cloud-Init képfájloknál gyakori.

Ugyanez a cikk azt írja, hogy Jean a második hibával 17 próbálkozásból 16-szor sikerrel járt, a támadókódot viszont nem tette közzé.

A javított csomagok a Proxmox VE 9-hez tartoznak. A 8-as verzió támogatása 2026 augusztusában megszűnt, és az IT-Connect szerint a közlemény nem is sorol fel hozzá javítást. A StepSecurity sem talált javított csomagot a 8-as és a 7-es verzióhoz. Ha ilyet futtatsz, tervezd be a váltást a 9-esre.

## Mit tegyél most

1. Minden csomóponton ellenőrizd a telepített verziót: `dpkg-query -W spiceterm vncterm`.
2. Telepítsd a frissítéseket. A StepSecurity a teljes `apt full-upgrade` futtatását javasolja, mert ugyanazon a héten más hibákat is javítottak. Ehhez a javításhoz nem kell újraindítás.
3. Zárd be a frissítés előtt megnyitott konzolokat, mert azokban még a régi program fut.
4. Nézd át, kinek van `VM.Console` és `Sys.Console` jogosultsága, és vedd el a fölöslegeseket.
5. Ha még nem tudsz frissíteni, vedd el mindkét jogosultságot azoktól, akik nem a szervereket kezelik, tiltsd le a 3128-as portot a nem megbízható hálózatok felől, és korlátozd a 8006-os elérését.

## Mit jelent ez a vállalkozásodnak

Ott a legnagyobb a kockázat, ahol olyanok is hozzáférnek a konzolhoz, akikben nem bízol meg teljesen. Ilyenek a tárhelyszolgáltatók, az iskolák, valamint azok a cégek, amelyek ügyfeleknek vagy alvállalkozóknak adnak konténert. Itt egyetlen ügyfél a szerver összes többi ügyfelének adatához eljuthatna.

Ha csak a saját rendszergazdáid nyithatnak konzolt, kisebb a veszély, de egy korlátozott fiók ellopott jelszava is elég lehet. Ha más üzemelteti a szervereidet, kérdezd meg írásban, hogy minden csomóponton frissült-e a két csomag, és melyik Proxmox-verziót használják.

Források: [StepSecurity](https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root), [IT-Connect](https://www.it-connect.fr/proxmox-ve-cve-2026-157312-console-acces-root/)
