---
title: "RTX Remix 1.6 pridáva DLSS 5 a experimentálnu podporu Minecraft Java"
description: "Modovací nástroj od Nvidie dostal aj až šesťnásobné generovanie snímok a podporu Windows on Arm."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, hry, modding, grafika]
date: 2026-10-24 01:45
---

Nvidia vydala RTX Remix 1.6, novú verziu svojich nástrojov na remastrovanie klasických PC hier so sledovaním dráhy lúčov. Aktualizácia pridáva neurónové vykresľovanie DLSS 5, generovanie až šiestich snímok a experimentálnu podporu Minecraft: Java Edition. Wccftech o vydaní informoval 23. októbra 2026. Dostupná je na [GitHube](https://github.com/NVIDIAGameWorks/rtx-remix/releases/tag/remix-1.6.1) a cez Nvidia App.

## Čo je RTX Remix

RTX Remix zachytáva grafické volania starších hier na DirectX 8 a 9 a nahrádza ich vykresľovanie moderným path tracingom. Modderi môžu vymeniť aj textúry, modely a svetlá. Vznikli s ním Portal with RTX a pripravovaný Half-Life 2 RTX.

## DLSS 5 pre modderov

DLSS 5 s 3D-Guided Neural Rendering pomocou AI vylepšuje osvetlenie a materiály na základe geometrie, textúr a svetelných údajov hry. V Remix Toolkit si modderi vyberajú z troch modelov A, B a C, upravujú odlesky a objemové efekty a pomocou masiek pre jednotlivé materiály určujú, kde sa efekt uplatní. Nvidia výsledky ukázala vo Fallout 4 RTX s lepšími odrazmi a hĺbkou materiálov a v Mirror's Edge RTX s lepšími kontaktnými tieňmi a zatienením okolia.

## Viac generovania snímok

Aktualizácia pridáva DLSS Frame Generation Preset C, ľahší režim, ktorý vymieňa časť kvality obrazu za rýchlosť, a päťnásobné a šesťnásobné generovanie snímok na kartách GeForce RTX 50. Ako poznamenáva Wccftech, generované snímky nezlepšujú odozvu hry tak ako vykreslené. Sparse Rendering znižuje počet vzoriek osvetlenia predtým, ako obraz vyčistí DLSS Ray Reconstruction.

## Minecraft, Arm a nástroje AI

RTX Remix for Minecraft je mod postavený na Fabricu, len pre Java Edition 1.21.1. Namiesto zachytávania grafických volaní používa nový postup cez API pre lepší výkon so sledovaním dráhy lúčov pre osvetlenie, odrazy, tiene a globálne osvetlenie. Nvidia vytvorila balík textúr a s tvorcami z BlockWorks pripravila demo mapu. Nvidia mod označuje za skorú betu a kompatibilita s inými modmi je obmedzená.

Runtime má teraz natívne zostavy Arm64 pre Windows on Arm, overené s Portal with RTX, demom Half-Life 2 RTX a betou pre Minecraft. ComfyUI Integration 2.0 nahrádza predchádzajúce nástroje AI prispôsobiteľnými postupmi pre textúry a modely. Vylepšená podpora Model Context Protocol umožňuje agentom AI používať nástroje a automatizovať časti práce.

## Ďalšie zmeny

Nástroje sa spúšťajú rýchlejšie a využívajú menej procesora a grafickej pamäte. Na grafických kartách AMD je teraz vo Windowse predvolená implementácia TraceRay a Nvidia uvádza komunitné hlásenia o približne 20 % vyššej snímkovej frekvencii. Minimálny ovládač Nvidia je teraz verzia 616.92. Úplný zoznam je v [poznámkach k vydaniu](https://docs.omniverse.nvidia.com/kit/docs/rtx_remix/latest/docs/changelog/remix-releasenotes.html).

Zdroj: [Wccftech](https://wccftech.com/nvidia-rtx-remix-1-6-launches-with-dlss-5-6x-multi-frame-generation-minecraft-java-edition-support-and-more/), 24. októbra 2026
