---
title: "Ubuntu 26.10 dostáva skorú podporu notebookov so Snapdragon X2"
description: "Canonical vydal predbežné ISO napríklad pre Lenovo Yoga Slim 7 (11. generácia)."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, distribúcie, notebooky]
date: 2026-09-30 23:45
---

Canonical vydal testovaciu zostavu Ubuntu 26.10 s ranou podporou notebookov s novými čipmi Qualcomm Snapdragon X2. Ukážka s názvom Ubuntu 26.10 Snapdragon Concept vychádza z bety Ubuntu 26.10. Ohlasuje ju príspevok Tobiasa Heidera z Canonicalu na [fóre Ubuntu Discourse](https://discourse.ubuntu.com/t/ubuntu-concept-26-10-snapdragon-edition/88518) a OMG! Ubuntu o nej informoval 30. septembra 2026.

## Ktoré notebooky

Obraz podporuje tieto notebooky so Snapdragon X2:

- Lenovo Yoga Slim 7 (11. generácia)
- HP EliteBook X G2q
- ASUS Zenbook A14 a A16

Pridáva aj podporu ďalších zariadení prvej generácie Snapdragon X: Lenovo IdeaPad Slim 3, HONOR MagicBook Art 14 a mini PC Lenovo Ideacentre Mini 01q8x10.

## Prečo sú notebooky s Arm pre Linux náročné

Notebooky s Arm sa nespúšťajú a nepopisujú svoj hardvér tak ako bežné počítače x86. Každý model potrebuje vlastný popis zariadenia a ovládače v jadre a niektoré komponenty závisia od firmvéru, ktorý sa dodáva len s Windowsom. Ubuntu 26.10 používa Linux 7.3 namiesto verzie 7.0 v Ubuntu 26.04 LTS a podľa OMG! Ubuntu podpora Snapdragon X Elite v hlavnej vetve jadra v posledných vydaniach dozrela. Niektoré funkcie stále vyžadujú firmvér vytiahnutý z existujúcej inštalácie Windowsu nástrojom `qcom-firmware-extract`.

## Rátajte s nedostatkami

Cieľom ukážky je nájsť chyby včas a získať spätnú väzbu. Podľa Heidera sa väčšina práce dostane do finálneho vydania. OMG! Ubuntu hovorí priamo: bezchybný zážitok nečakajte. Obrazy Concept sú experimentálne, nevychádzajú podľa pevného harmonogramu, sú menej testované ako iné obrazy a oficiálne podporované nie sú. Chyby treba hlásiť na Launchpade v projekte `ubuntu-concept` spolu s modelom notebooku.

## Harmonogram

Finálne Ubuntu 26.10 malo vyjsť 15. októbra 2026. Canonical s Qualcommom pracuje na certifikovanom obraze pre Snapdragon X2 plánovanom na rok 2027, ako oznámil [blog Canonicalu](https://canonical.com/blog/ubuntu-coming-soon-to-qualcomm-snapdragon-x2-series-platforms).

## Prečo je to dôležité

Notebooky so Snapdragonom ponúkajú dlhú výdrž batérie a Windows on Arm sa rýchlo zlepšil. Pre Linux rozhoduje širšia a skoršia podpora hardvéru o tom, či sa tieto stroje stanú skutočnou možnosťou. Certifikovaný obraz od veľkej distribúcie pripravený spolu s výrobcom čipov by výrazne uľahčil odporúčanie notebookov s Arm používateľom Linuxu.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/ubuntu-2610-snapdragon-x2), 30. septembra 2026
