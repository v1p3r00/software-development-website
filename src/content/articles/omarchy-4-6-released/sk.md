---
title: "Omarchy 4.6 pridáva viac lokálnej AI a herných úprav"
description: "Distribúcia postavená na Arch Linuxe prináša aj nové aplikácie."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-12-05 20:15
---

Vyšiel Omarchy 4.6 a systém založený na Arch Linuxe pridáva ďalšie nástroje na lokálne spúšťanie AI modelov, vlastný správca súborov a viacero herných zmien. Michael Larabel z Phoronixu o vydaní písal 5. decembra 2026. Phoronix opisuje Omarchy ako distribúciu zameranú na lokálnu AI a rýchly moderný desktop pre všetko od vývoja AI po hry. Jej kód je na GitHube v repozitári omacom/omarchy.

## Lokálna AI v balíku

Hlavnou témou verzie 4.6 je lokálna AI. Podľa ukážky StarryHope príkaz `omarchy models use best text` nastaví lokálny jazykový model a `omarchy models use best image` model na obrázky. Modely bežia v kontajneri Podman bez prístupu k sieti a otvárajú sa v Pi, programovacom agentovi, ktorý je teraz súčasťou Omarchy. Cez Tailscale ich možno zdieľať s inými počítačmi. Novými aplikáciami sú Fantasi, ktorá vytvára obrázky, krátke videá a skladby, a Flowtunes, ktorá prehráva nekonečnú hudbu.

Na spúšťanie modelov je potrebný výkonný hardvér. StarryHope uvádza čipy AMD Strix Halo alebo Strix Point, NVIDIA GB10 a Intel Arc B390. Keď systém zistí grafickú kartu AMD, niektoré knižnice ROCm nainštaluje automaticky. Phoronix dodáva, že vydanie podporuje hardvér NVIDIA RTX Spark a DGX Spark, s notebookmi ASUS ProArt P14 a Dell XPS 16 Creator Edition ako prvými.

## Hry a nové aplikácie

Omarchy 4.6 uľahčuje inštaláciu Epic Games Launchera s Easy Anti-Cheat v2, ktorý potrebuje Fortnite. Takáto ochrana proti podvádzaniu vyžaduje Secure Boot, ktorý ostáva voliteľný. Vlastné testy StarryHope dopadli rôzne: Fortnite padol na počítači s Intel N100 a na Dell XPS 13 minútu či dve po začiatku zápasu.

Novinkou je aj Game Vibes, ktorú Phoronix opisuje ako malú arkádu hier vytvorených programovaním s AI. Obsahuje štyri hry vrátane pasiánsu Klondike. Nový správca súborov Folio nahrádza Nautilus pri každej inštalácii. Google Chrome nahrádza Chromium ako predvolený prehliadač pri nových inštaláciách, aktualizované počítače si ponechajú doterajší.

## Štart, bezpečnosť a hardvér

Vydanie prináša vlastnú úvodnú obrazovku a rýchlejší štart. Všetky nové inštalácie sú predvolene šifrované a heslo k disku sa zadáva priamo pod úvodnou obrazovkou. Zlepšila sa podpora novších notebookov Intel a AMD, Apple Silicon a Qualcomm Snapdragon X. Desktop prechádza na Hyprland 0.57. K dispozícii je aj čínska edícia s miestnymi úpravami.

Omarchy je na stiahnutie na omarchy.org.

Písali o tom aj [StarryHope](https://www.starryhope.com/linux/omarchy-4-6-whats-new/).

Zdroj: [Phoronix](https://www.phoronix.com/news/Omarchy-4.6), 5. decembra 2026
