---
title: "Házi Wi-Fi-elemző keresi a torlódást és javaslatot is tesz"
description: "Roni Bandini eszköze egy Linuxos panelt, egy USB-s Wi-Fi-adaptert és a scapyt használja."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Otthoni elektronikai munkapad szerszámokkal és alkatrészekkel"
coverCredit: "Fotó: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-hírek, maker, elektronika]
date: 2026-10-31 19:15
---

Roni Bandini barkácsoló házilag épített WiFi-elemzőt, amely figyeli a közeli hálózatokat, méri a lefedettséget és a zsúfoltságot, és javaslatot tesz a változtatásokra. Az eszköz egy kis linuxos számítógépet párosít egy Jev nevű, döntéshozó MI-modellel. A JEV WiFi Analyzerről Donald Papp írt a Hackaday-en 2026. október 31-én.

https://www.youtube.com/watch?v=VluRIPXSZjU

## A hardver

A projekt GitHub-oldala szerint az elemző egy ZimaBoard 2 egylapos számítógépen fut Ubuntu Desktoppal és egy Alfa AWUS036H USB-s WiFi-adapterrel. A szoftver automatikusan monitor módba kapcsolja az adaptert, így az a közeli hálózatok forgalmát csatlakozás nélkül is látja.

## Hogyan mér

Egy Python-program egyenként végiglépked a WiFi-csatornákon. Minden csatornán a scapy nevű, jól ismert csomagkezelő könyvtárral gyűjti a jelerősséget, a kliensek számát és a másodpercenkénti keretek számát. A Hackaday szerint az eszköz passzívan figyeli a WiFi-forgalmat, hogy mérje és jellemezze a lefedettséget és a zsúfoltságot, és lehetséges javításokat javasoljon.

Egy terminálos műszerfal mutatja az aktuális csatornát, a másodpercenkénti kereteket, a hozzáférési pontokat, az átlagos jelerősséget és a látott klienseket. Minden mérési ablak JSON-fájlba is mentődik a későbbi elemzéshez.

## Hol jön be az MI

Az elemzést a Jev kapja meg, a TypeSafe nevű cég döntési modellje, amelyet a projekt az OpenRouter szolgáltatáson keresztül hív. A Jev nem csevegőrobot. A Hackaday szerint egyáltalán nem tud szöveget vagy képet előállítani, csak korlátozott döntéseket jelentő számokat ad vissza.

A program minden mérési ablaknál három típusos kérdést tesz fel a Jevnek, és strukturált válaszokat kap:

- lefedettségi minőség, a holttértől a kiváló jelig terjedő skálán
- zsúfoltsági szint: alacsony, közepes, magas vagy kritikus
- javasolt lépés: semmi, adóteljesítmény állítása, csatornaterv módosítása vagy új hardver hozzáadása

A rögzítést és a számolást a Python végzi, a pontozást és az osztályozást a Jev. A Hackaday szerzője elismeri, hogy az MI nem végez különösebben mély elemzést, de a strukturált kimenet alapján könnyű cselekedni.

## A korlátok

A projektoldal világosan leírja a korlátokat. Az elemző csak a 2,4 GHz-es WiFit nézi, és nem általános spektrumanalizátor. Sorban ugrál a csatornák között, így soha nem figyeli mindet egyszerre. A jelerősséget az adapternél méri, tehát az eredmények arra a helyre vonatkoznak, ahol az eszköz áll. Minden Jev-kérés kis összegbe kerül az OpenRouteren, a műszerfal ezt folyamatosan összesíti.

## Miért érdekes

A legtöbb otthoni WiFi-gond egy zsúfolt csatornára, egy szoba gyenge jelére vagy egy rossz helyen álló routerre vezethető vissza. Vannak kereskedelmi eszközök, de ez az építés megmutatja, hogyan alakíthatja egy olcsó hardver és egy szűk, csak számokat adó MI-modell a nyers rádiós adatokat egyszerű javaslattá. A kód nyílt forrású, GPL-3.0 licenccel, Bandini bemutatóvideója pedig spanyol nyelvű.

Erről írt még a [JevWiFiAnalyzer a GitHubon](https://github.com/ronibandini/JevWiFiAnalyzer-).

Forrás: [Hackaday](https://hackaday.com/2026/10/31/diy-wifi-analyzer-sniffs-out-congestion-and-coverage-issues-suggests-fixes/), 2026. október 31.
