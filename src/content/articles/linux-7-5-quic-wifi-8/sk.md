---
title: "Linux 7.5 dostal základy vstavaného QUIC a širšiu podporu Wi-Fi 8"
description: "Sieťová aktualizácia pre Linux 7.5 prináša základy protokolu QUIC priamo v jadre. Bežné programy ho zatiaľ nevyužijú, podpora socketov sa ešte posudzuje."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router s externými anténami"
coverCredit: "Foto: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-správy, linux, networking, linux-kernel]
date: 2026-12-27 07:08
image: /articles/linux-7-5-quic-wifi-8/share-sk.jpg
---

Do vývojovej verzie Linuxu 7.5 sa dostala sieťová aktualizácia s prvými časťami protokolu QUIC priamo v jadre a s ďalšou prípravou na Wi-Fi 8. Zmeny zhrnul 23. decembra web Phoronix. Chýba zatiaľ časť, cez ktorú by bežné programy otvárali spojenia QUIC pomocou jadra. Tá sa ešte posudzuje.

QUIC je prenosový protokol navrhnutý na nižšiu odozvu, než má TCP, a šifrovaný je už v základe. Stojí na ňom HTTP/3, najnovšia verzia hlavného protokolu webu.

## Prečo má byť QUIC v jadre

Keď je QUIC súčasťou jadra, môžu ho priamo používať aj jeho ďalšie časti. Phoronix ako príklad uvádza zdieľanie súborov cez SMB a NFS. Začlenený kód je určený práve pre sieťové úložiská a súborové systémy.

Očakáva sa aj menej prepínania medzi programami a jadrom, menej kopírovania dát v pamäti a možnosť presunúť v budúcnosti šifrovanie na hardvér. Sú to ciele projektu, merania rýchlosti články neobsahujú.

Záujem je aj mimo jadra. Rozšírený softvér na zdieľanie súborov Samba pripravuje podporu pre klienta aj server. Projekt cURL pridáva cestu cez jadro pre HTTP/3.

## Ďalšia práca na Wi-Fi 8

Viaceré zmeny pripravujú pôdu pre Wi-Fi 8. Kód ho označuje skratkou UHR, teda Ultra High Reliability, čiže veľmi vysoká spoľahlivosť. Začalo sa aj s podporou plynulejšieho prechodu zariadení medzi prístupovými bodmi.

- Ovládač ath12k od Qualcommu získava počiatočnú podporu pre QCN9575.
- Ovládač iwlwifi od Intelu dostal ďalšie základy pre UHR.
- Ovládač rtw89 od Realteku môže fungovať ako prístupový bod v pásme 6 GHz.
- Pribudla podpora čipu Broadcom BCM4388 pre počítače s Apple Silicon.

## Rýchlejšie tunely a malé počítače

Prenosy v tuneloch IP môžu po novom využiť BIG TCP. Dáta sa pri ňom spracúvajú vo väčších paketoch, čo zvyšuje priepustnosť. Tunely sú bežné v dátových centrách a cloudových sieťach.

Raspberry Pi 4 podporuje jumbo rámce, teda ethernetové rámce väčšie než zvyčajne. Pri kopírovaní veľkých súborov v lokálnej sieti môžu pomôcť, ak ich poznajú aj ostatné zariadenia. Podporu má aj Realtek RTL8251B, čip pre káblové pripojenie s rýchlosťou 5 Gb/s.

## Čo bude ďalej

Phoronix očakáva stabilný Linux 7.5 približne koncom februára. Podpora socketov pre QUIC musí najprv prejsť posúdením a termín články neuvádzajú.

## Čo to znamená pre vašu firmu

Na serveroch dnes nemusíte nič meniť. Webové servery, ktoré už ponúkajú HTTP/3, majú QUIC vo vlastnom softvéri a nové jadro naň nepotrebujú.

Vývoj sa oplatí sledovať, ak prevádzkujete súborové servery Samba alebo NFS, najmä keď sa zamestnanci pripájajú aj mimo kancelárie. Šifrované zdieľanie súborov môže byť jednoduchšie, keď bude pripravené jadro aj Samba. Dovtedy patrí nanajvýš na testovací počítač.

Zdroje: [Phoronix](https://www.phoronix.com/news/Linux-7.5-Networking), [Phoronix (QUIC)](https://www.phoronix.com/news/Linux-7.5-Networking-QUIC)
