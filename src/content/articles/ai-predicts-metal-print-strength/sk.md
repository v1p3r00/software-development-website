---
title: "AI predpovedá pevnosť kovových tlačených dielov za sekundy"
description: "Výskumníci chcú skrátiť pomalé fyzické testovanie dielov."
cover: "/images/library/lib-3dp-nozzle/cover.webp"
coverAlt: "3D tlačiareň tlačí nylonový diel"
coverCredit: "Foto: Svitlana Lozova / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:3D_printing_a_snow_machine_nozzle.jpg"
tags: [it-správy, maker, 3D tlač, AI]
date: 2026-04-26 16:15
---

Výskumný tím v Južnej Kórei vyvinul rámec AI, ktorý za pár sekúnd predpovie pevnosť kovových 3D tlačených dielov, aj keď obsahujú vnútorné chyby. Práca POSTECH a Kórejského inštitútu materiálových vied (KIMS) vyšla v časopise Acta Materialia. VoxelMatters o nej informoval 26. apríla 2026.

## Problém s pórmi

Laserové spekanie práškového lôžka (LPBF), najrozšírenejší spôsob 3D tlače kovov, taví kovový prášok laserom vrstvu po vrstve. Často pritom v diele zostanú drobné dutiny podobné bublinkám. Tieto póry môžu diel oslabiť, miera však závisí od ich veľkosti, počtu a polohy. Meranie tohto vplyvu zvyčajne vyžaduje veľa opakovaných mechanických skúšok, ktoré sú pomalé a drahé.

Kórejský tím zvolil iný prístup. Namiesto odstraňovania chýb naučil model s nimi počítať.

## Ako rámec funguje

Model využíva niekoľko druhov vstupov:

- výrobné parametre ako výkon lasera a rýchlosť skenovania
- údaje o vnútornej mikroštruktúre materiálu
- veľkosť a priestorové rozloženie dutín

Technika, ktorú tím nazýva výberové učenie z dát, určí premenné s najväčším vplyvom na pevnosť, čo zvyšuje presnosť. Na rozdiel od mnohých modelov strojového učenia rámec nefunguje ako čierna skrinka. Spolu s predpoveďami vytvára rovnice, ktoré môžu inžinieri čítať a overiť.

## Výsledky

Tím rámec otestoval na zliatine hliníka, kremíka a horčíka (Al-Si-Mg), ktorá sa široko používa v leteckom a automobilovom priemysle. Priemerná chyba predpovede bola 9,51 MPa, čo je podľa tímu viac než štyrikrát presnejšie než existujúce metódy.

Prácu pripravil tím, ktorý vedie Kim Hyeong-seop z inštitútu pre železné a ekologické materiály a katedry materiálových vied POSTECH, v spolupráci s KIMS (Park Jung-min). Podľa vyjadrenia z POSTECH technológia zvýši spoľahlivosť kovových 3D tlačených dielov a výrazne urýchli ich komerčné využitie v letectve a automobilovom priemysle.

## Čo príde ďalej

Tím chce rámec rozšíriť na návrhovú mapu, ktorá zohľadňuje chyby a ukazuje, ako sa výkon dielu mení s nastaveniami výroby. Takáto mapa by inžinierom pomohla zvoliť parametre tlače, pri ktorých pevnosť zostane v limitoch, bez testovania každej kombinácie. Kvalifikácia tlačených kovových dielov je jednou z hlavných prekážok ich širšieho použitia v odvetviach kritických pre bezpečnosť, takže rýchlejšie a vysvetliteľné predpovede by mohli tento proces skrátiť.

Zdroj: [VoxelMatters](https://www.voxelmatters.com/ai-framework-predicts-metal-3d-printed-part-strength-in-seconds/), 26. apríla 2026
