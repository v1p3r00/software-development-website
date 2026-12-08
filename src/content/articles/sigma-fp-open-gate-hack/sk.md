---
title: "Úprava firmvéru dáva Sigma fp nahrávanie 3K raw v režime open gate"
description: "Bezplatný experimentálny mód nahráva 3000 x 2000 CinemaDNG pri 24 fps v 12 bitoch na externý SSD."
cover: "/images/library/lib-creative-camera/cover.webp"
coverAlt: "Telo bezzrkadlového fotoaparátu s plnoformátovým snímačom"
coverCredit: "Foto: Franz van Duns / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Sony_Alpha_7R_IV_elevated_front_view_of_camera_body_with_exposed_sensor.jpg"
tags: [it-správy, kreatívne nástroje, kamery, reverzné inžinierstvo]
date: 2026-09-30 13:45
---

Experimentálna úprava firmvéru umožňuje fotoaparátu Sigma fp nahrávať 3K surové video z celej plochy snímača. Mód pridáva možnosť 3K, ktorá zaznamenáva CinemaDNG v rozlíšení 3000 x 2000 pri 24 snímkach za sekundu v 12 bitoch a namiesto bežného výrezu 16:9 využíva celý snímač s pomerom 3:2. CineD o úprave informoval 30. septembra 2026.

## Čo úprava robí

Úprava pochádza od vývojára s menom Vitaly Li a bola zverejnená v používateľskej skupine Sigma fp na Facebooku. Do menu Quick Set fotoaparátu pridáva položku 3K. Záznam sa nedá ukladať na SD kartu, preto treba nahrávať na externé SSD. Jeden používateľ hlási približne 18 minút záznamu a možný ružový prvý snímok v každom klipe. Build je otestovaný iba na firmvéri 5.02.

Li stav projektu opisuje jasne: používanie je na vlastné riziko a práca stále pokračuje.

## Ako to funguje

Inštalácia skopíruje dva súbory do koreňového priečinka SD karty. Podľa dokumentácie open source projektu fpSup pre Sigma fp na GitHube kód beží z pamäte RAM cez súbor AutoRun.txt a do flash pamäte fotoaparátu sa nič nezapisuje. Po vymazaní súboru a studenom štarte s vybratou batériou sa fotoaparát vráti do pôvodného stavu.

[Projekt fpSup](https://github.com/ijigen/fpSup) ponúka aj vlastný build open gate s názvom OG3K, zatiaľ vo verzii alfa. Podľa CineD ukladá surový obraz 3024 x 2010 s výrezom DNG 3008 x 2000, ponúka 8, 10 a 12-bitový CinemaDNG a uvádza snímkové frekvencie od 23,976 do 100 snímok za sekundu. Na nahrávanie treba vypnúť výrez Super35 a snímku po snímke bol overený iba režim 25p so 180-stupňovou uzávierkou.

## Prečo je to dôležité

Sigma fp z roku 2019 patrí medzi najmenšie fotoaparáty s plnoformátovým snímačom, ktoré nahrávajú surový CinemaDNG. Jej snímač má pomer 3:2, ale vo videu oficiálne zaznamenáva len plochu 16:9. Nahrávanie open gate využíva celú výšku snímača, takže filmári môžu záber dodatočne upraviť, orezať ho na vertikálne video alebo použiť anamorfné objektívy.

Open gate je pri novších filmových a hybridných fotoaparátoch bežný. Komunitná úprava tak sedemročnému fotoaparátu dáva funkciu, ktorú výrobca nikdy nepridal. Majitelia by mali počítať s tým, že neoficiálne úpravy firmvéru môžu spôsobiť chyby a výsledky ešte nie sú úplne otestované.

Zdroj: [CineD](https://www.cined.com/sigma-fp-open-gate-hack-3k-32-cinemadng-12-bit-raw-full-sensor-readout/), 30. septembra 2026
