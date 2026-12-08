---
title: "Szeptemberig csúszik a 24.04-ről 26.04-re való frissítés az Ubuntun"
description: "A Canonical előbb a rust-coreutils hibáit akarja javítani visszaportolással."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-08-31 18:15
---

A Canonical elhalasztotta az Ubuntu 24.04 LTS-ről az Ubuntu 26.04 LTS-re történő közvetlen frissítést. Az előző hosszú távú kiadás felhasználói nem a megszokott módon, az Ubuntu 26.04.1 megjelenésekor kapták volna meg a frissítési ajánlatot, hanem csak szeptember elejétől. Az OMG! Ubuntu 2026. augusztus 31-én számolt be a halasztásról.

## Miért a halasztás

Oliver Reiche, a Canonical munkatársa az Ubuntu 26.04.1 LTS bejelentésében, az ubuntu-announce levelezőlistán indokolta a döntést. A plusz idő olyan visszaportolt javításokhoz kell, amelyek a rust-coreutils egy friss verziójának regresszióit javítják. Az Ubuntu 26.04 az első LTS kiadás, amely a klasszikus GNU coreutils csomagot, vagyis az olyan alapvető parancssori eszközöket, mint az ls, a cp és a cat, egy Rust nyelvű újraírással cseréli le. Ezeknek az eszközöknek a hibái eltörhetik a szkripteket és magát a frissítési folyamatot is.

Általánosságban egy LTS kiadásról a következőre frissítéskor több ezer, egymással összefüggő csomagot kell átvinni két év változásain keresztül. A javításoknak néha a régi kiadásba, néha az újba, néha mindkettőbe be kell kerülniük. Mivel az LTS kiadások a stabilitásról szólnak, a Canonical alaposabban teszteli ezeket a frissítéseket, hogy a ritka szélső eseteket is elkapja.

## Kit érint

Az Ubuntu 25.10 felhasználói április óta frissíthetnek a 26.04-re. A halasztás csak a 24.04 LTS felhasználóit érinti, akik általában az első pontkiadással, most a 26.04.1-gyel kapják meg a frissítési ajánlatot. Az Ubuntu 24.04 még évekig támogatott, így nincs sürgetés.

## Frissítés mégis

Aki korábban szeretne frissíteni, megteheti a fejlesztői kapcsolóval:

`sudo do-release-upgrade -d`

Az OMG! Ubuntu figyelmeztet, hogy ez az út még nem hivatalosan támogatott, és kockázatokkal jár. Kiadásfrissítés előtt mindenképp érdemes mentést készíteni.

## Mi történt később

A cikket később frissítették: a 24.04 LTS-ről 26.04 LTS-re történő frissítés 2026. szeptember 29-én indult el, később, mint az eredetileg megadott szeptember eleji időpont.

## Miért fontos

Az Ubuntu asztali és szerveres felhasználóinak többsége LTS kiadáson marad, és csak egyik LTS-ről a másikra lép. Egy sikertelen frissítés egy szerveren leállást jelenthet, így néhány hét késés elfogadható ár a kevesebb meglepetésért. Az eset azt is mutatja, mibe kerül a gyakorlatban az Ubuntu átállása Rust-alapú alapeszközökre, amelyek a memóriabiztonságot hivatottak javítani, de a kompatibilitásban még fel kell zárkózniuk.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/ubuntu-2404-to-2604-upgrade-delay), 2026. augusztus 31.
