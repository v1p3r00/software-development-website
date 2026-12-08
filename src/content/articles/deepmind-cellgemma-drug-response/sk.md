---
title: "Google DeepMind zverejnil CellGemma na predpoveď reakcie buniek na lieky"
description: "Model postavený na Gemma 4 E4B beží na jednej GPU v pracovnej stanici."
cover: "/images/library/lib-science-lab/cover.webp"
coverAlt: "Moderné biochemické laboratórium"
coverCredit: "Foto: Masur / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Biochemistry_laboratory_MPI-CBG-panorama.JPG"
tags: [ai-news, science]
date: 2026-12-17 12:00
---

Google DeepMind vydal CellGemma, otvorený model AI, ktorý predpovedá, ako ľudské bunky reagujú na lieky a iné liečby. Model 1. decembra predstavili Shekoofeh Azizi a Joelle Barral z Google DeepMind. Je dostupný pod licenciou Apache 2.0 na Hugging Face, v Google Colab a v Google AI Studio.

## Stačí jedno GPU

CellGemma stavia na Gemma 4 E4B, jednom z malých otvorených modelov Googlu. Podľa DeepMind má asi šestinu veľkosti bunkového modelu s 27 miliardami parametrov, ktorý Google vydal rok predtým, a beží na jednom GPU pracovnej stanice bez cloudového klastra. To je dôležité pre univerzitné laboratóriá a malé biotechnologické firmy, ktoré nemajú veľké výpočtové rozpočty.

## Ako funguje

Model bol trénovaný na viac než 564 miliónoch stavov buniek. Každú bunku zobrazuje ako „bunkovú vetu“, teda zoznam génov zoradených podľa aktivity. Každý z takmer 20 000 ľudských génov má vlastný token. Lieky sú spojené s ich molekulovou štruktúrou a genetické a cytokínové ciele s proteínovými sieťami. Pre bunku a liečbu model vráti krátky zoznam génov, ktorých aktivita stúpne alebo klesne oproti priemernej reakcii.

Dokáže predpovedať reakcie na malomolekulové lieky, cytokíny, úpravy génov metódou CRISPR a skutočné liečby zaznamenané v dátach o nádoroch pacientov a modeluje aj kombinácie genetických zmien.

## Výsledky

Podľa DeepMind zachytí CellGemma takmer o 50 percent viac biologického signálu než jednoduchý štatistický priemer a v štúdii bola jediným modelom, ktorý tento priemer prekonal vo všetkých 32 testoch.

Tím jednu predpoveď overil aj v laboratóriu. Pomocou viac než milióna virtuálnych simulácií preveril takmer 20 000 génov a 15 000 liekov, ako zvýšiť hladinu proteínu GPNMB na rakovinových bunkách. V bunkových líniách rakoviny štítnej žľazy viaceré lieky, ktoré model zaradil vysoko, naozaj zvýšili GPNMB. Takto ošetrené nádorové bunky potom zničili bunky CAR T zamerané na GPNMB, ktoré proti neošetreným bunkám nefungovali. Išlo o laboratórny pokus, nie o klinický výsledok.

## Čo bude ďalej

DeepMind zverejnil predbežnú štúdiu „Predicting Transcriptional Responses to Diverse Perturbations with CellGemma“ a pozýva výskumné tímy, aby sa prihlásili na spoluprácu. Takéto predpovede môžu laboratóriám pomôcť rozhodnúť, ktoré pokusy robiť ako prvé, no stále ich treba overiť na skutočných bunkách a napokon aj u pacientov.

Zdroj: [Google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/), 1. decembra 2026
