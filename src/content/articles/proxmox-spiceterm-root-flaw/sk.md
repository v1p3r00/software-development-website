---
title: "Kritická chyba v Proxmox VE: z konzoly kontajnera sa dá získať root na hostiteľskom serveri"
description: "CVE-2026-157312 je v konzolovom programe spiceterm. Opravujú ju balíky spiceterm 3.4.3 a vncterm 1.9.3 z 22. decembra. Čo si skontrolovať."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, security, linux]
date: 2026-12-28 07:43
image: /articles/proxmox-spiceterm-root-flaw/share-sk.jpg
---

Proxmox opravil kritickú chybu v konzole svojej virtualizačnej platformy Proxmox VE. Kto smel otvoriť konzolu jediného kontajnera, mohol spúšťať príkazy ako root na hostiteľovi, teda na fyzickom serveri, kde bežia aj všetky ostatné kontajnery a virtuálne počítače. Opravené balíky vyšli 22. decembra a bezpečnostná firma StepSecurity zverejnila svoju analýzu o dva dni neskôr.

Chyba má označenie CVE-2026-157312. VulnCheck, ktorý číslo pridelil, ju na stupnici CVSS 3.1 hodnotí 9,9 bodu z 10. Vlastné oznámenie Proxmoxu PSA-2026-00144-1 skóre neuvádza.

## V čom je problém

Chyba je v programe spiceterm, ktorý zobrazuje terminál kontajnera v okne SPICE. Na hostiteľovi beží s právami root. Keď používateľ zmení veľkosť okna, program dostane nové rozmery a doteraz nekontroloval, či dávajú zmysel.

Pri extrémne veľkých rozmeroch výpočet pamäte pretečie. Program si potom vyhradí príliš málo pamäte a text z terminálu kontajnera sa zapisuje za jej koniec. Tým sa poškodí pamäť procesu s právami root.

Podľa StepSecurity potrebuje útočník tri veci: oprávnenie `VM.Console` na jeden kontajner, príkazový riadok v tomto kontajneri a sieťový prístup k portom 8006 a 3128. Konzol SPICE pri virtuálnych počítačoch ani konzoly xterm.js sa táto chyba netýka. Ak sami používate xterm.js, nechráni vás to, pretože útočník s účtom si môže konzolu SPICE vyžiadať cez programové rozhranie.

Omyl siaha k úprave z októbra 2013. Nález nahlásil Proxmoxu 17. decembra 2026 John Jean zo spoločnosti Wargan.

## Zneužíva ju niekto

StepSecurity do 25. decembra nenašla správy o útokoch a chyba nebola ani v zozname zneužívaných zraniteľností americkej agentúry CISA. Firma v testovacom prostredí vyvolala poškodenie pamäte a overila, že oprava funguje. Spustiť cez chybu vlastný kód neskúšala.

Technické podrobnosti sú už verejné, takže pokoj nemusí trvať dlho.

## Ktoré verzie sú bezpečné

- `spiceterm` 3.4.3 alebo novší
- `vncterm` 1.9.3 alebo novší

Nový `vncterm` zatvára aj ďalšiu chybu. CVE-2026-157866 je v súčasti LibVNCServer, má skóre 9,8 a dá sa k nej dostať cez port 8006. Francúzsky web IT-Connect vysvetľuje, že útočník sa pri nej do kontajnera ani nemusí prihlásiť. Týka sa aj virtuálnych počítačov, ktoré majú zobrazenie nastavené na sériový terminál, čo je bežné pri obrazoch Cloud-Init.

Podľa toho istého článku sa Jeanov útok cez druhú chybu podaril v 16 zo 17 pokusov, jeho kód však verejný nie je.

Opravené balíky patria k Proxmox VE 9. Podpora verzie 8 sa skončila v auguste 2026 a podľa IT-Connect pre ňu oznámenie neuvádza žiadnu opravu. Opravený balík pre verzie 8 a 7 nenašla ani StepSecurity. Ak niektorú z nich používate, naplánujte prechod na verziu 9.

## Čo urobiť teraz

1. Na každom uzle skontrolujte nainštalované verzie príkazom `dpkg-query -W spiceterm vncterm`.
2. Nainštalujte aktualizácie. StepSecurity odporúča úplný `apt full-upgrade`, pretože v tom istom týždni vyšli opravy ďalších chýb. Táto oprava nevyžaduje reštart.
3. Zatvorte konzoly otvorené pred aktualizáciou, stále v nich beží starý program.
4. Preverte, kto má oprávnenia `VM.Console` a `Sys.Console`, a nepotrebné odoberte.
5. Ak ešte nemôžete aktualizovať, odoberte obe oprávnenia všetkým, ktorí servery nespravujú, zablokujte port 3128 z nedôveryhodných sietí a obmedzte prístup k portu 8006.

## Čo to znamená pre vašu firmu

Najväčšie riziko je tam, kde majú prístup ku konzole ľudia, ktorým úplne nedôverujete. Patria sem poskytovatelia hostingu, školy a firmy, ktoré dávajú kontajnery zákazníkom alebo dodávateľom. Jeden zákazník by sa tam mohol dostať k údajom všetkých ostatných na tom istom serveri.

Ak konzoly otvárajú len vaši správcovia, nebezpečenstvo je menšie, stačilo by však ukradnuté heslo k obmedzenému účtu. Ak vám servery spravuje niekto iný, opýtajte sa ho písomne, či sú oba balíky aktualizované na každom uzle a ktorú verziu Proxmoxu používa.

Zdroje: [StepSecurity](https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root), [IT-Connect](https://www.it-connect.fr/proxmox-ve-cve-2026-157312-console-acces-root/)
