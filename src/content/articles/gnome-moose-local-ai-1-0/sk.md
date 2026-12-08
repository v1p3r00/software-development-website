---
title: "Aplikácia Moose pre lokálnu AI v GNOME dosiahla verziu 1.0"
description: "Je postavená na GTK a libadwaita a modely spúšťa cez Ollama."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, open source, AI]
date: 2026-12-06 13:15
---

Moose, aplikácia pre GNOME na chatovanie s lokálnymi aj cloudovými modelmi AI, dosiahla verziu 1.0, napísal Phoronix 6. decembra. Aplikácia je postavená na GTK a libadwaita, takže zapadá do vzhľadu prostredia GNOME, a lokálne modely spúšťa cez Ollama. Šíri sa ako bezplatný Flatpak na Flathube pre x86_64 a ARM64 Linux.

## Najprv lokálne, cloud voliteľne

Moose dokáže sťahovať a spúšťať modely na vlastnom počítači používateľa cez Ollama, buď cez kópiu, ktorú spravuje priamo vo svojom Flatpaku, alebo cez existujúcu inštaláciu Ollama. Modely sa dajú sťahovať aj z Hugging Face. Kto chce väčšie modely, môže s vlastným API kľúčom pripojiť cloudové služby ako OpenRouter, Mistral AI alebo DeepSeek. Režim Local Only drží všetko spracovanie na počítači a vypne webové nástroje. Chaty, koncepty a súbory sa ukladajú lokálne.

## Čo prináša 1.0

Najväčšou novinkou je práca s obrázkami. Podľa poznámok k vydaniu sa teraz dajú obrázky vytvárať, upravovať a zväčšovať priamo na počítači pomocou stiahnutých modelov. Moose vie lokálnym rozpoznávaním textu vytiahnuť text z fotiek a naskenovaných PDF a modely so zrakom odpovedajú na otázky o fotkách.

Zlepšilo sa aj organizovanie: chaty sa dajú presúvať do priečinkov, bočný panel je prehľadnejší a klávesové skratky sa dajú upraviť v nastaveniach. Webové vyhľadávanie a kalkulačka fungujú s viacerými cloudovými modelmi, ktoré podporujú volanie nástrojov. Merač kontextu ukazuje, koľko z kontextového okna modelu chat využíva, a text a vzorce sa zobrazujú spoľahlivejšie. Z chatu sa dá vytvoriť aj správa, tabuľka alebo prezentácia.

## Rýchlo rastúci projekt

Moose je mladý. Prvé vydanie 0.1.0 v máji vedelo len chatovať s lokálnymi modelmi cez Ollama. Odvtedy pribudla spravovaná Ollama vo Flatpaku, Markdown, profily pre jednotlivé chaty, vyhľadávanie a export chatov, GPU akcelerácia cez Vulkan, prílohy súborov a obrázkov, cloudoví poskytovatelia a prehliadač súborov.

Pridáva sa k ďalším aplikáciám pre GNOME s lokálnou AI, ako sú Alpaca a Newelle. Kto chce natívnu desktopovú chatovaciu aplikáciu, ktorá drží dáta na vlastnom počítači, má čoraz väčší výber. Moose sa dá nainštalovať z [Flathubu](https://flathub.org/apps/io.github.moooossee.Moose) a zdrojový kód je na [GitHube](https://github.com/moooossee/moose).

Zdroj: [Phoronix](https://www.phoronix.com/news/GNOME-Moose-1.0), 6. decembra 2026
