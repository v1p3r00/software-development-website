---
title: "SD 9.0-s memóriakártyákat mutatott be a Lexar: PCIe Gen4, rendszerindítás és adatvédelem egy kártyán"
description: "A normál és microSD méretű kártyák robotokba, autókba és kis számítógépekbe készülnek. A csatoló felső határa 1,97 GB/s, árat még nem közöltek."
cover: "/images/library/lib-creative-camera-2/cover.webp"
coverAlt: "Kompakt tükör nélküli fényképezőgép zoomobjektívvel"
coverCredit: "Fotó: Petar Milošević / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Panasonic_Lumix_DMC-G80.jpg"
tags: [it-hírek, hardware, storage, memory-cards]
date: 2026-12-27 07:13
image: /articles/lexar-sd-9-memory-cards/share-hu.jpg
---

Az SD 9.0 szabványra épülő memóriakártyákat mutatott be a Lexar, normál és microSD méretben. A cég december 23-án, a 30. évfordulós rendezvényén leplezte le őket a kínai Csungsanban, írja a kínai Lei Technology. A Notebookcheck erre a cikkre hivatkozva a világ első ilyen kártyáinak nevezi őket.

A kártyákat hálózatra kötött eszközökbe, robotokba és autókba szánják. Kapacitást, árat és megjelenési dátumot a Lexar nem közölt.

## Milyen gyorsak lehetnek

A kártyákban a Lexar saját fejlesztésű vezérlője dolgozik, egyetlen PCIe Gen4 sávon. Ennek elméleti határa 1,97 GB/s, nagyjából kétszer annyi, mint egy PCIe Gen3 sávé.

Ez a csatoló adata, nem mért sebesség. A valódi olvasás és írás lassabb lesz, teszteredményt pedig a Lexar nem tett közzé. Összehasonlításul a SanDisk legfeljebb 880 MB/s olvasást ad meg az 512 GB-os microSD Express kártyájához, a Samsung 800 MB/s-ot a 256 GB-os modelljéhez.

A gyorsabb kártyák terjedését a hő is lassítja. Egy ilyen apró lapkán kevés hely van a hűtésre.

## A biztonság a fő újdonság

A PCIe Gen4 már a 8.0-s verzióval bekerült az SD-szabványba. A 2022-es 9.0 a sebességen nem változtatott, viszont olyan funkciókat hozott, amelyek az eszközben állandóan dolgozó kártyáknak kellenek. A Lexar hármat támogat:

- **Boot:** a megfelelő hardver közvetlenül a kártyáról indíthatja a rendszerét.
- **TCG Storage:** jogosultságok szabályozzák, ki fér hozzá az érzékeny adatokhoz.
- **RPMB:** egy védett terület csak hitelesített kérésre válaszol, így nehezebb manipulálni.

A Lei Technology több felhasználást is említ. A Raspberry Pi-hez hasonló kis gépeken gyakran egy kártyán van a rendszer, a napló és az adat. A robotok firmware-ét a kártyán át lehetne frissíteni vagy visszaállítani. Az autók eseményrögzítőihez pedig olyan tároló kell, amelyet baleset után nehéz átírni.

## Kártya az AI memóriája mellé

A Lexar azt is vizsgálja, hogy egy gyors kártya átvehet-e olyan adatokat, amelyeket az AI-modellek rendesen a memóriában tartanak. Ilyen a KV-gyorsítótár, amelyben a nyelvi modell a beszélgetés már feldolgozott részét tárolja.

Ez egyelőre kutatás. A Lei Technology megjegyzi, hogy egy kártya 2 GB/s körül is sokkal lassabb a beépített memóriánál.

## Mit jelent ez neked

Ha most kell kártya fényképezőgépbe, telefonba vagy kézikonzolba, nincs miért várnod ezekre. Az új sebesség és a biztonsági funkciók csak az őket támogató eszközökben működnek, egy régi olvasó nem lesz gyorsabb az új kártyától.

Akkor érdekesebb a hír, ha kis számítógépekre építesz eszközöket. Erre jobban illik egy olyan kártya, amelyet rendszerindításra és adatvédelemre terveztek, mint egy fotózáshoz szánt. Mielőtt terméket alapoznál rá, várd meg a kapacitást, az árat és a független méréseket a sebességről és a melegedésről.

Források: [Notebookcheck](https://www.notebookcheck.net/Lexar-launches-SD-9-0-memory-cards-with-PCIe-Gen4-interface-for-AI-devices.1488473.0.html), [Lei Technology](https://www.leikeji.com/article/81373)
