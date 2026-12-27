---
title: "A Linux 7.5 már kiolvassa a Logitech és a HP HyperX vezeték nélküli headsetek töltöttségét"
description: "Két új kernelmeghajtó jelzi a Logitech PRO X 2 LIGHTSPEED és a HyperX Cloud III Wireless töltöttségét. Billentyűzetek és egy rajztábla is támogatást kap."
cover: "/images/library/lib-creative-studio/cover.webp"
coverAlt: "Hangstúdió keverőterme"
coverCredit: "Fotó: Iconicarecordings / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Iconica_Vegas_Recording_Studio,_Control_Room.jpg"
tags: [it-hírek, linux, gaming, linux-kernel]
date: 2026-12-27 07:05
image: /articles/linux-7-5-headset-drivers/share-hu.jpg
---

A Linux 7.5 több vezeték nélküli gamer headset töltöttségét tudja majd megmutatni. Két új meghajtó, egy a Logitech és egy a HP HyperX modelljeihez, bekerült a beviteli eszközök frissítései közé, írta december 26-án a Phoronix.

A változások a HID alrendszeren keresztül érkeztek. Ez a kernelnek az a része, amely a billentyűzeteket, egereket, rajztáblákat, játékvezérlőket és más hasonló kiegészítőket kezeli.

## A két új headset-meghajtó

A Logitech meghajtójának neve hid-logitech-headset. A cég vezeték nélküli gamer headseteiből olvassa ki az akkumulátor adatait, egy olyan csatornán, amelyet a gyártó saját célra alakított ki. Az első támogatott eszköz a PRO X 2 LIGHTSPEED.

A HP meghajtója a hid-hp. A töltöttség mellett azt is jelzi, hogy a headset csatlakozik-e. Eddig egyetlen modellen, a HyperX Cloud III Wirelessen próbálták ki. Ha másik HyperX headseted van, ne vedd biztosra, hogy működni fog, amíg valaki meg nem erősíti.

A hangminőséghez egyik meghajtónak sincs köze. Állapotadatokról van szó, amelyeket a kernel továbbadhat más programoknak.

## A SteelSeries is kapott újdonságot

A frissítés a SteelSeries termékeinek támogatását is bővíti. A rendszer mostantól ismeri az Arctis Pro Wireless headsetet, a Rival 3 Wireless egér pedig jelenteni tudja a töltöttségét.

Mindez egy hosszabb folyamat része. A december 20-án megjelent Linux 7.4 már hozott egy meghajtót, amely több Pulsar gamer egér töltöttségét és töltési állapotát mutatja. A 7.5-ben a Pulsar támogatása egy Akko gamer egérrel bővül.

## Laptopok, egy kézikonzol és egy rajztábla

A lista többi része egészen más hardvereket érint:

- **ASUS Zenbook Duo:** több billentyűzethiba javítása a kétkijelzős laptopon.
- **Lenovo X13:** háttérvilágítás a levehető tokba épített billentyűzethez.
- **Lenovo Legion Go:** javítások a kézikonzol vezérlőinek kezelésében.
- **XP-Pen Artist 12:** a rajztábla támogatása a UCLogic meghajtón keresztül.

## Mikor ér el a gépedre

A Linux 7.5 még fejlesztés alatt áll. A Phoronix február vége körülre várja a stabil változatot. Utána minden disztribúció maga dönti el, mikor veszi át. A folyamatosan frissülő rendszerek általában elsők között kapják meg, a hosszú támogatású kiadások viszont gyakran régebbi kernelen maradnak.

Az, hogy látsz-e majd akkumulátorikont, az asztali környezeteden is múlik. A kernel csak az értéket adja, a megjelenítés egy másik program dolga. A Phoronix nem írja, melyik asztali környezet mutatja majd az új headseteket.

## Mit jelent ez neked

Ha PRO X 2 LIGHTSPEED vagy Cloud III Wireless headseted van, most csak várnod kell, amíg a disztribúciód átáll a 7.5-ös kernelre. A jelenlegi verziót a terminálba írt `uname -r` paranccsal nézheted meg.

Ha másik Logitech vagy HyperX modellt használsz, figyeld a későbbi kernelverziókat. Az új meghajtók gyakran egyetlen kipróbált eszközzel indulnak, és a felhasználók visszajelzései után bővülhet a lista.

Források: [Phoronix](https://www.phoronix.com/news/Linux-7.5-HID), [Phoronix (a kiadás időpontja)](https://www.phoronix.com/news/Linux-7.5-Networking-QUIC)
