---
title: "Nagyjából egyórás kiesés érte december 10-én a ChatGPT webes felületét és a Codex Webet, az OpenAI javítást telepített"
description: "Csütörtökön nem töltődtek be a beszélgetések, a Projects, a GPT-k és más webes ChatGPT-funkciók. Az OpenAI szerint nagyjából egy óra után helyreállt a működés."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Kábelek egy szerver hátoldalán"
coverCredit: "Fotó: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-hírek, mesterséges intelligencia, openai]
date: 2026-12-11 07:33
image: /articles/chatgpt-codex-outage-december/share-hu.jpg
---

Az OpenAI ChatGPT webes felületén és a Codex Weben december 10-én, csütörtökön nagyjából egy órán át megnövekedett hibaarány volt tapasztalható. Az OpenAI állapotoldala szerint a felhasználóknak nem töltődtek be a ChatGPT-beszélgetések és a Dots, a ChatGPT Work beállítása hibára futott, és több más webes funkció is akadozott. Az OpenAI azonosította az okot, javítást telepített, és nagyjából 67 perccel az első bejelentés után lezártnak nyilvánította az incidenst. A BleepingComputer még a javítás bevezetése közben beszámolt a kiesésről.

Az "Elevated errors with ChatGPT web and Codex Web" című incidenst az állapotoldal teljesítménycsökkenésként, nem teljes leállásként sorolta be. Az OpenAI nem közölte, mi okozta a hibát, és azt sem, hány felhasználót érintett.

## Mi romlott el

Az OpenAI első frissítése így szólt: "Vizsgáljuk a ChatGPT-beszélgetések és a Dots webes betöltésekor jelentkező hibákat, valamint a ChatGPT Work beállítási hibáit" (We are investigating errors loading ChatGPT conversations on the web and Dots, along with setup failures in ChatGPT Work). Nagyjából fél órával később a cég azt írta: "Azonosítottuk a ChatGPT webes felületét érintő megnövekedett hibaarány okát, és javítást telepítünk a probléma enyhítésére" (We have identified the cause of elevated errors affecting ChatGPT on the web and are deploying a fix to mitigate the issue).

Ez a második frissítés szélesebb körben sorolta fel az érintett műveleteket: a Dots, a Projects, a GPT-k, a Pages és a Sites betöltését, az Admin Console elérését és a fájlletöltéseket. Az állapotoldal hivatalos komponenslistája a ChatGPT oldalán a Conversations, a ChatGPT Work, a Dots, a Space és a Sites elemet nevezi meg, mellettük a Codex on Webet. A két lista nem egyezik teljesen, így a fennakadás pontos köre nem világos. Csak a webes komponensek szerepeltek, az API-val kapcsolatban az OpenAI nem jelzett problémát.

## Hogyan érkezett a javítás

Nagyjából egy órával az első bejelentés után az OpenAI azt közölte, hogy "enyhítő intézkedést alkalmazott a ChatGPT webes funkcióit érintő hibákra" (applied a mitigation for elevated errors affecting ChatGPT web features), egyes mutatók javultak, a ChatGPT Work pedig nagyrészt helyreállt. Néhány perccel később ezt írták: "A hibaarány visszaállt a normál szintre az érintett ChatGPT-funkciókban és a Codex Weben" (Error rates have returned to normal across the affected ChatGPT features and Codex Web). Az utolsó frissítés szerint "a ChatGPT-t és a Codex Webet érintő probléma megoldódott" (The issue affecting ChatGPT and Codex Web is resolved), a cég pedig elnézést kért a fennakadásért.

Az OpenAI állapotoldala összesítve méri a rendelkezésre állást minden előfizetési szinten, modellen és hibatípuson, így az egyéni tapasztalatok eltérhettek. Volt, akinél csak néhány betöltés hiúsult meg, mások egyáltalán nem érték el a munkájukat.

## Nem először

Az OpenAI fogyasztói szolgáltatásainak kiesése nem ritka. Az UptimeRobot és más kiesésfigyelők december 4-én is rögzítettek fennakadást, és idén több nagyobb incidens is érintette a ChatGPT-t és a Codexet, többek között áprilisban és júliusban. A cég egyes nagyobb incidensekről részletes elemzést tesz közzé az állapotoldalán, arról viszont nem nyilatkozott, hogy ebben az esetben is így lesz-e.

Fejlesztőknek az időzítés is számít. A Codex Web az OpenAI kódoló ügynökének böngészős változata, amely a felhőben futtat programozási feladatokat. A webes felület kiesése akkor is megszakíthatja ezt a munkát, ha maguk a modellek közben működnek.

## Mit jelent ez a vállalkozásodnak

Egy óra kiesés rövid idő, de jól mutatja, mennyire egyetlen MI-szolgáltató webes felületére épül sok munkafolyamat. Ha a csapatod napi szinten használja a ChatGPT Projects-et, a GPT-ket vagy a Codexet, a fontos promptokat, fájlokat és eredményeket a saját rendszereidben is tárold, ne csak a szolgáltatáson belül, és mindenki tudja, hol nézheti meg az állapotot (status.openai.com), mielőtt a saját hálózatát kezdené hibakeresni. Kritikus automatizált folyamatoknál az API újrapróbálkozással, vagy egy második szolgáltató tartalékként csökkenti az ilyen incidensek hatását.

Forrás: [OpenAI Status](https://status.openai.com/incidents/01M9FMQASSJSZ0Q3SJ4NW2ZMPN), [BleepingComputer](https://www.bleepingcomputer.com/news/artificial-intelligence/chatgpt-web-and-codex-are-experiencing-outages-openai-is-rolling-out-a-fix/), [Let's Data Science](https://letsdatascience.com/news/openai-resolves-elevated-errors-across-chatgpt-web-and-codex-f2423be6)
