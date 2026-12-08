---
title: "Ubuntu plánuje samostatný balík firmvéru pre novšie jadrá"
description: "linux-firmware-hwe má zabrániť, aby nový firmvér pokazil stroje so starším jadrom GA."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, distribúcie, jadro]
date: 2026-10-28 01:15
---

Ubuntu napreduje s plánom samostatného balíka firmvéru pre jadrá na podporu nového hardvéru (HWE). Nový balík `linux-firmware-hwe` má zabrániť tomu, aby aktualizácie firmvéru určené pre novšie jadrá pokazili systémy s pôvodným jadrom vydania LTS. OMG! Ubuntu o pokroku informoval 27. októbra 2026.

## Problém

Každé vydanie Ubuntu LTS prichádza so všeobecne dostupným (GA) jadrom. V nasledujúcich rokoch Canonical ponúka aj novšie jadrá HWE, aby vydanie LTS podporovalo nový hardvér. Tieto jadrá často potrebujú novší firmvér, teda malé binárne programy, ktoré bežia v grafických kartách, čipoch Wi-Fi a ďalších zariadeniach. Doteraz existoval pre všetkých jediný balík `linux-firmware`.

To spôsobilo problémy na Ubuntu 24.04 LTS. Spätne prenesený firmvér pre jadro HWE Linux 7.0 priniesol najmenej dve chyby na hardvéri AMD pre používateľov, ktorí zostali na jadre GA 6.9. Juerg Haefliger z Canonicalu v príspevku na mailing liste opisuje riziko tak, že výrobcovia firmvéru kombináciu starého jadra a nového firmvéru zvyčajne netestujú.

## Návrh

Plán bol poslaný do mailing listu ubuntu-devel 11. septembra 2026. Jadrá HWE budú závisieť od nového balíka `linux-firmware-hwe`, ktorý stiahne verzie HWE všetkých podbalíkov firmvéru. Systémy, ktoré používajú iba jadro GA, si ponechajú bežnú sadu firmvéru. Podľa príspevku to zabráni chybám u používateľov len s jadrom GA. Canonical bude počas podpory dodávať cielené opravy pre obe sady.

Má to jedno obmedzenie. Naraz sa dá nainštalovať iba jeden z dvoch balíkov firmvéru. Na počítači s jadrom GA aj HWE načítajú všetky jadrá firmvér HWE, takže pri štarte jadra GA môžu problémy s firmvérom stále nastať. Vyriešili by to samostatné adresáre firmvéru pre každé jadro, no podľa príspevku to nie je jednoduché, a preto to zatiaľ nie je v pláne.

## Harmonogram

- Ubuntu 26.10 je prvé vydanie, v ktorom sa balíky firmvéru zostavujú ako verzie HWE
- zmenu sleduje chyba 2170922 v Launchpade
- Ubuntu 26.04 LTS má firmvér HWE dostať spätne začiatkom roka 2027, ešte pred svojím prvým jadrom HWE

## Prečo je to dôležité

Používatelia LTS si Ubuntu vyberajú pre stabilitu. Rozdelenie znamená, že kto zostane na pôvodnom jadre, nedostane zmeny firmvéru určené pre jadrá, ktoré nepoužíva, a používatelia nového hardvéru budú stále dostávať aktuálny firmvér.

Písali o tom aj: [It's FOSS](https://itsfoss.com/news/ubuntu-core-desktop-firmware-hwe/)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/ubuntu-firmware-hwe-effort-moving-forward), 28. októbra 2026
