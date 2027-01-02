---
title: "Robotický vianočný stromček uteká pred mačkou, riadi ho Raspberry Pi 5"
description: "Jedna kamera a tri špeciálne kolesá stačia, aby stromček spoznal mačku, zmapoval izbu a prišiel na zavolanie. Softvér je väčšinou s otvoreným kódom."
cover: "/images/library/lib-maker-raspberry-2/cover.webp"
coverAlt: "Doska Raspberry Pi zhora"
coverCredit: "Foto: Lucasbosch / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_B%2B_top.jpg"
tags: [it-správy, maker, robotics]
date: 2027-01-02 07:03
image: /articles/christmas-tree-robot-avoids-cat/share-sk.jpg
---

Projekt s podpisom yesotech mení rodinný vianočný stromček na pohyblivého robota, ktorý dokáže ujsť mačke. Hackaday ho predstavuje 31. decembra 2026. Mačka na stromček stále liezla, a tak dostal kolesá, kameru a počítač Raspberry Pi 5.

Plne ozdobený stromček sa orientuje v miestnosti, rozpozná mačku a príde aj vtedy, keď ho majiteľ zavolá.

[Video: robotický vianočný stromček od yesotech](https://www.youtube.com/watch?v=nYnUcbK_zQU)

## Čo sa skrýva pod vetvami

Podvozok má tri všesmerové kolesá poháňané servomotormi. Takéto koleso má po obvode malé valčeky, takže sa robot môže pohnúť do strany bez otáčania. V obývačke plnej nábytku je to užitočné.

Konštrukcia využíva otvorený projekt AlohaMini2, ktorý stavia na robotickej knižnici LeRobot od Hugging Face. Hlavné súčasti sú:

- Raspberry Pi 5, na ktorom beží softvér
- jedna kamera približne v strede stromčeka
- riadiaca doska a tri servomotory
- lítium-polymérová batéria s kapacitou 5000 mAh

Na mieste kamery záleží. Stromček sa pri jazde kýve a najviac sa hýbe vrchol. V polovici výšky je obraz pokojnejší.

## Ako stromček vidí mačku

Robot nemá laserový skener. Všetko vypočíta z obrazu jednej bežnej kamery vo viacerých krokoch.

1. **Rozpoznanie:** model DINOv2 nájde na obraze mačku.
2. **Vzdialenosť:** Depth Anything V2 odhadne, ako ďaleko sú jednotlivé časti obrazu.
3. **Podlaha:** algoritmus RANSAC nájde rovinu podlahy. Čo z nej vyčnieva, je prekážka.
4. **Mapa:** softvér sleduje výrazné body medzi snímkami, vypočíta vlastný pohyb a nakreslí voľný a obsadený priestor.
5. **Trasa:** plánovač vyberie cestu a počíta aj so šírkou vetiev.

Mapovanie a určovanie polohy sa v robotike spolu nazýva SLAM: stroj si naraz tvorí mapu a hľadá na nej svoje miesto. Podobnú úlohu riešia robotické vysávače.

Malé chyby sa pritom sčítavajú. Ak je zlý odhad vzdialenosti, zlá je aj mapa a stromček si naplánuje nevhodnú trasu. Podľa Hackaday bolo preto dôležité opraviť aj drobné chyby.

## Či to funguje

Stromček na zavolanie naozaj príde, hoci sa mu zrejme páči pri babke. Mačku to veľmi neohúrilo. V jednom komentári pod článkom sa píše, že iná mačka by útek brala ako hru.

Hackaday neuvádza celkovú cenu, čas stavby ani výdrž batérie. Nepíše ani o zverejnenom kóde celého stromčeka, hlavné stavebné prvky sú však dostupné na GitHube.

## Čo to znamená pre vás

Na tento nápad vianočný stromček nepotrebujete. Rovnaký podvozok unesie rastlinu, ktorá ide za svetlom, alebo malý stolík. Najskôr rozhýbte kolesá na diaľkové ovládanie, potom pridajte kameru a až nakoniec mapu.

Pred stavbou niečoho podobného myslite na bezpečnosť:

- Ťažké časti dajte čo najnižšie, aby sa robot neprevrátil.
- Jazdite pomaly a pridajte vypínač, ktorý odpojí napájanie.
- Lítiovú batériu nabíjajte pod dohľadom a chráňte ju pred nárazmi a hryzením.
- Na pohyblivý stromček nedávajte osvetlenie zo zásuvky. Kábel sa môže zachytiť v kolesách.
- Sklenené ozdoby držte ďalej od zvierat a detí.

Ak chcete stromček iba ochrániť, jednoduchšie je pripevniť ho k stene alebo ohradiť. Robot je zábavnejší a pri stavbe sa naučíte niečo o rozpoznávaní obrazu a navigácii.

Zdroj: [Hackaday](https://hackaday.com/2026/12/31/christmas-tree-evades-cat-uses-its-motors-to-travel-the-world/), [LeRobot](https://github.com/huggingface/lerobot), [AlohaMini](https://github.com/liyiteng/AlohaMini)
