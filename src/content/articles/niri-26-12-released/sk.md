---
title: "Niri 26.12 pridáva skratky pre aplikácie a animované presuny medzi plochami"
description: "Správca okien s posuvným rozložením pre Linux podporuje globálne skratky, sám zapína 10-bitové farby a opravuje úniky grafickej pamäte."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, open-source]
date: 2026-12-31 07:10
image: /articles/niri-26-12-released/share-sk.jpg
---

Niri 26.12, nová verzia správcu okien s posuvným rozložením pre Linux, vyšla 29. decembra 2026. Aplikáciám umožňuje zaregistrovať skratky platné v celom systéme, animuje okná pri presune medzi pracovnými plochami a opravuje viacero únikov grafickej pamäte. Phoronix o vydaní písal nasledujúci deň.

Niri je kompozítor pre Wayland, teda program, ktorý vykresľuje okná a odovzdáva im vstup z klávesnice a myši. Typické je preň rozloženie. Okná stoja v stĺpcoch na nekonečnom páse, ktorý sa posúva do strán, takže nové okno nikdy nezmenší ostatné.

## Skratky pre aplikácie aj jediný kláves

Aplikácie môžu o globálne skratky požiadať cez štandardný linuxový portál. Program na hlasový chat tak môže ponúknuť tlačidlo na hovorenie, ktoré funguje, aj keď je aktívne iné okno. Žiadosť treba potvrdiť v dialógu, na čo je potrebný program s nastaveniami GNOME alebo prostredie DMS vo verzii 2.2.

Vydanie rozlišuje aj stlačenie a pustenie klávesu. Prehľad okien tak môže otvoriť samotný modifikátor, napríklad kláves Super. Skratky sa lepšie rozpoznávajú na klávesniciach s iným než americkým rozložením, čo pomôže aj používateľom slovenskej klávesnice.

## Obraz, záznam a pamäť

- **Plynulejšie presuny:** okná smerujúce na inú plochu sú animované
- **10-bitové farby:** zapnú sa samy, ak ich podporuje monitor aj grafická karta
- **Premenlivá obnovovacia frekvencia:** dá sa obmedziť na okná na celú obrazovku, čo sa hodí pri hrách
- **Zdieľanie obrazovky:** zaznamenávané okno mimo záberu beží plnou rýchlosťou, predtým ho Niri spomalilo na jednu snímku za sekundu
- **Súkromie:** vybrané okná sa dajú zo zdieľanej obrazovky úplne skryť
- **Grafická pamäť:** opravených je niekoľko únikov

Grafickým tabletom sa už dajú okná presúvať a meniť ich veľkosť a aktívna oblasť tabletu môže sledovať používané okno. Výber pri snímke obrazovky sa dá pred uložením posunúť.

## Vzdialený prístup je hotový iba spolovice

Vstup zo vzdialených programov teraz prechádza cez skratky Niri, takže napríklad wayvnc dokáže plochu riadne ovládať. Oficiálny portál Remote Desktop, ktorý používa veľa programov na vzdialenú pomoc, podľa Phoronixu podporovaný zatiaľ nie je. Vzdialený prístup funguje s nástrojmi postavenými na protokoloch knižnice wlroots.

## Čo si overiť pred aktualizáciou

Jedna zmena môže narušiť existujúcu konfiguráciu. Záznamy `Super+Super_L` a `Super_L` sa teraz považujú za tú istú skratku, takže súbor s oboma spôsobí chybu. Vývojári prešli 1225 verejne dostupných konfigurácií a nenašli ani jednu, ktorej by sa to týkalo.

Nové skratky na prepínanie medzi panelmi, ktoré zlepšujú prístupnosť, sa do existujúcich konfigurácií nepridajú samy. Kto ich chce, musí ručne doplniť `Ctrl+Alt+Tab` a `Ctrl+Alt+Shift+Tab`. Na vlastnú kompiláciu je potrebný aspoň Rust 1.88.

## Čo to znamená pre vás

Ak už Niri používate, aktualizácia sa oplatí, najmä ak často zdieľate obrazovku alebo pracujete s tabletom. Najprv si uložte kópiu konfiguračného súboru. Ak s ním začínate, nainštalujte ho popri súčasnom prostredí a vyberte pri prihlásení, aby ste sa mohli kedykoľvek vrátiť. Počítajte s úpravou textového súboru, pretože tak sa Niri nastavuje. Ak potrebujete program na vzdialenú pomoc, pred prechodom ho vyskúšajte.

Zdroj: [Phoronix](https://www.phoronix.com/news/Niri-26.12-Released), [niri na GitHube](https://github.com/niri-wm/niri/releases/tag/v26.12)
