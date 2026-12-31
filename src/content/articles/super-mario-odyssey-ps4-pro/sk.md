---
title: "Neoficiálny port Super Mario Odyssey dosahuje na upravenej PS4 Pro priemer 59,8 fps"
description: "Fanúšikovský projekt prenáša hru zo Switchu na konzolu Sony bez emulátora. Údaj o rýchlosti pochádza z vlastného 47-minútového merania projektu."
cover: "/images/library/lib-gaming-switch-2/cover.webp"
coverAlt: "Konzola Nintendo Switch 2"
coverCredit: "Foto: Kyu3a / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Nintendo_Switch_2_-_1.jpg"
tags: [it-správy, gaming, modding]
date: 2026-12-31 07:19
image: /articles/super-mario-odyssey-ps4-pro/share-sk.jpg
---

Neoficiálny fanúšikovský port hry Super Mario Odyssey beží na upravenej konzole PlayStation 4 Pro takmer pri 60 snímkach za sekundu. Verzia 0.08 vyšla 29. decembra 2026 na GitHube, za projektom stoja prezývky ShiroKlein a iHaiDeeZ, ktoré patria jednej osobe. Notebookcheck o nej písal o deň neskôr.

Číslo pochádza z vlastného záznamu projektu. Počas 47-minútového hrania bol priemer 59,8 fps a pod 55 fps klesla rýchlosť v 31 z 2814 sekúnd. O nezávislom teste nie sú správy. Projekt nemá nič spoločné s Nintendom ani so Sony a hotovú hru na stiahnutie neponúka.

## Ako sa hra zo Switchu dostane na PS4

Podľa opisu projektu sa nepoužíva emulátor. Ten by napodobňoval Switch priamo počas hrania. Tu sa programový kód hry pre procesor ARM vopred preloží na PC do jazyka C a potom sa skompiluje pre jadrá Jaguar v PS4.

Grafické príkazy určené pre Switch sa prehrávajú cez Vulkan a RADV, čo je ovládač grafických čipov AMD s otvoreným kódom, známy z Linuxu. Aj shadery, malé programy na výpočet svetla a materiálov, sa pripravujú vopred na PC.

Hra sa vykresľuje v rozlíšení 1600x900 alebo 1280x720 a zväčšuje sa na 1080p, voliteľne pomocou AMD FSR 1. Generovanie snímok, ktoré vkladá dopočítané obrázky, je experimentálne a predvolene vypnuté.

## Čo nefunguje

Chýbajú vibrácie, podpora figúrok amiibo aj online funkcie. Ďalšie veci sú otvorené:

- **Jediná konzola.** Port je vyskúšaný iba na jednej PS4 Pro v režime Boost Mode. Na pôvodnej PS4 ho nikto netestoval a v náročných scénach sa na nej čaká nižšia rýchlosť.
- **Metro Kingdom.** Mestská úroveň je najnáročnejšou časťou hry. Staršie verzie v nej mali okolo 45 fps a zlepšenie v novej verzii je zatiaľ zmerané len na PC.
- **Stabilita.** Od verzie 0.04 projekt uvádza 12 zaznamenaných hraní bez pádu, spolu približne štyri hodiny. Na dlhú hru je to krátka skúška.
- **Dvaja hráči.** Režim existuje, na konzole ho však zatiaľ nikto nevyskúšal.

## Iba zdrojový kód

Repozitár obsahuje zdrojový kód projektu, nie však programový kód, grafiku ani kľúče Nintenda. Kto chce port použiť, musí hru vlastniť, dodať svoju kópiu a balík si zostaviť na PC. Upraviť treba aj konzolu, aby spúšťala programy, ktoré Sony neschválilo.

Notebookcheck upozorňuje, že projekt môže byť stiahnutý z internetu. Inému projektu sa to v decembri stalo, keď spoločnosť Take-Two dala z GitHubu odstrániť [neoficiálnu PC verziu GTA VI](/sk/articles/take-two-gta-6-pc-port-takedown/). K rovnakej vlne projektov, ktoré konzolové hry prekladajú namiesto emulovania, patrí aj neoficiálny [PC port Super Mario Galaxy 2](/sk/articles/super-mario-galaxy-2-pc-port/).

## Čo to znamená pre vás

Pre väčšinu hráčov ide o technickú ukážku. Jednoduchou a legálnou cestou k Super Mario Odyssey zostáva verzia pre Switch. Dajte si pozor na súbory z neznámych zdrojov, ktoré sľubujú hotovú verziu, pretože samotný projekt žiadnu nevydáva. Najzaujímavejšia je táto práca pre vývojárov, keďže ukazuje, kam sa dá na konzole z roku 2016 dostať prekladom kódu vopred.

Zdroj: [Notebookcheck](https://www.notebookcheck.net/Super-Mario-Odyssey-hits-59-8-fps-on-a-modded-PS4-Pro.1492133.0.html)
