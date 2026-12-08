---
title: "Érkezik az Ubuntu 26.04 a SpacemiT K3 RISC-V chipjére"
description: "Az RVA23-as chipet a Canonical is támogatja."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, hardver, RISC-V, linux]
date: 2026-02-06 19:45
---

A kínai SpacemiT chipgyártó és a Canonical bejelentette, hogy az Ubuntu 26.04 LTS futni fog a SpacemiT új K3 RISC-V processzorán, amely az elsők között kapható chipek közül megfelel az RVA23 szabványnak. Az OMG! Ubuntu 2026. február 6-án számolt be a megállapodásról. A régebbi SpacemiT K1 is hivatalos támogatást kap, de csak az Ubuntu 24.04 LTS-hez.

## A K3 chip

A SpacemiT K3 nyolc magja legfeljebb 2,4 GHz-en fut, legfeljebb 60 TOPS AI-számítási teljesítményt nyújt, és legfeljebb 32 GB LPDDR5 memóriát támogat. A SpacemiT saját RISC-V magterveket használ, amelyekbe a cég szerint magukba a processzormagokba épül be az AI-számítás. Az Ubuntu szempontjából a legfontosabb, hogy a K3 megfelel az RVA23-nak, egy olyan profilnak, amely meghatározza azokat a közös RISC-V bővítéseket, amelyekre az operációs rendszerek számíthatnak.

## Miért fontos az RVA23

A Canonical 2025-ben RVA23-ra emelte az Ubuntu RISC-V változatainak alapkövetelményét. Ez azt jelenti, hogy az újabb Ubuntu-kiadások csak olyan chipeken futnak, amelyek támogatják a profil bővítéseit, köztük a vektorutasításokat. Az előző SpacemiT K1, egy nyolcmagos RISC-V processzor 2 TOPS AI-teljesítménnyel és legfeljebb 16 GB LPDDR5 memóriával, nem támogatja az RVA23-at, ezért az újabb Ubuntu-kiadásokat nem tudja futtatni. A megállapodás részeként helyette hivatalos Ubuntu 24.04 LTS-támogatást kap.

Sun Yanbang, a SpacemiT elnöke szerint az Ubuntu a világ egyik legnépszerűbb Linux-disztribúciója.

## Mikor érkezik

A K3-ra szánt Ubuntu 26.04 LTS a kiadás 2026 áprilisi hivatalos megjelenésével érkezik. A bejelentés nem nevezett meg konkrét alaplapokat vagy eszközöket, amelyek a K3-at használják majd.

## Mit jelent

A RISC-V nyílt utasításkészlet, amelyet bárki licencdíj nélkül használhat, és leggyorsabban a beágyazott eszközökben és mikrovezérlőkben terjedt el. Az asztali szintű, elég teljesítményes és stabil szoftveres alappal rendelkező chipek eddig ritkák voltak. Egy RVA23-kompatibilis chip egy nagy disztribúció hivatalos támogatásával megkönnyíti a fejlesztőknek, hogy valódi hardveren építsenek és teszteljenek szoftvert RISC-V-re.
Erről írt még: [Ubuntu blog](https://ubuntu.com//blog/spacemit-announces-availability-of-ubuntu-on-k3-k1-series)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/spacemit-k3-rva23-ubuntu-26-04-lts), 2026. február 6.
