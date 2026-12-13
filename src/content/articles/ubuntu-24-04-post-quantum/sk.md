---
title: "Canonical spustil testovací PPA s postkvantovou kryptografiou pre Ubuntu 24.04 LTS"
description: "Nový testovací PPA prináša do Ubuntu 24.04 LTS OpenSSL 3.5 s algoritmami ML-KEM, ML-DSA a SLH-DSA. Do pol roka pribudnú OpenSSH 10 a GnuTLS."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, ubuntu, kryptografia]
date: 2026-12-13 07:28
image: /articles/ubuntu-24-04-post-quantum/share-sk.jpg
---

Canonical začal prinášať postkvantovú kryptografiu (PQC) do Ubuntu 24.04 LTS „Noble Numbat“. Raná testovacia verzia je dostupná cez osobný archív balíkov (PPA), oznámila firma na fóre Ubuntu Discourse a v sobotu o tom informoval aj Phoronix. Prvým balíkom je zostava OpenSSL 3.5 s postkvantovými algoritmami, ktoré štandardizoval NIST.

Ubuntu 26.04 LTS už podporu postkvantovej kryptografie obsahuje. Nová iniciatíva mieri na veľkú základňu používateľov predchádzajúceho vydania s dlhodobou podporou, na ktorom budú mnohé servery a firemné systémy bežať ešte roky.

## Čo PPA obsahuje

Archív sa volá `ppa:canonical-foundations/noble-pq` a stará sa oň Canonical Foundations Team. Zatiaľ obsahuje OpenSSL 3.5 a niekoľko aktualizácií balíkov kvôli kompatibilite.

OpenSSL 3.5 pridáva postkvantové algoritmy NIST: ML-KEM na výmenu kľúčov a ML-DSA a SLH-DSA na digitálne podpisy. Pri spojeniach TLS 1.3 predvolene zapína a uprednostňuje hybridnú skupinu výmeny kľúčov X25519MLKEM768 popri klasickej X25519. Hybridné skupiny kombinujú tradičný a postkvantový algoritmus, takže spojenie zostane chránené, aj keby bol jeden z nich neskôr prelomený. Podporované sú aj SecP256r1MLKEM768 a SecP384r1MLKEM1024.

Inštalácia má tri bežné kroky: pridať PPA príkazom `add-apt-repository` a potom spustiť `apt update` a `apt upgrade`. Canonical označuje vydanie ako „skorú otvorenú testovaciu ukážku“ a žiada, aby ho používatelia najprv skúšali na neprodukčných systémoch a chyby hlásili vo vlákne na Discourse alebo na Launchpade.

## Plán

V priebehu nasledujúcich šiestich mesiacov chce Canonical do PPA pridať OpenSSH 10 a GnuTLS s podporou leancrypto. Zvažuje aj aktualizácie ďalších kryptografických knižníc, ako sú Nettle a libsodium, ich rozsah však zatiaľ nie je rozhodnutý.

Dlhodobým cieľom je všeobecná dostupnosť v Noble, najprv cez repozitár noble-backports a neskôr v hlavnom archíve ako stabilná aktualizácia vydania (SRU). Podobný testovací PPA sa pripravuje aj pre Ubuntu 22.04 LTS „Jammy Jellyfish“.

## Prečo práve teraz

Canonical sa odvoláva na vládne odporúčania prejsť na postkvantovú kryptografiu čo najskôr, vrátane nedávneho upozornenia americkej NSA, ktoré vyzýva na okamžitý prechod. Hlavnou obavou je útok typu „zozbieraj teraz, dešifruj neskôr“: útočníci dnes zaznamenajú šifrovanú komunikáciu a uložia ju, kým ju dostatočne výkonný kvantový počítač nedokáže rozlúštiť. Dáta, ktoré musia zostať dôverné celé roky, sú tak ohrozené už dnes.

Prechod výmeny kľúčov na hybridné postkvantové algoritmy túto hrozbu rieši bez čakania na zmenu všetkých certifikátov a podpisových systémov.

## Čo to znamená pre vašu firmu

Organizácie so servermi na Ubuntu 24.04 LTS môžu začať testovať postkvantové TLS bez aktualizácie celého operačného systému. Rozumným prvým krokom je testovacie prostredie: nainštalovať PPA, overiť, či interné služby, load balancery, monitorovacie agenty a staršie klienty stále správne nadväzujú TLS spojenie, a sledovať väčšie handshake správy, ktoré môžu zmiasť niektoré sieťové zariadenia. Oplatí sa zmapovať systémy s dlhodobo dôvernými dátami, pretože pre ne má skorý prechod najväčší zmysel. Produkcia by mala zostať na štandardnom archíve, kým Canonical nepresunie balíky do backports alebo SRU, a s OpenSSH 10 v tom istom PPA treba počítať v najbližších mesiacoch.

Zdroj: [Phoronix](https://www.phoronix.com/news/Ubuntu-24.04-LTS-PQC-Preview), [Ubuntu Discourse](https://discourse.ubuntu.com/t/early-preview-post-quantum-cryptography-ppa-for-ubuntu-24-04-lts-noble/93084)
