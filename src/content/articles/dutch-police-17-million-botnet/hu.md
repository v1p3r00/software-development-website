---
title: "17 millió eszközből álló botnetet számolt fel a holland rendőrség"
description: "A rendőrség és az NCSC 200 vezérlőszervert kapcsolt le."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, kártevők]
date: 2026-05-29 17:45
---

A holland rendőrség és az ország Nemzeti Kiberbiztonsági Központja (NCSC) leállított egy legalább 17 millió fertőzött eszközből álló botnetet. A Help Net Security 2026. május 29-én arról számolt be, hogy a hatóságok 200, Hollandiában működő szervert kapcsoltak le, amelyek a hálózatot irányították. Az akciót csütörtökön, május 28-án jelentették be.

## Mit foglaltak le

A fertőzött eszközök között számítógépek, mobiltelefonok, routerek és más internetre kötött (IoT) berendezések voltak. A 200 vezérlőszerver fizikailag Hollandiában volt. A hágai rendőrség kiberbűnözési egysége a tárhelyszolgáltatótól foglalta le őket, a szolgáltató pedig maga is lekapcsolta a botnetet, mert bűncélra használták.

A nyomozás egy biztonsági kutató NCSC-nek tett bejelentésével indult. A rendőrség nem nevezte meg a botnetet, és nem jelentett be letartóztatást, vádemelést vagy műveleti nevet.

## Proxyhálózat bűnözőknek

Az NL Times szerint a szerverek az Asocks nevű kereskedelmi szolgáltatás infrastruktúrájához tartoztak, amely lakossági és mobil proxykat árul. Az ilyen szolgáltatások a megrendelő forgalmát hétköznapi otthoni és telefonos kapcsolatokon vezetik át, így az egy átlagos felhasználótól érkezőnek látszik, nem adatközpontból.

Az NCSC felsorolta, mire használták a hálózatot: DDoS-támadásokra, kéretlen levelek küldésére, ellopott belépési adatokkal végzett próbálkozásokra (credential stuffing), jelszavak nyers erővel történő feltörésére, kattintási csalásra, SMS-pumpálásra és kártevők terjesztésére. Az ügynökség azt is elmagyarázta, miért értékesek ezek a szolgáltatások a bűnözőknek: a lakossági proxyk valódi, megbízható IP-címeket használnak, ezért a rosszindulatú forgalmat nehezebb észlelni és blokkolni. Hozzátette, hogy ezeket a névtelenség megőrzésére és földrajzi korlátozások megkerülésére használják.

A fertőzött eszközök tulajdonosai közül sokan nem is tudják, hogy a kapcsolatukat bérbe adják. Az ilyen hálózatok kódja gyakran ingyenes alkalmazásokban vagy olcsó eszközökön érkezik.

## Egy szélesebb fellépés része

Az Asocks-kapcsolat nem új. 2024-ben a HUMAN Security Satori kutatócsoportja egy PROXYLIB nevű kódkönyvtárat talált, amelyet a LumiApps szoftverfejlesztő készletbe építettek be, és nagy bizonyossággal az Asocks-hoz kötötte a bproxy[.]one domaint. A Sekoia.io és az Orange Cyberdefense biztonsági cégek arra figyelmeztettek, hogy a lakossági proxyk piaca átláthatatlan, és nem világos, hogyan szerzik meg a kapcsolatokat.

A bűnüldözés egyre többször lép fel ezek ellen. 2025 májusában amerikai és holland hatóságok megzavarták az 5socks és az Anyproxy szolgáltatást, 2026 elején pedig európai és amerikai szervek felszámolták a SocksEscortot.

A felhasználóknak szóló tanács az alapvető óvatosságról szól: frissítsék a routereket és eszközöket, cseréljék le a biztonsági frissítést már nem kapó berendezéseket, és kerüljék az ismeretlen forrásból származó appokat, amelyek csendben proxy-kijárattá tehetik a telefont.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/05/29/dutch-police-disrupts-botnet-composed-of-17-million-devices/), 2026. május 29.
