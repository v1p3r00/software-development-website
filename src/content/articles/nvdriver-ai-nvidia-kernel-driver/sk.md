---
title: "Ovládač NVDRIVER napísaný pomocou AI stíha vo výpočtoch NVIDIU, obraz však nezobrazí"
description: "Phoronix otestoval na RTX 4080 ovládač v Ruste, ktorý vznikol spätným inžinierstvom. Výpočty zvláda ako NVIDIA R620, no žiadny monitor s ním nefungoval."
cover: "/images/library/lib-hw-gpu-card-2/cover.webp"
coverAlt: "Pasívne chladená grafická karta s výstupom HDMI"
coverCredit: "Foto: Joydeep / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_NVIDIA_GeForce_210_silent_graphics_card_with_HDMI.JPG"
tags: [it-správy, linux, reverse-engineering, nvidia]
date: 2026-12-22 07:30
image: /articles/nvdriver-ai-nvidia-kernel-driver/share-sk.jpg
---

NVDRIVER, linuxový ovládač jadra pre grafické karty NVIDIA napísaný z veľkej časti pomocou AI, dokáže v mnohých výpočtových úlohách držať krok s ovládačom od samotnej NVIDIE. Vyplýva to z meraní, ktoré Phoronix zverejnil 21. decembra. Ten istý test ukazuje, aký nedokončený projekt je. Žiadny z monitorov pripojených ku karte nezobrazil obraz.

## Čo je NVDRIVER

Otvorený ovládač sa objavil minulý mesiac. Je napísaný v Ruste, vychádza zo spätného inžinierstva a má nahradiť ovládač jadra od NVIDIE bez zásahov do zvyšku systému. Uzavreté súčasti NVIDIE, napríklad knižnice OpenGL, Vulkan a CUDA či nástroj nvidia-smi, na ňom bežia bez úprav.

Projekt sľubuje, že nebude obsahovať umelé softvérové zámky. Uvádza zdieľanie GPU medzi virtuálnymi počítačmi (SR-IOV a vGPU) a širšie možnosti zmeny taktov na kartách GeForce. V jeho vlastnej tabuľke podpory je však ešte veľa nedokončených položiek, najmä pri generácii Blackwell a novších.

## Počíta rýchlo, obrazovka ostáva čierna

Michael Larabel z Phoronixu testuje na karte GeForce RTX 4080. V porovnaní sú ovládač NVIDIA 620.73.04 a otvorený Nouveau z aktuálneho kódu Linuxu 7.4 s knižnicou Mesa 26.3.2.

- **Darktable s OpenCL:** NVDRIVER bol najrýchlejší vo všetkých štyroch testoch, Nouveau zaostal.
- **Blender s CUDA:** NVDRIVER viedol v štyroch scénach, ovládač NVIDIE v scéne Junkshop.
- **Blender s OptiX:** ovládač NVIDIE bol prvý vo všetkých piatich scénach.
- **V-RAY a NeatBench:** na prvom mieste skončil NVDRIVER.

Larabel označuje výsledky oboch ovládačov v CUDA a OptiX za podobné, poradie v grafoch teda neznamená veľký náskok.

Viaceré monitory s rozlíšením 4K a 6K zostali tmavé cez HDMI aj DisplayPort. Počítač sa dal používať na diaľku, preto test zahŕňa len výpočty a žiadne hry. GeForce RTX 5080 takisto nezobrazila obraz a navyše hlásila chyby jadra súvisiace s firmvérom, ktoré pretrvali aj s inými verziami firmvéru. Táto karta vo výsledkoch chýba.

## Zatiaľ obmedzené využitie

Užitočnosť ovládača je podľa Larabela „skôr obmedzená“. NVIDIA už vydáva otvorené moduly jadra, ktoré sú predvolené na kartách Turing a novších a na Blackwelle sú jedinou možnosťou. Pre hlavné jadro sa zároveň vyvíja nový ovládač Nova. NVDRIVER má podľa Larabela význam hlavne na vybraných kartách, kde chce niekto obísť softvérové obmedzenia.

Pre úplne otvorený systém článok odporúča Nouveau, neskôr Novu, spolu s ovládačmi NVK a Zink.

## Čo to znamená pre vás

Na stolovom počítači nemáte dôvod prechádzať, keďže testovaná karta nedokázala ani zobraziť obraz. Pre výpočtový stroj bez monitora ide o zaujímavý pokus, merania na jedinej karte však veľa nepovedia o stabilite ani bezpečnosti. Na zariadeniach, na ktoré sa spoliehate, ponechajte oficiálny ovládač NVIDIE a NVDRIVER skúšajte iba na náhradnom počítači.

Zdroj: [Phoronix](https://www.phoronix.com/review/nvdriver-benchmarks), [Phoronix, p. 5](https://www.phoronix.com/review/nvdriver-benchmarks/5)
