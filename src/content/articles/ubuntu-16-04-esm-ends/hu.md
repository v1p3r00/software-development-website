---
title: "Lejárt az Ubuntu 16.04 LTS biztonsági támogatása, csak fizetősen marad"
description: "A kiterjesztett biztonsági karbantartás 2026 áprilisában véget ért."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, disztribúciók, biztonság]
date: 2026-04-28 18:15
---

Az Ubuntu 16.04 LTS (kódneve Xenial Xerus) már nem kap biztonsági frissítéseket, hacsak a felhasználói nem fizetnek egy külön kiegészítőért. A kiadás meghosszabbított biztonsági támogatása (ESM) 2026 áprilisában ért véget, tíz évvel a megjelenése után. Az OMG! Ubuntu 2026. április 28-án számolt be a változásról.

## Mi ért véget

Az Ubuntu LTS kiadások öt év normál támogatást kapnak, az Ubuntu Prón keresztül elérhető ESM pedig további ötöt ad. A 16.04-nél ez a tíz év most lejárt. Az OMG! Ubuntu szerint egy külön támogatás nélküli 16.04-es rendszer már nem kap biztonsági frissítéseket.

## A fizetős Legacy kiegészítő

A Canonical az Ubuntu Prón keresztül Legacy kiegészítőt kínál azoknak a szervezeteknek, amelyek még nem tudnak váltani. Ez további öt év biztonsági frissítést ad a main és universe tárolók bináris csomagjaihoz, valamint kritikus javításokat olyan széles körben használt csomagokhoz, mint a MySQL és az NGINX. A támogatás 2031 áprilisáig tart, így a 16.04 összesen 15 év támogatást kap.

A kiegészítő külön díjas. Otthoni felhasználók személyes eszközeire nem érhető el, és a meglévő Ubuntu Pro-előfizetők sem jogosultak rá automatikusan. A rendszergazdák a `sudo pro status --all` paranccsal ellenőrizhetik a helyzetüket, a jogosult gépeken pedig a `sudo pro enable esm-infra-legacy esm-apps-legacy` paranccsal kapcsolhatják be a kiegészítőket.

## A frissítés több lépésből áll

Az ajánlott út egy támogatott LTS kiadásra váltás, de a 16.04-ről nincs közvetlen frissítés a legújabb verzióra. A rendszereknek sorban végig kell menniük minden LTS-en: 16.04-ről 18.04-re, majd 20.04-re, 22.04-re és végül 24.04-re. Az Ubuntu 26.04 LTS 2026 augusztusában, az első pontkiadás után lesz elérhető frissítésként a 24.04-ről.

Minden lépés egy teljes kiadásfrissítés letöltését és telepítését jelenti, így a 16.04-ről 24.04-re ugrás négy frissítést igényel. Egyedi szoftvereket futtató szervereknél egyszerűbb lehet egy friss kiadás tiszta telepítése és az adatok, beállítások átköltöztetése.

## Mennyire súlyos

A cégeknek valódi kockázat egy javítatlan szerver-operációs rendszer futtatása, mert a kernel és az alapcsomagok új sebezhetőségeit már senki sem javítja. Otthoni felhasználóknak az OMG! Ubuntu szerint ez inkább olyasmi, amit érdemes észben tartani, mint ami miatt álmatlanul kellene forgolódni. Aki viszont még internetre kapcsolt gépen használja a 16.04-et, annak érdemes frissítést terveznie.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/ubuntu-1604-lts-enters-legacy-support), 2026. április 28.
