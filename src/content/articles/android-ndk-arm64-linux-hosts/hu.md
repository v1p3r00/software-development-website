---
title: "ARM64-es Linux-gépeken is futni fog az Android NDK r31"
description: "A natív Android-kód fordításához már nem kell x86_64-es Linux-gép."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, fejlesztés, mobil]
date: 2026-12-06 15:45
---

A Google Android NDK-ja, az Android-alkalmazások natív C és C++ kódjának fordítására szolgáló eszközkészlet, először fut ARM64-es Linux gépeken. Az NDK r31 Beta 1 (31.0.16996043-as verzió) Windowsra, macOS-re, x86_64-es Linuxra és most már ARM64-es Linuxra is elérhető, írta a Phoronix december 6-án. Eddig Linuxon natív androidos kód fordításához x86_64-es gép kellett.

## Régóta kért funkció

Az ARM64-es szervereken, például AWS Gravitonon, és a Linuxot futtató Apple Silicon gépeken dolgozó fejlesztők évek óta kérték ezt. 2022-ben a Google még azt mondta, hogy nem tervezi. Az új csomag olyan fordítóeszközöket, sysrootokat és egyéb eszközöket tartalmaz, amelyek natívan futnak ARM64-es Linuxon. Ehhez a Google eltávolította a shaderc és a yasm eszközt az NDK-ból.

A béta idején az ARM64-es Linux korai alfa állapotúnak számít, a stabil r31-gyel válik hivatalossá. Sharjeel Khan, a Google mérnöke arra kérte a fejlesztőket, hogy a hibákat új GitHub-issue-ként jelentsék, és gazdarendszerként a "Linux (arm64)" opciót válasszák. A Computing.net szerint az első tesztelők hiányzó könyvtárakat, bennmaradt x86_64-es összetevőket és 16 KB-os memórialapokat használó kerneleken jelentkező problémákat jeleztek. Az ARM64-es letöltés körülbelül 687 MB, az x86_64-es linuxos 791 MB.

## Biztonságosabb alapbeállítások

Az r31 a biztonságot is szigorítja. Az ndk-build és a CMake toolchain fájl alapból FORTIFY_SOURCE=3-at használ a korábbi 2 helyett, ami több ellenőrzést ad a puffertúlcsordulások ellen. A fordítóeszközök saját futtatókörnyezetei ugyanezzel a szinttel és veremvédelemmel készülnek. A Pointer Authentication és a Branch Target Identification, két ARM hardveres funkció, amely megnehezíti a kód-újrahasznosító támadásokat, alapból be van kapcsolva androidos célokra.

## További változások

A fordítóeszközök az LLVM clang-r614150-es változatára lépnek. Megszűnt az Android 5 Lollipop (21-es és 22-es API-szint) támogatása, így az Android 6 Marshmallow az új minimum. A régi cpufeatures és ndk_helper könyvtárak kikerültek, a Google helyettük a cpu_features-t ajánlja. Javították a std::jthread és a C++20 modulok közötti linkelési hibát.

Továbbra is a szeptember 8-án megjelent NDK r30 az aktuális stabil verzió. A Google azt is közölte, hogy az r32 minden Linux gazdagépen glibc 2.27-et fog igényelni. A béta a [GitHubon, az NDK kiadási oldalán](https://github.com/android/ndk/releases) érhető el.

Erről írt még a [Computing.net](https://computing.net/android-ndk-r31-beta-tightens-security-defaults-as-linux-arm64-hosts-arrive/).

Forrás: [Phoronix](https://www.phoronix.com/news/Android-NDK-ARM64-Linux-Host), 2026. december 6.
