---
title: "Bezplatný engine Tambora zrýchľuje Blender pomocou ray tracingu známeho z hier"
description: "Experimentálny doplnok vytvoril v testoch vývojára statický obraz až 5,6-krát rýchlejšie ako Cycles. Pri animácii je cenou nižšia kvalita."
cover: "/images/library/lib-creative-3d-render/cover.webp"
coverAlt: "Inžinier pracuje na 3D modeli pri počítači"
coverCredit: "Foto: Digitalboyare / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Engineer_working_on_a_3d-model.jpg"
tags: [it-správy, 3d-graphics, open-source]
date: 2027-01-01 07:02
image: /articles/tambora-blender-render-engine/share-sk.jpg
---

Pre Blender 5.3 vyšla Tambora 0.1.0, bezplatný renderovací engine s otvoreným kódom. Nezávislý projekt pod menom ZDisket využíva metódy sledovania lúčov známe z videohier. Zrýchľuje nimi animácie a ponúka náhľad s ray tracingom v reálnom čase. Wccftech o ňom informoval 31. decembra 2026.

V testoch vývojára na karte Nvidia GeForce RTX 5090 boli statické obrázky hotové až 5,6-krát rýchlejšie než v Cycles, vlastnom ray tracingovom engine Blendera. Nezávislé merania zatiaľ nie sú.

## Menej lúčov, viac odšumovania

Cycles počíta, ako sa svetlo šíri scénou. Pre každý bod vyšle veľa lúčov a obraz je s každou vzorkou čistejší. Je to presné, ale pomalé.

Hry majú na snímku niekoľko milisekúnd, a preto používajú len zopár lúčov. Výsledok je zrnitý a vyčistí ho odšumovací program. Tambora pracuje podobne. Režim Fast Animation používa 8 vzoriek na bod, Quality zvyčajne najviac 32. Zrno potom odstráni Open Image Denoise 3 od Intelu.

Cieľom je obraz, ktorý vyzerá dobre. Engine sa nesnaží presne zhodovať s Cycles a napríklad svetlo prechádzajúce sklom zjednodušuje.

## Čo hovoria čísla

Wccftech uvádza z testov vývojára tieto výsledky:

- **Náhľad:** 36 snímok za sekundu v ukážkovej scéne Barbershop so zväčšovaním obrazu.
- **Animácia:** 624 náhľadových snímok vo Full HD za 33 sekúnd.
- **Jedna minúta scény Barbershop:** odhadom 13 minút, v Cycles 12,4 hodiny.

Posledné porovnanie treba brať opatrne. Oba enginy bežali s odlišným nastavením kvality a Tambora stráca niektoré jemné detaily. Čas je navyše odhad.

Za iných podmienok je náskok menší. Pri zapnutej voľbe Persistent Data, ktorá drží scénu v pamäti medzi obrázkami, klesne výhoda pri statických obrázkoch na 3,5-násobok. V dvoch zo siedmich testovaných scén bol rýchlejší Cycles.

## Hardvér a obmedzenia

Tambora beží na Windows 10 a 11 a na Linuxe. Stojí na otvorenom grafickom štandarde Vulkan, takže nie je viazaná na Nvidiu. Projekt uvádza karty Nvidia RTX, AMD Radeon RX 6000 a novšie a Intel Arc. Doteraz bola vyskúšaná len na kartách Nvidia. Staršie karty môžu použiť jednoduchší režim bez sledovania lúčov.

Stránka projektu upozorňuje, že v tejto verzii sa budú veci kaziť. Zrno môže zostať v hmle, na tenkých chrómových častiach a v miestnostiach osvetlených iba cez okná. Open Shading Language nie je podporovaný.

Kód vznikol pomocou nástroja AI Claude Code, čo projekt otvorene uvádza. Vydaný je pod licenciou GPL 3.0 alebo novšou, niektoré súčasti majú vlastné licencie. Hotové obrázky patria používateľovi.

## Čo to znamená pre vašu firmu

Čas renderovania stojí peniaze, či už vo forme elektriny a hardvéru, alebo faktúry od renderovacej farmy. Štúdiu, ktoré robí produktové videá alebo architektonické prehliadky, by sa rýchly engine mohol hodiť na návrhy a schvaľovanie.

- **Začnite náhľadmi.** Pohyb a prácu kamery ukážte klientovi v Tambore a finálnu verziu vyrenderujte v Cycles.
- **Otestujte vlastné scény.** Slabým miestom sú sklo, hmla a tmavé interiéry, preto ich porovnajte vedľa seba.
- **Majte kópie projektov.** Verziu 0.1 neinštalujte na počítač, na ktorom máte na druhý deň termín.
- **Skontrolujte kartu.** S grafikou AMD alebo Intel budete patriť medzi prvých testerov.

Zdroj: [Wccftech](https://wccftech.com/new-open-source-blender-render-engine-tambora-uses-gaming-optimized-ray-tracing-slashes-animation-rendering-times-from-hours-to-minutes/), [Tambora na GitHube](https://github.com/ZDisket/Tambora)
