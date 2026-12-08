---
title: "GIMP 3.2 pridáva Link Layers a export do SVG"
description: "Vydanie prináša aj vektorové vrstvy a lepšie nástroje na maľovanie."
cover: "/images/library/lib-creative-drawing-tablet/cover.webp"
coverAlt: "Ilustrátor kreslí na perovom displeji"
coverCredit: "Foto: David Revoy / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Penciling_on_Wacom_Cintiq_13HD_by_David_Revoy.jpg"
tags: [it-správy, kreatívne nástroje, open source, grafika]
date: 2026-03-15 19:15
---

Vyšiel GIMP 3.2, najnovšia stabilná verzia slobodného a otvoreného editora obrázkov. OMG! Ubuntu o vydaní písal 15. marca 2026, približne rok po GIMP 3.0. Hlavnými novinkami sú Link Layers, vektorové vrstvy, nové maliarske nástroje a širšia podpora formátov vrátane exportu do SVG.

## Prepojené vrstvy

Link Layers sú nedeštruktívne vrstvy, ktoré odkazujú na externý súbor, podobne ako Smart Objects vo Photoshope. Keď sa zdrojový súbor upraví, vrstva v GIMP sa automaticky aktualizuje. Háčik je v tom, že prepojený súbor musí zostať na svojom mieste, pretože jeho presunutie alebo vymazanie prepojenie preruší.

## Vektorové vrstvy

GIMP 3.2 pridáva vektorové vrstvy vytvárané nástrojom Cesta. Ich obrys a výplň sa dajú upraviť aj neskôr a možnosť „Revert Rasterise" vráti rastrovanú vrstvu späť na vektorovú. Jednoduché tvary a obrysy tak zostávajú upraviteľné a hneď sa nemenia na pixely.

## Maľovanie a text

Pre digitálnych maliarov vydanie pridáva 20 nových predvolieb štetcov MyPaint, automatické približovanie a otáčanie plátna pre dynamickejšie maľovanie a nový režim maľovania „Overwrite".

Textový nástroj dostáva premiestniteľné textové polia, známe klávesové skratky na formátovanie, napríklad Ctrl+B pre tučné písmo, a viac nastavení obrysu textu.

## Formáty súborov a filtre

- import PSD podporuje viac štýlov vrstiev vrátane vrhnutého tieňa a tiež súbory vzorov .pat z Photoshopu
- nové formáty exportu zahŕňajú JPEG 2000, SVG, PDF s vektorovým obsahom a PSB, formát Photoshopu pre veľké dokumenty
- nový prehliadač filtrov GEGL a nový filter Vibrance

GIMP 3.2 je zároveň poslednou verziou s podporou 32-bitových Windows.

## Inštalácia na Linuxe

GIMP 3.2 je dostupný na gimp.org pre všetky hlavné operačné systémy. Na Ubuntu OMG! Ubuntu odporúča balík snap, pretože DEB v repozitári Ubuntu je staršie vydanie. K dispozícii sú aj oficiálne zostavenia AppImage a Flatpak a neoficiálne PPA s rôznou úrovňou údržby.

## Prečo je to dôležité

GIMP 3.0 v roku 2025 ukončil dlhé čakanie na veľkú aktualizáciu a presunul editor na GTK3. Verzia 3.2 ukazuje rýchlejšie tempo vydávania. Link Layers, vektorové vrstvy a lepšia práca s PSD odstraňujú niektoré dlhodobé rozdiely oproti Photoshopu, čo je dôležité pre ľudí, ktorí chcú prejsť na slobodný softvér, ale potrebujú si vymieňať súbory s používateľmi Adobe.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/gimp-3-2-release-new-features), 15. marca 2026
