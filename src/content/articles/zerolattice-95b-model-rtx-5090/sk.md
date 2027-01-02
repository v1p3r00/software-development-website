---
title: "ZeroLattice zmestí AI model s 95 miliardami parametrov do pamäte jednej RTX 5090"
description: "Vývojári uvádzajú vyše 320 tokenov za sekundu. Iný projekt spúšťa na tej istej karte video model s 482 miliardami parametrov priamo z SSD."
cover: "/images/library/lib-ai-gpu/cover.webp"
coverAlt: "Grafický procesor na grafickej karte"
coverCredit: "Foto: Marco123456789~enwiki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_G94_GPU_9600_GT.jpg"
tags: [it-správy, ai, hardware]
date: 2027-01-02 07:25
image: /articles/zerolattice-95b-model-rtx-5090/share-sk.jpg
---

Dva nezávislé projekty ukazujú, ako môžu veľmi veľké AI modely bežať na jedinej karte Nvidia GeForce RTX 5090, teda na spotrebiteľskom hardvéri s 32 GB pamäte. ZeroLattice vtesná celý jazykový model Mistral s 95 miliardami parametrov priamo do karty. Video model MAGI-2 so 482 miliardami parametrov sa zasa po častiach načítava z SSD. Web Wccftech ich porovnal 1. januára 2027.

Všetky uvedené rýchlosti pochádzajú od vývojárov. Nezávisle ich zatiaľ nikto neoveril.

## Prečo je problémom pamäť

Parametre modelu sú čísla, ktoré musia byť počas výpočtu po ruke. Grafická pamäť je veľmi rýchla, no je jej málo. Ak časť modelu čaká v systémovej pamäti alebo na disku, karta väčšinu času stojí.

Pomáha kvantizácia, ktorá ukladá každé číslo pomocou menšieho počtu bitov, podobne ako menšia a hrubšia verzia fotografie. Model sa zmenší, jeho odpovede však môžu byť menej presné.

## ZeroLattice: všetko v karte

ZeroLattice od Encodex je program napísaný práve na túto úlohu. Bežná 4-bitová verzia modelu potrebuje asi 58 GB. ZeroLattice ukladá rôzne časti s rôznou presnosťou a zmenší ju približne na 27 GB. Uvádzané rýchlosti na RTX 5090 sú:

- 4-bitový model, ktorý sa do pamäte karty nezmestí: 3,28 tokenu za sekundu
- silno stlačený model v obľúbenom programe llama.cpp: 203 tokenov za sekundu
- ZeroLattice: 320 až 333 tokenov za sekundu

Token je slovo alebo jeho časť, takže text vzniká oveľa rýchlejšie, než ho stihne ktokoľvek čítať. Pomáha aj stavba modelu. Skladá sa z mnohých špecializovaných častí a na jednom tokene pracuje iba asi 6,7 miliardy parametrov.

ZeroLattice dokáže naraz udržať aj text s dĺžkou približne dva milióny tokenov, vtedy píše rýchlosťou 244 tokenov za sekundu. Hľadanie detailov v takom dlhom texte je menej spoľahlivé. Niektoré pokusy zlyhali aj v testoch samotných vývojárov.

## Kvalita a obmedzenia

Podľa stránky projektu stlačenie v niektorých úlohách takmer neuškodí. V programátorskom teste s 50 úlohami ich ZeroLattice vyriešil 41 a llama.cpp 42. V teste práce s terminálom to bolo 28 z 50 oproti 32. Takéto malé vzorky hovoria o bežnom používaní len málo.

Prvá verzia zvláda iba text a kód, vyžaduje Linux a je určená pre generáciu Nvidia Blackwell. Samotný model je označený ako predbežná verzia.

## MAGI-2: prúdenie z disku

MAGI-2 od Sand AI vytvára video so zvukom. Aj pri 2 bitoch na číslo zaberá asi 128 GB, do karty sa teda nezmestí. Doplnok pre program ComfyUI preto presúva práve potrebné časti medzi grafickou pamäťou, systémovou pamäťou a SSD.

Testovacie video so 65 snímkami v rozlíšení 896x512 pixelov vzniklo so 64 GB systémovej pamäte za 194 sekúnd a so 128 GB za 172 sekúnd. Väčší rozdiel bol v zaťažení disku. Prvý počítač prečítal z SSD 714 GB, druhý 266 GB. Doplnok podporuje aj RTX 3090 a 4090 a pre karty s 12 GB existujú menšie verzie.

## Čo to znamená pre vašu firmu

Keď model beží na vlastnom počítači, dôverné dokumenty zostávajú vo firme a neplatíte za každú požiadavku. Tieto projekty naznačujú, že jeden výkonný stolný počítač môže stačiť aj na väčšie modely než doteraz.

Zatiaľ ich berte ako experiment. Najprv si overte licenciu, pretože jadro a váhy ZeroLattice sú zadarmo iba na nekomerčné použitie a firmy musia požiadať o komerčnú licenciu. Potom porovnajte odpovede s cloudovou službou na vlastných úlohách. Rýchlosť pomôže iba vtedy, keď sú výsledky dosť dobré.

Zdroj: [Wccftech](https://wccftech.com/massive-95b-482b-ai-models-can-now-run-on-a-single-rtx-5090-but-theres-a-big-difference-in-how-they-use-your-pcs-memory/), [ZeroLattice na GitHube](https://github.com/EncodexLabs/ZeroLattice)
