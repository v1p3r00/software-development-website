---
title: "Microsoft: decembrová aktualizácia Windows 11 na niektorých PC zlyháva, môže byť nutná reinštalácia"
description: "KB5135566 na niektorých PC s Windows 11 24H2, 25H2 a 26H2 zlyháva s chybou 0x800f081f. Ak nepomôže automatická oprava, prichádza reinštalácia."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Podsvietená klávesnica notebooku"
coverCredit: "Foto: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-správy, windows, microsoft]
date: 2026-12-19 07:35
image: /articles/windows-december-update-reinstall/share-sk.jpg
---

Microsoft potvrdil, že decembrová bezpečnostná aktualizácia Windows 11 z roku 2026, KB5135566, sa na niektorých počítačoch nenainštaluje a zobrazí chybu 0x800f081f. Ak problém nevyrieši automatická oprava, ktorú Microsoft posiela cez Windows Update, používatelia budú možno musieť preinštalovať aktuálnu verziu Windows, aby aktualizácie znova fungovali. Informovali o tom 17. a 18. decembra BleepingComputer a Wccftech.

## V čom je problém

Chyba sa týka Windows 11 vo verzii 24H2 a novších, teda aj 25H2 a 26H2. Podľa Microsoftu sa na niektorých zariadeniach aktualizácia nenainštaluje a zobrazí sa chyba 0x800f081f. Servisné upozornenie s označením WI1588828 uvádza, že aktualizácia sa môže úspešne stiahnuť, inštalácia však zlyhá, niekedy až pri 99 percentách.

Microsoft uvádza, že problém sa môže objaviť na zariadeniach, kde je nainštalovaná aktualizácia Windows vydaná 28. októbra 2026 alebo neskôr, napríklad voliteľná októbrová ukážková aktualizácia KB5127936. Firma chybu priznala po tom, ako ju používatelia hromadne hlásili na fóre Microsoft Q&A a na Reddite.

## Riešenie: najprv automatická oprava, potom reinštalácia

V aktualizácii prehľadu Windows release health Microsoft uvádza, že zasiahnuté zariadenia môžu decembrovú aktualizáciu nainštalovať po automatickej oprave cez Windows Update. Niektoré počítače sa takto opravia bez zásahu používateľa. Wccftech upozorňuje, že Microsoft problém označil za zmiernený, trvalá oprava ani termín však zatiaľ nie sú.

Ak sa zariadenie automaticky neopraví, Microsoft odporúča možnosť obnovenia „Opraviť problémy pomocou služby Windows Update“. Tá preinštaluje aktuálnu verziu Windows a zachová aplikácie, osobné súbory aj nastavenia. Postup:

1. Otvorte Štart, potom Nastavenia, Systém a Obnovenie.
2. V časti „Opraviť problémy pomocou služby Windows Update“ zvoľte „Preinštalovať teraz“.

Ak sa tlačidlo „Preinštalovať teraz“ nezobrazí, Microsoft odkazuje na článok podpory o riešení problémov preinštalovaním aktuálnej verzie Windows. Reinštalácia na mieste môže trvať dlho. Jeden komentár čitateľa pod článkom BleepingComputer, ktorý Microsoft nepotvrdil, hovorí o oprave trvajúcej asi tri hodiny.

## Rok problémov s aktualizáciami

Nejde ani zďaleka o prvý problém s inštaláciou aktualizácií Windows 11 v roku 2026. BleepingComputer pripomína viacero prípadov: v marci Microsoft stiahol ukážkovú aktualizáciu KB5079391 pre chyby 0x80073712. V máji opravil zlyhania inštalácie s chybou 0x800f0922 pri májovej bezpečnostnej aktualizácii KB5089549. O mesiac neskôr niektoré aktualizované počítače s 24H2 a 25H2 nemohli inštalovať mesačné aktualizácie. V novembri Microsoft potvrdil, že novembrové bezpečnostné aktualizácie zlyhávajú na systémoch s októbrovou ukážkovou aktualizáciou.

## Čo bude ďalej

Microsoft plánuje problém vyriešiť v niektorej z budúcich aktualizácií Windows. Dovtedy počítače, ktoré na chybe uviazli, nedostanú decembrové bezpečnostné opravy a zostávajú vystavené zraniteľnostiam opraveným tento mesiac.

## Čo to znamená pre vašu firmu

- V prehľadoch aktualizácií vyhľadajte zariadenia s Windows 11, ktoré hlásia chybu 0x800f081f alebo nemajú nainštalovanú KB5135566.
- Nechajte automatickej oprave čas a na zariadeniach, kde chyba pretrváva, použite obnovenie „Preinštalovať teraz“. Naplánujte ho mimo pracovného času, môže trvať hodiny.
- Venujte pozornosť počítačom s voliteľnou októbrovou ukážkovou aktualizáciou KB5127936. Zvážte zadržiavanie voliteľných ukážkových aktualizácií na produkčných zariadeniach.
- Kým nepríde oprava, považujte uviaznuté počítače za neaktualizované a podľa možností obmedzte ich vystavenie.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/microsoft/microsoft-warns-update-failures-may-require-a-windows-reinstall/), [Wccftech](https://wccftech.com/microsoft-says-some-windows-11-users-may-have-to-reinstall-the-operating-system-just-to-get-security-updates-working-again/)
