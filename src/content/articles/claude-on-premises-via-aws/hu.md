---
title: "Az AWS-en keresztül saját adatközpontban is futtatható a Claude"
description: "Az AI Factories és a Bedrock révén az utasításokat és a válaszokat sem az Amazon, sem az Anthropic nem látja."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-20 16:00
---

A cégek mostantól először a saját adatközpontjukban is futtathatják az Anthropic Claude modelljét. Az AWS és az Anthropic december 1-jén, az AWS re:Invent konferencián jelentette be a lehetőséget, írta a TechCrunch. A Claude helyben az AWS AI Factories és az Amazon Bedrock révén érhető el.

## Hogyan működik az AI Factories

Az AI Factories egy teljes egészében az AWS által kezelt rendszer, amely az ügyfél saját épületében fut. Korábban privát felhőnek nevezték. Az ügyfél adja az áramot és az adatközponti helyet, minden mást az Amazon biztosít és üzemeltet: az AWS Trainium MI-chipjeit, Nvidia GPU-kat vagy mindkettőt, valamint a hálózatot, a tárhelyet, az adatbázisokat és más AWS-szolgáltatásokat. Az ajánlat a legérzékenyebb és legszigorúbban védett területeken működő szervezeteknek szól, amelyek így úgy használhatják az AWS felhőszolgáltatásait, hogy senkivel sem osztoznak a fizikai hardveren.

Ezzel együtt az AWS bejelentette a Claude Managed Agents for Amazon Bedrock szolgáltatást is, amellyel a cégek a saját AWS-infrastruktúrájukon belül futtathatnak Claude-ra épülő ügynököket.

## Az adatok távol maradnak a modell fejlesztőjétől

A megállapodás kulcsa a Nitro v7, az Amazon szerverhardverének új változata, amely úgy választja el egymástól a feladatokat, hogy sem a modell szolgáltatója, sem az AWS ne lássa az ügyfél adatait. Ide tartoznak a kérések, a válaszok és a feltöltött fájlok. Az Amazon szerint részben ezért járult hozzá az Anthropic, hogy a Claude helyben fusson. Ez azt is jelenti, hogy sem az Amazon, sem az Anthropic nem használhatja ezt a „kontextuskipufogót” modellek tanítására vagy versenytárs termékek építésére.

A TechCrunch megjegyzi, hogy sok nagyvállalat épp az adatai védelme miatt fordult a nyílt súlyú modellek felé, amelyeket saját hardveren futtathat. Azzal, hogy a Claude az ügyfelek adatközpontjaiban is elérhető, az Anthropic olyan szabályozott szervezetekhez is eljuthat, például bankokhoz, kórházakhoz és állami szervekhez, amelyek egyébként elkerülnék a felhőből kiszolgált zárt modelleket. Az Amazon ugyanezen a konferencián mutatta be saját nyílt súlyú modelljét, az Ergót. Egyik cég sem közölt általános elérhetőségi dátumot, régiókat, árakat vagy azt, pontosan mely Claude-változatok érhetők el.

Forrás: [TechCrunch](https://techcrunch.com/2026/12/01/aws-is-making-anthropic-claude-available-on-premises-for-the-first-time/), 2026. december 1.
