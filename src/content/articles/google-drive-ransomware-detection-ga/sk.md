---
title: "Detekcia ransomvéru v Google Drive je dostupná pre všetkých"
description: "Google tvrdí, že novší model odhalí 14-krát viac infekcií."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, ransomvér, cloud]
date: 2026-03-31 11:45
---

Google sprístupnil všetkým odhaľovanie ransomvéru a obnovu súborov v Google Drive. Obe funkcie, ktoré boli od septembra 2025 v betaverzii, majú zachytiť ransomvér v čase, keď šifruje súbory v počítači, a potom používateľom umožniť vrátiť súbory späť. Help Net Security o plnom vydaní informoval 31. marca 2026.

## Ako funguje odhaľovanie

Odhaľovanie beží v aplikácii Drive for desktop, ktorá synchronizuje súbory medzi počítačom a Google Drive. Ak je zapnuté, súbory sa kontrolujú počas synchronizácie do cloudu. Keď systém rozpozná súbory zašifrované ransomvérom, automaticky pozastaví synchronizáciu, aby poškodené verzie neprepísali dobré kópie v cloude. Cieľom je varovať používateľov skôr, než budú zasiahnuté všetky ich súbory.

Používatelia dostanú upozornenie v Drive a e-mailom. Správcovia dostanú výstrahy v Bezpečnostnom centre konzoly Google Admin a e-mailom.

Podľa Google využíva verzia pre všetkých jeho najnovší AI model a rozpozná viac druhov šifrovania ransomvérom a rýchlejšie než počas bety. Podľa oznámenia Google odhalí najnovší model štrnásťkrát viac infekcií, a tak poskytuje širšiu ochranu.

## Získanie súborov späť

Ak ransomvér zašifroval súbory v počítači, používatelia môžu z Drive obnoviť staršie, nezašifrované verzie. Drive ukáže, kedy podozrivá aktivita začala, a prevedie používateľa obnovou. Používatelia aj správcovia môžu naraz obnoviť veľa súborov do predchádzajúceho stavu. Obnova sa týka súborov zmenených za posledných 25 dní v Mojom disku, v časti Zdieľané so mnou a na interných aj externých zdieľaných diskoch.

## Nastavenia pre organizácie

Obe funkcie sú v organizáciách predvolene zapnuté. Správcovia ich môžu v konzole Admin zapnúť alebo vypnúť pre jednotlivé organizačné jednotky, takže to, či ich používateľ uvidí, závisí od nastavení firmy. V materiáloch, ktoré preskúmal Help Net Security, Google neuviedol konkrétne edície Workspace ani ceny.

## Prečo na tom záleží

Ransomvér zostáva jednou z najškodlivejších hrozieb pre firmy a synchronizácia s cloudom môže škody ešte rozšíriť: zašifrované súbory z notebooku sa skopírujú do cloudu a nahradia čisté verzie. Zastavenie synchronizácie pri prvom náznaku šifrovania a hromadná obnova menia Drive na nástroj na obnovu. Nenahrádza zálohy ani ochranu koncových zariadení.
Písali o tom aj: [Google Workspace Updates](https://workspaceupdates.googleblog.com/2026/03/ransomware-detection-and-file-restoration-for-Google-Drive-now-generally-available.html)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/google-drive-ransomware-detection-and-file-restoration/), 31. marca 2026
