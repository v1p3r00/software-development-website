---
title: "Szinte hetente ad ki kernel-biztonsági frissítést az Ubuntu"
description: "A Canonical szerint erre azért van szükség, mert az AI-eszközök sokkal több kernelhibát találnak."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, linux, kernel, sérülékenységek]
date: 2026-09-24 04:15
---

A Canonical megváltoztatja, hogyan szállítja az Ubuntu Linux kernelfrissítéseit: kéthetes ciklusra vált, amely a gyakorlatban nagyjából hetente hoz kerneljavításokat. A cég szerint ez a bejelentett hibák és sebezhetőségek robbanásszerű növekedésére adott válasz, amelyet nagyrészt a mesterséges intelligenciát hibakeresésre használó kutatók okoznak. Az OMG! Ubuntu 2026. szeptember 24-én számolt be a változásról.

## A régi ütemezés

Eddig az Ubuntu kernelcsapata úgynevezett 4/2 ütemezést követett: négyhetente teljes kernelfrissítés, szükség esetén két héttel később sürgős frissítés. A Canonical 2023-ban vezette be ezt az ütemezést, miután bírálták, milyen sokáig tartott a Zenbleed processzorsebezhetőség javításainak kiadása.

## Az új ciklus

Az új modell egységes, kéthetes stabil kiadási frissítési (SRU) ciklus, amely folyamatosan ismétlődik, így a kerneljavítások nagyjából hetente érkeznek. Az első héten elkészítik a javításokat és buildeket, és tesztelésre elérhetővé teszik őket. A második héten befejezik a tesztelést és a tanúsítást, majd kiadják a stabil frissítéseket. Mivel a ciklusok átfedik egymást, mindig van egy újabb javításcsomag útban.

Akiknek még gyorsabban kellenek a javítások, bekapcsolhatják a `-proposed` frissítési tárolót, de az OMG! Ubuntu szerint ez kockázattal jár, mert ezek a csomagok még nem estek át a teljes tesztelésen.

## Kerülőutak 48 órán belül

A Canonical azt is célul tűzte ki, hogy egy sebezhetőség azonosítása után 24-48 órán belül kerülőutat adjon vagy dokumentáljon, hogy a rendszerek a javítás megjelenése előtt is védhetőbb, biztonságosabb állapotba kerüljenek. Ha nincs biztonságos kerülőút, általános megerősítési lépésekre irányítja a felhasználókat.

## Miért a változás

A Canonical a hibák és CVE-k számának meredek növekedésére hivatkozik, amely nagyrészt annak köszönhető, hogy a kutatók ma már MI-modellekkel és ügynökökkel keresnek sebezhetőségeket a kódban. A Linux kernelnél egyre több CVE-azonosítót osztanak ki, amióta a kernelprojekt 2024-ben saját CVE-kiosztó hatóság lett, és az MI-vel segített kutatás tovább növeli ezt a folyamot. Egy négyhetes ciklus hosszabb ideig hagyja kitéve a rendszereket, amikor a javítás már kész, de még nem jelent meg.

## Mit jelent a felhasználóknak

A legtöbb felhasználónál a gyakorlatban csak annyi változik, hogy a kernelfrissítések gyakrabban jönnek, ami gyakoribb újraindítást jelenthet, ha nem használnak Livepatchet. A szerverek és gépparkok rendszergazdáinak érdemes ellenőrizniük, hogy karbantartási ablakaik és frissítési szabályaik bírják-e a heti ritmust.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-kernel-security-updates-faster), 2026. szeptember 24.
