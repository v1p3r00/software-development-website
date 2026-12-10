---
title: "LLVM začína začleňovať Intel PISA, prenosnú inštrukčnú sadu pre GPU podobnú NVIDIA PTX"
description: "Prvé pull requesty prinášajú do hlavnej vetvy LLVM kompletný reťazec generovania kódu pre Intel Portable ISA. Práca by mala vyjsť v LLVM 24.1."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, programovanie, open source]
date: 2026-12-10 07:01
---

Do hlavnej vetvy LLVM sa začala dostávať podpora Intel PISA, novej prenosnej inštrukčnej sady pre grafické procesory Intelu, informoval 7. decembra server Phoronix. Prvá séria pull requestov začlenená za posledný týždeň pridáva registráciu cieľa, intrinsic funkcie, definície inštrukčnej sady, výber inštrukcií a výpis assembleru. Podľa Phoronixu spolu tvoria „complete code generation pipeline with end-to-end code emission for Intel PISA", teda kompletný reťazec generovania kódu od začiatku do konca. Mnoho ďalších záplat pre PISA ešte čaká na posúdenie. Práca by mala byť súčasťou LLVM 24.1, ktoré má vyjsť približne koncom februára.

## Čo je PISA

PISA znamená Portable ISA. Je to virtuálna inštrukčná sada pre GPU od Intelu: kompilátory generujú kód PISA a samostatný finalizér ho potom preloží do hardvérovej inštrukčnej sady konkrétneho GPU. Vo svojom návrhu pre LLVM, ktorý cituje Hardware Busters, ju Intel opisuje ako „a stable and portable compilation target that bridges high-level languages and hardware-specific GPU ISA", teda stabilný a prenosný cieľ kompilácie medzi jazykmi vysokej úrovne a hardvérovo špecifickou inštrukčnou sadou GPU. Cieľom je, aby programy v PISA bežali na viacerých generáciách GPU Intel bez novej kompilácie zo zdrojového kódu a pritom ponúkali výkon „close to the metal", teda blízko hardvéru.

Ponúka sa porovnanie s PTX od NVIDIA, medziľahlou inštrukčnou sadou, na ktorú kompilátory CUDA cielia od roku 2007 a ktorú LLVM podporuje cez back-end NVPTX. Grafické procesory AMD majú v LLVM vlastný back-end AMDGPU. Phoronix označuje PISA za obdobu PTX.

Intel PISA odlišuje od SPIR-V, nezávislej medziľahlej reprezentácie od skupiny Khronos. „Unlike Khronos SPIR-V, which is a vendor-neutral portable IR focused on API interoperability, PISA is Intel specific," uvádza firma v návrhu. Na rozdiel od SPIR-V, ktorá sa sústreďuje na spoluprácu medzi API, je teda PISA špecifická pre Intel. SPIR-V je silne typovaná, registre PISA sú prevažne netypované a PISA podporuje inline assembler.

## Čo už bolo začlenené

Doteraz začlenené pull requesty obsahujú:

- registráciu cieľa a kostru back-endu
- intrinsic funkcie PISA IR
- súbor registrov, inštrukčnú sadu a vrstvu MC
- znižovanie cez GlobalISel a selektor inštrukcií
- reťazec generovania kódu a znižovacie priechody
- výpis assembleru

Podľa RFC, ktoré Intel zverejnil na fóre LLVM Discourse, back-end vznikol v internom repozitári a používa výhradne GlobalISel bez záložného SelectionDAG. Virtuálne registre ponecháva počas celého reťazca a vypína alokáciu fyzických registrov, takže hardvérovo špecifickú prácu necháva na finalizér.

Špecifikácia je verejne dostupná na intel.github.io/pisa a je vo verzii 0.1, takže sa detaily ešte môžu meniť. Definuje šesť adresových priestorov (register, private, shared, global, constant a parameter), model konzistencie pamäte odvodený od C++ s rozšírením o rozsahy a hierarchiu work-item, sub-group a work-group z OpenCL 3.0.

## Ako zapadá do softvéru Intelu

Intel predstavil PISA v septembri, keď Compute Runtime 26.35, mesačná aktualizácia balíka ovládačov OpenCL a Level Zero pre Windows a Linux, dostal jej prvotnú podporu. Rovnaké vydanie v Linuxe predvolene zapol LEO, implementáciu OpenCL od Intelu postavenú na Level Zero, pre pripravované procesory Nova Lake-S. Hardware Busters vtedy poznamenal, že nezávislé údaje o výkone PISA zatiaľ neexistujú. Ani správa Phoronixu o začlenení do LLVM žiadne neuvádza.

## Čo to znamená pre vývojárov

Pre autorov kompilátorov a nástrojov znamená cieľ PISA v hlavnej vetve LLVM, že môžu generovať kód pre GPU Intel priamo z LLVM, rovnako ako dnes cielia na NVPTX či AMDGPU. Jazyky a frameworky postavené na LLVM tak získavajú jasnejšiu cestu k hardvéru Intelu. Prísľub prenosnosti je dôležitý aj pre výrobcov softvéru: kód raz skompilovaný do PISA by mal bežať aj na novších GPU Intel, pokiaľ ich finalizér podporuje.

Výhrady: špecifikácia je len vo verzii 0.1, veľká časť back-endu je ešte v posudzovaní a Intel nezverejnil výsledky výkonu. Kto chce experimentovať, môže už teraz sledovať otvorené pull requesty. Ak je prioritou stabilita, oplatí sa počkať aspoň na LLVM 24.1 a na ustálenie špecifikácie.

Zdroj: [Phoronix](https://www.phoronix.com/news/LLVM-Begins-Landing-Intel-PISA), [Hardware Busters](https://hwbusters.com/news/intel-pisa-answers-nvidias-ptx-with-a-portable-gpu-isa-and-nova-lake-s-gets-the-new-opencl-driver-first/), [LLVM Discourse RFC](https://discourse.llvm.org/t/rfc-upstreaming-the-pisa-backend-to-llvm/91474), [Špecifikácia Intel PISA](https://intel.github.io/pisa/)
