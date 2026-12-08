---
title: "ASUS vydal BIOS, ktorý opravuje výzvy BitLocker na doskách AM5"
description: "Beta BIOS 2102 pokrýva dosky radu 600 a 800."
cover: "/images/library/lib-hw-gpu-card/cover.webp"
coverAlt: "Grafická karta pre stolový počítač"
coverCredit: "Foto: Evan-Amos / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Sapphire-Radeon-HD-5570-Video-Card.jpg"
tags: [it-správy, hardvér, základné dosky, bezpečnosť]
date: 2026-02-25 23:15
---

ASUS vydal nový beta BIOS pre svoje základné dosky AM5, ktorý opravuje problém, pre ktorý Windows pri každom štarte žiadal kľúč na obnovenie BitLockeru. Wccftech 25. februára 2026 informoval, že beta BIOS 2102 problém rieši na doskách série 600 a 800 pre procesory AMD Ryzen. ASUS problém uznal vo vlákne na svojom fóre ROG.

## Čo sa pokazilo

Majitelia dosiek ASUS AM5 hlásili, že po aktualizácii firmvéru sa ich počítač pri každom štarte zastavil na obrazovke obnovenia BitLockeru. BitLocker je šifrovanie diskov zabudované vo Windows. Keď zistí zmenu v zavádzacom prostredí, ktorej nedôveruje, disk zamkne a žiada 48-miestny kľúč na obnovenie. Kto ho nemal uložený, mohol prísť o prístup k údajom.

Podľa Wccftech problém podľa hlásení spôsobil beta BIOS 2101. Táto verzia priniesla na dosky firmvérový balík AMD AGESA 1.3.0.0a.

## Bežné riešenia nepomohli

Mnohí postihnutí používatelia skúsili štandardné kroky a výzva zostala. Patrilo k nim vypnutie BitLockeru pred aktualizáciou BIOS, návrat k staršiemu BIOS, opätovné nahratie staršej verzie, vymazanie bezpečnostného čipu TPM, zmazanie kľúčov Secure Boot a úplné vymazanie CMOS. Podľa Wccftech to, že tieto kroky nepomohli, ukazovalo skôr na poškodené záznamy Secure Boot než na jednoduché nastavenie.

## Oprava

Nový beta BIOS s označením 2102/1642 si zachováva aktualizáciu AGESA 1.3.0.0a z verzie 2101 a odstraňuje výzvy BitLockeru. Popisky obrázkov v článku spomínajú napríklad dosku ROG Strix X670E-E a série ROG Crosshair, Strix, ProArt a TUF X870.

## Čo majú používatelia robiť

Majitelia dosiek ASUS AM5, ktorí nainštalovali verziu 2101 a vidia opakované výzvy na obnovenie, by mali prejsť na 2102. Všeobecne platí, že kto používa BitLocker, mal by mať uložený kľúč na obnovenie, napríklad v konte Microsoft alebo na papieri, a pred každou aktualizáciou BIOS BitLocker pozastaviť. Keďže 2102 je stále beta, kto problém nemá, môže počkať na finálnu verziu.

Zdroj: [Wccftech](https://wccftech.com/asus-rolls-out-new-bios-to-fix-bitlocker-recovery-issues-on-its-am5-motherboards/), 25. februára 2026
