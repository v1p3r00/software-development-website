---
title: "Torvalds pár dní pred Linuxom 7.4 opravuje nové pomocné funkcie proti Spectre, viní kompilátory"
description: "Chyba, ktorú našiel Alexei Starovoitov z Mety, viedla Linusa Torvaldsa k pridaniu explicitnej inštrukcie xor do nových funkcií jadra. Oprava má asi deväť riadkov."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, bezpečnosť, jadro]
date: 2026-12-21 07:12
image: /articles/torvalds-speculation-helpers-compilers/share-sk.jpg
---

Linus Torvalds na poslednú chvíľu upravil nové pomocné funkcie jadra Linuxu na kontrolu špekulatívneho vykonávania, krátko pred plánovaným vydaním Linuxu 7.4, informoval v sobotu 19. decembra web Phoronix. Funkcie, ktoré Torvalds sám pridal o týždeň skôr, sa ukázali ako menej odolné, než mali byť. V commite ukazuje na „nekompetentné kompilátory“, ktoré robia „naozaj hlúpe veci“.

Pomocné funkcie majú zabrániť tomu, aby procesor špekulatívne vykonával kód v nesprávnej vetve s hodnotami, ktoré môže ovplyvniť útočník. Ide o triedu problémov známu ako Spectre variant 1. Torvalds ich zaviedol začiatkom decembra, aby vývojári jadra mohli jednoduchšie písať kód odolný proti takejto špekulácii. Iné médiá vtedy uvádzali, že jedným z dôvodov bol prúd automatizovaných hlásení chýb o možných vzoroch Spectre, ktoré generovali jazykové modely.

## Čo sa pokazilo

Chybu našiel Alexei Starovoitov z Mety, jeden z hlavných vývojárov subsystému BPF v jadre. Podľa Phoronixu mohlo odovzdanie hodnoty NULL jednej z funkcií viesť k špekulatívnej nule. Zjednodušene, keď kompilátor už pri preklade vidí, že vstup je nula, môže kód optimalizovať tak, že zmizne dátová závislosť, na ktorej funkcia stojí, a ochrana proti špekulácii sa stratí.

Torvaldsova oprava to vynucuje. Ak kompilátor pri preklade vie, že vstup je nula, funkcia teraz vloží explicitnú inštrukciu xor, takže hardvér stále vidí závislosť, ktorá špekuláciu blokuje. Torvalds v popise commitu uvádza, že zmena pridáva asi deväť riadkov kódu a citeľne nezhoršuje generovaný kód. V jednom zostavení s clangom dokonca v súbore `net/socket.c` ubudlo jedno odkladanie registra do pamäte.

Dodáva tiež, že arm64 by túto opravu potrebovať nemal. Napriek tomu kritizuje clang, že zle spracúva inline assembler s viacerými vstupmi, a to aj pri použití obmedzenia `rZ`.

## Druhá oprava a vydanie

Phoronix neskôr článok aktualizoval: Torvalds zlúčil ďalšiu záplatu, ktorá opravuje ďalší problém v tom istom kóde. Obe zmeny prišli v posledných dňoch cyklu 7.4, keď Torvalds zvyčajne prijíma iba malé a jasne potrebné opravy. Linux 7.4 sa očakával v nedeľu 20. decembra, ak sa na poslednú chvíľu neobjavia problémy.

Prípad pripomína, aká krehká môže byť ochrana proti Spectre. Kód, ktorý v jazyku C vyzerá bezpečne, môže ochranu stratiť, keď optimalizujúci kompilátor usúdi, že hodnotu pozná, a takéto chyby sa ťažko hľadajú bez čítania vygenerovaného strojového kódu.

## Čo to znamená pre vašu firmu

- Ochrana jadra proti Spectre v1 sa týka serverov, cloudových hostiteľov aj desktopov. Plánujte prechod na zostavenia Linuxu 7.4, ktoré obsahujú obe neskoré opravy, nie na skorý kandidát na vydanie.
- Tímy, ktoré udržiavajú vlastné záplaty jadra alebo moduly mimo stromu, by si mali pozrieť nové pomocné funkcie, pretože sa pravdepodobne stanú bežným spôsobom písania kódu odolného proti špekulácii.
- Bezpečnostné kontroly založené iba na čítaní zdrojového kódu môžu prehliadnuť problémy spôsobené kompilátorom. Pri citlivom kóde kontrolujte aj vygenerovaný assembler.

Zdroj: [Phoronix](https://www.phoronix.com/news/Torvalds-Fixes-Speculative-Help), [Phoronix o pôvodných funkciách](https://www.phoronix.com/news/Linux-ternary-nospec), [Torvaldsov commit na git.kernel.org](https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/commit/?id=a7074f67f842e58e67310f62c9c6cf7f575798ec)
