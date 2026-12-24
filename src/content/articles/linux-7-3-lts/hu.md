---
title: "A Linux 7.3 lett az idei hosszú támogatású kernel, legalább 2028 októberéig kap javításokat"
description: "Greg Kroah-Hartman a kernel honlapján tette hivatalossá a döntést. A régebbi 6.12-es és 6.18-as ág támogatása jelenleg kicsivel tovább tart."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, open-source]
date: 2026-12-24 07:20
image: /articles/linux-7-3-lts/share-hu.jpg
---

Hivatalosan is a Linux 7.3 a 2026-os hosszú támogatású (LTS) kernel. Greg Kroah-Hartman, a stabil kernelek karbantartója a kernel.org oldal módosításával erősítette meg a döntést, írta december 22-én a Phoronix. Az ágat legalább 2028 októberéig tartják karban.

## Miért nem az újabb verzió

A Linux 7.4 már megjelent, tehát nem a 7.3 a legfrissebb kernel. Kroah-Hartman korábban azt mondta, hogy valószínűleg a 7.3-ra esik a választás, és a honlapon megjelent bejegyzés ezt most lezárta.

A Linux 7.3 2026. október 18-án jelent meg. Kroah-Hartman és Sasha Levin közösen gondozza, ahogy a többi hosszú támogatású ágat is.

## Mit jelent a hosszú támogatás

Egy átlagos kernelverziót hamar felvált a következő. A hosszú támogatású ág viszont továbbra is megkapja a fontos javításokat, amelyeket a fejlesztők az újabb verziókból emelnek át. Új funkciók nem kerülnek bele. Ez azoknak a szervereknek, beágyazott eszközöknek és disztribúcióknak jó, amelyeknek évekre stabil alap kell.

Az új LTS-ágak nagyjából kétéves tervezett támogatással indulnak. A határidő kitolható, ha az ágat használó cégek részéről elég nagy az érdeklődés. A kernel.org hangsúlyozza, hogy a dátumok nem véglegesek.

## A jelenlegi lista

A kernel.org szerint ezek az ágak kapnak hosszú támogatást:

- 7.3: 2028 októberéig
- 6.18: 2028 decemberéig
- 6.12: 2028 decemberéig
- 6.6: 2027 decemberéig
- 6.1: 2027 decemberéig

Egy részlet feltűnő. A legújabb ág támogatása jelenleg korábban jár le, mint a 6.18-asé és a 6.12-esé, pedig később jelent meg. Ennek a kétéves kezdő időszak az oka, a dátumot még meghosszabbíthatják.

## A disztribúciód kernele más lehet

Sok disztribúció saját hosszú támogatású kernelt gondoz. A kernel.org közli, hogy ezeket nem tárolja, és a fejlesztői nem adnak hozzájuk támogatást. Az ott szereplő dátumból tehát nem tudod meg, meddig kap javítást a disztribúciód kernele. Ezt a disztribúció saját támogatási naptárában találod.

## Mit jelent ez a vállalkozásodnak

Ha a szervereid a disztribúció kernelét futtatják, nincs teendőd. Telepítsd továbbra is a disztribúció frissítéseit, és emiatt a bejelentés miatt ne cserélj kernelt.

A döntés akkor számít, ha te választod a kernelt, például beágyazott termékhez, hálózati eszközhöz vagy saját szerverképhez:

- **Új projekt:** a 7.3 jó jelölt, főleg ha friss hardvert kell támogatnod. A lejáratot vesd össze a terméked tervezett élettartamával, mert 2028 októbere kevesebb mint két évre van.
- **6.12-es vagy 6.18-as rendszer:** a támogatás 2028 decemberéig szerepel a listán, így nem sürget semmi.
- **6.1-es vagy 6.6-os rendszer:** a támogatás 2027 decemberében véget ér. Vedd fel a váltást a jövő évi tervbe, és hagyj időt a meghajtók és a saját modulok tesztelésére.
- **5.10-es vagy 5.15-ös rendszer:** ezek már nincsenek a listán. Ha a disztribúciód nem ad hozzájuk javítást, most tervezd meg a frissítést.

Bármelyik ágat használod, a hosszú támogatás csak akkor ér valamit, ha rendszeresen telepíted a frissítéseit.

Források: [Phoronix](https://www.phoronix.com/news/Linux-7.3-LTS-Confirmed), [kernel.org](https://www.kernel.org/category/releases.html)
