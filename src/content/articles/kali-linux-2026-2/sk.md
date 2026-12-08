---
title: "Kali Linux 2026.2 štartuje rýchlejšie vo virtuálnych strojoch"
description: "Vynechanie rozsiahleho grafického firmvéru skrátilo začiatok štartu."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Kamery CCTV na okraji strechy"
coverCredit: "Foto: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-správy, bezpečnosť, linux, distribúcie]
date: 2026-06-30 11:45
---

Tím Kali Linux vydal verziu 2026.2, druhú tohtoročnú aktualizáciu distribúcie na báze Debianu, ktorá slúži na penetračné testovanie a bezpečnostný výskum. Help Net Security 30. júna 2026 informoval, že vydanie prináša rýchlejšie spúšťanie virtuálnych strojov, novšie desktopové prostredia, deväť nových nástrojov a vylepšenia mobilnej platformy NetHunter.

## Rýchlejšie virtuálne stroje

Najpraktickejšia zmena sa týka obrazov virtuálnych strojov. Kali z nich odstránil grafický firmvér, ktorý virtuálne stroje nepotrebujú. Tým sa veľkosť počiatočného RAM disku, malého systému načítaného pri štarte, zmenšila z približne 200 MB na 60 MB. Podľa poznámok k vydaniu klesol čas spustenia v QEMU zhruba na tretinu. Mnohí spúšťajú Kali vo virtuálnom stroji, nie priamo na hardvéri, takže to ovplyvní veľkú časť používateľov.

## Jadro a desktopy

Kali 2026.2 obsahuje jadro Linux 6.19. Jadro 7.0 je dostupné vo vetve kali-experimental, no zatiaľ nie je predvolené, pretože nebolo kompatibilné s ovládačmi NVIDIA DKMS v Debiane.

Edície s GNOME a KDE Plasma sa aktualizovali na GNOME 50 a KDE Plasma 6.6. Predvoleným desktopom zostáva Xfce.

## Nové nástroje

Do sieťových repozitárov pribudlo deväť nástrojov. Help Net Security niektoré z nich vymenoval:

- arsenal-ng, rýchly prehľad a spúšťač príkazov na penetračné testy.
- legba, rýchly nástroj na lámanie prihlasovacích údajov pre viacero protokolov.
- oletools na analýzu súborov Microsoft Office so škodlivými makrami.
- shell-gpt, rozhranie príkazového riadka pre veľké jazykové modely.
- tailscale, klient sieťovej VPN.

Vracia sa aj grafické rozhranie nástroja Hydra na lámanie hesiel, hydra-gtk.

## NetHunter

Kali NetHunter, mobilná platforma na penetračné testovanie pre Android, sa spúšťa rýchlejšie a dostáva kartu EvilTwin na vytvorenie falošného prístupového bodu Wi-Fi, čo je bežná technika pri testoch bezdrôtovej bezpečnosti. Podpora vkladania paketov pre ovládač Wi-Fi qcacld-3.0 od Qualcommu začína pri OnePlus 7, POCO X3 Pro a Xiaomi Mi A3.

## Ďalšie zmeny

- APT prechádza na novší formát deb822 so zdrojmi v /etc/apt/sources.list.d/kali.sources. Existujúce systémy si zatiaľ ponechajú starý súbor.
- Po aktualizácii polkitd a xrdp je potrebný reštart.
- Pomocné skripty služieb sa teraz správajú v rámci balíkov rovnako.
- Kali otvoril prvé zrkadlo v Afrike, v Juhoafrickej republike.

## Ako ho získať

Nové obrazy sú k dispozícii na webe Kali. Existujúce inštalácie sa dajú aktualizovať bežnými príkazmi apt update a full-upgrade. Ako pri každom vydaní Kali, nástroje sú určené na povolené bezpečnostné testovanie systémov, ktoré používateľ vlastní alebo na ktorých testovanie má povolenie.

Písali o tom aj [Linuxiac](https://linuxiac.com/kali-linux-2026-2-released-with-gnome-50-kde-plasma-6-6-kernel-6-19/).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/06/30/kali-linux-2026-2-release/), 30. júna 2026
