---
title: "Rhythmbox 3.5 synchronizuje postup v podcastoch medzi aplikáciami"
description: "Je to prvé veľké vydanie prehrávača po deviatich mesiacoch."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, open source, zvuk]
date: 2026-08-05 19:45
---

Rhythmbox, dlhoročný hudobný prehrávač prostredia GNOME, dosiahol verziu 3.5.0. Je to prvá nová hlavná séria takmer po desaťročí, po rokoch vydaní 3.4.x, ktoré sa začali v roku 2016. OMG! Ubuntu o vydaní informoval 5. augusta 2026 a označil ho za prvú veľkú aktualizáciu po viac ako deviatich mesiacoch. Najviditeľnejšou novinkou je synchronizácia podcastov.

## Podcasty, ktoré idú s vami

Nový zásuvný modul pre podcasty používa API gpodder.net na synchronizáciu odberov a počtu prehratí s inými aplikáciami. Funguje s vlastnými servermi ako oPodSync alebo PinePods, takže odbery aj postup počúvania sa dajú udržiavať v súlade medzi aplikáciami, napríklad medzi Rhythmboxom na notebooku a podcastovou aplikáciou v telefóne. Zoznam epizód na stránke Podcasty už ukazuje, ktoré epizódy boli vypočuté, a upozornenia na podcasty dostali nový dizajn.

## Texty piesní a prehrávanie

Modul Song Lyrics predvolene sťahuje texty z lrclib.net, bezplatnej otvorenej databázy textov. Vie čítať aj texty zo súborov .lrc vedľa hudby alebo texty vložené do súborov .ogg, druhá možnosť vyžaduje GStreamer 1.25.90 alebo novší.

Pod kapotou je teraz predvoleným viacprúdový backend prehrávania namiesto starého xfade. Každá skladba dostane vlastnú pipeline GStreamer a mixovanie zabezpečí systémový zvukový server PipeWire alebo PulseAudio. Tento backend sa ako možnosť objavil vo verzii 3.4.9. Vydanie opravuje aj 32-bitové spracovanie času pred problémom roku 2038 a prináša rôzne opravy chýb a aktualizácie balíkov.

## Ako ho získať

Zdrojový kód je na GitLabe projektu GNOME, no OMG! Ubuntu ho na Ubuntu 26.04 LTS nedokázal zostaviť. Na Flathube je Flatpak, zatiaľ označený ako neoverený. Verzia v archíve Ubuntu obsahuje úpravy rozhrania pre desktop a jej aktualizácia potrvá.

## Prečo na tom záleží

Rhythmbox je súčasťou GNOME viac ako 20 rokov a stále je súčasťou mnohých distribúcií vrátane Ubuntu. Vývoj sa roky spomaľoval, takže nová hlavná séria s modernými funkciami, ako je otvorená synchronizácia podcastov a synchronizované texty, ukazuje, že projekt žije. Otvorené štandardy ako gpodder.net a lrclib.net navyše udržiavajú používateľov nezávislých od komerčných streamovacích platforiem.

Písali o tom aj [Linuxiac](https://linuxiac.com/rhythmbox-3-5-music-player-arrives-after-nearly-a-decade-in-the-3-4-series/).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/rhythmbox-3-5-podcast-sync), 5. augusta 2026
