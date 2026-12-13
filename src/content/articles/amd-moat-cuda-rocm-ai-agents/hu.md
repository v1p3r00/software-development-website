---
title: "Az AMD MOAT projektje MI-ügynökökkel vitt át 127 CUDA-projektet ROCm-re"
description: "Az AMD nyílt forráskódú MOAT eszköze Claude Code vagy Codex ügynökökkel portol CUDA-programokat HIP-re. 119 pull requestből 38-at már beolvasztottak."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafikus processzor egy videokártyán"
coverCredit: "Fotó: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-hírek, hardver, mesterséges intelligencia, rocm]
date: 2026-12-13 07:34
image: /articles/amd-moat-cuda-rocm-ai-agents/share-hu.jpg
---
Az AMD bemutatta a MOAT (Migration Orchestration via Automated Translation) nevű projektjét, amely MI-alapú programozó ügynökökkel viszi át a nyílt forráskódú NVIDIA CUDA-programokat a cég saját ROCm és HIP számítási platformjára, Radeon és Instinct GPU-kra. Az AMD ROCm blogján közzétett és a Phoronix által pénteken ismertetett adatok szerint november 30-ig 127 portolás készült el, és 119 pull requestet nyitottak az eredeti projektekben.

Ezek közül 38-at beolvasztottak, 77 még nyitott, 4-et lezártak. A Phoronix szerint a MOAT kódja MIT licenc alatt nyílt forráskódú, és a GitHubon, az AMD-Ecosystem szervezetben érhető el.

## Hogyan dolgoznak az ügynökök

A projekt 2026 május végén indult. A ROCm blog szerint minden projekt öt ügynökszerepen halad át: befogadás, tervezés, portolás, ellenőrzés és validálás. Az eszköz kész kódoló ügynököket használ, a blog szavaival „Claude Code vagy Codex” ügynököket, nem saját modellt.

A befogadó lépés a licencet és a portolhatóságot vizsgálja, a forkot azonban ember hozza létre. A tervező stratégiát választ: tisztán CMake-alapú projekteknél kompatibilitási fejlécet, PyTorch-bővítményeknél a PyTorch hipify lépését, minden másnál egyedi munkát.

A validáló ügynök valódi AMD GPU-kon futtatja a projektek saját tesztjeit. Egy portolás csak akkor számít késznek, ha három kapun átjut: wave64, wave32 és Windows. A blog így fogalmaz: „A fordítás nem bizonyíték.” Mielőtt ember elé kerül, a kódot az NVIDIA nvcc fordítójával is lefordítják, hogy a meglévő CUDA-felhasználók buildje se törjön el.

Az emberek kezében marad a döntés. Minden pull requestet ember hagy jóvá, projektenként legfeljebb egy nyitható, és a karbantartók kérhetik, hogy kihagyják őket, amit az eszköz be is tart.

## A számok

Az AMD 587 tárolót vizsgált meg, ebből 179-et forkolt. A 127 kész portból 105 mindkét wavefront-szélességen és Windowson is átmegy a teszteken.

Az ügynökök körülbelül 111 millió tokent használtak el: a validálás nagyjából 48 milliót, a portolás 32 milliót, az ellenőrzés 12 milliót, a tervezés 7 milliót. Az AMD ezeket alsó becslésnek tekinti. Az ügynökök 6257 build parancsot futtattak, ebből 1992 hibával zárult, a 6411 tesztparancsból 1760 hibát adott.

A munka más hibákat is felszínre hozott: legalább 70 rejtett hibát a portolt projektekben, 45 bejelentést a ROCm és AMD könyvtárak ellen és 8 hibát az LLVM fordítóban.

AMD-támogatást kapott többek között a COLMAP, az ALIEN szimulátor, amelynek éjszakai Windows-telepítője már AMD-buildet is tartalmaz, a k2 könyvtár, amelyhez a karbantartók ROCm-csomagokat és CI-t adtak, valamint a TornadoVM, amelybe natív HIP backend került. A PyTorch3D ROCm CI-feladatot kapott.

## Mit jelent ez a vállalkozásodnak

A CUDA-hoz kötöttség az egyik fő oka annak, hogy a cégek NVIDIA hardvernél maradnak. A MOAT ezt nem szünteti meg, de olcsóbbá teszi az AMD GPU-k kipróbálását egyes nyílt forráskódú feladatoknál.

- Nézd meg, van-e már `moat-port` ág az általad használt könyvtárakhoz az AMD-Ecosystem GitHub-szervezetben.
- Ha egy fontos függőség hiányzik, a MOAT tárolóban portolási kérést lehet beadni.
- Az AMD ügynökképességként is közzétette a tudást (`npx skills add amd/skills --skill moat-cuda-to-rocm`), ezt a belső csapatok saját CUDA-kódjukon is kipróbálhatják.
- Minden portot új kódként kezelj, és futtasd a saját tesztjeidet a tervezett hardveren.

Forrás: [Phoronix](https://www.phoronix.com/news/AMD-MOAT-AI-Porting-CUDA-Code), [AMD ROCm Blogs](https://rocm.blogs.amd.com/software-tools-optimization/moat-agent-ports/README.html)
