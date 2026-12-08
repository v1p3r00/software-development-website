---
title: "Skyscraper prináša Bluesky do linuxového terminálu"
description: "Textový klient číta časovú os a publikuje bez prehliadača."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, open source]
date: 2026-04-04 02:15
---

Skyscraper je nový open-source klient, ktorý prináša Bluesky do terminálu. Program je napísaný v jazyku Rust, pochádza z dielne vývojára s menom Cameron Banga a je zverejnený na GitHube. Web OMG! Ubuntu ho predstavil 4. apríla 2026 a vyskúšal ho na Ubuntu 24.04 LTS.

## Čo dokáže

Skyscraper pokrýva základy používania Bluesky z príkazového riadka. Dokáže prechádzať časovú os, písať príspevky, odpovedať, zdieľať, dávať lajky, otvárať profily a sledovať vlákna. Všetko sa ovláda klávesnicou: šípky a Enter slúžia na pohyb a Esc na návrat späť.

OMG! Ubuntu jasne uvádza, že nejde o plnohodnotného klienta. Skyscraper nevie zobrazovať obrázky, a to ani v termináloch ako Kitty, ktoré obrázky vykresliť dokážu. Nemá panel upozornení ani priame správy.

## Inštalácia na Ubuntu

Projekt sa zameriava hlavne na macOS, kde sa inštaluje cez Homebrew. Na Linuxe ho treba skompilovať zo zdrojového kódu. Postup OMG! Ubuntu pre Ubuntu:

- inštalácia nástrojov: `sudo apt install rustup build-essential pkg-config libssl-dev`
- naklonovanie repozitára z GitHubu
- `rustup default stable`
- kompilácia príkazom `cargo build --release`, spustiteľný súbor sa uloží do `target/release/`

Po presunutí súboru do `~/.local/bin` sa dá `skyscraper` spustiť z ľubovoľného adresára. Ak balík rustup z apt robí problémy, alternatívou je oficiálny inštalátor z rustup.rs.

## Prihlásenie

Pri prvom spustení si Skyscraper vypýta prezývku na Bluesky a heslo aplikácie. Nejde o heslo k účtu. Heslá aplikácií sa vytvárajú v nastaveniach súkromia a zabezpečenia na Bluesky a dajú sa samostatne zrušiť, takže program tretej strany nikdy nevidí hlavné heslo.

## Ďalšie možnosti v termináli

Skyscraper nie je jediný spôsob, ako používať Bluesky bez prehliadača. OMG! Ubuntu spomína aj klienta bsky napísaného v jazyku Go, ktorý sa lepšie hodí na skripty, a Perch, klienta v Ruste, ktorý funguje s Bluesky aj s Mastodonom.

## Prečo na tom záleží

Otvorený protokol AT Protocol, na ktorom Bluesky stojí, uľahčuje nezávislým vývojárom tvorbu vlastných klientov. Terminálové klienty ako Skyscraper sú nenáročné, dajú sa rýchlo používať cez SSH a vyhovujú tým, ktorí trávia väčšinu dňa v príkazovom riadku. Zdrojový kód je dostupný v [repozitári Skyscraper na GitHube](https://github.com/CameronBanga/cli-2026-skyscraper_command_line).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/skyscraper-bluesky-terminal-client-linux), 4. apríla 2026
