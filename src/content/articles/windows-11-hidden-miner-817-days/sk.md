---
title: "Príspevok na Reddite: na PC s Windows 11 bežal 817 dní skrytý kryptominer"
description: "Program sa vydával za WindowsService.exe a vraj prežil aj preinštalovanie. Ide o výpoveď jedného človeka, príznaky si však overíte na každom PC."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Podsvietená klávesnica notebooku"
coverCredit: "Foto: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-správy, security, windows]
date: 2027-01-02 07:32
image: /articles/windows-11-hidden-miner-817-days/share-sk.jpg
---

Na Reddite sa objavilo svedectvo o kryptomineri, ktorý na počítači s Windows 11 bežal nepozorovane 817 dní. Informoval o ňom 1. januára 2027 web Wccftech. Program sa vydával za WindowsService.exe a podľa príspevku prežil aj preinštalovanie Windows.

Ide o výpoveď jediného človeka, ktorý vystupuje pod menom u/-magnanimous. Nezávislý rozbor tohto malvéru sme nenašli. Opísané príznaky sa napriek tomu oplatí poznať, pretože mnohé minery sa skrývajú podobne.

## Ako sa mu darilo skrývať

Kryptominer zarába kryptomenu na cudzom počítači. Majiteľ za to platí elektrinou, teplom, hlukom a pomalším strojom.

Tento sa podľa príspevku dostal do počítača 5. októbra 2024. Uložený bol v priečinku %LocalAppData%\Updates, ktorý Windows sám nevytvára. Naplánovaná úloha s názvom „Windows Service Task“ spúšťala súbor WindowsService.exe pri každom prihlásení. Samotná ťažba bežala v procese cmd.exe bez viditeľného okna. Využívala asi 99,8 % procesora a približne 2,4 GB pamäte.

V decembri 2024 prišlo na rad preinštalovanie Windows, pôvodný používateľský profil však zostal zachovaný. Priečinok s malvérom bol v tomto profile, takže sa vrátil spolu s ním.

## Prečo Správca úloh nemusí stačiť

Wccftech v článku opisuje aj vlastnú skúsenosť s takouto nákazou. Proces zmizol vždy, keď sa otvoril Správca úloh. Problém sa ukázal až pri hraní, keď nástroj RivaTuner Statistics hlásil nezvyčajne vysoké zaťaženie procesora.

TechRadar písal 14. decembra 2026 o ďalšom prípade z Redditu. Zamaskovaný miner XMRig tam spomalil vždy, keď sa otvoril Správca úloh. Pridal sa aj na zoznam výnimiek v programe Microsoft Defender, takže by ho úplná kontrola preskočila. V počítači bol podľa príspevku najmenej od marca 2025.

## Ako si skontrolovať vlastný počítač

Ani jeden z týchto príznakov sám osebe nákazu nedokazuje. Ak sa ich zíde viac, pozrite sa na počítač dôkladnejšie.

1. **Počúvajte a merajte.** Nechajte počítač desať minút nečinný. Ak ventilátory stále hučia a skrinka je horúca, niečo pracuje na pozadí. Zaťaženie si pozrite aj v inom nástroji, než je Správca úloh.
2. **Pozrite sa do priečinka.** Stlačte Windows + R, napíšte %LocalAppData% a potvrďte klávesom Enter. Overte, či tam nie je priečinok Updates s neznámymi programami.
3. **Prejdite naplánované úlohy.** Otvorte Plánovač úloh a jeho knižnicu. Hľadajte úlohy, ktoré pri prihlásení spúšťajú súbor z vášho používateľského priečinka.
4. **Skontrolujte výnimky Defendera.** V aplikácii Zabezpečenie systému Windows otvorte ochranu pred vírusmi a hrozbami, správu nastavení a potom vylúčenia. Odstráňte všetko, čo ste nepridali sami.
5. **Spustite offline kontrolu.** V tej istej časti zvoľte v možnostiach kontroly offline kontrolu programu Microsoft Defender. Počítač sa reštartuje a skontroluje skôr, než sa spustí Windows a väčšina malvéru.

Nemažte súbor iba preto, že má v názve „Windows“ alebo „Service“. Takto sa volajú aj mnohé skutočné systémové súbory. Pozrite sa, kde je uložený a kto ho podpísal.

## Ak niečo nájdete

Odpojte počítač od internetu a zálohujte si dokumenty, nie však programy. Najistejšia je úplne čistá inštalácia bez ponechania starého profilu. Potom si z iného zariadenia zmeňte dôležité heslá. Wccftech upozorňuje, že kto ovláda miner, môže cez neho poslať aj škodlivejší program.

## Čo to znamená pre vašu firmu

Kancelársky počítač, ktorý ťaží pre niekoho iného, stojí peniaze každý deň. Zároveň prezrádza, že na ňom mohol niekto cudzí spustiť program. Dajte zamestnancom účty bez práv správcu, povoľte softvér len zo schválených zdrojov a hlásenia antivírusu zbierajte na jednom mieste. Ak je niektorý počítač stále hlučný a pomalý, pred kúpou nového skontrolujte, či v ňom nie je malvér.

Zdroj: [Wccftech](https://wccftech.com/windows-11-cryptominer-windowless-cmd-fake-service/), [TechRadar](https://techradar.com/ai-platforms-assistants/a-reddit-user-asked-openai-codex-to-speed-up-their-pc-and-it-accidentally-found-a-hidden-crypto-miner-that-was-running-for-over-a-year)
