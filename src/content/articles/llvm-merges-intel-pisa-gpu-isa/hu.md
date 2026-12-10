---
title: "Az LLVM elkezdte beolvasztani az Intel PISA-t, az NVIDIA PTX-éhez hasonló hordozható GPU-utasításkészletet"
description: "Az első beolvasztott pull requestekkel teljes kódgenerálási lánc került az LLVM-be az Intel Portable ISA-hoz. A munka várhatóan az LLVM 24.1-ben jelenik meg."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programkód egy számítógép-monitoron"
coverCredit: "Fotó: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-hírek, programozás, nyílt forráskód]
date: 2026-12-10 07:01
---

Elkezdett bekerülni a fő LLVM-ágba az Intel PISA, a cég GPU-ihoz készült új, hordozható utasításkészlet támogatása, írta december 7-én a Phoronix. Az elmúlt héten beolvasztott első pull requestek a célplatform regisztrációját, az intrinsic függvényeket, az utasításkészlet-definíciókat, az utasításkiválasztást és az assembly-kiírót adják hozzá, amelyek együtt a Phoronix szavaival „complete code generation pipeline with end-to-end code emission for Intel PISA", vagyis teljes, végponttól végpontig tartó kódgenerálási láncot alkotnak. Számos további PISA-javítás még felülvizsgálatra vár. A munka várhatóan az LLVM 24.1-es kiadásában jelenik meg, február vége körül.

## Mi az a PISA

A PISA a Portable ISA rövidítése. Virtuális utasításkészlet az Intel GPU-ihoz: a fordítók PISA-kódot állítanak elő, amelyet aztán egy külön finalizáló az adott GPU hardveres utasításkészletére fordít le. Az LLVM-javaslatában, amelyet a Hardware Busters idéz, az Intel úgy írja le, mint „a stable and portable compilation target that bridges high-level languages and hardware-specific GPU ISA", azaz stabil, hordozható fordítási célt a magas szintű nyelvek és a hardverspecifikus GPU-utasításkészlet között. A kitűzött cél az, hogy a PISA-programok forráskódból való újrafordítás nélkül fussanak több Intel GPU-generáción, miközben „close to the metal", vagyis hardverközeli teljesítményt nyújtanak.

Kézenfekvő az összevetés az NVIDIA PTX-ével, azzal a köztes utasításkészlettel, amelyet a CUDA-fordítók 2007 óta céloznak, és amelyet az LLVM az NVPTX háttérmodullal támogat. Az AMD GPU-inak saját AMDGPU háttérmodulja van az LLVM-ben. A Phoronix a PISA-t a PTX-hez hasonlónak nevezi.

Az Intel elhatárolja a PISA-t a SPIR-V-től, a Khronos gyártófüggetlen köztes reprezentációjától. „Unlike Khronos SPIR-V, which is a vendor-neutral portable IR focused on API interoperability, PISA is Intel specific", írja a cég a javaslatában, vagyis a SPIR-V-vel ellentétben, amely az API-k közötti együttműködésre fókuszál, a PISA Intel-specifikus. A SPIR-V szigorúan típusos, a PISA regiszterei nagyrészt típus nélküliek, és támogatja a beágyazott assemblyt.

## Mi került be eddig

Az eddig beolvasztott pull requestek a következőket tartalmazzák:

- a célplatform regisztrációja és egy háttérmodul-váz
- PISA IR intrinsic függvények
- regiszterfájl, utasításkészlet és MC-réteg
- GlobalISel-alapú lebontás és utasításkiválasztó
- kódgenerálási lánc és lebontó menetek
- assembly-kiíró

Az Intel LLVM Discourse fórumon közzétett RFC-je szerint a háttérmodult belső tárolóban fejlesztették, és kizárólag a GlobalISel-t használja, SelectionDAG-tartalék nélkül. A virtuális regisztereket a teljes láncon végig megtartja, a fizikai regiszterkiosztást kikapcsolja, a hardverspecifikus munkát a finalizálóra hagyja.

A specifikáció nyilvános az intel.github.io/pisa címen, jelenleg 0.1-es verziónál tart, így a részletek még változhatnak. Hat címteret határoz meg (regiszter, privát, megosztott, globális, konstans és paraméter), egy C++-ból származtatott, hatókör-kiterjesztéssel ellátott memóriakonzisztencia-modellt, valamint az OpenCL 3.0 work-item, sub-group és work-group hierarchiáját.

## Hogyan illeszkedik az Intel szoftvercsomagjába

Az Intel szeptemberben mutatta be a PISA-t, amikor a Compute Runtime 26.35, vagyis az OpenCL- és Level Zero-meghajtócsomag havi frissítése Windowsra és Linuxra kezdeti támogatást kapott. Ugyanez a kiadás alapértelmezetté tette Linuxon a LEO-t, az Intel Level Zero-ra épülő OpenCL-megvalósítását a következő Nova Lake-S processzorokhoz. A Hardware Busters akkor megjegyezte, hogy a PISA-ról még nincs független teljesítményadat. A Phoronix LLVM-beolvasztásról szóló cikke sem közöl ilyet.

## Mit jelent ez a fejlesztőknek

A fordító- és eszközláncfejlesztők számára a fő LLVM-ben elérhető PISA-cél azt jelenti, hogy közvetlenül az LLVM-ből generálhatnak kódot Intel GPU-kra, ugyanúgy, ahogy most az NVPTX-et vagy az AMDGPU-t célozzák. Az LLVM-re épülő nyelvek és keretrendszerek így egyértelműbb úton jutnak el az Intel hardveréhez. A hordozhatósági ígéret a szoftvergyártóknak is fontos: az egyszer PISA-ra fordított kódnak az újabb Intel GPU-kon is futnia kell, amíg a finalizáló támogatja őket.

A fenntartások: a specifikáció még csak 0.1-es, a háttérmodul nagy része még felülvizsgálat alatt áll, és az Intel nem tett közzé teljesítményadatokat. Aki kísérletezne, már most követheti a nyitott pull requesteket. Akinek stabilitás kell, legalább az LLVM 24.1-ig és a specifikáció véglegesedéséig érdemes várnia.

Forrás: [Phoronix](https://www.phoronix.com/news/LLVM-Begins-Landing-Intel-PISA), [Hardware Busters](https://hwbusters.com/news/intel-pisa-answers-nvidias-ptx-with-a-portable-gpu-isa-and-nova-lake-s-gets-the-new-opencl-driver-first/), [LLVM Discourse RFC](https://discourse.llvm.org/t/rfc-upstreaming-the-pisa-backend-to-llvm/91474), [Intel PISA specifikáció](https://intel.github.io/pisa/)
