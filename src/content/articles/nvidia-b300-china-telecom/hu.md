---
title: "Nvidia B300 GPU-kat talált egy biztonsági cég a China Telecomnál"
description: "A Lava szerint 32 Blackwell Ultra chip működik a hálózatban az amerikai exportkorlátozás ellenére."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-hírek, hardver, chipek, szabályozás]
date: 2026-10-23 23:15
---

Az izraeli Lava biztonsági cég 32 Nvidia Blackwell Ultra B300 GPU-t talált a kínai állami China Telecom hálózatában. A B300 az Nvidia egyik legerősebb AI-chipje, és szigorú amerikai exportkorlátozás alá esik. A felfedezésről először a The Information számolt be, a Wccftech és a Tom's Hardware 2026. október 23-án követte.

## Hogyan találták meg a chipeket

A Lavának nem kellett fizikai hozzáférés. A chipeket távolról azonosították az Nvidia Data Center GPU Manager (DCGM) Exporter nevű eszközén keresztül, amely egy adatközpont GPU-inak állapotáról ad jelentést. Ezen a hálózaton az eszköz jelszó nélkül elérhető volt a nyílt internetről. Így a hardver részletei, köztük a GPU típusa is látszottak. Az egységek fizikai helyét nem sikerült megállapítani.

## Miért fontos

Az amerikai szabályok szerint a B300 csak jóváhagyott ügyfeleknek adható el, akik vállalják, hogy a chipek nem jutnak embargó alatt álló felekhez. Kína az egyik ország, amelyre a korlátozások irányulnak. A chipek jelenléte egy kínai állami hálózatban ezért csempészésre vagy eltérítésre utal valahol az ellátási láncban. A Wccftech megjegyzi, hogy a nagy kínai cégek, például a ByteDance, az Alibaba és a Tencent a hírek szerint ugyanezen korlátozások miatt az Nvidia legálisan eladható RTX PRO 5500 kártyáját használják AI-következtetéshez.

## A hardver

A Wccftech szerint a B300 288 GB HBM3E memóriát hordoz nyolc, 12 rétegű halomban, 8 TB/s memória-sávszélességgel, 8192 bites interfészen. Akár 50%-kal több memóriát és FP4 számítási teljesítményt kínál, mint a korábbi Blackwell lapkák. Az ilyen chipeket nagy AI-modellek tanítására és futtatására használják.

## Az Nvidia válasza

Az Nvidia szóvivője a Tom's Hardware-nek azt mondta, hogy a csempészett GPU-k csepp a tengerben Kína meglévő készletéhez képest. Az Nvidia szerint az eltérített amerikai termékek a telepített állomány kevesebb mint 0,5%-át teszik ki.

## A tágabb kép

Harminckét GPU kevés egy nagy AI-fürthöz, de a lelet két okból fontos. Kézzelfogható bizonyíték arra, hogy az exportkorlátozott chipek a szabályok ellenére eljutnak kínai állami cégekhez. Azt is megmutatja, hogy egy egyszerű biztonsági hiba, egy jelszó nélkül internetre nyitott felügyeleti eszköz, érzékeny infrastruktúrát leplezhet le. Amerikai törvényhozók helymeghatározást javasoltak a fejlett AI-chipekhez, és az ilyen esetek várhatóan ebben a vitában is előkerülnek.

Erről írt még: [Tom's Hardware](https://www.tomshardware.com/tech-industry/data-centers/illegal-nvidia-blackwell-ultra-b300-gpus-found-inside-state-owned-china-telecoms-network-nvidia-says-chip-smuggling-a-drop-in-the-bucket-insists-smuggling-remains-a-nonfactor)

Forrás: [Wccftech](https://wccftech.com/nvidia-b300-blackwell-gpus-discovered-china-telecom/), 2026. október 23.
