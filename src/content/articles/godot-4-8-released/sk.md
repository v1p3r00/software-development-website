---
title: "Vyšiel Godot 4.8: vstavané 3D stopy, streamovanie textúr na úsporu VRAM a podpora Apple Vision Pro"
description: "Vydanie 4.8 open source enginu Godot prináša uzol Trail3D, experimentálne streamovanie textúr s limitom VRAM, plávajúce pohľady editora a XR pre visionOS."
cover: "/images/library/lib-gaming-setup/cover.webp"
coverAlt: "Dva monitory, klávesnica a myš na stole v hernej izbe"
coverCredit: "Foto: Shixart1985 / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Dual_monitor_setup_in_a_gaming_room_with_keyboard_and_mouse_in_focus.jpg"
tags: [it-správy, hry, godot, open-source]
date: 2026-12-12 07:25
image: /articles/godot-4-8-released/share-sk.jpg
---

Projekt Godot Engine vydal Godot 4.8, novú verziu bezplatného open source herného enginu, ktorá prináša vstavané 3D efekty stôp, experimentálne streamovanie textúr na zníženie spotreby videopamäte a dlhý zoznam vylepšení editora, vykresľovania a platforiem. Portál GamingOnLinux o vydaní informoval v piatok 11. decembra a označil ho za „ďalšie veľké vydanie open source multiplatformového herného enginu“ (another big release of the open source and cross-platform game engine). Oficiálna stránka vydania uvádza novinky od nového správcu Android SDK až po podporu Apple Vision Pro.

## Stopy a streamovanie textúr

Pre 3D vývojárov vynikajú dve novinky. Nový uzol Trail3D dáva Godotu vstavaný spôsob, ako kresliť efekty, napríklad švihy mečom, stopy rakiet či odtlačky pneumatík. Doteraz si ich vývojári museli vytvárať sami alebo sa spoliehať na doplnky.

Druhou je streamovanie textúr, ktoré tím Godot nazýva streamovaním mip úrovní textúr. Je experimentálne a funguje v rendereroch Forward+ a Mobile. Engine nenačítava všetky textúry hneď v plnom detaile, ale jemnejšie detaily načíta až vtedy, keď sú potrebné, a vývojári môžu pre streamované textúry nastaviť limit videopamäte. Pri hrách s veľkými svetmi alebo na grafických kartách s obmedzenou VRAM to môže rozhodnúť, či sa scéna zmestí do pamäte, alebo bude sekať.

Vykresľovanie ďalej získava kontaktné tiene v priestore obrazovky pre smerové svetlá vo Forward+ a podporu decalov v renderer Compatibility, vďaka čomu sú decaly dostupné aj vo webových exportoch.

## Zmeny v editore

Hlavné obrazovky 2D, 3D a Script sa teraz správajú ako doky, takže ich možno vytiahnuť do samostatných okien alebo zavrieť. Počas testovania hry je možné podporované 2D uzly presúvať a meniť ich veľkosť priamo v pohľade Game.

Témy používateľského rozhrania môžu prehrávať zvuky pri akciách, ako je stlačenie tlačidla alebo prepnutie karty. Skupiny uzlov vo VisualShader umožňujú zabaliť časti shader grafu do opakovane použiteľných blokov. Skriptovanie dostáva experimentálne premenovanie symbolov v GDScript a API FuzzySearch na približné vyhľadávanie textu, zlepšilo sa aj poradie výsledkov v Quick Open.

Na strane výkonu pribudla rýchlejšia cesta na odstraňovanie uzlov zo stromu scény. V benchmarku Godot trvalo odstránenie 16 000 uzlov novým spôsobom 14 milisekúnd namiesto približne 3,1 sekundy, ak sa potomkovia odstraňujú od posledného po prvý a strom sa medzi tým číta.

## Platformy a vstup

Export pre Android je jednoduchší. Nový správca Android SDK v editore dokáže stiahnuť a nastaviť Android a Java SDK a v prípade potreby vytvorí priečinok pre Gradle build. Na Androide a iOS pribudla podpora čítačky obrazovky cez AccessKit.

V oblasti XR dokáže Godot 4.8 vytvárať natívne imerzívne aplikácie pre Apple Vision Pro s rendererom Mobile a pridáva podporu XREAL Aura a OpenXR Spatial Containers. Experimentálne API číta viacero dotykov na ovládačoch, ako sú DualShock 4 a DualSense, a podporované gyroskopy sa po zapnutí pohybového vstupu automaticky kalibrujú.

Hráči na Linuxe dostávajú v samostatných hrách predvolenú skratku Alt+Enter na prepnutie celej obrazovky, ktorú môžu vývojári zmeniť alebo vypnúť. Webový editor pridáva profilovanie výkonu, živé úpravy scény a kontrolu stromu scény bežiacich hier. Projekty v C# teraz vyžadujú minimálne .NET 10 SDK a môžu využívať funkcie C# 14.

## Čo to znamená pre vás

Pre nezávislé štúdiá a hobby vývojárov odstraňuje verzia 4.8 viacero dôvodov siahať po doplnkoch tretích strán, najmä pri stopách a nastavení Androidu. Streamovanie textúr je stále experimentálne, preto ho pred nasadením vo vydávanej hre dôkladne otestujte. Používatelia C# by si pred aktualizáciou mali naplánovať prechod na .NET 10. Projekt uvádza, že Godot „je možný vďaka vašim darom“ (is made possible by your donations), a odkazuje používateľov na svoj Development Fund.

Zdroj: [GamingOnLinux](https://www.gamingonlinux.com/2026/12/godot-4-8-is-out-with-built-in-3d-trails-and-texture-streaming-to-save-vram/), [Godot Engine](https://godotengine.org/releases/4.8/)
