---
title: "Beta projektu Aurora Silicon prináša Linux na počítače Apple od M1 po M6"
description: "Projekt postavený na Asahi ponúka edície Omarchy, Fedora, Debian, Ubuntu a ďalšie. Úroveň podpory sa však pri jednotlivých čipoch líši."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Stolový počítač Apple Mac mini"
coverCredit: "Foto: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-správy, linux, apple]
date: 2026-12-24 07:25
image: /articles/aurora-silicon-linux-apple-m6/share-sk.jpg
---

Aurora Silicon, projekt s otvoreným kódom na spúšťanie Linuxu na počítačoch Apple, vydal 22. decembra svoju prvú betaverziu. Je určená pre Macy s vlastnými čipmi Apple od M1 po M6 a pre MacBook Neo s procesorom A18 Pro. Phoronix ho opisuje ako projekt poháňaný umelou inteligenciou a zdôrazňuje, že podpora sa pri jednotlivých čipoch líši.

## Prečo je taký rozsah nezvyčajný

Apple ovládače pre Linux neposkytuje, takže dobrovoľníci musia sami zisťovať, ako sa hardvér správa. Pri každej novej generácii to trvá.

Podľa portálu Phoronix hlavné jadro Linuxu dobre podporuje čipy M1 a M2. Asahi Linux, najznámejší projekt v tejto oblasti, pokrýva M3 a staršie. Ďalší projekt, Gravity Linux, pridal podporu M4 len o týždeň skôr. Aurora Silicon teraz tvrdí, že siaha až po M6.

Nový projekt vychádza z Asahi Linuxu a s firmou Apple nie je nijako spojený.

## Čo funguje

Najlepším príkladom je zatiaľ lacnejší notebook MacBook Neo. Projekt pri ňom uvádza 31 funkčných a tri čiastočne funkčné položky. Ako funkčné sú označené interný displej, grafická akcelerácia, Vulkan 1.4, Touch ID, reproduktory, kamera, Wi-Fi aj Bluetooth. Aj Phoronix považuje Neo za model, ktorý je v praxi podporovaný najlepšie.

Aurora Silicon používa vlastné grafické ovládače Vulkan a OpenGL. Dokáže spúšťať hry a iné programy určené pre procesory x86 a podporuje aj akceleráciu videa.

Stav ostatných modelov zachytáva verejný zoznam hardvéru na GitHube podľa čipov a výrobkov. Ide o vlastné údaje projektu a nezávislé testy neobsahuje ani jeden zo zdrojov.

## Ktorý Linux si môžete nainštalovať

Sú dve možnosti. Hlavnou edíciou projektu je Omarchy Mac, ktorá sa sťahuje samostatne. Druhou je inštalátor Aurora, momentálne vo verzii 0.2.0-beta.3, ktorý ponúka:

- Fedoru, Arch Linux ARM, Debian a NixOS s prostredím KDE Plasma alebo GNOME, prípadne s minimálnym rozhraním
- edíciu založenú na Ubuntu s prostredím GNOME alebo s minimálnym rozhraním

Projekt vyvíja aj ovládače, ktoré majú umožniť spustiť priamo na Macu Windows. Web uvádza iba to, že sa tak stane čoskoro, dátum chýba.

## Dva prístupy k tej istej úlohe

Hlavné jadro Linuxu postupuje pomalšie. Zmeny pre pripravovaný Linux 7.5 pridávajú notebookom s M5 len minimálnu podporu, ktorá stačí na spustenie textovej konzoly, ako sme písali 12. decembra. Výhodou tejto cesty je, že kód prejde kontrolou vývojárov jadra a neskôr sa dostane do všetkých distribúcií.

Aurora Silicon ponúka viac funkcií skôr, pri aktualizáciách a opravách však závisíte od jedného mladého projektu. Ako sa kód vytvorený s pomocou umelej inteligencie osvedčí dlhodobo, sa z prvej betaverzie posúdiť nedá.

## Čo to znamená pre vás

Ak na Macu pracujete, zatiaľ na ňom neexperimentujte. Ide o betaverziu, ktorá zasahuje do systému na disku.

Ak máte náhradný počítač, postupujte takto:

- V zozname zariadení projektu nájdite svoj presný model a overte každú funkciu, ktorú potrebujete, napríklad režim spánku, externý displej alebo mikrofón.
- Urobte úplnú zálohu a vyskúšajte, či sa z nej dá systém obnoviť.
- Pred začiatkom si prečítajte dokumentáciu k inštalácii vrátane časti o odstránení.

Pri M1 alebo M2 si projekt najprv porovnajte s Asahi Linuxom, pretože podpora týchto čipov mala na dozretie najviac času.

Zdroje: [Phoronix](https://www.phoronix.com/news/Aurora-Silicon-Beta), [Aurora Silicon](https://aurorasilicon.org/)
