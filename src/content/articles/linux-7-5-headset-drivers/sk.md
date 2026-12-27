---
title: "Linux 7.5 ukáže stav batérie bezdrôtových headsetov Logitech a HP HyperX"
description: "Dva nové ovládače v jadre čítajú stav batérie headsetov Logitech PRO X 2 LIGHTSPEED a HyperX Cloud III Wireless. Pribudla aj podpora grafického tabletu."
cover: "/images/library/lib-creative-studio/cover.webp"
coverAlt: "Réžia nahrávacieho štúdia"
coverCredit: "Foto: Iconicarecordings / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Iconica_Vegas_Recording_Studio,_Control_Room.jpg"
tags: [it-správy, linux, gaming, linux-kernel]
date: 2026-12-27 07:05
image: /articles/linux-7-5-headset-drivers/share-sk.jpg
---

Linux 7.5 dokáže zobraziť stav batérie ďalších bezdrôtových herných headsetov. Medzi aktualizácie pre vstupné zariadenia sa dostali dva nové ovládače, jeden pre Logitech a druhý pre modely HP HyperX. Napísal o tom 26. decembra web Phoronix.

Zmeny prišli cez subsystém HID. Je to časť jadra, ktorá sa stará o klávesnice, myši, grafické tablety, herné ovládače a podobné príslušenstvo.

## Dva nové ovládače pre headsety

Ovládač pre Logitech sa volá hid-logitech-headset. Údaje o batérii číta z bezdrôtových herných headsetov cez kanál, ktorý si výrobca vyhradil na vlastné účely. Prvým podporovaným zariadením je PRO X 2 LIGHTSPEED.

Ovládač pre HP má názov hid-hp. Okrem stavu batérie hlási aj to, či je headset pripojený. Vyskúšaný je zatiaľ len na jednom modeli, HyperX Cloud III Wireless. Ak máte iný headset HyperX, nepočítajte s istotou, že bude fungovať, kým to niekto nepotvrdí.

Kvality zvuku sa ani jeden z ovládačov netýka. Ide o stavové informácie, ktoré môže jadro odovzdať ďalším programom.

## Viac podpory aj pre SteelSeries

Aktualizácia rozširuje aj podporu produktov SteelSeries. Systém už pozná headset Arctis Pro Wireless a myš Rival 3 Wireless vie nahlásiť stav batérie.

Zapadá to do dlhšieho vývoja. Linux 7.4, vydaný 20. decembra, už priniesol ovládač, ktorý ukazuje stav batérie a nabíjania viacerých herných myší Pulsar. Vo verzii 7.5 k nemu pribúda herná myš značky Akko.

## Notebooky, handheld a grafický tablet

Zvyšok zoznamu sa týka celkom iného hardvéru:

- **ASUS Zenbook Duo:** viaceré opravy klávesnice v notebooku s dvoma displejmi.
- **Lenovo X13:** podsvietenie klávesnice v odnímateľnom obale.
- **Lenovo Legion Go:** opravy v obsluhe ovládačov tohto handheldu.
- **XP-Pen Artist 12:** podpora grafického tabletu cez ovládač UCLogic.

## Kedy sa to dostane do vášho počítača

Linux 7.5 je stále vo vývoji. Phoronix očakáva stabilnú verziu približne koncom februára. Potom si každá distribúcia sama určí, kedy ju prevezme. Priebežne aktualizované systémy bývajú medzi prvými, vydania s dlhou podporou často zostávajú pri staršom jadre.

Či uvidíte ikonu batérie, závisí aj od vášho pracovného prostredia. Jadro dodá iba hodnotu a zobraziť ju musí iný program. Phoronix neuvádza, ktoré prostredia budú nové headsety ukazovať.

## Čo to znamená pre vás

Ak máte PRO X 2 LIGHTSPEED alebo Cloud III Wireless, stačí počkať, kým vaša distribúcia prejde na jadro 7.5. Aktuálnu verziu zistíte príkazom `uname -r` v termináli.

Ak používate iný model Logitech alebo HyperX, sledujte ďalšie verzie jadra. Nové ovládače často začínajú s jedným vyskúšaným zariadením a zoznam sa môže rozšíriť, keď používatelia nahlásia výsledky.

Zdroje: [Phoronix](https://www.phoronix.com/news/Linux-7.5-HID), [Phoronix (termín vydania)](https://www.phoronix.com/news/Linux-7.5-Networking-QUIC)
