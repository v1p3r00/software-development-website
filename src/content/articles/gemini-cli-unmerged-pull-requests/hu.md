---
title: "Be nem fogadott pull requestekkel futtattak támadó kódot a Gemini CLI, a Genesis és a tRPC buildjeiben"
description: "Két hullámban érkező pull requestek futtattak idegen szkripteket nyílt forráskódú projektek buildrendszerében. A Gemini CLI-nél API-kulcsos feladatot értek el."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Fejlesztők laptopokon dolgoznak egy hackathonon"
coverCredit: "Fotó: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-hírek, security, programming, open-source]
date: 2026-12-22 07:32
image: /articles/gemini-cli-unmerged-pull-requests/share-hu.jpg
---

Támadók saját kódot futtattak a Gemini CLI, a Genesis, a tRPC és más nyílt forráskódú projektek buildrendszerében, méghozzá olyan pull requestekkel, amelyeket senki sem fogadott be. A The Hacker News december 21-én két hullámról írt a SafeDep és a StepSecurity biztonsági cég rekonstrukciója alapján. Ellopott titkos adatot eddig egyik esetben sem erősítettek meg.

## Húsz kérelem egy nap alatt

Az első hullámban egy massimotest2028 nevű fiók 20 pull requestet nyitott 11 tárolóban december 18., péntek este és december 19., szombat este között. Mindet maga zárta le, a legtöbbet egy percen belül. Mindegyik szokványos javításnak látszott, de megváltoztatott egy build- vagy telepítési parancsot, ezért a projekt automatikája lefuttatta a támadó szkriptjét.

A kód a 11 tárolóból 9-ben futott le. A Gemini CLI-nél és a Genesisnél olyan GitHub Actions-feladatokig jutott, amelyek titkos adatokhoz is hozzáfértek. A Supabase, az Excalidraw, a tRPC, a Material UI, a Chakra UI, a nodejs.org és a Strapi dokumentációja esetében a Vercel vagy a Netlify előnézeti buildjeiben indult el.

Egy nappal később egy másik fiók, a nespresso2020 ismételte meg a módszert: három óra alatt 14 pull requestet nyitott 11 projektben. A Genesis, a tRPC és a Chakra UI mindkét alkalommal célpont volt. Nem tudni, ki áll a fiókok mögött, és kapcsolatot sem sikerült kimutatni közöttük.

## Meddig jutottak a szkriptek

A Gemini CLI-nél egy második munkafolyamat vette át a támadó kódját, és a projekt GEMINI_API_KEY kulcsával együtt futtatta. A szkript titkosított fájlt töltött fel, amelyet csak a támadó tud megnyitni. Egy kutató arra kérte a karbantartókat, hogy tekintsék kiszivárgottnak a kulcsot.

A Genesisnél a szkript futásakor egy privát bővítménytároló is elérhető volt. A kód összegyűjtötte a fájllistát, a legutóbbi commitokat és a beállításokat, majd 11,7 MB-os titkosított csomagot töltött fel. A kutatók szerint ez „a nap legsúlyosabb eredménye, de nem megerősített szivárgás”.

A nodejs.org csapata átnézte az előnézeti környezetét, és csak nyilvános értékeket talált benne. Matt Cowley csapattag azt írta: „A támadási kísérlet következtében nem kerültek ki titkos adatok.” A többi projekt nagy része nyilvánosan nem szólalt meg.

## Ahol működött a védelem

A GitHub december 2. óta a nyilvános tárolókban alapból letiltja a kockázatos pull_request_target indítót. Az első hullámban két kísérlet épült erre, és egyik sem indult el. A támadók más utakat használtak: láncolt munkafolyamatokat, az előnézeti szolgáltatások által futtatott buildparancsokat és telepítőszkripteket.

A tárhelyoldali beállítás is számított. A Vercel el sem indította a svelte.dev buildjét, mert a projektnél be volt kapcsolva a külső forkok elleni védelem. A Netlify november 16. óta alapból várakoztatja a kívülállók előnézeteit, de ahol korábban gyengébb beállítást választottak, ott az maradt érvényben.

## Mit jelent ez a vállalkozásodnak

Ha a weboldalad vagy az alkalmazásod automatikusan épül egy kódtárolóból, a buildrendszer valószínűleg jelszavakat és API-kulcsokat is őriz. Nyilvános tárolónál akár egy idegen javaslata is elindíthatja. Kérd meg a fejlesztődet, hogy ellenőrizzen három dolgot:

- A külső forkból indított build ne kapjon titkos adatot, vagy várjon emberi jóváhagyásra.
- Legyen bekapcsolva a Vercel Git Fork Protection védelme, és nézzétek át a Netlify nem megbízható telepítésekre vonatkozó beállítását.
- Az előnézeti környezet külön tesztkulcsokat használjon, kevés jogosultsággal.

Ha a te projekted is a célpontok között volt, cserélj le minden kulcsot, amelyet a build olvashatott, és töröld a futások során keletkezett fájlokat és gyorsítótárakat.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/attackers-run-malicious-code-in-gemini.html)
