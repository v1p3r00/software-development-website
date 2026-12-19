---
title: "Vyšiel systemd 263 s prvým kódom v Ruste, brokerom konzol pre kontajnery a rýchlejším žurnálom"
description: "Stabilný systemd 263 povoľuje nové okrajové programy v Ruste, prináša systemd-ptybrokerd a systemd-manifest a veľké žurnály číta asi 1,7-krát rýchlejšie."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, open source, systemd]
date: 2026-12-19 07:34
image: /articles/systemd-263-released/share-sk.jpg
---

Projekt systemd vydal 17. decembra 2026 stabilnú verziu 263 svojho init systému a správcu služieb pre Linux. Ide o prvé vydanie systemd, ktoré povoľuje programy napísané v Ruste, hlavná knižnica však zostáva v jazyku C, informuje Phoronix. Vydanie pripravuje pôdu pre linuxové distribúcie plánované na rok 2027.

## Rust prichádza opatrne

Podpora programov v Ruste sa dostala do prvého kandidáta na vydanie, 263-rc1, 27. novembra. Podľa Phoronixu je kód v Ruste teraz v okrajových, takzvaných leaf komponentoch systemd, nie však v hlavnej knižnici. Cieľom je používať Rust pri novom vývoji, nie prepisovať existujúci kód v C len pre samotný prepis.

Podľa PBX Science je prvým komponentom v Ruste systemd-keyring-setup, experimentálna služba, ktorá na začiatku štartu systému zapisuje certifikáty X.509 do kľúčeniek jadra. Podpora Rustu je pri kompilácii voliteľná a zapína sa voľbou Mesonu -Drust=true. Distribúcie, ktoré zatiaľ nechcú mať v zostavovaní nástroje Rustu, ju tak môžu nechať vypnutú.

## Nové nástroje

Vydanie prináša niekoľko nových komponentov:

- systemd-ptybrokerd (experimentálny) udržiava pseudoterminály otvorené nezávisle od klienta. Správca sa môže odpojiť od konzoly kontajnera a neskôr sa vrátiť bez toho, aby kontajner zastavil.
- systemd-manifest vytvára a overuje manifesty súborov pre adresárové stromy. Predvoleným formátom je špecifikácia UAPI.16 File Manifest.
- systemd-keyring-setup.service na začiatku štartu zapisuje certifikáty X.509 do kľúčeniek jadra dm-verity, fs-verity a BPF a potom ich zapečatí.

## Výkon a bezpečnosť

Čítanie a overovanie veľkých žurnálov je rýchlejšie, predvolený výstup journalctl je podľa Phoronixu asi 1,7-krát rýchlejší. systemd-networkd a networkctl sa zlúčili do jedného viacúčelového binárneho súboru, čo zmenšuje inštaláciu.

V oblasti bezpečnosti vie systemd-resolved v DNSSEC overovať podpisy ML-DSA-44, teda postkvantovú podpisovú schému. Nové nastavenie SecureBits= v system.conf a user.conf nastavuje secure bity správcu služieb a nové nastavenie jednotiek IOuringFilter= umožňuje povoliť alebo zakázať konkrétne operácie io_uring. systemd-report dostáva nové metriky pre teploty hardvéru, voľné miesto na zapisovateľných súborových systémoch, údaje SMART a stav diskov NVMe.

Periférie Thunderbolt a USB4 sa teraz autorizujú automaticky, keď je aktívna ochrana IOMMU DMA. Pomáha to pri výzvach na začiatku štartu, napríklad pri zadávaní hesla k šifrovanému disku. Na konci vývojového cyklu vývojári sprísnili aj pravidlá DNS, aby počítače nemohli uniesť alebo zatieniť mená v globálnom priestore DNS. PBX Science dopĺňa, že systemd-machined už nepreklada názvy strojov obsahujúce bodku.

## Nekompatibilné zmeny

Pred aktualizáciou sa oplatí prečítať poznámky k vydaniu. PBX Science uvádza dva príklady: pre služby s nastavením ProtectSystem=strict je /run/ teraz len na čítanie a sokety AF_VSOCK sú na jadrách 7.0 a novších izolované podľa sieťového menného priestoru cez nový predvolený sysctl. Služby, ktoré sa spoliehali na staré správanie, môžu potrebovať úpravu.

## Čo bude ďalej

Každá linuxová distribúcia sa sama rozhodne, kedy prejde na systemd 263, Phoronix vydanie opisuje ako prípravu pre distribúcie roka 2027. Smer je teraz jasný: nové komponenty môžu vznikať v Ruste, jadro v C zostáva.

## Čo to znamená pre vašu firmu

Pre tímy, ktoré prevádzkujú linuxové servery, bude vydanie dôležité najmä pri ďalších aktualizáciách distribúcií. Prísnejšie predvolené nastavenia sandboxu môžu pokaziť vlastné služby, preto pred nasadením otestujte súbory jednotiek s ProtectSystem=strict alebo vsock. Filter io_uring a pečatenie kľúčeniek dávajú bezpečnostným tímom nové možnosti spevnenia systému a rýchlejší žurnál pomôže na strojoch s veľkým objemom logov.

Zdroj: [Phoronix](https://www.phoronix.com/news/systemd-263), [PBX Science](https://pbxscience.com/systemd-v263-rc3-brings-first-rust-code-and-stricter-defaults-ahead-of-the-december-17-stable-release/)
