---
title: "Az Anthropic megtiltja, hogy a Claude-dal új titkosítástörő módszereket fejlesszenek"
description: "A december 8-i felhasználási szabály tiltja a széles körben használt titkosítás feltörését célzó munkát. Új védelmek futnak az Opus 5.5-ön, a Fable 5.2-n és a Mythos 5.2-n."
cover: "/images/library/lib-ai-neural-2/cover.webp"
coverAlt: "Szuperszámítógép-sorok egy NASA-létesítményben"
coverCredit: "Fotó: Trower, NASA / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Columbia_Supercomputer_-_NASA_Advanced_Supercomputing_Facility.jpg"
tags: [it-hírek, ai, szabályozás, titkosítás]
date: 2026-12-09 07:46
---

Az Anthropic módosította a felhasználási szabályzatát: a Claude nem használható arra, hogy új vagy jobb módszereket dolgozzanak ki a széles körben használt titkosítás feltörésére. A cég 2026. december 8-án jelentette be a változást a Claude változásnaplójában, és azt írta, hogy az „a mai naptól” érvényes. A szabály mellé kibővített technikai védelmet is bekapcsolt, amely a legerősebb modelleken próbálja felismerni és blokkolni az ilyen kéréseket.

## Mi tilos és mi nem

A változásnapló szerint a szabályzat tiltja, hogy a Claude-ot arra használják, hogy „új vagy továbbfejlesztett módszereket dolgozzanak ki a széles körben használt kriptográfia feltörésére”, illetve hogy megoldják azokat a matematikai problémákat, amelyeken a biztonsága alapul. A tilalom kiterjed a mai szabványos algoritmusok, az őket leváltó posztkvantum algoritmusok és a biztonságos kommunikációs protokollok elleni új támadások kutatására. A rendszer által kiszűrt kérések egy új, „cryptanalysis” kategóriába kerülnek.

Az Anthropic felsorolja azt is, amit nem akar korlátozni. A fejlesztők továbbra is kérhetnek segítséget titkosítás beépítéséhez egy alkalmazásba, hibák kereséséhez kriptográfiai kódban, elavult titkosítási csomagok vagy gyenge véletlenszám-magok javításához, és ahhoz, hogy a kódot a mai jó gyakorlathoz igazítsák. A kriptográfiához nem kapcsolódó kvantumalgoritmusokon is lehet dolgozni.

A cég elismeri, hogy a szűrők nem lesznek pontosak. Előfordulhat, hogy jogos munkát is blokkolnak, például új titkosítási eljárások tervezését vagy az ezzel átfedő matematikai kutatást, mint a számelmélet és a számításelmélet bonyolultságelmélete. Tévesen is jelezhetnek megengedett kéréseket. A Claude Code felhasználói a `/feedback` paranccsal jelenthetik a téves tiltásokat.

A kibővített védelem a Claude Opus 5.5, a Fable 5.2 és a Mythos 5.2 modelleken fut. Az Anthropic szerint az Opus munkameneteinek kevesebb mint 0,006 százalékát érinti. A szabály minden ügyfélre vonatkozik, a cég Cyber Verification Program nevű programjának tagjaira is, és a változásnapló nem ír külön kivételről a kutatók számára.

## Miért most

Az Anthropic a fejlett modellek „gyorsuló matematikai képességeivel” indokolja a lépést, a cél pedig az, hogy megakadályozza a valós rendszerekben használt titkosítás feltörésére szolgáló módszerek fejlődését. A bejelentés egy olyan hét után jött, amelyet a mesterséges intelligencia és a titkosítás kapcsolata uralt. December 5-én az OpenAI és az Anthropic közös közleményben írta, hogy kutatóik egymástól függetlenül matematikai gyengeségeket találtak az internetet védő titkosítás egy részében, de közvetlen veszélyt nem látnak. Az Axios és a New York Times arról számolt be, hogy az amerikai Nemzetbiztonsági Ügynökség (NSA) arra kérte az AI-laborokat, hogy függesszék fel ezt a kutatási irányt.

A Reuters, a TechCrunch és a Bloomberg is még aznap beszámolt a változásról. A Hacker Newson és a közösségi médiában vegyes volt a fogadtatás. Egyes kutatók és digitális jogvédők szerint a védekező célú kriptográfiai kutatás korlátozása rossz irány. Paul Grubbs, a Michigani Egyetem kutatója esszében érvelt amellett, hogy a nyelvi modellek korlátozása a kriptográfiai kutatásban hiba.

A lépés egybevág a Microsoft ugyanaznap közzétett javaslatával is, amely szerint a titkosítás feltörésére tervezett AI-t törvényben kellene elzárni a magánszereplők elől.

## Mit jelent ez a vállalkozásodnak

A legtöbb cég mindennapi munkájában semmi sem változik. A titkosítás beépítése, a kriptográfiai kód átnézése és a gyenge beállítások javítása továbbra is megengedett. Azoknak a csapatoknak viszont, amelyek közel dolgoznak a határhoz, például biztonsági cégeknek, kriptográfiai startupoknak vagy egyetemi kutatócsoportoknak, számolniuk kell alkalmankénti elutasítással az Anthropic csúcsmodelljein, és érdemes jelenteniük a téves tiltásokat. Tágabb értelemben ez az egyik első eset, hogy egy AI-szolgáltató egy teljes kutatási területet zár ki a felhasználási feltételeiben, és mások is követhetik.

Forrás: [Claude changelog](https://claude.com/changelog/cyber-safeguards-cryptanalysis), [TechCrunch](https://techcrunch.com/2026/12/08/anthropic-bans-use-of-claude-to-research-vulnerabilities-in-widely-used-encryption/), [Reuters](https://www.reuters.com/legal/litigation/anthropic-bars-claude-use-new-methods-break-encryption-2026-12-08/)
