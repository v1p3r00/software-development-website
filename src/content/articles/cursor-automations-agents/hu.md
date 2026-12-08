---
title: "Automations funkcióval indít kódoló ügynököket a Cursor"
description: "Az ügynökök kódváltozásra, Slack-üzenetre vagy időzítőre indulnak."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-hírek, AI, fejlesztőeszközök]
date: 2026-03-05 19:45
---

A Cursor MI-alapú kódszerkesztő 2026. március 5-én elindította az Automations funkciót, amely automatikusan elindítja a kódoló ügynököket, ha valami történik, anélkül hogy egy embernek promptot kellene írnia. A bejelentést a TechCrunch hozta le elsőként. A cég azt írta, hogy az Automationsszel folyamatosan működő ügynököket lehet építeni.

## Hogyan működik

Az automatizálások ütemezve futhatnak, vagy eseményekre reagálhatnak: egy Slack-üzenetre, egy új Linear-jegyre, egy beolvasztott GitHub pull requestre vagy egy PagerDuty-incidensre. Egyéni események webhookokkal köthetők be. A Cursor blogbejegyzése szerint minden futás egy felhőbeli sandboxot indít, a beállított MCP-szerverekkel és modellekkel követi a felhasználó utasításait, és ellenőrzi a saját munkáját. Egy memóriaeszközzel az ügynökök a korábbi futásokból is tanulnak.

A Cursor úgy mutatja be a funkciót, mint az MI-ügynökök által írt, egyre több kód ellenőrzésének és karbantartásának módját, anélkül hogy egy fejlesztőnek egyszerre ügynökök tucatjait kellene figyelnie. A cél az, hogy a mérnököknek ne kelljen folyamatosan promptot írniuk és figyelniük, hanem csak akkor kerüljenek képbe, amikor szükség van rájuk.

Jonas Nelle, aki a Cursornál az aszinkron ügynökök fejlesztését vezeti, a TechCrunchnak azt mondta, hogy az emberek nem mindig maguk indítják a folyamatot, hanem a futószalag megfelelő pontjain hívják be őket. Hozzátette, hogy elvben bármit, amit egy automatizálás elindít, egy ember is elindíthatott volna.

## Hogyan használja a Cursor

A Cursor saját munkájából hozott példákat: biztonsági ellenőrzés minden, a fő ágba küldött módosításnál, alacsony kockázatú pull requesteket jóváhagyó ügynökök, a Datadog MCP-n keresztül szervernaplókat olvasó incidenskezelés, a Slackbe küldött heti összefoglaló a kódváltozásokról, naponta tesztlefedettséget bővítő pull requestek és a hibajelentések Linear-jegyekbe rendezése. A Cursor becslése szerint óránként több száz automatizálást futtat.

Az ötlet a Bugbotból nőtt ki, a Cursor egy meglévő funkciójából, amely minden kódváltozást hibákra ellenőriz. Az Automationsszel a Cursor mélyebb biztonsági auditokra és alaposabb ellenőrzésekre bővítette. Josh Ma mérnöki vezető szerint nagyon értékesnek bizonyult az az elv, hogy több gondolkodással és több token elhasználásával nehezebb hibákat találnak meg.

A bér- és HR-szoftvereket fejlesztő Rippling, az egyik korai felhasználó, kétóránként futtat egy ügynököt, amely jegyzetekből, pull requestekből, Jirából és Slackből állít össze egy irányítópultot.

## Verseny

A bejelentés akkor érkezett, amikor a riválisok is saját ügynökös kódolóeszközeiket fejlesztik. Az OpenAI februárban adott ki új Codex-verziót, az Anthropic pedig március elején hangalapú módot adott a Claude Code-hoz. A Cursor helyzete egyelőre erős: a Ramp adatai szerint piaci részesedése 2025 májusa óta stabil, a generatív MI-re előfizető cégek nagyjából negyede valamilyen formában a Cursorra is előfizet, a Bloomberg pedig azon a héten arról írt, hogy a Cursor éves bevétele átlépte a 2 milliárd dollárt, három hónap alatt megduplázódva.

## Elérhetőség

Automatizálásokat a cursor.com/automations oldalon lehet létrehozni, vagy sablonból indulva. A Cursor nem közölt külön árat a funkcióhoz.
Erről írt még: [Cursor blog](https://cursor.com/blog/automations)

Forrás: [TechCrunch](https://techcrunch.com/2026/03/05/cursor-is-rolling-out-a-new-system-for-agentic-coding/), 2026. március 5.
