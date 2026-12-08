---
title: "Video editor OpenShot je oficiálne dostupný ako Snap"
description: "Dá sa nainštalovať zo Snap Store, App Center alebo z príkazového riadka."
cover: "/images/library/lib-creative-video-edit-2/cover.webp"
coverAlt: "Študenti filmu strihajú na svojich pracoviskách"
coverCredit: "Foto: Faculty of Dramatic Arts in Belgrade / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Editing_Department_of_Faculty_of_Dramatic_Arts_in_Belgrade,_students_work_(1).jpg"
tags: [it-správy, kreatívne nástroje, video, linux]
date: 2026-09-23 01:15
---

Videoeditor OpenShot je teraz dostupný ako oficiálny balík Snap v Snap Store. Snap bol zverejnený 22. septembra 2026 a dá sa nainštalovať na všetky podporované vydania Ubuntu z App Center alebo príkazom `sudo snap install openshot-qt`. OMG! Ubuntu o ňom informoval 23. septembra 2026.

## Čo používatelia dostanú

Snap prináša OpenShot 4.0, vydaný v auguste 2026. Táto verzia pridala nástroje na farebné korekcie, lepšie viacstopové nahrávanie a hlbšie prepojenie s cloudovou AI službou ComfyUI. Podľa Jonathana Thomasa z vývoja OpenShot sa názov balíka Snap môže zmeniť na jednoduché `openshot` a schválenie automatického pripojenia niektorých oprávnení ešte prebieha.

## Oprávnenia na nastavenie

Keďže Snap beží v sandboxe, OpenShot predvolene nemá prístup k mikrofónu, webkamere ani vymeniteľným diskom. Používatelia ich môžu povoliť v Nastaveniach v časti Aplikácie, OpenShot alebo príkazmi `snap connect` pre rozhrania audio-record, camera a removable-media. Bez nich nebude fungovať nahrávanie komentára ani import záznamov z externého disku.

## Ďalšie spôsoby inštalácie

Podľa OMG! Ubuntu je hlavnou výhodou Snapu to, že používatelia starších vydaní LTS dostanú aktuálnu verziu, kde by staršie knižnice Qt v systéme mohli blokovať balíky z PPA. Vlastný archív Ubuntu má aj v Ubuntu 26.10 stále OpenShot 3.4. Dlhoročné PPA naďalej poskytuje aktualizácie pre tých, ktorí sa Snapu vyhýbajú, a existuje aj oficiálny AppImage. Balík na Flathube existuje, ale je neoverený a v čase písania ešte nebol aktualizovaný na 4.0.

## Prečo je to dôležité

OpenShot patrí medzi najprístupnejšie bezplatné videoeditory v Linuxe a používajú ho začiatočníci, učitelia aj nadšenci. Distribúcia bola dlho slabinou linuxových aplikácií a mnohí používatelia zostávali pri starých verziách z archívu svojej distribúcie. Oficiálny Snap, ktorý spravuje samotný projekt, znamená, že používatelia Ubuntu dostanú nové funkcie čoskoro po vydaní bez pridávania repozitárov tretích strán. Pre projekt jeden balík pre viacero verzií Ubuntu znamená aj menej práce s podporou rôznych kombinácií knižníc.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/09/openshot-video-editor-snap), 23. septembra 2026
