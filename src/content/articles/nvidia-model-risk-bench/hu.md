---
title: "Az Nvidia Model Risk Bench néven biztonsági tesztcsomagot indított"
description: "A közös kockázati definíciókat és teszteket a Microsofttal együtt készítették."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Az Nvidia székháza a kaliforniai Santa Clarában"
coverCredit: "Fotó: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [ai-hírek, ai-biztonság]
date: 2026-12-18 02:00
---

Az Nvidia december 1-jén bejelentette a Model Risk Bench nevű nyílt eszközcsomagot, amellyel a fejlesztők és a cégek biztonsági kockázatokra vizsgálhatják az MI-modelleket, és tesztelhetik, hogy a javítások valóban működnek-e. A kód a GitHubon, az NVIDIA/model-risk-bench tárolóban érhető el.

## Mit vizsgál

A Model Risk Bench egy közös kockázati rendszertanra és értékelési útmutatóra épül, amelyet az Nvidia a Microsofttal írt. Ez öt területet fed le: kiberbiztonság, adatvédelem, káros tartalom, ember és MI kapcsolata, valamint elfogultság. A csomag a teljes folyamatot lefedi, a modell gyenge pontjainak feltárásától addig, hogy mennyit segít egy javítás. Az Nvidia a vállalati kockázatkezelési útmutatót is közzétette külön GitHub-tárolóban.

A független Artificial Analysis a rendszertan egy részéből biztonsági indexet készített, amely nyílt súlyú és zárt modelleket hasonlít össze, elsőként a kiberbiztonság és a káros tartalmak terén. A cégeknek nyilvános eredményeket, a modellkészítőknek privát értékelőlapokat ad. Az index káros és jogos kéréseket is tesztel, így az a modell, amely egyszerűen mindent elutasít, nem kap jó pontszámot.

## Kik vettek részt benne

Az Nvidia hosszú partnerlistát közölt. Az értékeléshez a Scale AI a DistressBench és a FORTRESS teszteket, a Gray Swan nagyjából egy tucat tesztet és egy veszélykövetőt, a Hugging Face az érzelmi és társas beszélgetésekre szolgáló INTIMA tesztet, a Fleet AI pedig a rosszindulatú eszközhívásokra és a homokozóból való kitörésre vonatkozó teszteket adta. Az ALICE hét nyílt, támadó jellegű adatkészlettel járult hozzá.

Más partnerek a modellek javításán dolgoztak. Az AfterQuery csökkentette a hízelgő válaszokat a Nemotron 3.5 Super VL modellben, az Inflection AI továbbtanította a Nemotron 3 Supert és nyílt biztonsági adatkészletet adott ki, a Straiker pedig 50 ügynöki környezetet épített előtte-utána tesztekkel. Az észleléshez a Cisco kódbiztonsági és személyesadat-védelmi eszközöket adott, a Goodfire pedig olyan figyelőket, amelyek a modell belső aktivációiból ismerik fel a káros szándékot.

## Korlátok

A bejelentés nem közöl számszerű eredményeket a továbbtanított modellekről. Az Inflection javuló biztonsági pontszámokról számol be nyilvános teszteken, de számok nélkül, és a blogbejegyzés a licencfeltételeket sem adja meg. A továbbtanított modellek Nvidia NIM mikroszolgáltatásként futtathatók.

## Miért fontos

A nyílt modelleket használó cégek maguk viselik a kockázatot, és gyakran nincs közös módszerük annak mérésére. Az Nvidia és a Microsoft által támogatott közös rendszertan viszonyítási ponttá válhat ezekhez a vizsgálatokhoz, és a szabályozók számára is, amikor azt kérdezik, hogyan tesztelték a modellt.

Forrás: [Nvidia](https://blogs.nvidia.com/blog/open-model-risk-management-framework/), 2026. december 1.
