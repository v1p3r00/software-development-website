---
title: "iClone 8.77 pridáva Voice Performer, ktorý z minúty dialógu vytvorí upraviteľnú animáciu tváre"
description: "Aktualizácia iClone od Reallusion tvorí mimiku z nahraného, importovaného alebo syntetizovaného zvuku, s emóciami, 12 štýlmi a synchronizáciou pier cez Audio2Face."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, 3D grafika, animácia, ai]
date: 2026-12-09 07:05
---

Reallusion vydal iClone 8.77 s novým nástrojom Voice Performer, ktorý z dialógu dlhého najviac jednu minútu vytvorí animáciu tváre, ktorú možno ďalej upravovať. CG Channel o vydaní informoval 3. decembra a Digital Production 7. decembra podrobne opísal, ako funkcia pracuje a koľko stojí.

Voice Performer beží priamo v iClone, nevyžaduje samostatnú inštaláciu NVIDIA Omniverse ani prepojenie cez doplnok. Náhľad je zadarmo, použitie animácie na postavu však stojí AI Points.

## Zo zvuku mimika

Zvuk môže pochádzať zo súboru WAV alebo MP3, z mikrofónu cez Voice Recorder v iClone alebo zo syntézy reči. Pri klipoch dlhších ako 60 sekúnd sa použije iba prvá minúta. Syntéza reči využíva integrovanú službu ElevenLabs v4, podľa poznámok k vydaniu s viac ako 18-tisíc hlasovými šablónami vo viac ako 30 jazykoch. Hlasy sa dajú filtrovať podľa jazyka, prízvuku, veku, pohlavia a účelu a jazyk sa môže meniť aj v rámci jednej vety. Podporovaná je aj syntéza reči od Microsoftu.

Prednes ovplyvňujú značky emócií. K dispozícii je sedem prednastavených značiek, možnosť Auto-Tag a vlastné pokyny v hranatých zátvorkách. Rozpoznané značky sa na časovej osi menia na kľúče emócií: Happy, Sad, Angry, Fearful, Disgusted, Surprised a Neutral. Každý kľúč má váhu od 0 do 100.

K tomu pribúda dvanásť štýlov prednesu: Lively (predvolený), Gentle, Composed, Playful, Intense, Timid, Relaxed, Exaggerated, Stern, Neurotic, Sinister a Arrogant. Po zmene štýlu alebo kľúča emócie treba animáciu vygenerovať znova.

## Doladenie a pohyb pier

Silu hornej a dolnej časti tváre, otáčanie hlavy a reakciu na hlasitosť možno meniť bez opätovného generovania. K dispozícii sú dva režimy pier. Expressive dáva širšie tvary úst pre spev alebo dôrazný prejav. Precise využíva NVIDIA Audio2Face na tiché spoluhlásky, nádychy a rýchlu reč. Pohľad môže smerovať do kamery alebo sa voľne pohybovať.

Funkcia Silence vytvára pokojovú animáciu s vlastnými kľúčmi a štýlom. Pri scénach dlhších ako minúta sa jednotlivé repliky dajú spojiť pokojovými úsekmi. Pre najlepší výsledok Reallusion odporúča na postavách tvárový profil CC5 HD.

## Ceny a ďalšie zmeny

Použitie jedného záberu stojí 30 AI Points za čokoľvek do 60 sekúnd. Reč z ElevenLabs sa účtuje zvlášť podľa počtu znakov. Do 31. decembra 2026 si používatelia iClone Personal a plnej verzie môžu uplatniť 500 bezplatných AI Points. iClone 8 stojí 599 dolárov vrátane Voice Performera a existuje aj bezplatná edícia Personal bez časového obmedzenia. Program vyžaduje Windows 10 alebo novší.

Verzia 8.77 prináša aj nástroj Texture Brush na maľovanie priamo na model alebo jeho UV rozloženie, maľované fyzikálne váhy pre Soft Cloth a opravy chýb pri FBX morfoch, OBJ normálach a dátach látok. Animácie sa exportujú vo formáte FBX alebo USD do ďalších nástrojov.

## Čo to znamená pre vás

Pre nezávislých vývojárov hier a animátorov, ktorí potrebujú rozpohybovať veľa replík, je Voice Performer rýchlejší spôsob, ako získať prvú verziu animácie tváre a potom ju doladiť ručne. Minútový limit a poplatok za každý záber znamenajú, že dlhšie scény treba rozdeliť na časti.

Zdroj: [Digital Production](https://digitalproduction.com/2026/12/07/iclone-8-77-gives-dialogue-a-face-to-pull/), [CG Channel](https://www.cgchannel.com/2026/12/reallusion-releases-iclone-8-77-with-voice-performer-facial-animation/), [TechNode Global](https://technode.global/prnasia/reallusion-launches-voice-performer-evolving-audio2face-into-expressive-facial-performance/)
