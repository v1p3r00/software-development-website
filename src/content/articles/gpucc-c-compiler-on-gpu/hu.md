---
title: "0,57 másodperc alatt fordít le egy Linux-kernelt egy kísérleti fordító RTX 3090-en"
description: "A gpucc a C-fordító szinte teljes munkáját a videokártyán végzi. A kernel virtuális gépben elindul, a kapott kód viszont lassabb, mint a GCC-é."
cover: "/images/library/lib-ai-gpu-2/cover.webp"
coverAlt: "Kábelekkel összekötött GPU-s számítási csomópontok"
coverCredit: "Fotó: ChrisDag / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Tesla_NVIDIA_GPU_cluster_(3707257190).jpg"
tags: [it-hírek, programming, linux, nvidia]
date: 2026-12-29 07:27
image: /articles/gpucc-c-compiler-on-gpu/share-hu.jpg
---

A gpucc nevű kísérleti C-fordító 0,57 másodperc alatt alakít gépi kóddá 1,46 millió sornyi Linux-kernelt egy GeForce RTX 3090-en. A nyílt forráskódú projektről a Wccftech írt december 28-án. A szerző a GitHubon kklemon néven szerepel, és CUDA-ban, az Nvidia videokártyákhoz készült programozási rendszerében írta a programot.

A fordító a forráskódot a processzor által végrehajtható utasításokká alakítja. Ez általában a központi processzoron történik. A gpucc-nál a szöveg beolvasásától a kész x86-64-es objektumfájlokig szinte mindent a videokártya végez.

## A mérések

A szerző a Linuxon megszokott GCC-vel hasonlította össze a gpucc-t, egy AMD EPYC 7H12 szerverprocesszor 31 virtuális magján:

- SQLite 3.47: 62,8 ezredmásodperc 3,84 másodperc helyett, 61-szeres gyorsulás
- FFmpeg 7.1: 215 ezredmásodperc 7,49 másodperc helyett, 35-szörös
- Linux 6.12.6 egy processzorra: 246 ezredmásodperc 11,55 másodperc helyett, 47-szeres
- Linux 6.12.6 több processzorra: 567 ezredmásodperc 27,60 másodperc helyett, 49-szeres

Az utolsó teszt 1648 fájlból állt. Az elkészült kernel elindult a QEMU-ban, amely számítógépet szimulál. Az SQLite lekérdezései pontosan ugyanazt az eredményt adták.

## Miért nem egyforma a két oldal

A kerneles tesztekben a GCC az `-O2` beállítással futott. Ilyenkor a fordító külön időt tölt azzal, hogy gyorsabb legyen a kész program. A gpucc ezt nem végzi el. A projekt oldala szerint nagy számításigényű feladatoknál a kódja nagyjából 2-7-szer lassabb a GCC `-O2` kódjánál, és inkább az optimalizálatlan `-O0` szintjén áll.

Az idők azt is feltételezik, hogy a gpucc már fut a háttérben. Hidegindításból a nagyobb kernel körülbelül 1,10 másodperc, ami még mindig nagyon gyors.

Minden adat a szerzőtől származik, független mérést nem találtunk.

## Mi marad a processzoron

A kernel függvényeinek nagyjából 92%-át teljesen a videokártya fordítja le. A többiben bonyolult assembly kód van, ezeket a processzor kezeli. A linkelés is ott fut, vagyis az a lépés, amely egyetlen programmá fűzi össze a darabokat.

A projekt oldala szerint a gpucc kísérleti, nagyon korai állapotú program, amely éles munkában nem váltja ki a GCC-t vagy a Clangot. A C nyelv támogatása hiányos, nincs hibakeresési információ, a hibaüzenetek szűkszavúak. Csak Nvidia-kártyával működik.

## Miért érdekes

A fordítást sokáig nem tartották videokártyára való feladatnak. A kártya abban jó, hogy ugyanazt több ezerszer végzi el párhuzamosan, a fordítónak viszont sok apró, egymásra épülő döntést kell hoznia. A projekt azt mutatja, hogy a munka nagy része mégis szétosztható.

A tervek között szerepel a videokártyán futó linkelés, a jobb optimalizálás és az AMD-kártyák esetleges támogatása. Dátum egyikhez sem tartozik.

## Mit jelent ez a vállalkozásodnak

A projektjeidben egyelőre semmi nem változik. Ha a csapatod sokat vár a fordításra, előbb a bevált megoldásokat próbáld ki: fordítási gyorsítótárat, például a ccache-t, csak a módosított részek újrafordítását vagy egy gyorsabb buildszervert. Mérd meg, mennyi ideig tart egy átlagos build, mielőtt hardverre költesz.

A kód MIT licenccel ingyenes, így egy linuxos, Nvidia-kártyás tesztgépen bárki kipróbálhatja.

Források: [Wccftech](https://wccftech.com/nvidias-rtx-3090-compiles-1-46-million-lines-of-linux-kernel-code-in-just-0-57-seconds-nearly-49x-faster-than-amds-epyc-cpu/), [gpucc a GitHubon](https://github.com/kklemon/gpucc)
