---
title: "A Google letiltja, hogy a Geminivel elterjedt titkosításokat törjenek fel"
description: "A Google módosítja a Gemini szabályait, és külön szűrőket kap a Carbon és a Neon modell. A biztonsági ellenőrzés és a posztkvantum átállás engedélyezett marad."
cover: "/images/library/lib-keyboard-programmer-2/cover.webp"
coverAlt: "Programozáshoz használt osztott, ergonomikus billentyűzet"
coverCredit: "Fotó: Trougnouf / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Split_keyboard_(IMG_20210503_145935).jpg"
tags: [it-hírek, ai, cryptography]
date: 2026-12-28 07:42
image: /articles/gemini-cryptography-safeguards/share-hu.jpg
---

A Google külön védelmet épít a legújabb Gemini-modellekbe, hogy ne lehessen velük széles körben használt titkosításokat feltörni. A lépést a Google DeepMind december 27-én jelentette be. A cég a generatív AI tiltott felhasználásait felsoroló szabályzatát is módosítja. Ebbe bekerül, hogy a modellekkel tilos gyengíteni az elterjedt kriptográfia biztonságát.

A szűrők a legfrissebb modelleken, a Carbonon és a Neonon jelennek meg.

## Mit fog visszautasítani

A bejelentés szerint a védelem háromféle kérésre figyel:

- A széles körben használt titkosítási eljárások feltörésére.
- Az eljárások mögött álló matematikai feltevések gyengítésére. Ezek olyan feladatok, amelyekről azt tartják, hogy ésszerű idő alatt senki sem tudja megoldani őket.
- Olyan bonyolultságelméleti munkára, amely a feladatosztályok közötti távolságot a kriptográfiát érintő módon csökkentené.

A TechCrunch szerint a Google arra számít, hogy ez csak kevés, nagyon konkrét kérést érint. A cég elismeri, hogy fölösleges visszautasítások is előfordulhatnak, és folyamatosan finomítja a rendszert, hogy kevesebb legyen a téves riasztás.

## Mi marad engedélyezett

A szokásos biztonsági munkát nem korlátozzák. A Google ide sorolja a kód átírását posztkvantum algoritmusokra, a kriptográfiai könyvtárak használatát, a biztonsági átvilágítást és a védelmi műveleteket. Tanulni is lehet a modellel a titkosításról és az ismert elemzési módszerekről, és matematikai bizonyítást is készíthetsz vagy ellenőrizhetsz vele. Példaként a Signal protokoll formális ellenőrzését említik, amelyhez az AlphaProof Code rendszert használták.

## Egy hónapon belül a második ilyen szabály

A Google az Anthropicot követi. Az Anthropic december 8-án tiltotta meg, hogy a Claude-dal új vagy jobb módszereket fejlesszenek az elterjedt titkosítások feltörésére, és szintén szűrőket vezetett be. Erről akkor mi is írtunk. A két szabály célja hasonló. Mindkettő engedi a hétköznapi fejlesztést, és mindkét cég számol azzal, hogy néha jogos kérést is blokkol.

Az előzmények is közösek. December 2-án az amerikai NSA, a CISA és az elnöki kiberbiztonsági hivatal gyorsabb átállást sürgetett a posztkvantum titkosításra. Néhány nappal később az OpenAI és az Anthropic közölte, hogy kutatóik gyengeségeket találtak az internetet védő titkosítások egy részében, de ez közvetlen veszélyt nem jelent. A Google, az Amazon, az Apple, a Cloudflare, a Meta, a Microsoft és mások közös vállalást tettek az átállás gyorsítására. A TechCrunch megjegyzi, hogy az aggodalmak a bitcoin és más kriptovaluták nagy eladási hullámát is elindították.

A Google azt írja, hogy a döntést hosszas egyeztetés előzte meg védelmi szakemberekkel, és az amerikai kormánnyal is kapcsolatban álltak.

## Nyitott kérdések

A bejelentés nem közöl számot arról, hány beszélgetést érintenek a szűrők. Az általunk látott összefoglalók arról sem írnak, hogy az egyetemi kutatók kérhetnek-e kivételt. A TechCrunch által idézett hozzászólók az Anthropic korlátozásaihoz hasonlítják a lépést, amelyeket kutatók is bíráltak.

A Gemini vagy a Claude szűrője azt sem állítja meg, aki szabadon letölthető modellt vagy hagyományos eszközöket használ. Egyetlen utat lassít le.

## Mit jelent ez a vállalkozásodnak

Ha kódírásra vagy kódellenőrzésre használod a Geminit, alig veszel észre belőle valamit. A TLS beállítása, a jelszótárolás ellenőrzése és az elavult algoritmusok cseréje továbbra is megengedett. Ha a modell mégis elutasít egy ilyen feladatot, írd le világosan a védelmi célt, és próbáld újra.

Fontosabb az időzítés. A legnagyobb technológiai cégek és az amerikai kormány egyszerre sürgetik a posztkvantum titkosítást. Első lépésként írd össze, hol használ a céged titkosítást: weboldal, VPN, mentések, fizetési kapcsolatok, beszállítói szoftverek. Utána kérdezd meg a beszállítóidat, mikorra tervezik a támogatást.

Források: [Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/), [TechCrunch](https://techcrunch.com/2026/12/27/google-says-its-adding-guardrails-to-prevent-gemini-from-weakening-cryptography/)
