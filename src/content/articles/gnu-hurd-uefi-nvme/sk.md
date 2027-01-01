---
title: "GNU Hurd už štartuje cez UEFI a získava prvú podporu diskov NVMe"
description: "Správa GNU Hurd za posledný štvrťrok 2026 prináša štart cez UEFI, prvú podporu NVMe a opravu siete, ktorá na jednom stroji zrýchlila sťahovanie stonásobne."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, open-source]
date: 2027-01-01 07:25
image: /articles/gnu-hurd-uefi-nvme/share-sk.jpg
---

GNU Hurd, vlastné jadro operačného systému projektu GNU, už dokáže štartovať cez UEFI a má prvú podporu SSD diskov NVMe. Vyplýva to zo správy projektu za štvrtý štvrťrok 2026, o ktorej 30. decembra 2026 informoval Phoronix.

Obe funkcie sú na počítačoch dávno bežné. Phoronix pripomína, že Linux získal podporu UEFI na 64-bitových PC vo verzii 2.6.25 v roku 2008 a vlastný ovládač NVMe vo verzii 3.3 v roku 2012.

## Štart na novších počítačoch

UEFI je firmvér, ktorý spúšťa moderný počítač a nahradil starší BIOS. Opravy, ktorých autorom je Mike Kelly, sú už začlenené a Hurd sa takto podarilo spustiť aj na skutočnom hardvéri. Z rovnakej dielne pochádza počiatočná podpora framebuffera, teda zobrazovania na monitore.

Projekt je opatrný. Podľa správy by riešenie malo fungovať v QEMU, na skutočnom hardvéri však iba pri veľkom šťastí. Ďalší vývojár Hurdu už štartuje fyzický počítač s UEFI aj diskom NVMe.

## NVMe vďaka kódu z NetBSD

NVMe je protokol, ktorým rýchle SSD disky komunikujú cez PCI Express. Podporu pridal Gianluca Cannata pomocou technológie rump a na tejto oblasti pracuje aj Kelly. Rump umožňuje spúšťať ovládače z NetBSD ako bežné programy mimo jadra.

K návrhu Hurdu sa to hodí. Hurd stojí na malom mikrojadre GNU Mach a súborové systémy či sieť obsluhujú samostatné programy. Vďaka hotovým ovládačom nemusí malý tím písať vlastné. Práca na NVMe stále pokračuje.

## Sieť brzdila jediná chyba v počítaní

Najvýraznejší údaj v správe sa týka siete. Michael Beecher objavil chybu o jednotku v komponente rumpnet, ktorý spúšťa sieťové ovládače. Na počítači so sieťovým čipom Intel 82579LM klesalo sťahovanie cez HTTPS až na 12 kB/s. Po oprave dosiahlo 1,2 MB/s.

Z rýchlejšieho servera dosiahol ten istý stroj 9 MB/s a pri štyroch súbežných sťahovaniach 30 MB/s. Iná verzia opravy je už v Debian GNU/Hurd a projekt ju odporúča prevziať aj ďalším distribúciám. Pribudla aj podpora ďalších ethernetových čipov Atheros a Realtek.

## Zvuk a ARM

- **Zvuk:** jednému z používateľov sa podarilo prehrať zvuk na ThinkPade T400 s verziou Hurdu od Guix. Podpora existuje dlhšie, je však slabo integrovaná a pozná málo zariadení.
- **ARM:** Luís Vitório Cargnini posiela opravu, s ktorou GNU Mach štartuje na skutočnom 64-bitovom hardvéri ARM. Phoronix uvádza Raspberry Pi 5. Ide o návrh na pripomienkovanie, ktorý zatiaľ nie je začlenený.

## Čo to znamená pre vás

Hurd zostáva systémom pre vývojárov a zvedavých používateľov. Vývoj sa začal v roku 1990, no úlohu, ktorú mal v systéme GNU plniť, čoskoro prevzal Linux. Podpora hardvéru je podľa Phoronixu celkovo stále slabá.

Najjednoduchšie ho vyskúšate cez hotový obraz pre QEMU, na ktorý odkazuje stránka projektu. Vo virtuálnom stroji vás nebudú trápiť chýbajúce ovládače a vaše dáta zostanú v bezpečí. Na počítač, ktorý potrebujete na prácu, ho neinštalujte.

Zdroj: [GNU Hurd](https://www.gnu.org/software/hurd/news/2026-q4.html), [Phoronix](https://www.phoronix.com/news/GNU-Hurd-NVMe-SSD-UEFI)
