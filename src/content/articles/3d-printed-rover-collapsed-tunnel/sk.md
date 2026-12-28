---
title: "Rover z 3D tlačiarne preskúmal zavalený tunel pri pevnosti z roku 1914 neďaleko Krakova"
description: "Domáci pásový rover Jenot s Raspberry Pi a 40-metrovým káblom nakrútil tunel, do ktorého by človek nemal ísť. Pre konár v ňom takmer zostal."
cover: "/images/library/lib-3dp-printer-2/cover.webp"
coverAlt: "Stolová 3D tlačiareň v knižničnej dielni"
coverCredit: "Foto: John Abella / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Delaware_Libraries_Ultimaker_3D_Printer_Build-02.jpg"
tags: [it-správy, 3d-printing, maker]
date: 2026-12-28 07:03
image: /articles/3d-printed-rover-collapsed-tunnel/share-sk.jpg
---

Domáci konštruktér s prezývkou CptYaszczur postavil spolu so synom rover z 3D tlačiarne a poslal ho do čiastočne zavaleného tunela pri poľskom Krakove. Stroj s menom Jenot prešiel na koniec chodby a celý čas posielal video. Na ceste späť uviazol asi tri metre od východu. Projekt 27. decembra predstavil web Hackaday.

https://youtu.be/5FAF1ir7-8M

## Pre ľudí príliš nebezpečné

Miestom je podzemný priestor Witkowice, vedľajšia stavba krakovskej pevnosti z roku 1914. Sú tu dva tunely vzdialené od seba približne 10 metrov. Jeden je po 6 až 7 metroch zasypaný. Druhý má vchod vysoký len asi 30 centimetrov, ďalej je však zachovaný, preto padla voľba naň.

Autor projektu dôrazne neodporúča do takýchto miest vstupovať. Malé diaľkovo ovládané vozidlo s kamerou je oveľa bezpečnejší spôsob, ako sa pozrieť dnu.

## Z čoho sa rover skladá

Základom je upravený platený návrh Fully 3D Printed TANK z projektu HowToMechatronics. Upravené kryty majú mriežku otvorov, na ktoré sa dá pripevniť príslušenstvo. Projekt bol zároveň dobrým dôvodom na kúpu 3D tlačiarne.

- Čas tlače: spolu približne 200 hodín
- Pásy: 156 vytlačených článkov, 78 na každej strane
- Pohon: dva 12-voltové motory s približne 56 otáčkami za minútu, ktoré dostali prednosť pred verziou s 500 otáčkami
- Počítač: Raspberry Pi 3B+
- Kamera: webkamera Creative Live! Cam 1080p
- Spojenie: 40-metrový ethernetový kábel

Káblom išlo video aj ovládanie a slúžil aj ako záchranné lano. Jeho uchytenie dostalo odľahčenie ťahu a pred výpravou prebehla skúška, či sa dá rover za kábel zdvihnúť.

## Ako sa ovláda

Prvá verzia softvéru je napísaná v Pythone a káblom posiela dva dátové toky. Raspberry Pi komprimuje video 720p vstavaným hardvérovým kodérom a notebook ho zobrazuje s oneskorením asi pol sekundy. Pohyb sa riadi herným ovládačom, každá páčka patrí jednému pásu.

Táto verzia ešte nemala núdzové zastavenie pri strate spojenia. Neskoršie prepísanie do C++ rover zastaví po 300 milisekundách bez signálu. Kód je verejne dostupný na GitHube.

## Vytiahli ho za kábel

Vnútri rover dorazil k rozdvojeniu, kde boli závaly vľavo aj vpravo. Pri strope bolo zrejme asi 20 centimetrov voľného miesta, tak vysoko však Jenot nevyliezol. Stránka projektu spomína aj komoru s oceľovými nosníkmi v strope.

Problém prišiel na spiatočnej ceste. Do pásov sa zamotal konár, lístie a šiška zo smrekovca a nepomohol ani plný výkon. Tím preto rover otočil jedným fungujúcim pásom zadnou časťou k sebe a vytiahol ho za kábel. Doma sa ukázalo, že sa na hriadeli motora uvoľnilo aj hnacie koleso.

Video sa zišlo aj neskôr. Z jeho snímok vznikol v programe COLMAP hrubý 3D model priestoru. Podľa projektu ide o náčrt, nie o meranie.

## Čo to znamená pre vás

Súčiastky sú bežné: webkamera, staršie Raspberry Pi, dva motory a sieťový kábel. Ak chcete podobný stroj do úzkej šachty alebo kanála, hodia sa tri ponaučenia. Použite kábel, za ktorý sa dá stroj vytiahnuť. Zvoľte pomalé motory s väčšou silou. Núdzové zastavenie pridajte hneď na začiatku.

Pri starých vojenských objektoch si najskôr overte, komu patria a či potrebujete povolenie. Rovnakú otázku riešia aj čitatelia Hackaday v diskusii.

Zdroje: [Hackaday](https://hackaday.com/2026/12/27/building-a-rover-to-explore-a-collapsed-tunnel/), [Stránka projektu Jenot](https://hackaday.io/project/207877), [Podrobnosti projektu](https://hackaday.io/project/207877-jenot-a-3d-printed-tracked-rover-vs-a-collapsed-1914-fortress-tunnel/details)
