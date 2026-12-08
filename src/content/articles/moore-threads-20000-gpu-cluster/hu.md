---
title: "20 ezer GPU-t szállított egyetlen kínai AI-klaszterbe a Moore Threads"
description: "A kínai GPU-gyártó szerint mind a 20 ezer MTT S5000 gyorsító a helyén van és működik. A megrendelő, az ár és a helyszín titok maradt."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-hírek, hardware, ai, kína]
date: 2026-12-08 07:27
---

A kínai Moore Threads 20 ezer MTT S5000 típusú grafikus processzort szállított le egyetlen mesterséges intelligenciás számítási klaszterhez, közölte a cég a sanghaji tőzsdének a hétvégén benyújtott dokumentumban. A bejelentésről elsőként a Bloomberg számolt be december 6-án. A Moore Threads szerint ez az eddigi legnagyobb, egyetlen klaszterbe irányuló szállítása, és az összes kártya be van szerelve és áram alatt van.

A klaszter a VLSI Korea és a Startup Fortune beszámolója szerint elsősorban nagy nyelvi modellek tanítására szolgál, de következtetésre (inferenciára) is alkalmas.

## Mit tartalmaz a bejelentés, és mit nem

A 2026-047-es számú közlemény a STAR Marketen jelent meg, ahol a Moore Threads 688795-ös kóddal szerepel. A dokumentum megerősíti a leszállítást és az üzembe helyezést, a megrendelő nevét, a helyszínt és az üzlet értékét azonban nem árulja el.

A Startup Fortune szerint a végső megrendelő berendezésgyártókon és forgalmazókon keresztül vásárolt, nem közvetlenül a Moore Threadstől, és a 20 ezer kártya az ezeken a csatornákon leadott összesített rendeléseket fedi le. A GPU-kat a Moore Threads adta, a klaszter építését a megrendelő irányította.

A cég az üzembe helyezést a projekt egyik köztes mérföldkövének nevezte, és figyelmeztetett, hogy nem biztos, lesznek-e további rendelések. A közleményből az sem derül ki, hogy futott-e már tanítási feladat a rendszeren.

## A hardver

Az MTT S5000 a Moore Threads negyedik generációs MUSA architektúrájára épül. A Digital Citizen szerint egy gyorsító 1000 TFLOPS FP8 számítási teljesítményt és 80 GB memóriát kínál 1,6 TB/s sávszélességgel, a kártyákat pedig a cég saját MTLink összeköttetése kapcsolja össze. A teljes klaszterben így nagyjából 1,6 PB GPU-memória van.

A VLSI Korea szerint az S5000 OAM-modulként, léghűtéses és folyadékhűtéses változatban is elérhető, és nyolckártyás platformon árulják. Szerverenként nyolc kártyával számolva a 20 ezer GPU nagyjából 2500 szervert tölt meg. A Moore Threads szerint a szoftverkörnyezete natívan támogatja a PyTorch, a Megatron-LM, a vLLM és az SGLang keretrendszert, ami megkönnyítheti a munkafolyamatok átköltöztetését az Nvidia hardvereiről.

A cég a termékoldalán azt állítja, hogy a Llama 3 70B tanításakor 60 százalék fölötti a modell FLOPS-kihasználtsága, és 1000-ről 10 ezer kártyára bővítve 95 százalékos a skálázási hatékonyság. Ezeket a számokat független fél nem ellenőrizte, és a Moore Threads tanítási benchmarkokat sem tett közzé, hívta fel a figyelmet a VLSI Korea és a Startup Fortune is.

## Háttér: Kína a hazai óriásklaszterekre épít

Az amerikai exportkorlátozások miatt a kínai vevők nem juthatnak hozzá az Nvidia legfejlettebb GPU-ihoz, így a kínai chiptervezők versenye arra terelődött, ki tud nagyobb klasztert működtetni. A Moore Threads korábban tízezer kártyás nagyságrendű klasztereket épített Pekingben, Hangcsouban és Vusiban, az új projekt tehát nagyjából megduplázza a legnagyobb egyedi telepítését. 2024 júliusában a cég még legfeljebb 10 ezer GPU-s KUAE-klaszterekkel kampányolt, és értesülések szerint a JD Clouddal közösen egy 100 ezer GPU-s klasztert tervez.

A vállalat gyorsan nő. A Startup Fortune szerint 2026 első félévében 1,736 milliárd jüan bevételt ért el, ami már több a teljes 2025-ös évinél. A VLSI Korea a South China Morning Postra hivatkozva azt írta, hogy a Moore Threads részvényei december 7-én délelőtt akár 9,3 százalékkal is emelkedtek.

## Óvatos reakciók

A szakmai sajtó óvatosan kezeli az egyetlen rendelést. A Startup Fortune emlékeztetett, hogy az Nvidia erőssége az NVLink, a hálózati technológia és a CUDA szoftveres ökoszisztéma, a nagy hazai klaszterek pedig gyakran veszítenek a hatékonyságukból az összeköttetés szűk keresztmetszetei és az éretlen driverek miatt. A lap szerint egy meg nem nevezett vevő, ár és benchmark nélkül, vékony alap az amerikai exportpolitikáról szóló következtetésekhez.

## Mit jelent ez a vállalkozásodnak

A Kínán kívüli cégek számára a klaszter nem változtat azon, milyen hardvert vásárolhatnak. Azt viszont jelzi, hogy egy kínai beszállító olyan léptékben képes gyorsítókat szállítani, amire nemrég még csak az Nvidia volt képes, és hogy a PyTorch vagy a vLLM típusú keretrendszerek egyre inkább futnak nem Nvidia-chipeken is. Hosszabb távon az élénkülő verseny nyomást gyakorolhat az AI-gyorsítók áraira, ehhez azonban független bizonyíték kellene a valós tanítási teljesítményről, ami egyelőre hiányzik.

## Mi jön ezután

A VLSI Korea három dolgot tart érdemesnek figyelni: a negyedéves eredményeket, amelyekben megjelenhet a szállítás bevétele, a megrendelő nevének vagy egy újabb rendelésnek a nyilvánosságra kerülését, valamint olyan tanítási eredményeket vagy független méréseket, amelyek alátámasztják a cég teljesítményre vonatkozó állításait.

Forrás: [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-06/china-s-moore-threads-delivers-20-000-gpus-for-ai-cluster), [Startup Fortune](https://startupfortune.com/moore-threads-says-it-delivered-20000-gpus-for-one-chinese-ai-cluster/), [VLSI Korea](https://www.vlsi.kr/en/moore-threads-s5000-20000-flash-en/), [Digital Citizen](https://www.digitalcitizen.life/chinas-moore-threads-deploys-20000-mtt-s5000-gpus-in-its-largest-ai-computing-cluster-to-date/)
