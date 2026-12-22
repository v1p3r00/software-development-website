---
title: "Hedgewars 1.1.0 prichádza po rokoch s novým generátorom máp, režimom Monarchy a serverom v Ruste"
description: "Bezplatná delostrelecká hra v štýle Worms má grafiku HiDPI, rozhranie v Qt6, lepších počítačových súperov a server s opätovným pripojením."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Herná zostava PC s monitorom, klávesnicou a reproduktormi"
coverCredit: "Foto: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-správy, gaming, open-source, stratégia]
date: 2026-12-22 07:07
image: /articles/hedgewars-1-1-0/share-sk.jpg
---

Hedgewars, bezplatná otvorená delostrelecká hra o bojujúcich ježkoch, má po mnohých rokoch novú verziu. O vydaní 1.1.0 informuje GamingOnLinux 21. decembra. Prináša nový generátor máp, nový štýl hry viacerých hráčov a jednu experimentálnu zbraň. Technické zmeny zároveň prispôsobujú hru dnešným obrazovkám a systémom.

## O akú hru ide

Hedgewars vznikol ako klon hry Worms. Tímy sa striedajú na dvojrozmernej mape a snažia sa vyradiť súperových ježkov zbraňami, ktoré siahajú od bežných až po absurdné. Vlastný opis hry sľubuje „ružových ježkov s poriadnym sebavedomím“ a boje „od hlbín pekla po hlbiny vesmíru“. GamingOnLinux uvádza ako dátum vydania november 2006, hra má teda 20 rokov.

## Nový obsah

- **Generátor máp:** nová možnosť vytvára mapy metódou Wavefront Collapse. Terén skladá z malých dielov podľa pravidiel, ktoré určujú, čo môže byť vedľa čoho.
- **Monarchy:** nový štýl hry viacerých hráčov. Jeho pravidlá článok nevysvetľuje.
- **Sentry Bot:** nová zbraň, zatiaľ označená ako experimentálna.
- **Počítačoví súperi:** počítač oveľa lepšie zvláda viac než desať zbraní a herných modifikátorov.
- **Drobnosti:** pribudol nový klobúk, náhrobky a vlajky a hra je dostupná aj v nórčine (bokmål).

## Ostrejší obraz, nový server

Samotná hra aj jej menu plne podporujú obrazovky s vysokým rozlíšením (HiDPI), takže texty a tlačidlá už na 4K monitore nie sú drobné. Program s menu prešiel na Qt6, súčasnú generáciu tejto sady nástrojov. Veľkosť četu počas hry sa dá nastaviť a zlepšili sa aj ukazovatele na obrazovke.

Herný server je prepísaný do jazyka Rust. Podporuje IPv6, ukladá záznamy zápasov a používa tokeny na opätovné pripojenie, s ktorými sa má hráč po výpadku spojenia vrátiť do hry.

Z verzie 1.1.0 sa dá vstúpiť aj do miestností vytvorených vo verzii 1.0.0. V malej komunite je to dôležité, pretože nie každý aktualizuje v ten istý deň a do linuxových distribúcií sa nové balíky často dostanú neskôr.

## Čo to znamená pre vás

Hedgewars je zadarmo a má natívnu verziu pre Linux. GamingOnLinux ho na Steam Decku označuje ako hrateľný. Hráči sa v ťahoch striedajú, hra sa preto hodí na večer s priateľmi s rôznou úrovňou skúseností. Lepší počítačoví súperi zasa potešia, ak hráte sami.

Pred inštaláciou si skontrolujte číslo verzie. Balík vo vašej distribúcii môže byť ešte 1.0.0, vtedy hľadajte nové vydanie na webe projektu. Ak máte 4K monitor alebo malý notebook s vysokým rozlíšením, oplatí sa aktualizovať už kvôli škálovaniu. Sentry Bot berte ako skúšobnú funkciu a vynechajte ho zo zápasov, na ktorých výsledku vám záleží.

Zdroj: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/classic-free-and-open-source-worms-clone-hedgewars-1-1-0-brings-major-new-features/)
