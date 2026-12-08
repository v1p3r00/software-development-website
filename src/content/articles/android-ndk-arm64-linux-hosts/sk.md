---
title: "Android NDK r31 pobeží aj na ARM64 Linuxe"
description: "Na preklad natívneho kódu pre Android už nebude treba x86_64 počítač."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, vývoj, mobil]
date: 2026-12-06 15:45
---

Android NDK od Googlu, sada nástrojov na zostavovanie natívneho kódu C a C++ pre aplikácie Android, po prvý raz pobeží na počítačoch s ARM64 Linuxom. NDK r31 Beta 1 (verzia 31.0.16996043) je dostupná pre Windows, macOS, x86_64 Linux a teraz aj ARM64 Linux, napísal Phoronix 6. decembra. Doteraz bol na zostavenie natívneho kódu pre Android na Linuxe potrebný počítač x86_64.

## Dlho žiadaná funkcia

Vývojári pracujúci na serveroch ARM64, napríklad AWS Graviton, a na počítačoch Apple Silicon s Linuxom o to žiadali roky. V roku 2022 Google uviedol, že to neplánuje. Nový balík obsahuje nástroje na kompiláciu, sysrooty a ďalšie nástroje, ktoré bežia natívne na ARM64 Linuxe. Aby to bolo možné, Google z NDK odstránil shaderc a yasm.

Počas bety sa ARM64 Linux považuje za skorú alfu. Oficiálnym sa stane so stabilnou verziou r31. Inžinier Googlu Sharjeel Khan požiadal vývojárov, aby problémy hlásili ako nové issues na GitHube a ako hostiteľský systém vybrali "Linux (arm64)". Podľa Computing.net prví testeri už nahlásili chýbajúce knižnice, zvyšné komponenty x86_64 a problémy na jadrách so 16 KB stránkami pamäte. Balík pre ARM64 má asi 687 MB, pre x86_64 Linux 791 MB.

## Bezpečnejšie predvolené nastavenia

R31 sprísňuje aj bezpečnosť. ndk-build a súbor toolchainu pre CMake teraz predvolene používajú FORTIFY_SOURCE=3 namiesto 2, čo pridáva viac kontrol proti pretečeniu bufferov. Vlastné runtime knižnice toolchainu sa zostavujú s rovnakou úrovňou a s ochranou zásobníka. Pointer Authentication a Branch Target Identification, dve hardvérové funkcie ARM, ktoré sťažujú útoky založené na opätovnom použití kódu, sú pre ciele Android predvolene zapnuté.

## Ďalšie zmeny

Toolchain prechádza na LLVM clang-r614150. Podpora Androidu 5 Lollipop (úrovne API 21 a 22) skončila, takže novým minimom je Android 6 Marshmallow. Staré knižnice cpufeatures a ndk_helper zmizli a Google namiesto nich odporúča cpu_features. Opravila sa chyba linkovania so std::jthread a modulmi C++20.

Aktuálnou stabilnou verziou zostáva NDK r30, vydaná 8. septembra. Google tiež oznámil, že r32 bude na všetkých linuxových hostiteľoch vyžadovať glibc 2.27. Beta je dostupná na [stránke vydaní NDK na GitHube](https://github.com/android/ndk/releases).

Písal o tom aj [Computing.net](https://computing.net/android-ndk-r31-beta-tightens-security-defaults-as-linux-arm64-hosts-arrive/).

Zdroj: [Phoronix](https://www.phoronix.com/news/Android-NDK-ARM64-Linux-Host), 6. decembra 2026
