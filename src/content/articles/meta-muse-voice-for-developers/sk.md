---
title: "Meta sprístupnila vývojárom hlasový model Muse Realtime Voice"
description: "Model, ktorý poháňa hlas asistenta Muse, je dostupný cez Meta API, LiveKit a Pipecat, s viac ako 200 hlasmi za 2 centy za minútu."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, umelá-inteligencia, hlasoví-asistenti]
date: 2026-12-18 07:29
image: /articles/meta-muse-voice-for-developers/share-sk.jpg
---

Meta otvorila vývojárom model Muse Realtime Voice, teda systém typu reč na reč, ktorý poháňa hlasové rozhovory v jej asistentovi Muse. Spoločnosť to oznámila 17. decembra 2026. Vývojári sa k modelu dostanú cez Meta Model API a cez dva známe rámce pre hlasových agentov, LiveKit a Pipecat. Za hlas si Meta účtuje 2 centy za minútu, uvažovanie sa platí zvlášť.

## Model, ktorý už funguje

Muse Realtime Voice nie je nový model. Podľa TechCrunch poháňa asistenta Muse od jeho spustenia, s pomocou rôznych nástrojov. Ľudia s ním podľa 9to5Mac už hovoria cez funkciu "Call Muse" v Apple CarPlay a cez AI asistenta Meta na Apple Watch. Novinkou je, že rovnakú hlasovú vrstvu si teraz môžu do svojich aplikácií vložiť aj iné firmy.

TechCrunch opisuje model ako navrhnutý na rýchle odpovede s nízkou úrovňou uvažovania. To vysvetľuje aj rozdelené ceny. Hlasový model drží rozhovor, náročnejšie premýšľanie robia iné systémy. Alexandr Wang z Meta na X oznamuje, že Meta prináša Muse Realtime Voice aj do API. Model ďalej opisuje ako konverzačný rečový model, ktorý odovzdáva prácu textovým systémom na uvažovanie a agentov.

## Ako ho použiť

Hlavnou myšlienkou je delegovanie. Muse vedie hovorený rozhovor a vlastný AI agent vývojára robí skutočnú prácu na pozadí. V ukážke od Meta asistent leteckej spoločnosti ďalej hovorí s volajúcim, kým kontroluje tarifné pravidlá a hľadá iný let. Volajúci tak nečaká v tichu.

Vývojári majú na výber viac ako 200 prednastavených hlasov, ktorým sa dá upraviť osobnosť a štýl. Môžu tiež nastaviť, ako dlho môže používateľ v strede vety mlčať, kým asistent začne odpovedať. To je dôležité pri telefonických linkách, kde ľudia často zastavia, aby si niečo premysleli alebo našli číslo zmluvy.

Zoznam podporovaných jazykov sa v materiáloch pre médiá neobjavil a o limitoch používania nie sú podrobnosti okrem odkazu na cenník.

## Konkurencia

Trh hlasových agentov je preplnený. TechCrunch menuje ako priamych súperov Gemini 4 Live od Google a GPT-Live-1 od OpenAI. Google medzitým tento týždeň nahradil Gemini 4 Live modelom Gemini Live 1. Meta stavia na nízku cenu a silné výsledky v benchmarkoch a podľa TechCrunch môže produktu pre vývojárov pomôcť aj popularita samotnej aplikácie Muse. Konkrétne čísla z benchmarkov neuvádza ani jeden článok.

## Čo to znamená pre vašu firmu

- **Náklady sa dajú ľahko odhadnúť.** Pri 2 centoch za minútu stojí 5-minútový hovor na podporu 10 centov za hlas, bez nákladov na uvažovanie. Pilotný projekt sa tak jednoducho rozpočtuje.
- **Vlastná logika zostáva.** Muse odovzdáva prácu vášmu systému, takže existujúci agenti, CRM a rezervačné systémy môžu zostať tam, kde sú.
- **Menej práce pri integrácii.** Tímy, ktoré už stavajú na LiveKit alebo Pipecat, môžu model vyskúšať bez prepisovania celého riešenia.
- **Najprv overte detaily.** Podporu jazykov, narábanie s dátami a limity je dobré overiť v dokumentácii Meta ešte pred spustením pre zákazníkov.

## Čo bude ďalej

Meta zverejnila technický blog aj cenník. Ďalšie dôležité signály budú nezávislé benchmarky, podpora jazykov a to, ako rýchlo veľké hlasové platformy pridajú Muse vedľa Google a OpenAI.

Zdroj: [TechCrunch](https://techcrunch.com/2026/12/17/metas-muse-wants-to-be-the-voice-of-your-app/), [9to5Mac](https://9to5mac.com/2026/12/17/meta-muse-realtime-voice-developers/)
