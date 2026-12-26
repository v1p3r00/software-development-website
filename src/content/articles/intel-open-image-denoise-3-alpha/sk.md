---
title: "Intel vydal alfa verziu Open Image Denoise 3 s odšumovaním cez viac snímok"
description: "Bezplatná knižnica čistí obraz z ray tracingu pomocou viacerých snímok a zväčší ho až trojnásobne. Zatiaľ potrebuje grafiku Intel s jednotkami XMX."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Študenti filmu strihajú na svojich pracoviskách"
coverCredit: "Foto: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-správy, 3d-graphics, intel]
date: 2026-12-26 07:12
image: /articles/intel-open-image-denoise-3-alpha/share-sk.jpg
---

Intel vydal prvú alfa verziu Open Image Denoise 3.0, knižnice s otvoreným zdrojovým kódom, ktorá pomocou AI odstraňuje šum z obrazov vytvorených sledovaním lúčov. Hlavnou novinkou je časové odšumovanie, ktoré využíva údaje z viacerých snímok, a zväčšenie rozlíšenia až na trojnásobok. Vydanie oznámil na sieti X Attila Áfra z Intelu a 24. decembra o ňom písal Wccftech.

https://x.com/attila_afra/status/2135936609841238498

## Na čo knižnica slúži

Sledovanie lúčov (ray tracing) počíta dráhu svetla v 3D scéne. Ak renderer použije málo lúčov, obraz je hotový rýchlo, ale je zrnitý. Odšumovač odhadne, ako má vyzerať čistý obraz, takže grafik uvidí použiteľný náhľad oveľa skôr.

Open Image Denoise, skrátene OIDN, je určený najmä pre profesionálne renderery, aké používa napríklad Blender.

## Čo je nové

Staršie verzie počítali priamo výsledný obraz. Verzia 3 používa novú neurónovú sieť, ktorá predpovedá filtračné jadrá, teda spôsob, akým sa majú spojiť susedné body.

Časový režim berie do úvahy aj predchádzajúcu vyčistenú snímku, hĺbku scény a pohyb objektov. Podľa Wccftechu sa tak zachovajú jemné detaily a obraz pri pohybe menej bliká.

Alfa verzia obsahuje dva filtre pre náhľady v reálnom čase:

- časové odšumovanie so zväčšením rozlíšenia
- priestorové odšumovanie, ktoré pracuje v rámci jednej snímky

Prezentácia na konferencii Blender Conference 2026 opisovala rovnaké, až trojnásobné zväčšenie pre náhľady v Cycles, rendereri zabudovanom v Blenderi.

## Obmedzenia alfa verzie

Oba filtre zatiaľ potrebujú grafický čip Intel s XMX, teda s maticovými jednotkami na výpočty AI. Majitelia grafík Nvidia, AMD alebo Apple ich ešte používať nemôžu.

Verejný plán uvádza tieto ďalšie kroky:

- **31. marca 2027:** časové odšumovanie a zväčšenie na grafikách Intel, Nvidia, AMD a Apple a na procesoroch x86 s AMX-FP16. Tie dnes ponúkajú iba serverové čipy Intel Xeon od generácie Granite Rapids.
- **30. júna 2027:** verzia 3.1 s časovým odšumovaním finálnych snímok, ktoré je dôležité pre hotové animácie.

V pláne je aj podpora Vulkanu a Direct3D 12. Ide o cieľové termíny, ktoré sa môžu posunúť.

## Alternatíva k DLSS a FSR

Wccftech vidí v OIDN 3 možnú alternatívu k technológiám Nvidia DLSS Ray Reconstruction a AMD FSR Ray Regeneration, ktorá nie je viazaná na jednu značku hardvéru. Dodáva, že zatiaľ nie je jasné, či sa im v hrách vyrovná kvalitou obrazu, rýchlosťou a stabilitou.

Kód je dostupný na GitHube vo vetve oidn3 pod licenciou Apache 2.0, ktorá dovoľuje aj komerčné použitie. Projekt vk_oidn od Nvidie ponúka verziu odšumovača pre Vulkan a jeho vývojár ju chce preniesť aj na nové vydanie.

## Čo to znamená pre vašu firmu

Ak vaše štúdio tvorí produktové obrázky, architektonické vizualizácie alebo animácie, rýchlejšie náhľady môžu skrátiť čas medzi úpravou a schválením klientom. Knižnica je bezplatná a otvorená, takže sa môže bez ďalších nákladov objaviť v programoch, ktoré už používate.

Platené zákazky na alfa verzii nestavajte. Ak máte vhodnú grafiku Intel, vyskúšajte ju na kópii projektu, inak počkajte na jarnú verziu. Pred kúpou novej grafickej karty si overte, ktorý odšumovač dnes váš renderer podporuje.

Zdroj: [Wccftech](https://wccftech.com/intel-open-image-denoise-3-0-alpha-brings-ai-powered-ray-reconstruction-with-amd-and-nvidia-gpu-support-coming-soon/)
