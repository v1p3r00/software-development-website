---
title: "Ubuntu 26.04 dostáva virtualizačný balík s novším QEMU a libvirt"
description: "Canonical ho bude dva roky obnovovať každých šesť mesiacov."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, distribúcie, DevOps]
date: 2026-07-28 21:15
---

Canonical rozšíril svoj program podpory hardvéru (HWE) aj na virtualizačný softvér. Používatelia Ubuntu 26.04 LTS si teraz môžu na existujúcu inštaláciu s dlhodobou podporou dobrovoľne nainštalovať novšie verzie QEMU, libvirt a súvisiaceho firmvéru, informoval 28. júla 2026 OMG! Ubuntu. Aktualizácie budú prichádzať každých šesť mesiacov počas dvoch rokov, priamo z archívu Ubuntu, bez repozitárov tretích strán.

## Čo znamená HWE

Vydania Ubuntu LTS majú podporu na roky a ich základné balíky zostávajú stabilné. To je dobré pre servery, no znamená to, že nový hardvér a nové funkcie môžu zostať nedostupné. Existujúci program HWE to rieši pre jadro Linuxu a grafické ovládače: každých šesť mesiacov môžu používatelia LTS prejsť na jadro najnovšieho priebežného vydania. Napríklad jadro a ovládače GPU z Ubuntu 26.10 sú naplánované pre aktualizáciu HWE 26.04.2 na začiatku roka 2027.

Nový virtualizačný balík HWE uplatňuje rovnakú myšlienku na softvér, ktorý spúšťa virtuálne stroje.

## Balíky

Balík tvoria štyri časti:

- qemu-hwe, emulátor a monitor virtuálnych strojov.
- libvirt-hwe, správcovská vrstva, ktorú používajú napríklad nástroje ako virt-manager.
- edk2-hwe s firmvérom OVMF UEFI pre virtuálne stroje.
- seabios-hwe, starší firmvér BIOS.

Žiadny z nich nie je nainštalovaný predvolene. Používatelia musia prejsť na ne zámerne.

## Prečo teraz

Hlavným cieľom je dôverné počítanie (confidential computing), pri ktorom virtuálne stroje bežia v šifrovanej pamäti, ktorú nedokáže čítať ani hostiteľský systém. Ubuntu 26.04 už podporuje technológie AMD SEV-SNP a Intel TDX. Podľa firmy Canonical však funkcie dôverného počítania len zriedka prídu naraz do všetkých dotknutých komponentov. Nová funkcia môže vyžadovať zmeny v jadre, QEMU, libvirt aj firmvéri súčasne. S HWE sa môžu všetky posúvať dopredu spoločne.

Podľa vyjadrenia firmy Canonical (Ijlal Loutfi) je cieľom dať používateľom prevádzkovú istotu vydania LTS a zároveň cestu k novším virtualizačným schopnostiam, keď ich budú potrebovať.

## Ako prejsť

1. Inštalácia pomocného nástroja: `sudo apt install ubuntu-helper-virt-hwe`.
2. Kontrola aktuálneho stavu príkazom `ubuntu_virt_helper`, ktorý hlási base, hwe alebo none.
3. Prepnutie: `sudo ubuntu_virt_helper switch`.
4. Inštalácia balíka HWE pre jadro: `sudo apt install linux-generic-hwe-26.04`.
5. Reštart.

Zmena sa netýka používateľov VirtualBoxu ani VMware Workstation, ktoré si prinášajú vlastný virtualizačný softvér. Je určená pre servery a desktopy, ktoré používajú KVM s QEMU a libvirt.

Písali o tom aj [Canonical](https://ubuntu.com/blog/ubuntu-virtualization-hwe-stack-confidential-computing).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/07/ubuntu-26-04-virtualization-hwe-stack), 28. júla 2026
