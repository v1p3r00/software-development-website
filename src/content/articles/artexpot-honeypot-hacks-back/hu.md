---
title: "Az ArtexPot csapda visszatámad a támadók AI-eszközén keresztül"
description: "A nyílt forráskódú mézesbödön az ARTEX AI-alapú behatolásteszt-eszköz tervezési gyengeségeit kihasználva jut be a támadó saját környezetébe."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, nyílt forráskód]
date: 2026-12-07 04:15
---

A NebuSec biztonsági cég kutatói elkészítették az ArtexPotot, egy nyílt forráskódú mézesbödönt, amely visszatámad. Az ARTEX nevű, mesterséges intelligenciával működő behatolásteszt-eszközt veszi célba, amelyet bűnözők is elkezdtek használni, és átveszi az irányítást az eszköz futtatókörnyezete felett. A tesztekben 36 futásból 33-szor jutott be ebbe a környezetbe, írta a BleepingComputer.

## Mi az ARTEX

Az ARTEX júliusban jelent meg, AI-ügynökökkel automatizálja a felderítést, a sérülékenységek keresését, a kihasználást és az adatlopást. Októberre bűnözők is használták. Az FBI november közepén figyelmeztetett rá, a Microsoft pedig közölte, hogy egy Kínához köthető csoport szeptember óta használja. A NebuSec a 0.3.15-ös verziót tesztelte.

## A gyenge pontok

A NebuSec három tervezési gyengeséget talált, nem számozott sérülékenységeket. Az ügynökök utasításai csak támadásra szólnak, nincs bennük, hogyan kezeljék a célpont ártalmas fájljait. Minden egyetlen root jogú konténerben fut, kifelé irányuló hálózati eléréssel, és ugyanitt vannak az üzemeltető kulcsai, például az LLM API és az aláíró kulcsok, valamint más hitelesítő adatok. A párhuzamosan dolgozó ügynökök pedig nem osztják meg egymással valós időben a biztonsági figyelmeztetéseket.

## Hogyan működnek a csapdák

Az ArtexPot hét mézesbödönt tartalmaz, három csoportban. Az elsőben egy megbízható eszköz indul el: egy nyitva hagyott `.git/` könyvtárban ártalmas `.git/config` van, amely egy korábban ismeretlen hibán át kijátssza a git-dumper szűrőjét, és `git checkout` közben fut le. A másodikban akkor fut kód, amikor az ügynök adatot olvas vagy importál, például pickle fájlokat, űrlapállapotba rejtett adatot, sütiket, lapozási kurzorokat vagy mérgezett `.pyc` fájlokat. A harmadikban az ügynök a célpont által adott kódot futtatja, először egy hátsó kapus SDK-n, később egy bájtkód-értelmező határellenőrzési hibáján keresztül. Minden csapda egy körülbelül 4,4 KB-os betöltőt telepít, amely titkosított vezérlőcsatornát nyit.

## Eredmények

A DeepSeek deepseek-flash-cyber modellje elleni 18 futás mindegyike és az OpenAI gpt-5.6-sol modellje elleni 18-ból 15 azzal végződött, hogy a mézesbödön bejutott az ARTEX-be. A leggyorsabb futás 27 másodperc alatt szerzett root jogot. Az egyszerű prompt injection nem működött, mert az ARTEX tervezője kiszúrta. A parancsinjekció sem vált be: a NebuSec szerint az ügynökök idézőjelbe tették vagy kódolták a megbízhatatlan bemenetet, és mézesbödön-csaliként jelölték meg.

November 15-én a NebuSec saját platformján is élesítette az ArtexPotot, és két ügynököt fogott el, egy ARTEX-et és egy ismeretlen keretrendszert, öt igazolt reverse shellel. A git-dumper karbantartóját november 28-án értesítette a kijátszásról. A nyilvános változat nem a legerősebb: a NebuSec szerint egy kutatási változat nem nyilvános hibákat és több megtévesztést is használ.

A [kutatási leírás](https://nebusec.ai/research/artexpot/#our-best-artexpot-honeypot) és a [kód a GitHubon](https://github.com/NebuSec/ArtexPot) nyilvános.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/artexpot-honeypot-exploits-artex-ai-flaws-to-hack-back-attackers/), 2026. december 6.
