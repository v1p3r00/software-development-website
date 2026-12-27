---
title: "Mod spustí DOOM: The Dark Ages aj na GTX 1080 Ti bez hardvéru na ray tracing"
description: "MrKrut0y uvádza asi 64 FPS v 1080p na najnižších nastaveniach. Tiene a odrazy môžu byť chybné a výsledok zatiaľ nikto nezávisle neoveril."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Herná zostava PC s monitorom, klávesnicou a reproduktormi"
coverCredit: "Foto: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-správy, gaming, modding, nvidia]
date: 2026-12-27 07:31
image: /articles/doom-dark-ages-gtx-1080-ti-mod/share-sk.jpg
---

Na internete sa objavil experimentálny nástroj, ktorý spustí DOOM: The Dark Ages na grafickej karte Nvidia GeForce GTX 1080 Ti. Zverejnil ho profil MrKrut0y. Hra oficiálne vyžaduje kartu s podporou ray tracingu, tento starší model však na to nemá vyhradený hardvér. V rozlíšení 1920x1080 má dosahovať približne 64 snímok za sekundu, píše Wccftech v článku z 26. decembra.

Projekt sa volá DoomPascal podľa generácie čipov Pascal, do ktorej karta patrí. Na GitHube je dostupná verzia 0.2.0.

## Čo sa testovalo

Výsledok pochádza priamo od MrKrut0y a Wccftech upozorňuje, že nie je nezávisle overený. Testovacia zostava a nastavenia:

- procesor AMD Ryzen 5 5600
- 64-bitový Windows 10 a ovládač Nvidia 582.78
- najnižšia úroveň grafiky s názvom Handheld PC
- natívne 1080p s TAA, bez upscalingu a bez generovania snímok

Funkčnosť na iných starších kartách potvrdená nie je.

## Ako obchádza požiadavku hry

DoomPascal pracuje medzi hrou a ovládačom grafickej karty. Upravuje informácie o schopnostiach karty, ktoré hra dostáva, a prekladá shadery, teda malé programy na vykresľovanie obrazu, do podoby vhodnej pre starší čip.

Hlavné zjednodušenie sa týka lúčov svetla. Keď sa hra pýta, na čo lúč narazil, nástroj v mnohých prípadoch odpovie, že na nič. Karta tak nemusí robiť prácu, na ktorú nestačí, na obraze to však vidno.

Stránka projektu varuje pred chybnými tieňmi, odrazmi a viditeľnosťou objektov. Ponuky a filmové scény môžu blikať. Podľa Wccftech preto nejde o plnohodnotnú verziu bez ray tracingu, ktorá by vyzerala rovnako ako originál.

## Pri vývoji pomáhala AI

MrKrut0y uvádza, že pri celom projekte pomáhal model AI označený ako GPT Astra 6.3, a to pri rešerši, programovaní, rozbore pádov, testovaní aj dokumentácii. Inšpiráciou bol aj nástroj Thanos Wrapper z profilu jase212007. S ním sa hra Indiana Jones and the Great Circle spustila na GTX 1050 Ti.

Projekt nie je prepojený s id Software, Bethesdou ani Nvidiou.

## Čo to znamená pre vás

Potrebujete vlastnú kópiu hry nainštalovanú cez Steam. Spúšťač hru nájde, zálohuje súbory, ktoré mení, a po riadnom ukončení ich vráti späť. Pre prípad pádu má aj možnosť obnovy. Prvé spustenie môže trvať niekoľko minút a dáta shaderov zaberú asi 440 MB.

Berte to ako experiment. Ak máte GTX 1080 Ti doma, môže byť zaujímavé ho vyskúšať. Ak chcete hru prejsť so správnym osvetlením, istejšia je oficiálne podporovaná karta. Starú GTX kvôli modu nekupujte, pretože je vyskúšaný len na jednej zostave. Pred inštaláciou si zálohujte uložené pozície.

Zdroje: [Wccftech](https://wccftech.com/nvidias-gtx-1080-ti-refuses-to-die-ai-assisted-doom-the-dark-ages-mod-bypasses-mandatory-ray-tracing-achieves-64-fps-at-native-1080p/), [DoomPascal na GitHube](https://github.com/MrKrut0y/doom-dark-ages-gtx-1080-ti)
