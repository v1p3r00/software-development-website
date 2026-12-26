---
title: "Codex po spustení funkcie Sound odmietal skladať hudbu, podľa používateľov to už znova funguje"
description: "Od 24. decembra Codex a ChatGPT odmietali žiadosti o súbory MIDI a noty. OpenAI dôvod nevysvetlilo a opravu nepotvrdilo."
cover: "/images/library/lib-creative-audio/cover.webp"
coverAlt: "Posuvné regulátory zvukového mixážneho pultu"
coverCredit: "Foto: Lchader / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Audio_mixer_close_up.jpg"
tags: [it-správy, ai, openai]
date: 2026-12-26 07:35
image: /articles/codex-refuses-music/share-sk.jpg
---

Programátorský asistent Codex od OpenAI prestal 24. decembra mnohým používateľom skladať pôvodnú hudbu, krátko po tom, ako firma spustila novú funkciu Sound. Odmietal žiadosti o súbory MIDI, noty aj programový kód, ktorý zahrá melódiu. Do 25. decembra viacerí používatelia hlásili, že skladanie znova funguje. V zdrojoch, ktoré sme prešli, OpenAI verejné vysvetlenie neposkytlo.

## Čo sa zmenilo

OpenAI oznámilo Sound na svojom vývojárskom fóre 24. decembra. Je to samostatný model, ktorý z textu vytvára zvukové efekty, zvuky prostredia, inštrumentálnu hudbu a reč. Funguje na webe a v počítačovej aplikácii vo všetkých platených verziách ChatGPT.

Výsledkom je zvuková nahrávka. MIDI je niečo iné: súbor, v ktorom sú zapísané tóny, ich dĺžka a nástroje. Hudobníci a tvorcovia hier ho môžu otvoriť vo vlastnom programe a zmeniť v ňom každý tón. Pred príchodom Soundu vedeli Codex a ChatGPT takéto súbory písať.

V ten istý deň pribudlo na stránke Codexu na GitHube hlásenie chyby. Píše sa v ňom, že nová integrácia Soundu pokazila skladanie pôvodnej hudby v ChatGPT aj v Codexe. Hlásenie žiada, aby OpenAI vrátilo priame skladanie a aby sa Sound dal vypnúť bez straty funkcií.

## Čo zažili používatelia

Pod hlásením sú desiatky komentárov. Jeden z nich cituje odpoveď asistenta, podľa ktorej mu súčasné pravidlá pre tvorbu hudby dovoľujú vytvárať pôvodnú hudbu len cez nástroj Sound.

Väčšina ľudí, ktorí skúsili Sound vypnúť, píše, že to nepomohlo. Podľa jedného komentára to však v počítačovej aplikácii pomohlo. Odmietnutia sa objavili pri viacerých modeloch vrátane GPT-6.3 Astra a Sol 6.2. Jeden komentár opisuje, že rovnaký model Astra vytvoril viacstopový súbor MIDI vo vývojárskom prostredí OpenAI. Naznačuje to, že obmedzenie bolo v produktoch a nie v samotnom modeli.

Medzi dotknutými sú ľudia, ktorí tvoria hudbu do hier, testujú elektronické nástroje alebo vyvíjajú vlastné hudobné programy. Podľa jedného komentára Codex naďalej upravoval existujúci projekt, no nový začať odmietol.

## Čo OpenAI povedalo a čo nie

Oznámenie o Sounde žiadne obmedzenie pre MIDI ani noty nespomína. Hlásenie na GitHube bolo podľa zdrojov stále otvorené a odpoveď zamestnancov OpenAI v ňom vidno nebolo. Jeden z komentárov tvrdí, že zamestnanec firmy na sieti X potvrdil zámer. Overiť sa nám to nepodarilo.

Účet, ktorý oznámenie na fóre zverejnil a podľa vlastných slov nepatrí zamestnancovi OpenAI, 25. decembra uviedol, že skladanie hudby a tvorba MIDI podľa všetkého znova fungujú. Overil to vytvorením vlastného súboru. Na GitHube to isté hlásili ďalší dvaja používatelia.

Web Ground Truth, ktorý hlásenia prešiel, zdôrazňuje, že opravu pre všetkých nepotvrdzuje žiadny zdroj. Nie je isté ani to, či odmietnutia vôbec spôsobil Sound, pretože podobná sťažnosť jedného používateľa je staršia než nová funkcia. Niektorí predpokladajú súvislosť s licenciami na hudbu, dôkaz však neexistuje.

## Čo to znamená pre vašu firmu

Ak v Codexe alebo ChatGPT vytvárate hudobné súbory, pred prisľúbením termínu vyskúšajte krátku požiadavku. Hotové súbory MIDI a skripty, ktoré ich vytvorili, si uložte vo vlastnom počítači.

Prípad je užitočný aj mimo hudby. Cloudová služba s AI sa môže zo dňa na deň zmeniť bez upozornenia a úlohu, ktorú včera splnila, dnes odmietne. Pri práci, od ktorej závisí vaša firma, majte pripravený druhý nástroj a poznačte si, ktorý model a verzia priniesli dobrý výsledok.

Zdroje: [GitHub, openai/codex](https://github.com/openai/codex/issues/70477), [OpenAI Developer Community](https://community.openai.com/t/sound-generation-in-chatgpt-and-codex/1447015), [Ground Truth](https://groundtruth.day/news/symbolic-music-refusal-reports-sound-tool.html)
