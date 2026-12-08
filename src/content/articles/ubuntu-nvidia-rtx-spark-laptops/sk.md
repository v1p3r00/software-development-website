---
title: "Ubuntu experimentálne beží na notebookoch Nvidia RTX Spark s Arm"
description: "Canonical vydal koncepčný obraz na základe Ubuntu 26.04, ktorý nie je na ostré použitie a má problémy napríklad s uspávaním."
cover: "/images/library/lib-co-nvidia/cover.webp"
coverAlt: "Sídlo spoločnosti Nvidia v kalifornskej Santa Clare"
coverCredit: "Foto: Coolcaesar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:NVIDIA_Headquarters.jpg"
tags: [it-správy, linux, distribúcie, hardvér]
date: 2026-12-01 23:45
---

Canonical vydal experimentálny obraz Ubuntu pre notebooky postavené na Nvidia RTX Spark, novej triede strojov s procesormi Arm, ktoré sa predávajú s Windows 11 on Arm. O vydaní informoval 1. decembra 2026 OMG! Ubuntu v článku s podpisom Joey Sneddon.

## Čo je RTX Spark

Notebooky RTX Spark vyrábajú ASUS, Dell a HP. Čip spája až 20 jadier Arm s integrovanou grafikou Nvidia Blackwell s až 6 144 jadrami CUDA. Procesor a grafika zdieľajú až 128 GB pamäte LPDDR5X s priepustnosťou až 300 GB/s. Pre porovnanie OMG! Ubuntu uvádza, že desktopová RTX 5070 má 672 GB/s. Vo veľkej zdieľanej pamäti môžu lokálne bežať väčšie modely AI, než by sa zmestili do grafiky bežného notebooku.

## Obraz Ubuntu

Obraz vychádza z Ubuntu 26.04 a je označený ako koncept. Canonical otvorene uvádza, že nie je pripravený na produkčné použitie. Medzi známe chyby patrí nespoľahlivý režim spánku. Používatelia majú pred inštaláciou Ubuntu aktualizovať firmvér RTX Spark z predinštalovaného systému.

Predvolene je polovica systémovej pamäte vyhradená pre grafiku. Canonical dáva k dispozícii skript carve out, ktorý toto rozdelenie zmení, aby sa zdieľaná pamäť dala využiť čo najlepšie. Postup inštalácie je v [návode Canonical pre RTX Spark](https://ubuntu.com/docs/nvidia-workstation/how-to/rtx-spark/) a [zoznam známych chýb](https://ubuntu.com/docs/nvidia-workstation/reference/rtx-spark-known-issues/) sleduje, čo ešte nefunguje.

## Model AI ako snap

Canonical zabalil ako snap aj model Nvidia Nemotron Bolt. Ide o otvorený model typu mixture-of-experts pre agentov AI bežiacich priamo na zariadení. Je vyladený pre RTX Spark, ale beží aj na inom hardvéri. Inštaluje sa príkazom `sudo snap install nemotron-3-5-bolt`, sťahuje sa 22 GB a podľa Nvidie je navrhnutý tak, aby sa zmestil do 24 GB pamäte.

## Prečo Ubuntu

Podľa OMG! Ubuntu sa podpora Ubuntu očakávala. Mnohí vývojári používajú Ubuntu na prácu s CUDA, Canonical a Nvidia sú dlhoroční partneri a desktop Nvidia DGX Spark už beží na DGX OS postavenom na Ubuntu. Pre vývojárov, ktorí chcú prenosný stroj s veľkou grafickou pamäťou na prácu s AI, môže byť Linux na RTX Spark po dozretí podpory atraktívnejší než Windows.

Písali o tom aj [Canonical](https://ubuntu.com//blog/ubuntu-on-nvidia-rtx-spark).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/12/ubuntu-nvidia-rtx-spark-laptops), 1. decembra 2026
