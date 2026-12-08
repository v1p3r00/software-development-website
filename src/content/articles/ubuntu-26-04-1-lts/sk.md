---
title: "Vyšlo Ubuntu 26.04.1 LTS"
description: "Prvé opravné vydanie prináša aktualizovaný inštalátor s opravami vrátane chyby s PIN pri šifrovaní disku."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, distribúcie]
date: 2026-08-28 02:45
---

Canonical vydal Ubuntu 26.04.1 LTS, prvé bodové vydanie verzie s dlhodobou podporou, ktorá vyšla v apríli. Neprináša nové funkcie, ale do nových inštalačných obrazov zhŕňa štyri mesiace opráv chýb, bezpečnostných záplat a aktualizácií balíkov. Server OMG! Ubuntu o vydaní informoval 28. augusta 2026.

## Čo je bodové vydanie

Ubuntu 26.04 LTS vyšlo 23. apríla 2026 s Linuxom 7.0. Bodové vydania ako 26.04.1 nemenia verziu. Sú to nové obrazy ISO, ktoré už obsahujú aktualizácie vydané od uvedenia, takže po čistej inštalácii treba menej sťahovať. Kto už používa 26.04, nemusí preinštalovať. Po bežných aktualizáciách ukáže stránka O systéme v Nastaveniach novú verziu.

Tentoraz nie je k dispozícii nový balík podpory hardvéru. Ubuntu 26.04.2, ktoré má prísť budúci rok, prinesie novšie jadro a grafické ovládače z Ubuntu 26.10.

## Významná oprava

Jedna zmena sa týka šifrovania disku s podporou bezpečnostného čipu TPM. Používatelia teraz môžu vypnúť povinný PIN na hardvéri, kde sa firmvér nedá overiť. Dokumentácia Ubuntu upozorňuje, že to znižuje ochranu pred manipuláciou s firmvérom, takže ide o kompromis medzi pohodlím a bezpečnosťou.

## Obrazy a varianty

Vydanie obsahuje aktualizované obrazy pre desktop, server a cloud, pre hardvér Raspberry Pi, Arm64 a RISC-V a pre všetky oficiálne varianty ako Kubuntu a Xubuntu, ktoré vyšli s aprílovým vydaním. Obrazy sú dostupné na releases.ubuntu.com a na serveri cdimage.

## Aktualizácie z 24.04

Tradične sa s prvým bodovým vydaním začína ponúkať aktualizácia z predchádzajúceho LTS. Tentoraz boli priame aktualizácie z 24.04 LTS na 26.04 odložené. Podľa Olivera Reicheho z Canonicalu bol čas navyše potrebný na riešenie regresií v novej verzii rust-coreutils, prepisu základných nástrojov príkazového riadka do Rustu, ktorý 26.04 používa. Aktualizácie sa očakávali začiatkom septembra s ponukou v grafickom nástroji na aktualizácie.

Používatelia Ubuntu 24.04 LTS sa nemusia ponáhľať. Toto vydanie dostáva štandardné aktualizácie do roku 2029 a cez Ubuntu Pro ďalších päť rokov kritické opravy.

## Prečo je to dôležité

Mnohé firmy a opatrní používatelia čakajú s prechodom na nové LTS na prvé bodové vydanie, pretože zhŕňa opravy nájdené po uvedení. Ubuntu 26.04.1 je týmto bodom pre LTS z roku 2026, hoci cesta aktualizácie z 24.04 potrebovala ešte trochu času.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/ubuntu-26041-lts-point-release-download), 28. augusta 2026
