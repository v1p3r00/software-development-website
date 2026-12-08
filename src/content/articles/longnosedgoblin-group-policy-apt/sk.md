---
title: "ESET odhalil skupinu napojenú na Čínu, ktorá šíri malvér cez Group Policy"
description: "LongNosedGoblin útočil na vlády v juhovýchodnej Ázii a Japonsku."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, APT, Windows]
date: 2025-12-18 12:15
---

ESET opísal doteraz neznámu špionážnu skupinu napojenú na Čínu, ktorú nazýva LongNosedGoblin. Help Net Security o výskume informoval 18. decembra 2025. Skupina útočí na vládne inštitúcie v juhovýchodnej Ázii a Japonsku a na šírenie malvéru v sieťach využíva skupinovú politiku Windows.

## Objav

ESET skupinu prvýkrát zachytil v roku 2024 pri vyšetrovaní podozrivej aktivity v sieti vládnej organizácie v juhovýchodnej Ázii. Analýza ju spojila s operáciami siahajúcimi najmenej do septembra 2023 a v septembri 2025 ESET zaznamenal novú aktivitu v tom istom regióne. Na výskume pracovali Anton Cherepanov a Peter Strýček z ESET.

## Šírenie cez skupinovú politiku

Skupinová politika (Group Policy) je funkcia Windows, ktorou správcovia cez Active Directory spravujú nastavenia mnohých počítačov naraz. LongNosedGoblin ju zneužíva na rozoslanie škodlivých súčastí na ďalšie počítače v doméne. Šíri sa tak bez opakovaného zneužívania zraniteľností a splýva s bežnou administratívnou prevádzkou.

## Cloud ako riadiaci kanál

Malvér prijíma príkazy a vymieňa dáta cez cloudové služby, ESET pozoroval Microsoft OneDrive a Google Drive. Variant backdooru NosyDoor nasadený proti organizácii v krajine EÚ používal ako riadiaci server Yandex Disk.

## Sada nástrojov

- NosyHistorian zbiera históriu prehliadania z Chrome, Edge a Firefoxu
- NosyDoor zbiera údaje o počítači, kradne alebo maže súbory a spúšťa príkazy
- NosyStealer kradne dáta z prehliadačov
- NosyDownloader načítava škodlivý kód priamo do pamäte
- NosyLogger je keylogger, upravená verzia open-source projektu DuckSharp
- Reverzný SOCKS5 proxy a nástroj, ktorý v jednom prípade spustil nahrávanie zvuku a obrazu

Anton Cherepanov z ESET hovorí, že použitie tohto variantu NosyDoor naznačuje, že malvér môže zdieľať viacero skupín napojených na Čínu.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2025/12/18/eset-china-aligned-apt-group-policy/), 18. decembra 2025
