---
title: "Google po 14 dňoch nahrádza Gemini 4 Live a pridáva model, ktorý počúva aj hovorí naraz"
description: "Gemini Live 1 je pre produkčných hlasových agentov, Gemini Live Duplex 1 počúva a hovorí súčasne a aplikácia dostáva posuvník rýchlosti hlasu 0,75x až 2x."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rady serverov v univerzitnom dátovom centre"
coverCredit: "Foto: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-správy, umelá-inteligencia, hlasoví-asistenti]
date: 2026-12-18 07:25
image: /articles/gemini-live-1-and-duplex/share-sk.jpg
---

Google 16. decembra 2026 predstavil dva nové zvukové modely, Gemini Live 1 a Gemini Live Duplex 1. Gemini Live 1 nahrádza Gemini 4 Live, ktorý firma oznámila len o 14 dní skôr, 2. decembra. O deň neskôr, 17. decembra, začal Google v aplikáciách pre Android a iOS zavádzať aj ovládanie rýchlosti hlasu pre Gemini Live, uvádza 9to5Google.

## Gemini Live Duplex 1: počúva, kým hovorí

Google opisuje Gemini Live Duplex 1 ako svoj prvý plne duplexný model, ktorý dokáže súčasne vidieť, počúvať a hovoriť. Väčšina hlasových asistentov sa strieda: používateľ hovorí, asistent čaká a potom odpovie. Plne duplexný model spracúva oba smery naraz.

Podľa Google model spracúva prichádzajúci zvuk, živé video a vlastnú reč v "a single continuous stream", teda v jednom nepretržitom toku. V praxi to znamená:

- Používateľ môže premýšľať nahlas, zastaviť sa v strede vety alebo pridať krátke potvrdenie bez prerušenia rozhovoru.
- Model počas reči používateľa dáva krátke signály ako "mm-hmm", "right" alebo krátky smiech.
- Dokáže prerušiť rozhovor v oboch smeroch, napríklad keď zachytí chybu alebo v debate oponuje.
- Počas hovorenia ďalej sleduje kameru alebo zdieľanú obrazovku.

Google ho opisuje ako spolupracovníka v reálnom čase, ktorý aktívne počúva, vstupuje do rozhovoru a živo reaguje na to, čo mu používateľ ukazuje.

## Gemini Live 1: pre produkčných agentov

Gemini Live 1 je určený firmám. Podľa Google je "built for voice agents running in production at global scale". Firma sľubuje teplejšiu, zreteľnejšiu a v dlhých rozhovoroch stálejšiu reč, plynulejšie rozprávanie a lepšie zvládanie viacstupňových volaní funkcií. 9to5Google poznamenáva, že model už nevypĺňa pauzy vetami ako "Let me look that up for you".

Oba modely stoja na vylepšenom základe Gemini 4 Live. V rebríčku Artificial Analysis Speech-to-Speech Index debutoval Gemini Live Duplex 1 na prvom a Gemini Live 1 na treťom mieste. Podľa Google oba vedú aj rebríček Hume Real World VoiceEQ. Ceny, dostupnosť v API ani regióny články neuvádzajú.

## Rýchlosť hlasu v aplikácii Gemini

Bežní používatelia dostávajú posuvník "Speed" pre hlas Gemini. Nastavuje sa od 0,75x do 2x po krokoch 0,05x a nájdete ho v Nastaveniach, časť Hlas, Hlas Gemini. Stránka s hlasmi má nový dizajn karuselu a pribudli nové hlasy v americkej angličtine, napríklad Koda, Horizon, Mist, Eris, Axis a Equinox. Zavádzanie pre stabilnú verziu začalo 17. decembra.

Predchádzala tomu agentová aktualizácia Gemini Live zo 14. decembra. Live odvtedy dokáže konať podľa kamery alebo zdieľanej obrazovky, zvládať viac požiadaviek naraz, informovať počas prirodzených páuz a poslať upozornenie, keď po skončení relácie dokončí prácu.

## Konkurencia

Tempo ukazuje tesné súperenie v hlasovej AI. OpenAI ponúka GPT-Live-1 a Meta 17. decembra sprístupnila vývojárom svoj model Muse Realtime Voice. Výmena modelu po dvoch týždňoch je nezvyčajná aj na dnešné pomery v AI.

## Čo to znamená pre vašu firmu

- **Rátajte s rýchlou výmenou modelov.** Model môže byť nahradený do dvoch týždňov. Hlasové projekty je dobré stavať tak, aby sa model dal vymeniť bez prerábania.
- **Duplex mení priebeh hovorov.** Model, ktorý hovorí a počúva naraz, môže urobiť hovory na podporu prirodzenejšími, no scenáre a pravidlá eskalácie treba otestovať aj na prerušenia.
- **Overte ceny a podmienky.** Ceny ani detaily API v oznámení neboli, preto ich treba overiť pred plánovaním prechodu.

## Čo bude ďalej

Vývojári čakajú na prístup cez API a ceny oboch modelov. Používatelia aplikácie by mali posuvník rýchlosti a nové hlasy dostávať na ďalšie zariadenia v najbližších dňoch.

Zdroj: [9to5Google](https://9to5google.com/2026/12/16/gemini-live-duplex-1/), [9to5Google](https://9to5google.com/2026/12/17/gemini-live-voice-speed/)
