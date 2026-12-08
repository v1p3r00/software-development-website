---
title: "Ubuntu helyett Debian Testingre épül a TUXEDO OS"
description: "A laptopgyártó 2022-ben indult disztribúciója elhagyja az Ubuntu LTS alapot."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, disztribúciók, laptopok]
date: 2026-07-08 02:15
---

A TUXEDO Computers az Ubunturól a Debian Testingre költözteti Linux-disztribúcióját, a TUXEDO OS-t. A német laptopgyártó 2026. július 7-én jelentette be a változást, az OMG! Ubuntu aznap számolt be róla. Az új alap végleges, így a TUXEDO OS folyamatosan frissülő disztribúcióvá válik, ahelyett hogy az Ubuntu hosszú távú kiadásait követné.

## Miért hagyja el a TUXEDO az Ubuntut

A TUXEDO OS 2022-ben indult egy Ubuntu LTS kiadásra építve, KDE Plasmával és a cég saját hardveres illesztőprogramjaival és eszközeivel. Hogy újabb asztali szoftvert kínálhasson, a TUXEDO „hibrid” megoldást használt, és például a Qt keretrendszert a régebbi Ubuntu-alapra portolta vissza. A bejelentés szerint ezt egyre nehezebb fenntartani, és az Ubuntu saját tárolóiból származó szoftvereket is elronthatja. A TUXEDO OS még mindig a Plasma 6.5-öt szállítja, miközben a Plasma 6.7 már megjelent.

A cég a Canonical irányával kapcsolatos aggályait is felsorolta:

- Snap csomagok: a TUXEDO szerint egyre nehezebb távol tartani a Snap csomagrendszert az operációs rendszertől. A Canonical a Snapeket támogatja, a DEB csomagok háttérbe szorulnak.
- Mesterséges intelligencia: a TUXEDO nem tartja elég átláthatónak a Canonical Ubuntu Summiton bemutatott MI-ütemtervét.
- Biztonsági frissítések: a cég szerint a javítások a szükségesnél lassabban jutnak el a felhasználókhoz.
- Irányítás: a Debiant a közössége vezeti, nem egyetlen cég.

A bejelentés szerint a Debianra költözéssel a TUXEDO OS jóval nagyobb függetlenséget nyer, miközben csökken a ráfordítás. A TUXEDO a lépést az ügyfelei digitális szuverenitására helyezett hangsúllyal köti össze.

## Mi változik a felhasználóknak

Mivel az Ubuntu maga is Debian-alapú, a napi használat ismerős marad. A szoftvereket továbbra is apt-tal lehet telepíteni, a KDE Discoverrel vagy parancssorból, és a DEB csomagok is működnek.

Látható változások is vannak. Az ext4 helyett a Btrfs lesz az alapértelmezett fájlrendszer, a SUSE által fejlesztett Snapper pedig automatikus pillanatképeket készít a csomagfrissítések körül, így egy hibás frissítés visszaállítható.

A meglévő telepítések nem alakíthatók át. A TUXEDO szerint nincs biztonságos módja egy Ubuntu-rendszer Debianra váltásának, ezért tiszta telepítésre lesz szükség. Akik maradnának az Ubuntunál, átállási utat kapnak a Kubuntu 26.04-re.

## Mi jön ezután

A Debian-alapú TUXEDO OS bétája a következő hetekben várható. Az átállási útmutató jóval a végleges kiadás előtt megjelenik, amelynek dátuma még nincs. A TUXEDO későbbi blogbejegyzésekben ígér részleteket a kernelstratégiáról, a játéktámogatásról, az újratervezett megjelenésről és az előtelepített szoftverekről.

## Miért fontos

A TUXEDO azon kevés PC-gyártó egyike, amely saját Linux-disztribúciót szállít. A lépése a Linux-közösség egy részének a Canonical Snap-stratégiáját érő kritikáját erősíti, és megmutatja, milyen nehéz egy gyorsan fejlődő KDE asztalt egy lassan változó LTS-alapon tartani.

Erről írt még a [TUXEDO Computers](https://www.tuxedocomputers.com/en/A-new-foundation-for-TUXEDO-OS-Switching-to-Debian.tuxedo).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/slug-tuxedo-os-debian-rebase), 2026. július 8.
