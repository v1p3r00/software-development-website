---
title: "Vianočná ozdoba zazvoní vždy, keď ňou preletí mión z kozmického žiarenia"
description: "Sean Hodgins postavil detektor s čipom ESP32-S3 a návrh zverejnil na GitHube. Ozdoba reaguje aj na bežné žiarenie z okolia."
cover: "/images/library/lib-maker-solder-2/cover.webp"
coverAlt: "Domáci elektronický pracovný stôl s nástrojmi a súčiastkami"
coverCredit: "Foto: James Bastow / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Electronics_workbench.jpg"
tags: [it-správy, maker, science]
date: 2026-12-30 07:00
image: /articles/muon-detector-christmas-bell/share-sk.jpg
---

Sean Hodgins stojí za ozdobou na vianočný stromček, ktorá rozozvučí malý zvonček vždy, keď zachytí mión. Mión je častica, ktorá vzniká pôsobením kozmického žiarenia. Projekt predstavil 29. decembra 2026 web Hackaday. Návrh je na GitHube, takže si ho môže ktokoľvek preštudovať alebo sa ho pokúsiť postaviť.

Zámerom bolo ozdobiť stromček niečím, čo sa čo najviac blíži skutočným hviezdam.

## Čo je mión

Kozmické žiarenie tvoria rýchle častice z vesmíru. Keď narazia do hornej vrstvy atmosféry, vznikajú nové častice a jednou z nich je mión. Podobá sa elektrónu, je však oveľa ťažší. Mnoho miónov dopadne až na zem a nepozorovane prejde strechou, nábytkom aj ľuďmi.

Vidieť ani cítiť ich nemožno, preto treba detektor. Veľké stoja vo výskumných ústavoch, jednoduchá verzia sa však zmestí aj na stromček.

## Ako ho ozdoba zachytí

Vo vnútri sú dva kusy špeciálneho plastu, takzvaného scintilátora, vzdialené od seba 15 mm. Keď nimi prejde častica, plast veľmi slabo zablikne. Snímač na každom kuse, kremíkový fotonásobič, premení záblesk na elektrický impulz.

Impulz trvá asi 100 nanosekúnd, čo je pre malý riadiaci čip v ozdobe príliš krátko. Obvod ho preto predĺži na 20 mikrosekúnd. Potom ho prečíta ESP32-S3, lacný riadiaci čip s Wi-Fi.

Dôležité je, že plasty sú dva. Ak zablikajú takmer naraz, pravdepodobne nimi prešla tá istá častica a zrejme to bol mión. Ak zablikne len jeden, zdroj je skôr v okolí, napríklad radón vo vzduchu alebo ciferník starých hodiniek s rádiom.

## Zvonček, svetlo a webová stránka

Pri pravdepodobnom mióne malý servomotor rozozvučí zvonček a svetlo sa zmení na modrozelené. Pri žiarení z okolia ozdoba ticho cvakne a zasvieti načerveno. Čip prevádzkuje aj webovú stránku so živými údajmi. Napája ho nabíjateľná batéria typu 18650.

Svetlo zvonka by snímače rušilo. Plast je preto obalený hliníkovou fóliou a čiernou páskou a uložený v puzdre z 3D tlačiarne. K snímaču ho pritláča pena a optický gél.

https://www.youtube.com/watch?v=GhGmhIRKtfk

## Základom je výukový projekt

Ozdoba vychádza z projektu Cosmic Watch, za ktorým stojí Spencer Axani s kolegami a ktorého stránka je na serveri americkej univerzity MIT. Vysvetľuje, ako postaviť malý detektor miónov, a návrh opisuje aj vedecký článok.

## Čo to znamená pre vás

Je to dobrý námet na fyzikálny krúžok alebo dielňu, lebo výsledok sa dá merať aj počuť. Na prvé pokusy so spájkovačkou je však náročný. Snímače pracujú s napätím 29 voltov, puzdro nesmie prepúšťať žiadne svetlo a s batériou treba zaobchádzať opatrne.

Ako bezpečnostné zariadenie ozdobu nepoužívajte. Ukazuje, že žiarenie je všade okolo nás, nie je to však kalibrovaný merač radónu ani dávky. Ak máte obavy z radónu v byte, dajte si urobiť certifikované meranie.

Zdroj: [Hackaday](https://hackaday.com/2026/12/29/a-muon-was-detected-to-ring-this-bell/)
