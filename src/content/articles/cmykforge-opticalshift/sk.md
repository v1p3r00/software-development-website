---
title: "CMYKForge 1.0 mení obrázky na farebné FDM výtlačky, OpticalShift mení farbu podľa uhla pohľadu"
description: "Program CMYKForge od Graysona Carpentera tlačí farebne vrstvením CMYK a bieleho filamentu. Vyvíjaný OpticalShift pridáva drážky meniace farbu podľa uhla."
cover: "/images/library/lib-3dp-printer-2/cover.webp"
coverAlt: "Stolová 3D tlačiareň v knižničnej dielni"
coverCredit: "Foto: John Abella / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Delaware_Libraries_Ultimaker_3D_Printer_Build-02.jpg"
tags: [it-správy, maker, 3d-tlač, fdm]
date: 2026-12-20 07:07
image: /articles/cmykforge-opticalshift/share-sk.jpg
---

Vývojár Grayson Carpenter vydal CMYKForge 1.0, softvér, ktorý mení fotografie a ilustrácie na plnofarebné výtlačky na bežných viacmateriálových FDM tlačiarňach. Robí to vrstvením tenkých vrstiev azúrového, purpurového, žltého, čierneho a voliteľne bieleho filamentu. Web VoxelMatters o vydaní informoval 19. decembra a predstavil aj OpticalShift, rozšírenie vo vývoji, pri ktorom výtlačok mení farbu podľa uhla pohľadu. CMYKForge funguje vo Windows, macOS aj Linuxe.

## Ako CMYKForge funguje

FDM tlačiarne nedokážu miešať farby v tryske tak, ako atramentová tlačiareň mieša atrament. CMYKForge to obchádza pomocou priesvitného filamentu. Tenké vrstvy jednotlivých farieb sa ukladajú na seba tak, aby svetlo, ktoré nimi prechádza, vytvorilo požadovaný odtieň. Výsledkom je široká škála farieb bez tlačiarne plnej tlačových hláv.

Používateľ načíta obrázok a každú cievku zadá hexadecimálnym kódom farby a hodnotou TD, teda transmission distance, ktorá opisuje, koľko svetla filament prepúšťa. Cievky sa dajú vybrať zo vstavanej sady alebo z importovanej knižnice filamentov. Softvér potom naplánuje vrstvenie a na začiatok nie je potrebný kalibračný výtlačok. Farebný engine stojí na modeli prispôsobenom fotografiám vytlačených kalibračných platní a pri niektorých filamentoch Protopasta používa merania vytlačených vzoriek.

Náhľad Expected Print ukáže výsledok ešte pred exportom projektu do súboru 3MF pre slicer. Hotový výtlačok sa pozerá zo strany, ktorá ležala na podložke.

## Čo prináša verzia 1.0

Verzia 1.0 opúšťa betu a pridáva model podložky v skutočnej mierke, orezanie a otáčanie, vkladanie zo schránky, uložené sady filamentov a voľbu Flat back v režime CMYKW. Exportované súbory 3MF obsahujú náhľady a hmotnosť filamentu pre každý slot a jemné línie lepšie prežijú pri najvyššom nastavení exportu Ultra/2048. Profily tlačiarní pokrývajú mnoho viacfarebných strojov vrátane Anycubic Kobra X, na ktorej prebiehalo testovanie, a funkcia Export & Open zapíše súbor v štruktúre, ktorú očakáva päť populárnych slicerov. Projekty a nastavenia z verzie 0.6.8 sa dajú preniesť.

Má to aj obmedzenia. CMYKForge nepodporuje hodvábne ani dvojfarebné filamenty, ani materiály s TD mimo rozsahu 0,05 až 20, a farby nie vždy vyjdú presne ako na obrazovke. Licencia Personal stojí 35 dolárov a doterajší kupujúci dostanú verziu 1.0 bez príplatku.

## OpticalShift: farby, ktoré sa hýbu

OpticalShift pridáva na povrch výtlačku jemné drážky, ktoré stoja na farebnom engine CMYK. Drážky riadia, ako sa odráža svetlo, takže farby aj obrázky sa menia podľa toho, odkiaľ sa človek pozerá. Jeden testovací výtlačok sa pri naklonení prepínal medzi dvoma plnofarebnými obrázkami. Vznikol ako jeden kus na štandardnej FDM tlačiarni, bez lentikulárnej fólie.

Softvér kontroluje pohľad spredu, zľava, sprava aj vnútorné pohľady, aby bola geometria tlačiteľná a farby vydržali z každého uhla. Podľa Carpentera, ako uvádza 3DPrint.com, závisí detail drážok od veľkosti trysky, výšky vrstvy a materiálu, takže výsledky sa budú medzi strojmi líšiť. Ide o optický efekt, nie hologram, a nie každý tvar bude fungovať.

## Čo bude ďalej

OpticalShift zostáva v uzavretom vývoji. Plán počíta s interným testovaním, potom s betou len na pozvánky a s čakacím zoznamom a nakoniec s verejným vydaním bez stanoveného dátumu. Podľa VoxelMatters sa beta očakáva v priebehu týždňov až mesiacov. Funkcia bude súčasťou úrovne Standard a verzie CMYKForge 2.0, ktorej cena ešte nie je známa. Pred ňou príde verzia 1.5 s prepracovaným farebným enginom. Medzi partnermi, ktorých uvádza 3DPrint.com, sú Protopasta, BIQU a HueForge.

## Čo to znamená pre vás

Ak máte viacmateriálovú FDM tlačiareň, CMYKForge ponúka lacný spôsob, ako tlačiť fotky a grafiku farebne bez špeciálneho hardvéru. Výsledok závisí od filamentov, takže počítajte s testovaním. OpticalShift sa oplatí sledovať pre tabuľky, darčeky a dekorácie, zatiaľ však nie je dostupný.

Zdroj: [VoxelMatters](https://www.voxelmatters.com/3d-prints-that-change-color-at-different-angles-cmykforge-develops-opticalshift/), [3DPrint.com](https://3dprint.com/336600/opticalshift-to-give-color-shift-effects-to-3d-printed-parts/)
