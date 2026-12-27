---
title: "A Tessera olcsó ESP32-es érintőképernyőkből készít Home Assistant kezelőpanelt"
description: "A nyílt forráskódú projektben csempék húzásával tervezel okosotthon-panelt. 2,8 és 10,1 hüvelyk közötti kijelzőkön fut, YAML és MQTT nélkül."
cover: "/images/library/lib-maker-raspberry/cover.webp"
coverAlt: "Raspberry Pi 4 egylapos számítógép"
coverCredit: "Fotó: Laserlicht / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Side.jpg"
tags: [it-hírek, maker, home-assistant, esp32]
date: 2026-12-27 07:01
image: /articles/home-assistant-esp-touch-screens/share-hu.jpg
---

A Tessera nyílt forráskódú projekt, amely ESP32-es érintőképernyőkből fali vagy asztali panelt készít a Home Assistant okosotthon-rendszerhez. Fejlesztője Max Gramser, és a 2,8 és 10,1 hüvelyk közötti kijelzőket támogatja. A vezérlőket vizuális szerkesztőben rendezed el, YAML-fájlt nem kell írnod, és MQTT-szerver sem szükséges.

A projektet november 23-án a CNX Software mutatta be részletesen. A kód a GitHubon érhető el, AGPL-3.0 licenccel.

## Hogyan működik

A Tessera két részből áll. Az egyik a kijelzőn futó firmware. Ez az ESPHome-ra épül, amellyel kis eszközöket szokás a Home Assistanthoz kötni, a felületet pedig az LVGL grafikus könyvtár rajzolja ki.

A másik a Tessera Screen Manager, amely a Home Assistantban fut. Itt hozod létre az oldalakat, itt választasz rácsot, és itt állítod be a csempék méretét, ikonját és színét. A változtatások Wi-Fin jutnak el a kijelzőre, a firmware-t nem kell újra telepítened.

## Mit mutathat a panel

- kapcsolókat és az eszközeid más vezérlőit
- szenzoradatokat, energiafogyasztást és korábbi értékek grafikonjait
- kameraképet és a kapucsengő képét, erősebb lapokon élő videót
- online szolgáltatások adatait, például levegőminőséget, szemétszállítást és tömegközlekedést

A mikrofonos és hangszórós lapok a Home Assistant hangvezérlésével is működhetnek. A felületet 10 nyelvre fordították le, és magyarul is elérhető.

## Melyik kijelzőt válaszd

A támogatott lapok listája hosszú, de sok tétel mellett az áll, hogy kísérleti vagy új. Hat modellt neveznek bevált típusnak. Ezeknél a projekt 90 százalékhoz közeli sikerességi arányt ad meg, tehát itt is előfordulhat gond.

Hármat ajánlanak:

- **Guition 4 hüvelykes:** 480 x 480 képpont, a projekt szerint több mint 3000 felhasználó próbálta ki
- **Guition 10,1 hüvelykes:** 1280 x 800 képpont, élő kameraképpel
- **reTerminal D1001, 8 hüvelykes:** 1280 x 800 képpont, hangszóróval és élő kameraképpel

A legkisebb a CYD néven ismert 2,8 hüvelykes lap, 320 x 240 képpontos felbontással.

## Telepítés

A Tessera nincs benne a Home Assistant szokásos alkalmazásboltjában, ezért a projekt tárolóját neked kell hozzáadnod. Ezután USB-n csatlakoztatod a kijelzőt, a varázslóban kiválasztod a modellt, és nevet adsz neki. Telepítés után felcsatlakozik a Wi-Fire, és megjelenik a szerkesztőben.

Néhány modellhez 3D nyomtatható állvány is van.

## Mit jelent ez neked

Egy külön panel jól jön azoknak a családtagoknak, akik nem akarnak alkalmazást nyitni egy lámpa lekapcsolásához. Olcsóbb lehet, mint minden falra tabletet tenni, de előbb nézd meg az aktuális árakat.

Elsőre a bevált modellek közül válassz, és ellenőrizd a pontos verziószámot, mert a hasonló lapokban eltérő alkatrészek lehetnek. Gondold át azt is, hová teszed. Aki hozzáér a képernyőhöz, az mindent kezelhet, ami rajta van. A bejárat közelében lévő panelre ezért ne tegyél ajtózárat vagy riasztót.

Források: [GitHub](https://github.com/MaxGramser/homeassistant_espscreen), [CNX Software](https://www.cnx-software.com/2026/11/23/tessera-open-source-dashboard-for-home-assistant-runs-on-esp32-touchscreen-devkits/)
