---
title: "Borítószerkesztést és visszavonható elrendezést hoz a DeaDBeeF 1.10.4"
description: "A nyílt forrású zenelejátszó ffmpeg-en keresztül HLS-streamet is játszik, és újra letölti a borítókat a MusicBrainzről."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, nyílt forráskód, hang]
date: 2026-12-07 05:45
---

Megjelent a DeaDBeeF 1.10.4-es verziója. A könnyű, nyílt forrású zenelejátszó Linuxra, Windowsra és macOS-re érhető el. A frissítés új borítókezelőt, visszavonást és újra végrehajtást az elrendezéstervezőben, valamint hálózati streamek és HLS lejátszását hozza az ffmpegen keresztül, írta az OMG! Ubuntu decemberben.

## Visszatérnek a borítók

Ebben a kiadásban az albumborítók kapják a legtöbb figyelmet. A korábban kikapcsolt MusicBrainz borítóletöltő ismét működik. A számtulajdonságok ablakában egy új Artwork fül segítségével megtekinthetők és kezelhetők a beágyazott borítóképek, köztük egy fájlon belül több borító is FLAC, Ogg, Opus, APEv2 és MP4 címkéknél.

A felhasználók most kiválaszthatják, hogyan mutassa a médiakönyvtár a borítókat: rejtve, a mappák mellett, a számok mellett vagy mindkettőnél. Egy új lejátszásilista-oszlop az egyes számok borítóját is megjelenítheti.

## Könnyebb elrendezéstervezés

A DeaDBeeF testreszabható felületéről ismert, amelyet a felhasználók tervező módban, panelekből raknak össze. Az 1.10.4 visszavonást és újra végrehajtást ad ehhez a módhoz, így egy rossz lépés miatt már nem kell elölről kezdeni. A menüben két egykattintásos elrendezés-sablon is gyors kiindulópontot ad.

A GTK3-as felületen a keresőmezők törlés gombot kaptak, a szkóp és a spektrumanalizátor színei pedig testreszabhatók.

## A motorháztető alatt

Az ffmpegen keresztül a lejátszó most hálózati streameket és HLS-t is lejátszik, azt a streamformátumot, amelyet sok internetes rádió és videóoldal használ. További újdonság a 32 bites ALAC-támogatás, a bővítményműveletek parancssorból, egy -q4 beállítás a LAME-mel végzett MP3-kódoláshoz, DSD over PCM (DoP) kimenet a WavPack bővítményben, nem szinkronizált dalszöveg tartalékként, az ID3v2 TPE2 (albumelőadó) címke olvasása és írása, az AAC-profil megjelenítése a számtulajdonságokban és órajel-beállítások SID chiptune fájlokhoz.

A Mac-felhasználók Liquid Glass vizuális effekteket, a számok más alkalmazásokba húzásának lehetőségét és szóközzel indítható QuickLook-előnézetet kapnak.

A kiadás több mint 30 bejelentett hibát is javít, köztük egy összeomlásra hajlamos CD-audio bővítményt, puffertúlcsordulásokat a spektrumanalizátorban és lefagyásokat a GTK-felületen.

## Hogyan szerezhető be

A Windowsos, macOS-es és linuxos telepítők a SourceForge-on érhetők el. Az ubuntus DEB-csomag x86-64 és Arm64 architektúrára is elérhető, és az Ubuntu 24.04 LTS-en és újabbakon, valamint az Ubuntu-alapú disztribúciókon, például a Linux Minten is működnie kell.

Olvassa el a [kiadási bejelentést](https://deadbeef.sourceforge.io/posts/deadbeef_1.10.4_is_out.html), vagy keresse fel a [letöltési oldalt](https://deadbeef.sourceforge.io/download.html).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/12/deadbeef-1104-update-album-artwork), 2026. december 6.
