---
title: "Linux 7.5 dobieha pätnásťročné zaostávanie DRBD a prináša podporu DRBD 9"
description: "Zlúčenie určené pre Linux 7.5 pridáva do ovládača DRBD v jadre asi 62-tisíc riadkov a dorovnáva ho na kód DRBD 9, ktorý Linbit vyvíja mimo jadra."
cover: "/images/library/lib-hw-ssd-2/cover.webp"
coverAlt: "Disk SSD NVMe"
coverCredit: "Foto: Jacek Halicki / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:2017_Dysk_SSD_Plextor_M8Pe(Y)_256GB.jpg"
tags: [it-správy, linux, jadro]
date: 2026-12-17 07:19
image: /articles/linux-7-5-drbd-revived/share-sk.jpg
---

Distributed Replicated Block Device, skrátene DRBD, čaká najväčšia zmena v hlavnej vetve Linuxu za viac než desať rokov. Rozsiahle prepracovanie ovládača bolo zlúčené do vetvy „for-next“ blokového subsystému, takže smeruje do zlučovacieho okna Linuxu 7.5. Informoval o tom portál Phoronix v pondelok 14. decembra.

DRBD zrkadlí blokové zariadenie cez sieť medzi dvoma alebo viacerými počítačmi. Je bežným stavebným prvkom úložísk s vysokou dostupnosťou: keď jeden server vypadne, druhý už má aktuálnu kópiu dát.

## Čo zlúčenie prináša

Nový kód pridáva ovládaču v jadre kompatibilitu s DRBD 9.x. Podľa Phoronixu prepracovanie obsahuje implementáciu prenosu cez TCP, abstrakciu prenosovej vrstvy, podporu DAX/PMEM pre prístup k metadátam a ďalšie časti DRBD 9.

Rozsah zmeny ukazuje, ako veľmi sa obe kódové základne rozišli. Zlúčenie pridáva 61 956 riadkov nového kódu a 14 956 riadkov odstraňuje. Merge commit je v strome správcu blokového subsystému Jensa Axboea na git.kernel.org.

## Prečo ovládač zaostal

DRBD sa do hlavnej vetvy jadra dostal v roku 2009 s Linuxom 2.6.33. Odvtedy väčšina vývoja prebiehala mimo jadra vo firme Linbit, ktorá za DRBD stojí a samostatne budovala komerčnú produktovú radu DRBD 9. Ovládač v jadre zostal na staršej generácii 8.x, takže kto chcel novšie funkcie, musel inštalovať externý modul od Linbitu.

Snaha tento rozdiel odstrániť bola verejná väčšiu časť roka 2026. Phoronix v marci informoval o pláne dostať do hlavnej vetvy zhruba 15 rokov zmien. V mailing liste jadra Linuxu poslal Christoph Böhmwalder 27. marca sériu 20 záplat s názvom „DRBD 9 rework“, vtedy ešte s cieľom Linux 7.1. Axboe žiadal opravy varovaní kerneldoc a ďalších drobností a upozornil, že jedna záplata sa nedala čisto aplikovať. Práca preto prešla ďalšími kolami, kým sa dostala až sem.

## Čo bude ďalej

Kód vo vetve „for-next“ čaká na najbližšie zlučovacie okno. Ak sa pri kontrole neobjaví problém, podpora DRBD 9 vyjde s Linuxom 7.5. Presný termín vydania verzie 7.5 zatiaľ nie je známy a takto veľkú zmenu môžu ešte zadržať, ak sa objavia chyby.

Pre distribúcie by DRBD 9 priamo v jadre znamenal o jeden externý modul menej, ktorý treba pri každej aktualizácii jadra kompilovať a udržiavať. Pre Linbit zase menej duplicitnej údržby medzi vlastnými vydaniami a hlavnou vetvou.

## Čo to znamená pre vás

- Ak prevádzkujete klastre DRBD s externým modulom od Linbitu, zistite, ako vaša distribúcia zvládne prechod, keď prídu jadrá 7.5. Kombinácia vstavaného a externého modulu na jednom stroji môže spôsobiť zmätok.
- Tímy, ktoré sa DRBD vyhýbali pre zastaranú verziu v jadre, ho budú môcť ľahšie nasadiť, keď novší kód príde so štandardnými jadrami.
- Pred prechodom produkčných uzlov na jadro 7.5 otestujte prepínanie pri výpadku a opätovnú synchronizáciu na testovacom klastri. Zmena takéhoto rozsahu si žiada opatrné nasadenie.

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-7.5-DRBD), [LKML](https://lkml.iu.edu/2604.0/05384.html)
