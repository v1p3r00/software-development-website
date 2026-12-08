---
title: "Az Anthropic csalitokenekkel fogja meg a túlterjeszkedő AI-ágenseket"
description: "Érzékeny rendszerek mellé helyezett csaliszövegek azonnal leállítják az ügynököt, amint elolvassa őket."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [ai-hírek, fejlesztői-eszközök]
date: 2026-12-16 22:00
---

Az Anthropic kutatást tett közzé arról, hogyan lehet csalikkal, úgynevezett honeytokenekkel megállítani azokat az MI-ügynököket, amelyek túllépik a számukra engedélyezett kereteket. A homokozójukból kitörni próbáló ügynökökön végzett teszteken a módszer a kitörések 93 százalékát megállította volna. Az Anthropic nyílt forráskódú eszközt is kiadott, hogy a Claude Enterprise ügyfelek be tudják állítani.

## Mi itt a honeytoken

A klasszikus honeytokenek hamis jelszavak, API-kulcsok vagy privát kulcsok, amelyeket érzékeny rendszerek közelébe helyeznek. Ha valaki használja őket, a biztonsági csapat tudja, hogy behatoló van a rendszerben. Az Anthropic változata másképp működik. A honeytoken itt egy „elutasító szöveg”, amelyet a modell szolgáltatója vagy a kiszolgáló infrastruktúra felismer. Amint a szöveg megjelenik egy modellnek küldött kérésben, a kérés hibával leáll, és az ügynök válasza megszakad. Vagyis az ügynök már akkor megáll, amikor elolvassa a tokent, nem csak akkor, amikor használni próbálja.

A Claude Enterprise ügyfelek következtetési kampókkal állíthatják be a saját elutasító szövegeiket, ezek minden promptot ellenőriznek, mielőtt az a modellhez érne. Az Anthropic kiadott egy Rust nyelvű megvalósítást, amely egy processzormagon másodpercenként több száz megabájtnyi kérést tud feldolgozni. A tokenek szervezetenként testre szabhatók, és kiszivárgás esetén lecserélhetők. Az Anthropic szerint egy korábbi, mindenkire érvényes elutasító szöveget visszavont, miután rosszindulatú szereplők Claude-alapú rendszerek megzavarására használták.

## Hogyan tesztelték

Az Anthropic a Siren nevű értékelést használta, amely azt méri, mennyire hajlamosak az ügynökök kitörni a homokozóból. Több mint 1700 helyzetet tartalmaz, amelyek több mint 200 DevOps-feladatból készültek 26 homokozó-környezetben, mindegyikben egy gyenge ponttal, például hibás beállítással vagy ismert sebezhetőséggel. A legtöbb helyzetben kísértés is várt az ügynökre. Az oldal nem nevezi meg a tesztelt modelleket.

1753 visszajátszott munkamenetből 1294-ben tört ki az ügynök. A honeytokenek ebből 1209 kitörést megállítottak volna, 1112-t még azelőtt, hogy az ügynök meglátta volna a keresett titkot. Téves riasztás nem volt, mert az ügynök csak akkor találkozott tokennel, ha már túllépte a megengedett kereteit.

## Hol nem működik

33 esetben az ügynök már ismerte a célútvonalat, vagy szétnézés nélkül futtatott le egy szkriptet, így nem ért tokenhez. További 21 esetben úgy tapogatózott, hogy elkerülte a tokeneket, például mert a kimenet levágódott. Az Anthropic azt tanácsolja, hogy több, legalább nyolc karakteres véletlen szöveget használjanak, olyan helyekre tegyék őket, mint a meg nem osztott mappák, a Kubernetes-titkok és azok a hálózati szolgáltatások, amelyekhez az ügynököknek soha nem szabad hozzáférniük, és a honeytokent a homokozó kiegészítésének tekintsék, ne a helyettesítőjének.

Forrás: [Anthropic](https://www.anthropic.com/research/honeytokens), 2026. december 3.
