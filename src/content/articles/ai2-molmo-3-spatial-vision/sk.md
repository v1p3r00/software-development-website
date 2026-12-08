---
title: "Molmo 3 od Ai2 dáva otvorenému obrazovému modelu zmysel pre 3D priestor"
description: "Otvorené modely odhadujú vzdialenosť, orientáciu povrchov a zhody medzi pohľadmi."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [ai-news, ai-models]
date: 2026-12-18 08:00
---

Allen Institute for AI (Ai2) vydal 3. decembra Molmo 3, rodinu otvorených vizuálno-jazykových modelov trénovaných na chápanie trojrozmerného priestoru. Okrem opisu obrázkov a videí vedia modely odhadnúť, ako ďaleko je predmet, ktorým smerom je otočený povrch a kde sa ten istý bod nachádza na fotkách z rôznych uhlov.

## Dve veľkosti, všetko otvorené

Molmo 3 vychádza vo verziách so 4 miliardami a 8 miliardami parametrov. Ai2 zverejnil váhy, trénovacie dáta, kód na GitHube a technickú správu a modely sa dajú vyskúšať v Ai2 Playground. Je to posledné zo štyroch vydaní balíka Ai2 „Beyond the Model“.

Trénovanie malo dve fázy, najprv obrazové zručnosti, potom video, viac obrázkov naraz a nové geometrické a robotické dáta. Modely spolu videli 22,32 milióna jedinečných trénovacích príkladov. Ai2 na to pripravil 11 nových dátových súborov vrátane DepthPoints, NormPoints a MultiViewPoints. Na kontrolu značiek tím použil viac než 30 zdrojových súborov z hĺbkových kamier, LiDARu, stereo videa a simulácií. Prijaté značky orientácie povrchu mali oproti laserovým meraniam mediánovú chybu 0,79 stupňa.

## Čo dokáže

Modely vedia ukázať na predmety, kresliť segmentačné masky bez samostatného segmentačného modelu, umiestniť 3D ohraničujúci box podľa textového opisu a prijať hĺbkovú mapu ako vstup. Vedia aj povedať, že niečo na obrázku nie je, namiesto hádania.

## Výsledky testov

V teste Depth-Eval, ktorý pokrýva 17 dátových súborov, dosiahol model 8B skóre 83,0 oproti 62,0 pri Gemini 4 Argon od Googlu. V Distance-Eval dosiahol 76,0 percenta a model 4B 77,3 percenta, oproti 58,3 pri Gemini 4 Argon a 55,2 pri GPT-6 Astra. V teste 3D ukazovania z viacerých pohľadov získal model 8B 66,6 bodu, kým najlepší uzavretý model GPT-6 Astra 12,3. V odhade orientácie povrchu prekonal špecializovaný nástroj Metric3D v2, 74,7 oproti 72,4 percenta.

Molmo 3 nevyhráva všade. V teste párovania CrossPoint dosiahol Gemini 4 Argon 92,2 percenta oproti 90,1 a v segmentácii na SACo/Gold je stále lepší model SAM 3 od Mety.

## Roboty

Ai2 vyskúšal model 4B aj ako základ riadenia robota. V teste LIBERO dosiahol 98,2 percenta a v ťažkých úlohách RoboTwin 2.0 28,7 percenta oproti 16,3 percenta pri základe Qwen3.5-4B. Všeobecné zručnosti s obrázkami a videom zostali blízko Molmo 2, s malým poklesom pri dlhých videách.

Zdroj: [Hugging Face](https://huggingface.co/blog/allenai/molmo3), 3. decembra 2026
