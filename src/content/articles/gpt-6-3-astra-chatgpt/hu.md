---
title: "Megjelent a GPT-6.3 Astra a ChatGPT-ben és a Codexben, tartós módban órákig dolgozhatnak az ügynökök"
description: "Az OpenAI új csúcsmodellje, a GPT-6.3 Astra a fizetős ChatGPT- és Codex-felhasználókhoz érkezik, hangot és videót is ért, és több órás feladatokra is képes."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, ai, openai, chatgpt]
date: 2026-12-12 07:48
image: /articles/gpt-6-3-astra-chatgpt/share-hu.jpg
---

Az OpenAI december 11-én, pénteken kezdte el kiadni a GPT-6.3 Astrát, amelyet a cég „az új zászlóshajó modellünk a legnehezebb munkáidhoz” (our new flagship model for your hardest work) szavakkal mutatott be. A modell a ChatGPT-ben és a Codexben a Plus, Pro, Business, Edu és Enterprise előfizetőkhöz érkezik, az API-ban pedig `gpt-6.3-astra` azonosítóval érhető el. A fejlesztők számára a legfontosabb újdonság a Codexben és a Responses API-ban elérhető tartós (persistent) mód, amellyel a modell órákig dolgozhat egyetlen kérésen.

A 9to5Mac szerint az OpenAI „okosabbnak, gyorsabbnak és jobb munkatársnak” (smarter, faster, and a better collaborator) nevezi az új modellt. Az előzmények: a GPT-6 Astra szeptemberben, a GPT-6.2 Astra és Sol novemberben jelent meg.

## Tartós mód a Codex-ügynököknek

A tartós módban a modell a szokásosnál tovább foglalkozhat egy kéréssel, még a legmagasabb gondolkodási szinten is. Az OpenAI szerint az Astra órákig, néha egy napnál is tovább dolgozhat önállóan, közben felülvizsgálja a feltételezéseit, és minden próbálkozásból tanul a következőhöz. A cég példái között szerepel egy egyedi renderelő megírása, egy animáció fényeinek finomítása és több ezer játékmenet szimulálása, hogy kiderüljön, hol ugrik meg hirtelen a nehézség.

A funkció nem volt teljes meglepetés. A Wccftech már a bejelentés előtt megírta, hogy a Codex Enterprise kódjában feltűnt egy „reasoning.persistent” beállítás, amelyet az OpenAI később eltávolított, és nyilvános Codex-commitok is arra utaltak, hogy az ügynökök a több lépésből álló feladatokon a befejezésig dolgozhatnak. Ugyanez a cikk egy PM néven ismert X-felhasználóra hivatkozott, aki korábban helyesen jósolta meg OpenAI- és Anthropic-modellek megjelenési dátumát, és most december 11-ét mondta.

## Hang, mozgás és jobb kódolás

Az Astra most először közvetlenül érzékeli a mozgást és a hangot, így követni tudja, hogyan kapcsolódik egymáshoz a beszéd, a hang és a cselekvés. A hang- és videóértés a Responses API-n és az Agents API-n keresztül érhető el.

Kódolásban az OpenAI szerint a modell jobban követi a projekt meglévő kódolási és tesztelési szokásait, és ha egy teszt nem fut le, nagyobb eséllyel maga deríti ki és javítja a hibát. Egy korai tesztelő egyetlen utasítással olyan eszközt készített vele, amely DirectX és Vulkan shadereket fordít át az Apple Metal formátumára. Weboldaltervezésben 855 utasításon végzett összevetésben a bírálók csaknem öt esetből négyszer a GPT-6.3 Astra munkáját választották a GPT-6.2 Astráéval szemben.

Az OpenAI azt is állítja, hogy a Terminal-Bench 4.1 teszten a modell jobban teljesít, mint a Google Gemini 4 Neon és az Anthropic Claude Fable 5.2, feladatonként 4,40 dolláros költséggel, szemben a Fable 49,98 dollárjával. Ezek az OpenAI saját adatai, független ellenőrzés nincs róluk.

## Árak és keretek

Az API-árak nem változnak a GPT-6.2 Astrához képest: millió bemeneti tokenenként 8 dollár, gyorsítótárazott bemenetnél 0,40 dollár, kimenetnél 40 dollár. Az OpenAI szerint az API kiszolgálási sebessége standard és gyors módban 25 százalékkal nő. A Plus, Pro és Business előfizetők háromszor annyi Astra-használatot kapnak, mint a GPT-6.2 Astránál.

## Az OpenAI kínai hardvertervei

A bejelentéssel egy időben az OpenAI első fogyasztói eszközéről is érkeztek hírek. A Wccftech a Caijing által ismertetett és a Reuters által megerősített kínai cégiratokra hivatkozva azt írja, hogy az OpenAI október 12-én 500 000 jüan jegyzett tőkével megalapította az Aolian (Shanghai) Supply Chain Management Co., Ltd. nevű céget. Ennek tevékenysége az ellátási lánc, a beszerzés, az ipari formatervezés és az elektronikai hardverek értékesítése. A cég segíthet a gyártás összehangolásában az Apple beszállítóival, a Luxsharerel és a Goertekkel, annál az eszköznél, amelyet az OpenAI Jony Ive-val fejleszt az io Products 6,5 milliárd dolláros felvásárlása után. A ChatGPT és az OpenAI API továbbra sem érhető el Kína szárazföldi részén.

## Mit jelent ez a vállalkozásodnak

Ha már fizetsz ChatGPT Businessért vagy Enterprise-ért, a frissítést felár nélkül, magasabb használati kerettel kapod meg. Mivel az API-árak nem változtak, könnyen kipróbálhatod az új modellt a meglévő feladataidon. A tartós mód hosszú, felügyelet nélküli munkákra készült, például refaktorálásra vagy tesztek írására, de egy egész napos futás sok tokent is elfogyaszthat, ezért állíts be költségkeretet, és nézd át az eredményt, mielőtt beolvasztod. A benchmarkadatok az OpenAI-tól származnak, ezért a saját kódodon is mérd le, mielőtt átállítod rá az éles folyamataidat.

Forrás: [9to5Mac](https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/), [Wccftech](https://wccftech.com/gpt-6-3-astra-is-tipped-to-land-today-with-a-new-persistent-mode-that-keeps-codex-agents-working-until-the-job-is-done-as-openai-turns-to-china-for-its-consumer-device/)
