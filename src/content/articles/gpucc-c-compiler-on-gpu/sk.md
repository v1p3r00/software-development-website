---
title: "Experimentálny kompilátor preloží jadro Linuxu na RTX 3090 za 0,57 sekundy"
description: "gpucc robí takmer celú prácu kompilátora jazyka C na grafickej karte. Jadro sa vo virtuálnom počítači spustí, kód je však pomalší než z GCC."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Klaster výpočtových uzlov s GPU prepojených káblami"
coverCredit: "Foto: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-správy, programming, linux, nvidia]
date: 2026-12-29 07:27
image: /articles/gpucc-c-compiler-on-gpu/share-sk.jpg
---

Experimentálny kompilátor jazyka C s názvom gpucc preloží 1,46 milióna riadkov jadra Linuxu za 0,57 sekundy na karte GeForce RTX 3090. O projekte s otvoreným kódom informoval 28. decembra Wccftech. Na GitHube ho zverejňuje účet kklemon a napísaný je v CUDA, programovacom systéme Nvidie pre grafické karty.

Kompilátor prekladá zdrojový kód na inštrukcie pre procesor. Zvyčajne to robí hlavný procesor počítača. Pri gpucc takmer všetko zvládne grafická karta, od načítania textu až po hotové objektové súbory pre x86-64.

## Merania

Projekt porovnáva gpucc s GCC, bežným kompilátorom pre Linux, na 31 virtuálnych jadrách serverového procesora AMD EPYC 7H12:

- SQLite 3.47: 62,8 milisekundy oproti 3,84 sekundy, teda 61-krát rýchlejšie
- FFmpeg 7.1: 215 milisekúnd oproti 7,49 sekundy, 35-krát rýchlejšie
- Linux 6.12.6 pre jeden procesor: 246 milisekúnd oproti 11,55 sekundy, 47-krát rýchlejšie
- Linux 6.12.6 pre viac procesorov: 567 milisekúnd oproti 27,60 sekundy, 49-krát rýchlejšie

Posledný test zahŕňal 1 648 súborov. Hotové jadro sa spustilo v QEMU, programe, ktorý simuluje počítač. Pri SQLite sa výsledky databázových dopytov presne zhodovali.

## Prečo porovnanie nie je rovnocenné

V testoch jadra bežal GCC s nastavením `-O2`. Kompilátor pri ňom venuje čas navyše tomu, aby bol výsledný program rýchlejší. gpucc takúto prácu nerobí. Podľa stránky projektu je jeho kód pri náročných výpočtoch približne 2- až 7-krát pomalší než výstup GCC s `-O2` a bližšie má k neoptimalizovanému `-O0`.

Časy zároveň predpokladajú, že gpucc už beží na pozadí. Pri studenom štarte trvá väčšie jadro asi 1,10 sekundy, čo je stále veľmi rýchle.

Všetky čísla pochádzajú od autorskej strany. Nezávislé merania sme nenašli.

## Čo zostáva na procesore

Približne 92 % funkcií jadra preloží celých grafická karta. Zvyšok obsahuje zložitý kód v assembleri a spracuje ho hlavný procesor. Ten robí aj linkovanie, teda spojenie častí do jedného programu.

Stránka projektu označuje gpucc za experimentálny a veľmi raný a upozorňuje, že v ostrej prevádzke nenahrádza GCC ani Clang. Podpora jazyka C nie je úplná, chýbajú ladiace informácie a chybové hlásenia sú strohé. Funguje len s kartami Nvidia.

## Prečo je to zaujímavé

Kompilácia sa dlho považovala za úlohu nevhodnú pre grafické karty. Tie vynikajú v tom, že robia to isté tisíckrát súbežne, kým kompilátor musí prijímať veľa malých, navzájom závislých rozhodnutí. Projekt ukazuje, že veľká časť práce sa rozdeliť dá.

V pláne je linkovanie na grafickej karte, lepšia optimalizácia a možná podpora kariet AMD. Termíny chýbajú.

## Čo to znamená pre vašu firmu

Vo vašich projektoch sa zatiaľ nič nemení. Ak tím stráca čas čakaním na zostavenie, skúste najprv overené kroky: vyrovnávaciu pamäť kompilátora, napríklad ccache, zostavovanie len zmenených častí alebo rýchlejší server. Skôr než miniete peniaze na hardvér, zmerajte, koľko trvá bežné zostavenie.

Kód je zadarmo pod licenciou MIT, takže si ho môžete vyskúšať na testovacom počítači s Linuxom a kartou Nvidia.

Zdroje: [Wccftech](https://wccftech.com/nvidias-rtx-3090-compiles-1-46-million-lines-of-linux-kernel-code-in-just-0-57-seconds-nearly-49x-faster-than-amds-epyc-cpu/), [gpucc na GitHube](https://github.com/kklemon/gpucc)
