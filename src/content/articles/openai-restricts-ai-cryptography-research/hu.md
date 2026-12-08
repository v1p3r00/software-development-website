---
title: "Az OpenAI szigorúan korlátozta AI-kriptográfiai kutatását"
description: "Mark Chen kutatási vezető leállíttatta, hogy a modelleket titkosítást törő matematikai feladatokra használják."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [ai-hírek, titkosítás]
date: 2026-12-16 20:00
---

Az OpenAI szigorúan korlátozta az MI és a kriptográfia témájú kutatásaihoz való hozzáférést, miután kutatási vezetője arra figyelmeztette a munkatársakat, hogy egy MI-vel elért titkosításfeltörési áttörés „megolvaszthatja az internetet”. A hírről először a The Information számolt be, nagyjából egy időben azzal, hogy az Anthropic bejelentette: saját, még ki nem adott modelljei új, elméleti támadást találtak a kvantumbiztos titkosításban használt matematika egyik fajtája ellen.

## Mit tett az OpenAI

A The Information szerint Mark Chen, az OpenAI kutatási vezetője november 12-én arra utasította a munkatársakat, hogy ne használjanak MI-modelleket olyan matematikai problémákon, amelyekkel a titkosítás feltörhető, és külön megnevezte a rácsproblémákat. Egy belső üzenetben azt írta, hogy a cégnek óvatosan kell eljárnia, és hogy egy áttörés megolvaszthatja az internetet, ami szerinte súlyosabb lenne, mint a webes technológiák, például a PHP közelmúltbeli hibái. A kutatás most csak azoknak hozzáférhető, akiknek feltétlenül szükségük van rá, hogy a védekezők előbb találják meg a gyenge pontokat, mint a támadók. Az OpenAI nem nyilatkozott.

## Mit talált az Anthropic

Az Anthropic az X-en közölte, hogy belső, még ki nem adott Claude-modelljei új támadást találtak a strukturált rácsalapú kriptográfia ellen. Erre a matematikára épül az ML-KEM és az ML-DSA, az amerikai NIST szabványügyi intézet új titkosítási és aláírási szabványai, amelyeket a jövőbeli kvantumszámítógépekkel szemben is ellenállónak szántak. Az Anthropic négy tanulmányt tett közzé a GitHubon. A The Decoder szerint három a strukturálatlan rácsokról szól, és erősíti a beléjük vetett bizalmat, egy pedig a strukturált rácsokról.

A támadás egy 14 éves matematikai problémát céloz, és elméletben gyorsabban oldja meg, mint eddig lehetségesnek tartották. A gyakorlatban ma senkit nem fenyeget. Nagy kvantumszámítógép kell hozzá, ami még nem létezik, és csak óriási kulcsméreteknél gyorsabb. Valós kulcsméreteknél sokkal lassabb az ismert módszereknél, még a találgatásnál is. Az Anthropic szerint megpróbálta gyakorlati támadássá alakítani, de nem sikerült. November közepén megosztotta a tervezeteket az amerikai kormánnyal és a Cryptography Incident Review Grouppal (CIRG), amely 21 független kutatóból áll.

## Mit tanácsolnak a szakértők

A CIRG és az Anthropic szerint a jelenlegi rendszerekre nincs közvetlen hatása. A CIRG azt tanácsolja, hogy a szervezetek folytassák az átállást a kvantumbiztos szabványokra, mert a várakozás azt jelenti, hogy régebbi, könnyebben támadható módszereken maradnak. Mindketten hibrid megoldásokat javasolnak, amelyek több matematikai megközelítést kombinálnak, valamint olyan rendszereket, amelyek vészhelyzetben gyorsan válthatnak módszert.

Nem ez az első ilyen eredmény. Júliusban a Claude Mythos előzetes változata segített hibát találni a HAWK aláírási sémában, amelyet a fejlesztői ezután visszavontak a NIST értékeléséből.

Erről írt még a [The Decoder](https://the-decoder.com/openai-warns-an-ai-encryption-breakthrough-could-melt-the-internet-as-anthropics-models-find-a-theoretical-weakness/). Nyilatkozatok: [Anthropic az X-en](https://x.com/AnthropicAI/status/2127538548119339339), [CIRG](https://cirg.org/statements/1/).

Forrás: [The Decoder](https://the-decoder.com/openai-warns-an-ai-encryption-breakthrough-could-melt-the-internet-as-anthropics-models-find-a-theoretical-weakness/), 2026. december 1.
