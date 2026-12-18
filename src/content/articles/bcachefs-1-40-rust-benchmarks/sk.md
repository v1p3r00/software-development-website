---
title: "Bcachefs 1.40 je celý v Ruste, prvé testy ukazujú rýchlejšie náhodné čítanie, no pomalší zápis"
description: "Phoronix porovnal Bcachefs 1.40.1 s verziou 1.39.7: náhodné čítanie 4K sa zlepšilo, náhodný zápis výrazne klesol, kompilácia bez zmeny."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, open-source, súborové-systémy, rust]
date: 2026-12-18 07:03
image: /articles/bcachefs-1-40-rust-benchmarks/share-sk.jpg
---

Bcachefs 1.40, vydaný v polovici decembra 2026, je prvou verziou tohto copy-on-write súborového systému pre Linux napísanou úplne v Ruste. Podľa Phoronixu projekt uvádza, že „no C remains in the codebase", teda v kóde nezostalo nič v jazyku C. V teste zverejnenom 16. decembra Phoronix porovnal novú verziu 1.40.1 s predchádzajúcou 1.39.7 a výsledok je zmiešaný: náhodné čítanie sa zrýchlilo, náhodný zápis a viaceré ďalšie záťaže sa spomalili.

## Z C do Rustu

Bcachefs vznikol ako súborový systém v jazyku C. Vývojári ho postupne prepisovali do Rustu a s verziou 1.40 je prechod hotový. Hlavnou výhodou Rustu v systémovom kóde je pamäťová bezpečnosť: kompilátor vylučuje celé triedy chýb, ako použitie uvoľnenej pamäte alebo pretečenie bufferu, ktoré sú v C bežné. Pri súborovom systéme, kde chyba môže znamenať stratu dát, je to silný argument. Pri takto rozsiahlom prepise je otázkou, či sa udrží výkon, a to Phoronix overoval.

Bcachefs sa dnes distribuuje mimo hlavného linuxového jadra ako samostatná aktualizácia. Na test Phoronix použil balíčky pre Debian zo stránky bcachefs.org.

## Ako sa testovalo

Každá verzia bola nanovo naformátovaná zodpovedajúcou verziou bcachefs-tools a pripojená s predvolenými voľbami. Testovací stroj bol Framework Desktop s procesorom AMD Ryzen AI Max+ 395 (Strix Halo) a 2 TB SSD diskom WD_BLACK SN7100 NVMe. Phoronix v texte neuvádza percentuálne rozdiely, preto výsledky nižšie opisujú, ktorá verzia bola rýchlejšia.

## Kde je 1.40 rýchlejší

Najjasnejšie zlepšenie je pri náhodnom čítaní 4K cez IO_uring bez priameho I/O, kde 1.40.1 viedol pri jednej aj šestnástich úlohách. Pri kompilácii bol 1.40.1 vpredu v testoch Godot, linuxového jadra (defconfig aj allmodconfig) a LLVM. Phoronix však uzatvára, že v rýchlosti kompilácie celkovo nie je skutočný rozdiel.

## Kde je 1.40 pomalší

Slabým miestom je náhodný zápis. Vo všetkých štyroch testoch FIO s náhodným zápisom 4K, s priamym I/O aj bez neho a pri jednej aj šestnástich úlohách, bol rýchlejší 1.39.7. Phoronix opisuje výkon náhodného zápisu 4K vo verzii 1.40 slovami „falling off a cliff", teda prudký prepad. V databázovom teste SQLite pri 2, 8 a 16 vláknach nová verzia mierne zaostala. S priamym I/O vyhral 1.39.7 aj náhodné čítanie s jednou úlohou.

Sekvenčné čítanie zostalo prevažne stabilné, hoci vo všetkých štyroch grafoch skončil prvý 1.39.7. Sekvenčný zápis je zmiešaný: bez priameho I/O vyhral oba testy 1.40.1, s priamym I/O pri jednej úlohe 1.39.7. Pri kompilácii Gem5 bol 1.39.7 rýchlejší asi o desať sekúnd, čo je jediný číselný rozdiel, ktorý Phoronix uvádza.

## Čo to znamená pre vašu firmu

- Ak používate Bcachefs na serveroch so záťažou s množstvom zápisov, napríklad pre databázy či logovanie, otestujte 1.40 pred aktualizáciou. Pokles náhodného zápisu je dosť veľký na to, aby sa prejavil.
- Pri záťažiach zameraných na čítanie a kompiláciu vyzerá aktualizácia podľa týchto výsledkov bezpečne.
- Kód celý v Ruste môže časom znížiť počet chýb pri práci s pamäťou, preto sa oplatí projekt sledovať, aj keď túto verziu hneď nenasadíte.
- Bcachefs je stále mimo hlavného jadra, takže v porovnaní s ext4, XFS alebo Btrfs prináša viac údržby.

## Čo bude ďalej

Phoronix ohlasuje samostatný článok, ktorý porovná Bcachefs 1.40 s inými linuxovými súborovými systémami. Ďalšie verzie 1.40.x ukážu, či sa pokles náhodného zápisu podarí rýchlo opraviť teraz, keď je kód celý v Ruste.

Zdroj: [Phoronix](https://www.phoronix.com/review/bcachefs-140)
