---
title: "AI pomohla odomknúť skrytý prepínač stmievania v OLED monitore Gigabyte"
description: "Neoficiálny firmvér pre MO27Q28G mení jediný bajt. Vyskúšaný je iba na jednom monitore a nepodarená inštalácia môže displej zničiť."
cover: "/images/library/lib-hw-monitor/cover.webp"
coverAlt: "Herný monitor zobrazujúci testovací obrazec"
coverCredit: "Foto: Lucasbosch / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:EIZO_Foris_FG2421_VGA_computer_monitor_displaying_test_pattern.png"
tags: [it-správy, reverse-engineering, hardware]
date: 2026-12-26 07:29
image: /articles/gigabyte-oled-ai-firmware/share-sk.jpg
---

Pre herný monitor Gigabyte MO27Q28G vznikol neoficiálny firmvér, s ktorého tvorbou pomáhal model AI. Upravená verzia odomyká položku v menu, ktorú Gigabyte necháva neaktívnu, a umožňuje vypnúť automatické stmievanie obrazu. O projekte písal Wccftech 24. a 25. decembra.

Autorstvo patrí majiteľovi monitora, ktorý na Reddite vystupuje ako u/babelenong. Použitým modelom je podľa príspevku Claude Opus 5.5 od firmy Anthropic.

## Čo prekážalo

Monitor má funkciu Static Control. Keď zistí obraz, ktorý sa takmer nemení, postupne zníži jas, aby chránila OLED panel.

Pri hraní to môže rušiť. V hre Path of Exile 2 obraz počas tmavších scén postupne tmavol. Wccftech spomína aj tmavé filmy a dlhé večerné programovanie ako situácie, pri ktorých sa stmievanie objaví.

Možnosť vypnúť ho v menu OLED Care existuje, v pôvodnom firmvéri F06 je však zamknutá.

## Jeden zmenený bajt

Analýza súboru s firmvérom pomocou modelu AI odhalila miesto, ktoré zámok riadi. Podľa opisu projektu sa zmenil presne jeden bajt, z 01 na 00. Všetko ostatné je rovnaké ako vo verzii F06 od Gigabyte.

Static Control zostáva po inštalácii zapnutý. Používateľ ho musí vypnúť v menu.

Verzia F06 dostala prednosť pre obraz v režime HDR, ktorý má byť podľa príspevku lepší než v novších verziách. Úprava F07, F08 ani novších vydaní sa neplánuje.

## Riziká

Príspevok hovorí o takmer týždni používania bez problémov. To je krátky čas a firmvér je navyše vyskúšaný iba na jednom monitore. Na ďalších kusoch ho nikto nezávisle neoveril.

Vážne treba brať tri nebezpečenstvá:

- **Nefunkčný monitor.** Ak inštalácia zlyhá, displej môže prestať fungovať. Projekt odporúča mať poruke pôvodný inštalátor F06.
- **Záruka.** Nejde o oficiálne vydanie Gigabyte a Wccftech upozorňuje na možné problémy so zárukou.
- **Vypálenie obrazu.** Stmievanie chráni panel. Bez neho môžu nehybné časti obrazu, napríklad herné menu alebo panel úloh, skôr zanechať trvalé stopy.

Na iných modeloch monitorov sa použitie súboru neodporúča.

## Čo to znamená pre vás

Ak vám stmievanie OLED monitora prekáža, začnite bezpečnými krokmi. Pozrite si menu OLED Care, vyhľadajte oficiálny firmvér a napíšte podpore výrobcu, že o túto možnosť máte záujem. Inštalovať upravený firmvér z internetu na drahý monitor sa väčšine ľudí pre riziko neoplatí.

Ak takú ochranu predsa vypnete, nastavte si vypínanie obrazovky a nechajte monitor pravidelne vykonať cyklus Pixel Clean. Odporúča to aj samotný projekt.

Prípad tiež ukazuje, že modely AI začínajú pomáhať pri práci, ktorá si predtým žiadala skúsenosti s reverzným inžinierstvom. Model dokáže nájsť bajt, škodu za pokazený monitor však nezaplatí.

Zdroje: [Wccftech, 24. decembra](https://wccftech.com/gamer-uses-ai-to-develop-custom-firmware-for-gigabyte-oled-that-let-him-disable-static-control-dimming/), [Wccftech, 25. decembra](https://wccftech.com/claude-opus-5-5-gigabyte-oled-mod-path-of-exile-2/)
