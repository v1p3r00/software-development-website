---
title: "Visszaépítették a Borland C++ 2.0 fordító forráskódját"
description: "A borland-reborn projekt szerint a forrásból bájtra azonos eszközök fordulnak. Az Exhume nevű, Claude Code-ra épülő eszköz segített."
cover: "/images/library/lib-reverse-engineering/cover.webp"
coverAlt: "Elektronikus áramköri lap közelről"
coverCredit: "Fotó: Martin Brown / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:A2_MODULE_CIRCUIT_BOARD_-_NARA_-_17426419.jpg"
tags: [it-hírek, biztonság, visszafejtés, fejlesztés]
date: 2026-11-13 17:15
---

Egy Abedegno néven ismert fejlesztő az eredeti binárisokból rekonstruálta a Borland C++ 2.0, az 1991-es fordítókészlet forráskódját, és szerinte az eredmény bájtra pontos. A projektről Maya Posch írt a Hackadayn 2026. november 13-án.

## Egy elveszett kereskedelmi fordító

A Borland C++ a Turbo C++ utódja volt, és a 90-es évek elején az egyik legnépszerűbb DOS-os C és C++ fejlesztőkörnyezet. A 2.0-s verzió 1991-ben jelent meg. Mivel kereskedelmi termék volt, a Borland sosem adta ki a forráskódját. Aki tanulmányozni akarta a működését, hibát javítani vagy portolni, csak a lefordított programokkal dolgozhatott.

## Hogyan építették újra

A borland-reborn nevű projekt a GitHubon érhető el. A Hackaday szerint a forrás az eredeti fordítókészlet binárisaiból készült, az ugyanettől a fejlesztőtől származó Exhume nevű eszközzel, amelyet a cikk Claude Code-alapúnak ír le. Ez azt jelenti, hogy az Anthropic MI-kódolóügynöke segít a gépi kódot olvasható forrássá visszaalakítani. A tárolóban egy HOW-IT-WORKS.md dokumentum magyarázza el a folyamatot. A Hackaday nem megy bele a technikai részletekbe, például hogy mennyit fejtettek vissza automatikusan és mennyit ellenőriztek kézzel.

## Bájtra pontos, legalábbis a szerző szerint

A fő állítás az, hogy a rekonstrukció bájtra pontos újraalkotás. Ez a gyakorlatban azt jelenti, hogy az újraalkotott fordítókészlettel fordított programok bájtról bájtra megegyeznek az eredetivel fordítottakkal. Ez sokkal erősebb eredmény, mint egy csak ugyanúgy viselkedő forráskód, mert azt mutatja, hogy a rekonstrukció pontosan az eredeti fordító kimenetét adja. A cikk nem írja, hogy ezt bárki függetlenül ellenőrizte volna.

## Nyitott kérdések

A Hackaday nem tér ki a jogi oldalra. A Borland termékei az évek során több tulajdonoshoz kerültek, és a szerzői joggal védett binárisokból rekonstruált forrás kérdéseket vet fel arról, hogyan osztható meg és használható.

## Miért fontos

A régi fejlesztőeszközök a szoftvertörténet részei, sok klasszikus DOS-program ezekkel készült. Egy újraépített, olvasható forrás lehetővé teszi annak tanulmányozását, hogyan kezelte egy 1991-es fordító a C++-t, és segít a fordítókészletet modern rendszereken is működőképesen tartani. Azt is megmutatja, hogyan kezdik használni az MI-vel segített visszafejtést a szoftvermegőrzésben, a bájtra pontos kimenettel mint az eredmény helyességének ellenőrzésével.

Erről írt még a [borland-reborn a GitHubon](https://github.com/abedegno/borland-reborn).

Forrás: [Hackaday](https://hackaday.com/2026/11/13/borland-c-2-0-compiler-source-reconstructed/), 2026. november 13.
