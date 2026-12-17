---
title: "Hivatalos linuxos indítót kapott a RuneScape, egyelőre béta"
description: "A Jagex kiadta a RuneScape linuxos indítójának bétáját. Az ismert hibák között szerepel az NVIDIA kártyák gondja Waylanden."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Két monitor, billentyűzet és egér egy gamer szoba asztalán"
coverCredit: "Fotó: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-hírek, játékok, linux]
date: 2026-12-17 07:09
image: /articles/runescape-linux-beta/share-hu.jpg
---

A Jagex hivatalos linuxos indítót adott ki a RuneScape nevű, régóta futó online szerepjátékához. A brit stúdió kedden, december 15-én jelentette be a Linux Launcher Betát, miután előző nap csendben már elérhetővé tette. A linuxos játékosok így natív indítót tölthetnek le, Jagex-fiókkal bejelentkezhetnek, és Wine vagy Proton nélkül indíthatják a játékot.

A lépés az Old School RuneScape linuxos bétáját követi, amely 2026 júliusában jelent meg. A fő RuneScape játékosai eddig közösségi eszközökre szorultak, vagy kompatibilitási rétegen keresztül futtatták a windowsos változatot.

## Mit adott ki a Jagex

A [hivatalos bejelentés](https://rs.runescape.com/news/19772-the-runescape-linux-launcher-beta-is-here) szerint a folyamat egyszerű: le kell tölteni az indítót, be kell jelentkezni Jagex-fiókkal, majd ki kell választani a RuneScape-et és a Play gombra kattintani. A letöltés a RuneScape weboldalán, egy külön Linux gomb alatt található. A GamingOnLinux szerint AppImage formátumban érkezik, ami a legtöbb disztribúción működhet.

A Jagex óvatosan fogalmaz. A cég szerint az indítót elsősorban naprakész Ubuntu telepítéseken tesztelték. Más disztribúciókon is valószínűleg működik, de ugyanazt az élményt nem tudják garantálni. Egy támogatási cikk elmagyarázza, hogyan lehet egyes rendszereken pótolni a hiányzó könyvtárakat.

A stúdió mérföldkőnek nevezi a kiadást. Saját megfogalmazásuk szerint ez egy hosszú út állomása a Linuxhoz hasonló platformok jobb támogatása felé, és bétaként kezelik.

## Ismert hibák

A bejelentés felsorolja az eddig leggyakrabban jelentett problémákat:

- NVIDIA grafikus kártyás, Waylandet futtató gépeken a kliens nem ismeri fel a GPU-t, és szoftveres renderelésre vált. Ennek nagyon alacsony képkockasebesség az eredménye. A Jagex megoldást is ad: le kell másolni az indító .desktop fájlját, át kell nevezni, és az Exec sorba olyan környezeti változókat kell írni, amelyek a Zink meghajtót kényszerítik. Előtte teljesen ki kell lépni az indítóból, az eredeti parancsikonhoz pedig nem érdemes nyúlni, mert az indító felülírja.
- A kézzel módosított grafikai beállítások elveszhetnek a kliens újraindításakor.
- A kliens lefagyhat, ha az ablak bezárás gombjával zárod be.

A GamingOnLinux Fedora KDE alatt próbálta ki az indítót. A játék bejelentkezett és betöltött, a hang viszont érezhetően torz és akadozó volt.

A Vulkan támogatás nem része ennek a kiadásnak. A Jagex 2026 elején Windowson indított Vulkan bétát, és előbb ott akarja csiszoltabbá tenni, mielőtt Linuxra hozza.

## A következő lépések

A csapat az ünnepek alatt szabadságon van, és január elején tér vissza. A Jagex szerint javításokat csak az új évben ad ki, amikor ezt biztonságosan meg tudja tenni. A 2027-es munka a linuxos játékosok által jelentett hibák rendszerezésére és javítására összpontosít, elsőként az NVIDIA és Wayland problémára.

Hibát a RuneScape Discordjáról elérhető űrlapon, a Discord külön linuxos csatornáján vagy a Reddit bejelentési szálában lehet jelenteni. A Jagex azt kéri, hogy a játékosok adják meg a disztribúciójukat, annak verzióját és az esetleges hibaüzenetet.

A RuneScape a Steamen is elérhető, ingyenesen játszható, és „Very Positive” értékelésű. Steam Decken Playable besorolású, ott a windowsos változat fut Protonon keresztül. Az új indító külön út azoknak az asztali linuxos felhasználóknak, akik natív klienst szeretnének.

## Mit jelent ez neked

Ha linuxos asztali gépen játszol RuneScape-pel, mostantól hivatalos indítót használhatsz a közösségi kerülőutak helyett. Béta szintű hibákra azért számíts: NVIDIA kártyával és Waylanddel érdemes alkalmazni a Zink megoldást, hang- vagy fagyási hiba esetén pedig jelentsd be a gondot a rendszered pontos adataival. Ubuntun a legvalószínűbb a gördülékeny indulás.

Forrás: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/runescape-for-linux-gets-an-official-beta/), [Jagex](https://rs.runescape.com/news/19772-the-runescape-linux-launcher-beta-is-here)
