---
title: "Zmazané komentáre Baidu na GitHube naznačujú klaster so 6 144 grafikami Nvidia B300"
description: "V hláseniach chýb PaddlePaddle sa objavil 768-uzlový klaster „B30Z“ spojený s Blackwell Ultra. Texty zmizli, história úprav na GitHube ich však uchovala."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-správy, hardvér, nvidia, umelá inteligencia]
date: 2026-12-13 07:42
image: /articles/baidu-b300-cluster-github-leak/share-sk.jpg
---

Bežné hlásenie chyby v repozitároch open source frameworku PaddlePaddle od Baidu na GitHube zrejme prezradilo, že čínska technologická firma trénuje AI na klastri grafických akcelerátorov Nvidia triedy Blackwell Ultra B300. Podľa článku portálu Wccftech zo soboty 12. decembra prispievatelia spomínali „768-uzlový klaster B30Z“, čo by znamenalo 6 144 akcelerátorov. Zmienky boli v priebehu niekoľkých minút odstránené, verejná história úprav na GitHube ich však zachovala.

Baidu ani Nvidia sa v čase uverejnenia článku nevyjadrili.

## Ako sa klaster objavil

Všetko sa začína pri inžinierovi Baidu, ktorý riešil opakované pády v skupine 64 grafík počas tréningu modelu ERNIE-5.5-Omni-Flash. V diskusii na GitHube jeden z prispievateľov spomenul väčšiu zostavu označenú ako „768-uzlový klaster B30Z“.

Samotné označenie „B30Z“ pôsobí ako interný kódový názov. V iných pull requestoch sa však objavovalo spolu s cieľom kompilácie CUDA sm_103, ktorý zodpovedá Compute Capability 10.3. Podľa Wccftech dokumentácia Nvidie spája sm_103 výhradne s grafikami Blackwell Ultra, konkrétne B300 a GB300.

Pri ôsmich GPU na uzol, s ktorými počíta Wccftech, vychádza 768 uzlov na 6 144 akcelerátorov triedy B300.

Texty boli z vlákien na GitHube odstránené v rozmedzí troch minút. Úpravy však pôvodné znenie nevymazali, zostalo viditeľné v histórii úprav. Tá obsahovala aj názvy serverov s reťazcom „tjdm“. Používatelia na sieti X špekulujú, že môže ísť o dátové centrum v čínskom meste Tchien-ťin.

## Čo záznamy dokazujú a čo nie

Wccftech pristupuje k dôkazom opatrne. Opakované odkazy na B30Z a sm_103 ukazujú, že softvér Baidu sa optimalizuje a kompiluje pre hardvér Blackwell Ultra a že firma pracuje s veľkými viacuzlovými klastrami pri tréningu špičkových modelov. Rýchle upratanie naznačuje, že únik bol neúmyselný.

Záznamy však nedokazujú, že Baidu vlastní 6 144 týchto čipov, ani že sú v pevninskej Číne. Čínske firmy sa k obmedzenému hardvéru Nvidia môžu dostať aj prenájmom výpočtového výkonu od cloudových poskytovateľov v juhovýchodnej Ázii alebo na Blízkom východe. Spojenie „tjdm“ s mestom Tchien-ťin je len nepriame. Presná veľkosť, vlastníctvo a súlad klastra s reguláciami zostávajú nepotvrdené.

## Exportné obmedzenia v pozadí

Správa prichádza uprostred dlhého sporu o prístup k pokročilým čipom. Spojené štáty obmedzujú vývoz najvýkonnejších dátacentrových GPU od Nvidie do Číny a snažia sa uzavrieť aj cesty cez tretie krajiny. Súvisiaci článok Wccftech spomína Singapur, Brazíliu, Indonéziu, Malajziu a Thajsko.

Zároveň rastie čínsky domáci čipový priemysel. Wccftech s odvolaním na správy uvádza, že Huawei smeruje k prvému roku s tržbami 1 bilión jüanov, teda približne 140 miliárd dolárov, najmä vďaka dopytu po AI čipoch Ascend. Dodávky Ascend v roku 2026 údajne prekročili milión kusov a hlavnou prekážkou je pre Huawei podľa týchto správ dnes ponuka, nie dopyt.

Autor článku vidí v úniku z Baidu znak dvojitej stratégie čínskych AI firiem: budujú domáci hardvér, aby znížili geopolitické riziko, a zároveň využívajú dostupný výkon Nvidie, aby zostali konkurencieschopné.

## Čo to znamená pre vašu firmu

Pre vývojárske tímy je prípad lekciou o tom, koľko dokážu prezradiť verejné repozitáre. Ciele kompilácie, názvy serverov a veľkosti klastrov v hláseniach chýb môžu odhaliť detaily infraštruktúry, ktoré by firma nikdy nezverejnila.

- Hlásenia chýb a pull requesty vo verejných repozitároch berte ako verejné dokumenty.
- Úprava alebo zmazanie komentára na GitHube neodstráni predchádzajúcu verziu z histórie úprav.
- Interné názvy serverov a kódové názvy hardvéru pridajte do pravidiel na vyhľadávanie citlivých údajov alebo do kontroly príspevkov do open source projektov.

Zdroj: [Wccftech](https://wccftech.com/a-routine-baidu-bug-report-just-exposed-its-hidden-stash-of-6144-nvidia-b300-gpus-scrubbed-within-3-minutes-but-still-caught/)
