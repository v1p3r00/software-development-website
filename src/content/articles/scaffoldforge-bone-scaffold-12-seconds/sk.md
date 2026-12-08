---
title: "ScaffoldForge navrhne tlačiteľnú kostnú výstuž za 12 sekúnd"
description: "Vedci z pekinskej rehabilitačnej nemocnice uvádzajú asi 12 sekúnd na jednej GPU oproti 8 400 sekundám pri topologickej optimalizácii."
cover: "/images/library/lib-3dp-bioprint/cover.webp"
coverAlt: "Laboratórium biotlače, kde tlačia modely ľudských tkanív"
coverCredit: "Foto: National Center for Advancing Translational Sciences / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:3-D_Bioprinting.jpg"
tags: [it-správy, maker, 3D tlač, medicína]
date: 2026-10-31 19:45
---

Výskumníci z pekinskej nemocnice Beijing Rehabilitation Hospital, ktorá patrí k Capital Medical University, vytvorili AI model, ktorý navrhne kostné skafoldy (nosné štruktúry) na 3D tlač asi za 12 sekúnd, oproti viac ako dvom hodinám pri štandardnej metóde. Model s názvom ScaffoldForge opisuje článok v časopise PLOS ONE, ktorého autormi sú Yaohua Zhang, Hongyue Zhang a Huaqing Yang. O štúdii informoval web VoxelMatters 31. októbra 2026 v článku s podpisom Joseph Caron-Dawe.

## Čo je kostný skafold

Keď pacient príde o časť kosti pre úraz, chorobu alebo operáciu, chirurgovia môžu medzeru vyplniť pórovitou štruktúrou, ktorá miesto podoprie a umožní, aby do nej vrastala nová kosť. Skafoldy sa často tlačia na 3D tlačiarňach a záleží na ich vnútornej štruktúre. Musia byť dosť pevné, aby niesli záťaž, a dosť otvorené, aby nimi prechádzali tekutiny a bunky, podobne ako prirodzená trabekulárna, teda hubovitá kosť.

## Ako ScaffoldForge funguje

ScaffoldForge je trojrozmerný podmienený difúzny model, zo širšej rodiny AI modelov používaných na generovanie obrázkov. Dostane osem charakteristík trabekulárnej kosti, napríklad podiel objemu kosti, hrúbku a rozostupy trámcov, prepojenosť a priepustnosť, a vytvorí zodpovedajúcu štruktúru skafoldu na kubickej mriežke s 64 voxelmi.

Počas trénovania model odrádzala fyzikálne motivovaná penalizácia od návrhov s nízkou odhadovanou pevnosťou v tlaku, s previsnutými časťami, ktoré sa ťažko tlačia, a s nízkou priepustnosťou. Autori tieto penalizácie opisujú ako empirické mäkké obmedzenia, nie ako rovnice, ktoré by opisovali fyziku.

## Čísla

Podľa článku ScaffoldForge vytvorí návrh asi za 12 sekúnd na jednej GPU. Topologická optimalizácia, bežná inžinierska metóda, trvala 8 400 sekúnd (140 minút), teda asi 700-krát dlhšie. Najsilnejší porovnávací AI model, TriTopo-LGDM, potreboval 340 sekúnd.

Odhadovaná pevnosť v tlaku návrhov ScaffoldForge bola 56,6 MPa, o 8,2 % viac ako pri topologickej optimalizácii a o 6,6 % viac ako pri TriTopo-LGDM. Pri piatich behoch bol náskok 3,5 MPa oproti TriTopo-LGDM štatisticky významný (p = 0,043). Topologická optimalizácia si zachovala o niečo lepšiu priepustnosť.

Generované skafoldy sa vo všetkých siedmich skúmaných tvarových ukazovateľoch zhodovali so skutočnou kosťou v rozmedzí 0,5 smerodajnej odchýlky. Prísnejšiu hranicu 0,3 splnili len dva, čo autori pripisujú malej vzorke 50 skutočných objemov kosti. Rozšírenie trénovacej sady na 2 050 skafoldov znížilo chybu na neznámej anatómii z 0,079 na 0,058. Samostatný postup vyčlení kostný defekt z CT snímok pacienta a generovaný skafold mu prispôsobí.

## Obmedzenia

Štúdia je čisto výpočtová. Podľa VoxelMatters nebol vytlačený ani mechanicky otestovaný žiadny skafold. Fyzikálne, biologické, výrobné a regulačné overenie autori nechávajú na ďalšiu prácu.

To je podstatné, pretože návrh, ktorý v simulácii vyzerá pevne, musí ešte vydržať tlač, sterilizáciu aj ľudské telo. Ak neskoršie testy výsledky potvrdia, čas návrhu v sekundách by mohol urobiť skafoldy na mieru pacienta v nemocniciach oveľa praktickejšími.

Písali o tom aj [PLOS ONE](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0361041).

Zdroj: [VoxelMatters](https://www.voxelmatters.com/beijing-rehabilitation-hospital-researchers-cut-bone-scaffold-design-time-to-12-seconds/), 31. októbra 2026
