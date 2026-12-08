---
title: "Hivatalos Snap-csomagot kapott az OpenShot videószerkesztő"
description: "A Snap Store-ból, az App Centerből vagy parancssorból telepíthető."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Filmes hallgatók vágnak a munkaállomásaikon"
coverCredit: "Fotó: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-hírek, kreatív eszközök, videókészítés, linux]
date: 2026-09-23 01:15
---

Az OpenShot videószerkesztő mostantól hivatalos Snap csomagként is elérhető a Snap Store-ban. A Snap 2026. szeptember 22-én jelent meg, és minden támogatott Ubuntu kiadásra telepíthető az App Centerből vagy a `sudo snap install openshot-qt` paranccsal. Az OMG! Ubuntu szeptember 23-án számolt be róla.

## Mit kapnak a felhasználók

A Snap a 2026 augusztusában megjelent OpenShot 4.0-t hozza. Ez a verzió színkorrekciós eszközöket, jobb többsávos felvételt és mélyebb integrációt adott a felhőalapú ComfyUI MI-szolgáltatással. Jonathan Thomas, az OpenShot fejlesztője szerint a Snap neve egyszerűen `openshot`-ra változhat, és egyes engedélyek automatikus csatlakoztatásának jóváhagyása még folyamatban van.

## Beállítandó engedélyek

Mivel a Snapek homokozóban futnak, az OpenShot alapból nem fér hozzá a mikrofonhoz, a webkamerához és a cserélhető meghajtókhoz. Ezek a Beállítások, Alkalmazások, OpenShot menüben vagy az audio-record, camera és removable-media felületekre vonatkozó `snap connect` parancsokkal engedélyezhetők. Nélkülük nem működik a narráció felvétele és a külső meghajtóról történő importálás.

## Más telepítési módok

Az OMG! Ubuntu szerint a Snap fő előnye, hogy a régebbi LTS kiadások felhasználói is friss verziót kapnak, ahol a rendszer régebbi Qt könyvtárai akadályozhatják a PPA csomagokat. Az Ubuntu saját tárolójában még a 26.10-ben is az OpenShot 3.4 van. A régóta létező PPA továbbra is ad frissítéseket azoknak, akik kerülik a Snapet, és hivatalos AppImage is létezik. Flathub csomag is van, de nem ellenőrzött, és a cikk írásakor még nem frissítették 4.0-ra.

## Miért fontos

Az OpenShot az egyik legkönnyebben kezelhető ingyenes videószerkesztő Linuxon, kezdők, tanárok és hobbisták használják. A terjesztés régóta gyenge pontja a linuxos asztali alkalmazásoknak, sok felhasználó ragad le a disztribúció tárolójának régi verzióinál. Egy a projekt által karbantartott hivatalos Snap azt jelenti, hogy az Ubuntu felhasználók külső tárolók nélkül, a megjelenés után hamar megkapják az új funkciókat. A projektnek is kevesebb munka egyetlen, több Ubuntu verzión működő csomag, mint sokféle könyvtárkombináció támogatása.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/openshot-video-editor-snap), 2026. szeptember 23.
