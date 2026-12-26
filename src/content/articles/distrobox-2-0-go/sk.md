---
title: "Distrobox 2.0 je prepísaný do jazyka Go a tvorí ho jediný program"
description: "Nástroj, ktorý v termináli spustí ľubovoľnú linuxovú distribúciu, už netvoria shellové skripty. Doterajšie príkazy a kontajnery majú fungovať ďalej."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, open-source]
date: 2026-12-26 07:23
image: /articles/distrobox-2-0-go/share-sk.jpg
---

Dňa 25. decembra vyšiel Distrobox 2.0.0. Tento nástroj s otvoreným zdrojovým kódom umožňuje používať v termináli ľubovoľnú linuxovú distribúciu bez ohľadu na to, aký systém beží na samotnom počítači. Nová verzia je kompletne prepísaná. Staršie vydania tvorili skripty pre POSIX shell, verzia 2.0 je jediný program v jazyku Go.

Prepísaná verzia podľa projektu prešla piatimi kandidátmi na vydanie a mesiacmi testovania, pri ktorom sa porovnávala so shellovou verziou. Až potom dostala označenie stabilná.

## Na čo Distrobox slúži

Distrobox je tenká vrstva nad správcami kontajnerov, ako sú Podman a Docker. Na notebooku si môžete nechať svoju distribúciu a v termináli otvoriť inú, keď potrebujete balík alebo nástroj, ktorý váš systém neponúka.

Táto základná úloha sa nemení. Program naďalej potrebuje nainštalovaného správcu kontajnerov a sám rozpozná, či ide o Podman, Docker alebo podman-launcher.

## Staré skripty majú fungovať

Podľa poznámok k vydaniu fungujú argumenty príkazového riadka, manifesty aj konfiguračné súbory presne tak ako predtým. Zostali aj pôvodné samostatné príkazy, napríklad `distrobox-create` a `distrobox-enter`. Popri nich má program podpríkazy, napríklad `distrobox create` a `distrobox enter`.

Kontajnery vytvorené vo verzii 1 bežia ďalej. Na nové usporiadanie ich prevediete dvoma spôsobmi:

- `distrobox migrate <názov>` prevedie jeden kontajner
- `distrobox migrate --all` prevedie všetky

## Čo je nové

- Lepšia integrácia grafických kariet NVIDIA a výpočtovej platformy AMD ROCm
- Nové príkazy `stop` a `ephemeral`
- Dopĺňanie príkazov v prostredí bash a zsh
- Podpora Azure Linux 4.0 ako hosťovského systému
- Automatické testy celého postupu na viacerých distribúciách a správcoch kontajnerov vrátane behov s grafickými kartami NVIDIA vo virtuálnych počítačoch

Zmenili sa aj drobnosti v správaní. Príkaz `create` s voľbou `--dry-run` už nesťahuje obrazy a zoznam kontajnerov je zoradený podľa abecedy. Obraz `bazzite-arch` sa teraz volá `steambox`.

Vývojári môžu časti Distroboxu používať aj ako knižnicu v jazyku Go, pretože príkazy a vrstva pre správcov kontajnerov sú dostupné ako balíky.

## Kto za ním stojí

Do Distroboxu za roky prispelo viac než 200 ľudí a počas prepisovania pribudlo 18 nových prispievateľov. Poznámky k vydaniu ďakujú za prácu na verzii v Go trom účtom z GitHubu: dottorblaster, fabriziosestito a balanza.

Merania rýchlosti neuvádzajú poznámky k vydaniu ani Phoronix. Nie je teda známe, či verzia v Go spúšťa kontajnery rýchlejšie než skripty.

## Čo to znamená pre vašu firmu

Tímy používajú podobné nástroje na to, aby mali všetci vývojári rovnaké prostredie, aj keď im na počítačoch bežia rôzne systémy. Jeden program s automatickými testami sa udržiava ľahšie než zbierka skriptov a sľúbená kompatibilita znižuje náklady na prechod.

Novú verziu aj tak najprv vyskúšajte na jednom počítači. Spustite svoje manifesty a skripty, overte kontajnery s prístupom ku grafickej karte a až potom preveďte ostatné. Ak máte nejaké dáta iba vnútri kontajnera, pred prevodom si ich zálohujte.

Zdroje: [Poznámky k vydaniu Distrobox 2.0.0](https://github.com/89luca89/distrobox/releases/tag/2.0.0), [Phoronix](https://www.phoronix.com/news/Distrobox-2.0-Released)
