---
title: "A feltört LiteLLM projekthez köthető támadás érte a Mercort"
description: "Egy zsarolócsoport azt állítja, adatokat lopott az MI-s toborzócégtől."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Térfigyelő kamera egy oszlopon"
coverCredit: "Fotó: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-hírek, biztonság, ellátási lánc, AI]
date: 2026-04-01 05:45
---

A 10 milliárd dollárra értékelt Mercor MI-toborzó startup megerősítette, hogy biztonsági incidens érte, amely a népszerű nyílt forrású MI-átjáró, a LiteLLM elleni ellátási lánc támadáshoz kapcsolódik. A cég 2026. március 31-én azt mondta a TechCrunchnak, hogy egyike annak a több ezer cégnek, amelyet a TeamPCP hackercsoporthoz kötött támadás érintett.

## Mi a Mercor

A 2023-ban alapított Mercor szakértőket, például tudósokat, orvosokat és jogászokat, sokukat Indiából, szerződtet arra, hogy MI-modelleket tanítsanak olyan cégeknek, mint az OpenAI és az Anthropic. A cég szerint naponta több mint 2 millió dollárt fizet ki a szerződéses partnereinek. A 10 milliárd dolláros értékelést 2025 októberében érte el egy 350 millió dolláros C-körrel, amelyet a Felicis Ventures vezetett.

## Mit mond a cég

Heidi Hagberg, a Mercor szóvivője szerint a cég gyorsan lépett az incidens megfékezéséért és elhárításáért. A Mercor vezető külső törvényszéki szakértők bevonásával alapos vizsgálatot folytat, és ahol indokolt, közvetlenül tájékoztatja ügyfeleit és szerződéses partnereit.

Hagberg nem mondta meg, hogy hozzáfértek-e ügyfél- vagy partneradatokhoz, lemásolták vagy visszaéltek-e velük.

## A Lapsus$ adatlopást állít

A Lapsus$ zsarolócsoport külön azt állította szivárogtató oldalán, hogy Mercor-adatokhoz jutott. A TechCrunch által átnézett minta Slack-adatokra és ügykezelő rendszerből származónak tűnő adatokra utalt, és két videót is tartalmazott, amelyek állítólag a Mercor MI-rendszerei és a platformon dolgozó partnerek közötti beszélgetéseket mutatják. A Mercor nem mondta meg, összefügg-e az incidens a Lapsus$ állításaival, és nem világos, hogyan jutott a csoport a TeamPCP támadásából származó adatokhoz.

## Hogyan törték fel a LiteLLM-et

A LiteLLM egy Y Combinator által támogatott startup nyílt forrású projektje. Az alkalmazások és az MI-szolgáltatók között helyezkedik el, és a Snyk biztonsági cég szerint naponta milliószor töltik le. A Help Net Security szerint a TeamPCP március 24-én két megfertőzött változatot, az 1.82.7-et és az 1.82.8-at töltötte fel a Python csomagtárolóba (PyPI). Ezek hitelesítőadat-lopót és kártevőtelepítőt tartalmaztak, és órákon belül eltávolították őket.

Mivel az átjáró API-kulcsokat és környezeti változókat kezel, a kártékony változatok titkos adatokat gyűjthettek anélkül, hogy magukat az MI-szolgáltatókat fel kellett volna törni. A támadás ugyanazt a mintát követte, amelyet a TeamPCP néhány nappal korábban az Aqua Trivy szkennere és a Checkmarx eszközei ellen használt. Biztonsági cégek azt tanácsolták, hogy aki telepítette a rossz változatokat, távolítsa el őket, és cserélje le az összes kitett hitelesítő adatot, köztük az SSH-kulcsokat, a felhős tokeneket és a CI/CD-titkokat.

## Miért fontos

A Mercor esete megmutatja, hogy egyetlen megfertőzött nyílt forrású csomag is mélyen bejuthat jól finanszírozott cégekhez. A TechCrunch szerint az incidens után a LiteLLM a Delve helyett a Vantát választotta megfelelőségi szolgáltatónak.
Erről írt még: [Help Net Security](https://www.helpnetsecurity.com/2026/03/25/teampcp-supply-chain-attacks/)

Forrás: [TechCrunch](https://techcrunch.com/2026/03/31/mercor-says-it-was-hit-by-cyberattack-tied-to-compromise-of-open-source-litellm-project/), 2026. április 1.
