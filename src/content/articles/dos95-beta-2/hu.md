---
title: "DOS95 Beta 2: DOS-os, windowsos és régi maces programok egymás mellett"
description: "Az ingyenes hobbirendszer a Windows 95-re hasonlít, és állítólag egy 32 MB memóriás 486-ostól a mai PC-kig sok gépen elfut. Egyelőre béta."
cover: "/images/library/lib-hw-motherboard-2/cover.webp"
coverAlt: "Alaplap az alkatrészeivel"
coverCredit: "Fotó: Kurt Kaiser / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Computer_motherboard_2.jpg"
tags: [it-hírek, open-source, retró, operációs-rendszer]
date: 2026-12-29 07:06
image: /articles/dos95-beta-2/share-hu.jpg
---

A DOS95 Beta 2 ingyenes operációs rendszer, amely úgy néz ki, mint a Windows 95, és egyszerre futtat MS-DOS-os, windowsos és klasszikus Mac OS-es programokat. A Notebookcheck 2026. december 27-én írt róla, egy nappal azután, hogy a francia JustGeek ki is próbálta. A JustGeek szerint a fejlesztője Joel Lagace.

## Mi ez pontosan

A JustGeek leírása szerint a DOS95 saját, 32 bites kernelt használ, ez az operációs rendszer magja. Nem átalakított Windows 95, nem retró külsejű Linux, és nem is PC-emulátor. Régi gépeken az MS-DOS 7.1-ből indul, ahogy annak idején a Windows 95 is. Az újabb, UEFI-s gépeken saját rendszerbetöltője van.

Az idegen programok futtatásában két ismert projekt segít. A Wine a windowsos szoftvereket kezeli, a 64 biteseket is. Az Executor a régi Macintosh-alkalmazásokat futtatja. A DOS95 ehhez Start menüt, tálcát, többfeladatos működést és saját hálózatkezelést ad.

Beépített alkalmazásboltja platformok szerint rendezi a programokat. Van benne LibreOffice, Firefox ESR, GIMP, VLC, a játékok közül pedig például SimCity 2000 és Quake II. Egy internet nélkül működő AI-csevegő is jár hozzá.

## Milyen gép kell hozzá

A megadott minimum szerény: 66 MHz-es 486DX2 processzor, 32 MB memória és 1 GB-os merevlemez. A telepítő 529 MB. A Notebookcheck egy 4 GB-os, előre telepített programokkal feltöltött képfájlt és néhány régebbi Intel Mac minihez készült változatot is említ.

A fejlesztő szerint a rendszer tíz másodpercen belül elindul. Független mérést erről nem találtunk.

## Mit tapasztalt a tesztelő

A JustGeek egy processzormagos, 512 MB memóriás, 8 GB-os lemezű virtuális gépre telepítette, és ott kényelmesen futott. A Notepad++, a 64 bites 7-Zip és a Firefox ESR is elindult, a böngésző weboldalakat is megnyitott. Az alkalmazásboltból lassan jöttek a letöltések. Sok programot és játékot a szerző nem próbált ki.

## Korlátok és nyitott kérdések

- Virtuális gépben nincs videokártyás 3D-gyorsítás.
- A Windows 3.1-es programokkal való együttműködést még nem tesztelték teljesen.
- Bétáról van szó, ezért összeomolhat, és adat is elveszhet.

A Notebookcheck szerint a DOS95 sok nyílt forrású projektre épít, és AI-eszközök is segítették a kódolást. A cikkek nem írják meg, hogy magát a DOS95-öt milyen licenccel adják ki. A JustGeek csak annyit közöl, hogy ingyenes.

A telepítőben az MS-DOS 7.1 is benne van, amely a Microsoft szoftvere. Arra, hogy ennek vagy a boltban lévő kereskedelmi játékoknak a jogai hogyan állnak, a cikkek nem térnek ki. Ami ingyen letölthető, azt nem mindig szabad ingyen használni, ezért nézd meg az egyes programok licencét.

## Mit jelent ez neked

Először virtuális gépben próbáld ki, a JustGeek is ezt ajánlja. Így a gépeden semmi nem változik, és egy kattintással törölheted. Bankoláshoz, munkahelyi iratokhoz és jelszavakhoz ne használd, mert egy fiatal hobbirendszer nem ment át olyan biztonsági ellenőrzésen, mint az elterjedt rendszerek.

Ha a cégednél egy régi DOS-os vagy windowsos program nélkülözhetetlen, a DOS95 kísérletnek érdekes. A mindennapi munkához biztonságosabb egy bevált virtuális gép vagy a DOSBox, kipróbált adatmentéssel együtt.

Források: [Notebookcheck](https://www.notebookcheck.net/DOS95-Beta-2-runs-MS-DOS-7-1-Windows-3-1-and-Mac-OS-9-games-simultaneously-on-vintage-and-modern-PCs.1489477.0.html), [JustGeek](https://www.justgeek.fr/dos95-systeme-exploitation-windows-95-163324/)
