---
title: "Jobb jobbról balra írt szöveget hoz a GIMP 3.2.8"
description: "Ez a 3.2-es sorozat negyedik karbantartó kiadása."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, kreatív eszközök, nyílt forráskód]
date: 2026-11-04 00:15
---

A GIMP csapata kiadta a GIMP 3.2.8-at, egy karbantartó frissítést, amely jobbá teszi a szövegeszközt a jobbról balra író nyelveknél, és sok kisebb hibát javít. A kiadást 2026. november 2-án jelentették be, másnap Joey Sneddon írt róla az OMG! Ubuntun. Összefoglalása szerint fényes új funkciók nincsenek, a hangsúly a javításokon és a finomhangoláson van.

## Jobb jobbról balra írás

A felhasználók számára a legnagyobb változás a szövegeszközben van. Javult a jobbról balra író nyelvek, például az arab és a héber támogatása. A nyílbillentyűk most a várt irányban mozognak a szövegben, a vásznon megjelenő szövegszerkesztő pedig ikonokkal mutatja az írásirányt.

Ha nincs beállítva irány, a GIMP a Unicode kétirányú algoritmusával az első beírt karakter alapján választ. Aki héberül kezd gépelni, beállítás nélkül jobbról balra haladó szöveget kap.

## Kisebb javítások

A kiadás többi része kisebb fejlesztésekből áll:

- a párbeszédablakok jobb helyen nyílnak meg
- a Beállítások ablak gyorsabban töltődik be
- az Add Border szűrő színes, félig átlátszó kereteket is tud
- csatolt rétegfájl hozzáadásakor az OK nem nyomható meg, amíg a fájl be nem töltődött, a Mégse viszont elérhető marad
- a nagy, körülbelül 6000 pixeles színátmeneteket gyorsítótárazza, és a kijelölést jelző hangyasor-animáció kevesebb erőforrást használ
- a HEIF-betöltés nagyobb képeket is enged
- a macOS-es és windowsos javítások a témaillesztést, a nyomtatást és az ablakkezelést érintik
- több, a GIMP-pel szállított könyvtár biztonsági frissítést kapott

A fejlesztőknek a projekt grafikus felületi tesztcsomagot is hozott, amely a fejlesztés közben fogja meg a felületi visszaeséseket, és a csapat szerint erről később több részlet jön.

## Hol tart a sorozat

A GIMP 3.2 2026 márciusában jelent meg, a GIMP 3 sorozat második funkciókiadásaként. A 3.2.8 ennek negyedik karbantartó frissítése, a szeptemberi 3.2.6 után. Az ilyen rendszeres hibajavító kiadások része annak, hogy a csapat kisebb frissítéseket ad ki gyakrabban, ahelyett, hogy évekig várna két verzió között, ahogy a GIMP 3.0 előtt történt.

## Hogyan szerezhető be

A GIMP 3.2.8 Linuxra AppImage formában, Windowsra és macOS-re telepítőként érhető el, mind 64 bites Intel vagy AMD és 64 bites ARM gépekre. Telepíthető a Flathubról, a Snap Store-ból és a Microsoft Store-ból is. Aki ezekből telepítette a GIMP-et, ott kapja meg a frissítést.

Akik jobbról balra író írásokkal dolgoznak, azoknak érdemes telepíteni ezt a kiadást. Mindenki másnak ez egy rutinszerű, de hasznos csiszolás.

Erről írt még a [GIMP](https://www.gimp.org/news/2026/11/02/gimp-3-2-8-released/).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/gimp-3-2-8-brings-bug-fixes-fixes-fixes), 2026. november 3.
