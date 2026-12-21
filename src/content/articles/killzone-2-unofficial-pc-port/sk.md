---
title: "Killzone 2 má neoficiálny natívny port pre PC so 4K, neobmedzeným fps a myšou"
description: "K2XPC 1.0 prekladá kód strieľačky z PS3 tak, aby bežala natívne na Windowse. Hru a aktualizácie 1.28 a 1.29 si musí hráč zabezpečiť sám."
cover: "/images/library/lib-gaming-pc/cover.webp"
coverAlt: "Herná zostava PC s monitorom, klávesnicou a reproduktormi"
coverCredit: "Foto: Brian Wong / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Gaming_PC-Setup_-_Astaroth-_The_Completed_System.jpg"
tags: [it-správy, gaming, modding, killzone]
date: 2026-12-21 07:37
image: /articles/killzone-2-unofficial-pc-port/share-sk.jpg
---

Killzone 2, strieľačka štúdia Guerrilla Games pre PlayStation 3 z roku 2009, sa dá teraz spustiť natívne na počítačoch s Windowsom vďaka neoficiálnemu fanúšikovskému projektu K2XPC. Verzia 1.0 portu je dostupná na GitHube pod účtom dodoflump a web DSOGaming o nej informoval 20. decembra. Port podporuje rozlíšenie až 4K, snímkovú frekvenciu nad pôvodných 30 fps z konzoly a plné ovládanie klávesnicou a myšou.

## Ako K2XPC funguje

Podľa popisu projektu K2XPC nie je emulátor. Kód hlavného procesora PS3 a programy pre jednotky SPU sa raz, vopred, preložia do natívneho kódu x86-64 priamo na počítači hráča. Grafiku vykresľuje vlastný renderer projektu postavený na Vulkane. DSOGaming píše, že port rozdeľuje úlohy z PS3 až do šiestich pracovných vlákien a ďalšie vlákna používa na iné úlohy.

Pri prvom spustení port zostaví všetky shadery a pipeline, ktoré kampaň potrebuje, takže neskôr sa hra pri kompilácii shaderov nezasekáva. Podľa DSOGaming tento krok trvá na rýchlom počítači približne minútu. Efekty ako rozmazanie pohybu, hĺbka ostrosti, bloom, odlesky šošovky, vinetácia a filmové zrno počíta grafická karta.

Podporované sú európske vydanie (BCES00081) aj americké vydanie (BCUS98116), hoci americká verzia je podľa popisu menej otestovaná.

## Funkcie a výkon

Nastavenia ponúkajú rozlíšenie od 720p po 4K v okne, v okne bez rámu alebo na celej obrazovke. Snímková frekvencia sa dá obmedziť v rozsahu 30 až 120 fps, prispôsobiť obnovovacej frekvencii monitora alebo nechať úplne bez obmedzenia. Vyhladzovanie hrán môže zostať pôvodné, dá sa vypnúť alebo nastaviť na 2x až 8x MSAA. Upraviť sa dá aj zorné pole a jednotlivé efekty dodatočného spracovania.

DSOGaming uvádza dve testovacie zostavy. Procesor Intel Core i7-13700KF s kartou Nvidia RTX 3080 dosiahol 120 fps v rozlíšení 1440p a AMD Ryzen 7 5800X3D s kartou Radeon RX 6700 XT držal stabilných 60 fps v 4K. Popis projektu uvádza na zostave s RTX 3080 priemer 245 fps v 720p.

Podpora myši zahŕňa priamy vstup myši a zmenu priradenia tlačidiel. Fungujú aj ovládače Xbox, DualShock 4 (vrátane pohybových senzorov) a DualSense. Voliteľné nastavenie podľa DSOGaming znižuje oneskorenie ovládača z približne 70 ms na približne 19 ms. Port ponúka 16 jazykov vrátane pôvodného francúzskeho, talianskeho, nemeckého, španielskeho, poľského a ruského dabingu. Kláves F9 vytvorí hlásenie o chybe so snímkou obrazovky a záznamom snímok.

## Čo musí hráč dodať

K2XPC neobsahuje žiadne herné dáta. Popis projektu uvádza, že projekt „neobsahuje nič z hry“ a „nikdy nič nedešifruje“. Hráč potrebuje vlastnú kópiu disku Killzone 2, teda priečinok s adresárom PS3_GAME, ďalej aktualizáciu 1.29, ktorej súbor EBOOT treba dešifrovať a uložiť ako EBOOT.elf, a dátové súbory z aktualizácie 1.28. Na dešifrovanie aktualizácií popis odporúča externé nástroje ako PyKG, PS3 Binary Decrypter alebo emulátor RPCS3. Spúšťač súbory skontroluje a upozorní, ak niečo chýba.

Systémové požiadavky sú 64-bitový Windows 10 alebo 11, grafická karta s podporou Vulkanu, procesor s podporou AVX2 (Intel štvrtej generácie a novší alebo AMD Ryzen a novší) a približne 300 MB voľného miesta navyše k herným súborom.

Popis projektu uvádza, že Killzone je ochranná známka spoločnosti Sony Interactive Entertainment a že K2XPC je fanúšikovský projekt, ktorý nevytvorila ani neschválila spoločnosť Sony ani Guerrilla Games. DSOGaming ani stránka projektu neuvádzajú žiadne vyjadrenie Sony k portu.

## Rušný rok pre Killzone na PC

K2XPC patrí k viacerým fanúšikovským projektom, ktoré prinášajú exkluzívne hry z PlayStationu na PC bez emulácie. Web Generation Amiga v novembri písal o projekte Project Pyrrhus, samostatnej statickej rekompilácii Killzone 2 pre DirectX 12, ktorá bola vtedy hrateľná len čiastočne. DSOGaming informoval aj o neoficiálnych portoch prvého Killzone a Killzone Shadow Fall pre PC. Doteraz hráči na PC spúšťali Killzone 2 cez emulátor RPCS3.

## Čo to znamená pre vás

Ak vlastníte diskovú verziu Killzone 2 a konzolu PS3, z ktorej viete disk a aktualizácie zálohovať, môžete teraz hrať kampaň na modernom PC s vysokou snímkovou frekvenciou a mierením myšou. Príprava si vyžaduje trochu práce, pretože aktualizácie treba dešifrovať samostatnými nástrojmi. Pri chybách pomôže vývojárovi hlásenie cez kláves F9.

Zdroj: [DSOGaming](https://www.dsogaming.com/news/killzone-2-finally-gets-an-optimized-pc-port-with-4k-uncapped-fps-and-keyboard-mouse-support/), [K2XPC na GitHube](https://github.com/dodoflump/K2XPC), [Generation Amiga](https://www.generationamiga.com/?p=36911)
