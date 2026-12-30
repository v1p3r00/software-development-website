---
title: "Linux sa na čipe Apple M6 približuje k macOS, ukazujú prvé merania Aurora Silicon"
description: "Phoronix testoval oba systémy na rovnakom Macu mini. V grafike hry SuperTuxKart vyhral Linux, v Blenderi, AI a celkovom priemere viedol macOS."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Stolový počítač Apple Mac mini"
coverCredit: "Foto: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-správy, linux, hardware]
date: 2026-12-30 07:12
image: /articles/apple-m6-linux-vs-macos/share-sk.jpg
---

Linux je na čipe Apple M6 rýchlosťou už blízko k macOS. Vyplýva to z testov, ktoré Phoronix zverejnil 28. decembra 2026. Web spustil oba systémy na tom istom Macu mini. V celkovom priemere bol rýchlejší macOS, časť testov však vyhral Linux, hoci jeho podpora pre M6 je len prvou betou.

Na strane Linuxu bol Aurora Silicon, projekt, ktorý prináša Linux na Macy s čipmi M1 až M6. O jeho beta verzii sme písali 24. decembra.

## Testovací počítač

Mac mini mal 12-jadrový čip M6, 16 GB pamäte a 256 GB úložisko. Bežal na ňom macOS 27.3.1 a potom vydanie Aurora Silicon založené na Fedore 45, s jadrom Linux 7.3 a prostredím KDE Plasma.

Phoronix uvádza výsledky v grafoch. Preto píšeme, ktorý systém bol vpredu, bez presných hodnôt.

## Kde bol rýchlejší Linux

- **Grafika.** V pretekárskej hre SuperTuxKart vyhral Linux všetkých 12 grafov, od Full HD po 4K. Na autora zapôsobilo, ako dobre hra bežala.
- **Skriptovacie jazyky.** Test PyBench pre Python aj PHPBench pre PHP zvládol Linux rýchlejšie.
- **Časť spracovania dát.** V teste simdjson, ktorý číta súbory JSON, viedol Linux v dvoch zo šiestich meraní.

## Kde bol rýchlejší macOS

- **3D rendering.** Blender bol na macOS rýchlejší vo všetkých piatich scénach, počítal pritom iba procesor.
- **Video a zvuk.** macOS viedol pri kódovaní videa x265 a zvuku WavPack.
- **Lokálna AI.** V záverečnej sérii testov jazykových modelov bol macOS s rozhraním Apple Metal prvý v každom grafe. Rýchlosť tvorby textu však Phoronix aj tak označuje za konkurencieschopnú. Pri niektorých modeloch vypísal macOS skôr aj prvé slovo.
- **Ostatné úlohy.** macOS bol rýchlejší v šachovom programe Stockfish, pri bežných príkazoch Git a vo finančnom teste QuantLib.

Časť rozdielu nemusí pochádzať zo samotných systémov. Pri teste QuantLib autor upozorňuje, že macOS používa kompilátor LLVM/Clang od Apple a Linux GCC 16, takže programy vznikli rôznymi nástrojmi.

## Spotreba a drobné chyby

Na Macu mini fungovala aj správa napájania. Celý počítač odoberal v špičke najviac 54 wattov a v nečinnosti klesol na 6 wattov. Autor spomína ako problém pomalé niektoré efekty okien v prostredí KDE, hry a 3D programy však bežali dobre.

Výsledok označuje článok za pôsobivý, pretože pred touto betou Linux na M6 nikdy nebežal.

## Čo bude ďalej

Phoronix chystá samostatné porovnanie M6 s Linuxom proti procesorom AMD Ryzen a Intel Core Ultra. Chce tiež sledovať, ako sa výsledky v roku 2027 zmenia s ďalšou optimalizáciou Aurora Silicon.

## Čo to znamená pre vás

Hlavným dôvodom, prečo sa Linuxu na novom Macu zatiaľ vyhnúť, už nie je rýchlosť, ale nezrelosť systému. Beta môže mať chyby aj v oblastiach, ktoré test rýchlosti nemeria, napríklad v režime spánku alebo pri príslušenstve.

- Na Macu, ktorý potrebujete na prácu, si nechajte macOS.
- Ak chcete Linux vyskúšať na náhradnom počítači, zálohujte si dáta a v zozname projektu si overte, čo podporuje váš presný model.
- Ak najmä kódujete video, používate Blender alebo lokálnu AI, v týchto testoch bol rýchlejší macOS.

Zdroj: [Phoronix](https://www.phoronix.com/review/apple-m6-macos-linux)
