---
title: "Faith Ekstrand z Collabory navrhuje pre Mesu nový Vulkan runtime, akési „Gallium pre Vulkan“"
description: "Podľa Faith Ekstrand je súčasný Vulkan runtime v Mese plný porušení vrstiev. Práca na novej vrstve medzi API a ovládačmi GPU sa už začala."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, open source, vulkan]
date: 2026-12-19 07:06
image: /articles/vulkan-runtime-mesa-proposal/share-sk.jpg
---

Faith Ekstrand zo spoločnosti Collabora, jedno z mien za vývojom grafických ovládačov v projekte Mesa, prichádza s návrhom postaviť pre Mesu nový Vulkan runtime. Mesa je open source grafický balík, ktorý používa väčšina linuxových systémov. V blogovom príspevku zo 16. decembra 2026 s názvom „Is it time to build a new Vulkan runtime?“ Ekstrand navrhuje spoločnú vrstvu medzi aplikáciami Vulkan a jednotlivými ovládačmi GPU, podobnú tomu, čo pre OpenGL robí Gallium. O pláne informuje GamingOnLinux zo 17. decembra. Práca sa začala, ide však o dlhodobý projekt a pre používateľov sa v najbližšom čase nič nemení.

## Ako sa Mesa dostala do tohto bodu

Mesa začala písať ovládače pre Vulkan v roku 2015, rok pred vydaním Vulkan 1.0. Vývojári vtedy zvažovali, či by Vulkan nemal byť „ďalším Gallium state trackerom“, a rozhodli sa proti. Ekstrand uvádza dva dôvody: nesúlad medzi návrhom Gallia a Vulkanu a presvedčenie, že Vulkan bude taký nízkoúrovňový, že nebude čo abstrahovať.

Druhý predpoklad sa nenaplnil. Vulkan sa za posledné desaťročie výrazne skomplikoval. Mesa dnes podľa Ekstrand obsahuje „významný runtime“ s úplnými implementáciami pipeline a render passov postavenými na shader objektoch a dynamickom renderovaní. Integrácia s okenným systémom je čisto mimo ovládačov, staršie vstupné body sú implementované cez novšie a spoločné pomocné funkcie spravujú grafický stav pre rozšírenia, ako je VK_EXT_graphics_pipeline_library.

## Problém súčasného návrhu

Problém je v tom, ako do seba tieto časti zapadajú. Podľa Ekstrand je „súčasný runtime neporiadok plný porušení vrstiev“. Ovládače pripomínajú „klubový sendvič, v ktorom je runtime chlebom“, a každá vrstva má predpoklady o tých ostatných. Okrem základného typu objektu a dispečerských tabuliek je každá súčasť runtime voliteľná, takže žiadny kód sa nemôže spoľahnúť, že daná časť existuje.

Väčšinu vstupných bodov si stále implementujú samotné ovládače. To bráni niektorým užitočným spoločným riešeniam. Príkladom je emulácia formátov YCbCr, ktorá nemôže byť v runtime, pretože „obraz runtime nemôže obsahovať viacero obrazov ovládača“. Výsledkom je podľa zhrnutia GamingOnLinux duplicitná práca naprieč ovládačmi a ťažšie pridávanie nových funkcií Vulkanu.

## Ako by nový runtime vyzeral

Návrh štruktúru obracia tak, aby runtime „sedel čisto medzi API a ovládačmi“. Každý sprístupnený vstupný bod by pochádzal z runtime a každý objekt by bol objektom runtime podloženým objektom ovládača. Keďže všetko prechádza touto medzivrstvou, runtime by mohol cestou upravovať stav. Prvé verzie by volania len posúvali ďalej, skutočné funkcie by pribúdali neskôr.

Ekstrand to nazýva „Gallium pre Vulkan“. Samotné Gallium vhodné nie je, pretože „všetky tie isté nezhody stále existujú a pravdepodobne sa ešte zhoršili“, jeho úloha v OpenGL je však vzorom. Príspevok označuje Gallium za „jedno z najväčších aktív Mesy“.

## Pomalý prechod

História Gallia naznačuje, ako dlho to môže trvať. Gallium pribudlo do Mesy v máji 2007 a ovládač Iris od Intelu postavený na Galliu prišiel vo februári 2019, približne o 12 rokov neskôr. Ekstrand očakáva podobne postupný prechod a súčasné „klasické“ ovládače Vulkan podľa príspevku zostanú popri novom návrhu v používaní ešte najmenej 5 až 10 rokov. Príspevok nemenuje konkrétne ovládače, ktoré by prešli ako prvé.

Návrh zaznel na tohtoročnej konferencii X.Org Developer's Conference, kde sa začali aj diskusie. Práca sa podľa Ekstrand už „naozaj“ rozbehla a istý čas pôjde o samostatný projekt jedného človeka. Vývoj bude prebiehať verejne podľa vzoru ovládača NVK a ďalší príspevok sa bude venovať princípom návrhu nového runtime.

## Čo to znamená pre vašu firmu

Firmy, ktoré dodávajú linuxové desktopy, handheldy alebo vstavané zariadenia s ovládačmi Mesa, s tým zatiaľ nemusia počítať. Z dlhodobého hľadiska by spoločná vrstva Vulkan mohla priniesť rýchlejšiu podporu nových funkcií Vulkanu naprieč výrobcami, menej chýb špecifických pre jednotlivé ovládače a lepšiu kompatibilitu so staršími hrami a aplikáciami. Tímy, ktoré udržiavajú vlastné ovládače v Mese alebo prispievajú do upstreamu, by mali diskusiu o návrhu sledovať od začiatku, pretože určí, ako sa budú ovládače písať v nasledujúcom desaťročí.

Zdroj: [Collabora](https://www.collabora.com/news-and-blog/blog/2026/12/16/is-it-time-to-build-a-new-vulkan-runtime/), [GamingOnLinux](https://www.gamingonlinux.com/2026/12/faith-ekstrand-of-collabora-thinks-its-time-for-a-new-vulkan-runtime-for-gpu-drivers/)
