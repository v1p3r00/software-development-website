---
title: "Saját képernyőkép-készítőt kap a Cinnamon asztal"
description: "A Linux Mint lecseréli a gnome-screenshotot, amely Cinnamonon nem jeleníti meg az ablakárnyékokat."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, asztali környezet]
date: 2026-05-25 02:45
---

A Linux Mint fejlesztői saját képernyőkép-készítő eszközt építenek a Cinnamon asztali környezethez. Az OMG! Ubuntu 2026. május 24-én arról számolt be, hogy az új eszköz a gnome-screenshotot váltja, amelyet a Cinnamon jelenleg használ. A kód már megjelent a Cinnamon GitHub-tárolójában.

## Miért kell új eszköz

A gnome-screenshot a GNOME projektből származik, és nem illeszkedik teljesen a Cinnamonhoz. Az OMG! Ubuntu szerint egyetlen ablakról készített képernyőképnél Cinnamon alatt nem jeleníti meg az alkalmazásablakok árnyékát, és a sarkokban hibás képpontokat hagyhat. A Linux Mint megfogalmazása szerint az új eszközt úgy tervezték, hogy kezelje a CSD (kliensoldali dekoráció) és az SSD (szerveroldali dekoráció) ablakok közötti különbségeket. A CSD-ablakok maguk rajzolják meg címsorukat és keretüket, az SSD-ablakok ezt az ablakkezelőre bízzák, és a képernyőkép-eszközöknek mindkettőt helyesen kell kezelniük.

## Funkciók

A Cinnamon eszköze árnyékkal vagy anélkül is rögzíti az alkalmazásablakokat. Ha az árnyék ki van kapcsolva, megtisztítja a sarkok képpontjait, így a lekerekített ablakokon nem maradnak hibák. A teljes asztalt, egy adott monitort vagy kijelölt területet is rögzíthet, és egyszerre több monitort is támogat.

A beépített, visszavonást is ismerő vágóeszközzel a felhasználók mentés előtt körbevághatják a képet. Az egérmutató megjelenítésének lehetősége és az időzítő a régi eszközből megmarad. Egy új beállítás mentés után megnyitja a fájlkezelőt, amelyben az új képernyőkép már ki van jelölve. Szkriptek és billentyűparancsok számára a parancssor nagyjából ugyanúgy működik, mint a gnome-screenshoté, így a meglévő beállítások tovább működhetnek.

## Mikor érkezik

Az eszköz várhatóan a következő nagy Cinnamon-kiadással jelenik meg, amelynek időzítése a következő nagy Linux Mint-verzióhoz igazodik. Ez 2026 végére várható, és az Ubuntu 26.04 LTS-re épül. A Linux Mint 22.3 2026 januárjában jelent meg.

## Egy szélesebb folyamat része

A Linux Mint fokozatosan saját változatokra cseréli a GNOME-összetevőket, hogy a Cinnamon egységesebben működjön, és kevésbé függjön a felsőbb projektek döntéseitől. A képernyőkép-eszköz kis darab, de sok felhasználó naponta használja. Akik alkalmazásokról osztanak meg képernyőképeket, azok számára az ablakárnyékok és sarkok tiszta kezelése lesz a leglátványosabb javulás.

Erről írt még: [Cinnamon a GitHubon](https://github.com/linuxmint/cinnamon)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/linux-mint-new-cinnamon-screenshot-tool), 2026. május 25.
