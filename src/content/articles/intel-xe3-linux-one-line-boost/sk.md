---
title: "Jeden riadok v Mese zrýchľuje hry na grafike Intel Xe3 v Linuxe až o 12,6 %"
description: "Zvýšenie veľkosti subgroup na 32 pre Xe3 v ovládači ANV prinieslo v testoch Phoronixu až o 12,63 % viac fps na Panther Lake. Zmena príde v Mesa 27.0."
cover: "/images/library/lib-open-source-hackathon/cover.webp"
coverAlt: "Vývojári pracujú na notebookoch na hackathone"
coverCredit: "Foto: Vmuru / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Junction_2015.jpg"
tags: [it-správy, linux, open source, intel, gpu]
date: 2026-12-19 07:18
image: /articles/intel-xe3-linux-one-line-boost/share-sk.jpg
---

Drobná úprava open source ovládača Vulkan od Intelu pre Linux prináša citeľne vyššiu snímkovú frekvenciu na najnovšej integrovanej grafike tejto firmy. Zmena sa dostala do vývojovej vetvy Mesa 27.0 a Phoronix o nej informoval 17. decembra 2026. Pre GPU Xe3 a novšie nastavuje predvolenú veľkosť subgroup na 32. V herných testoch Phoronixu priniesla zrýchlenie až o 12,63 percenta.

## Čo sa zmenilo

Úprava sa týka ovládača ANV, teda časti Mesy, ktorá implementuje rozhranie Vulkan na grafikách Intel. Doteraz ANV používal na hardvéri Xe2 a novšom veľkosť subgroup 16 a na starších čipoch 8. Po zmene má Xe3 a všetko novšie hodnotu 32.

Subgroup je skupina volaní shadera, ktoré GPU spúšťa spoločne v jednom takte, podobne ako "warp" pri NVIDII alebo "wave" pri AMD. Veľkosť ovplyvňuje, ako efektívne práca shaderov vyťaží výpočtové jednotky, a ideálna hodnota sa líši podľa architektúry. Pri Xe3 sa širšia skupina pre mnohé hry ukazuje ako vhodnejšia.

Podľa Phoronixu ide o zmenu jedinej podmienky. Pre pravidlá o dĺžke riadkov zaberá v kóde niekoľko riadkov a oprava zároveň odstraňuje zastaraný komentár. Ten mimochodom navrhoval zvýšiť hodnotu už pri Xe2. Zmena je v GitLabe Mesy evidovaná ako merge request 47541.

## Výsledky meraní

Xe3 je grafická architektúra v procesoroch Intel Panther Lake a Wildcat Lake a nastavenie sa bude týkať aj budúceho hardvéru Xe3P. Výsledky Phoronixu na grafike Xe3:

- titul Elder Scrolls: +12,63 %, najväčší nárast v teste
- A Plague Tale: +8,48 %
- Returnal: +5,24 %
- Resident Evil 4: +1,15 %
- ostatné testované hry: približne 1 %

Prínos sa teda medzi hrami výrazne líši. Niektoré tituly získajú dvojciferné zrýchlenie, iné sa takmer nepohnú.

## Prečo až teraz

Phoronix považuje za prekvapivé, že k zmene nedošlo už pri uvedení hardvéru Xe3 na trh, keďže komentár v kóde naznačoval tento smer. Web tiež upozorňuje, že k prínosu väčšej subgroup zrejme prispieva aj nový kompilátor shaderov "Jay" od Intelu, ktorý je stabilný od verzie Mesa 26.3. S iným kompilátorom sa výhody a nevýhody jednotlivých veľkostí môžu posunúť.

Zapadá to do širšieho vzoru v linuxovej grafike. Výrobcovia aj komunitní vývojári nachádzajú rezervy v predvolených nastaveniach ovládačov a v heuristikách kompilátorov ešte dlho po uvedení čipu a tieto zisky sa k používateľom dostanú automaticky s aktualizáciami distribúcií.

## Kedy to príde

Zmena je vo vetve Mesa 27.0-devel. Phoronix očakáva vydanie Mesa 27.0 približne v polovici prvého štvrťroka 2027. Priebežne aktualizované distribúcie ako Arch Linux zvyčajne preberú novú Mesu v priebehu dní alebo týždňov. Distribúcie s pevným cyklom vydávania sú pomalšie, pokiaľ si používateľ nepridá novšiu Mesu z externého repozitára. Kto si Mesu kompiluje z Gitu, môže zmenu vyskúšať už teraz.

Aplikácie netreba nijako upravovať. Hry bežiace cez Vulkan vrátane windowsových titulov spúšťaných cez Proton s DXVK alebo VKD3D-Proton by mali efekt pocítiť po inštalácii nového ovládača.

## Čo to znamená pre vašu firmu

Pre firmy, ktoré nasadzujú linuxové notebooky s čipmi Panther Lake alebo stavajú produkty na integrovanej grafike Intel, ide o bezplatné zvýšenie výkonu cez bežnú aktualizáciu ovládača. Zároveň to pripomína, že výkon GPU v Linuxe výrazne závisí od verzie Mesy. Tímy, ktoré hardvér testujú alebo certifikujú, by mali zaznamenávať presnú verziu ovládača, pretože neskoršie vydanie Mesy môže výsledky zmeniť o niekoľko percent bez akejkoľvek zmeny hardvéru.

Zdroj: [Phoronix](https://www.phoronix.com/news/Intel-Xe3-Subgroup-32), [Mesa GitLab, merge request 47541](https://gitlab.freedesktop.org/mesa/mesa/-/merge_requests/47541)
