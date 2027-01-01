---
title: "Nuxt 4.7 opravuje tri bezpečnostné chyby, zmenšuje serverový kód a skúša nástroje pre AI agentov"
description: "Webový framework postavený na Vue skúša podporu Nitro v3 a WebMCP. Ak ukladáte stránky s údajmi používateľov do cache, po aktualizácii ju vymažte."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, programming, web]
date: 2027-01-01 07:05
image: /articles/nuxt-4-7-released/share-sk.jpg
---

Nuxt 4.7, nová verzia frameworku s otvoreným kódom na tvorbu webov vo Vue, opravuje tri bezpečnostné chyby a výrazne zmenšuje serverovú časť aplikácií. Prináša aj dva experimenty: podporu serverového jadra Nitro v3 a spôsob, ako ponúknuť funkcie stránky AI agentom v prehliadači. InfoQ o vydaní informoval 31. decembra 2026 a od verzie 4.6.4 napočítal približne 350 zmien.

## Najprv bezpečnostné opravy

Dve z troch chýb majú stredný stupeň závažnosti.

- **Údaje používateľa v spoločnej cache.** Týka sa to webov, ktoré majú pravidlo ukladania so zástupným znakom (`cache`, `swr` alebo `isr`) a zároveň presnejšie pravidlo pre konkrétnu stránku. Súbor `_payload.json` s údajmi jedného návštevníka sa potom mohol uložiť a odoslať niekomu inému.
- **Obídenie pravidiel trás.** Pri stránkach, ktoré zachytávajú všetky adresy, mohla adresa s neobvyklými lomkami obísť pravidlá ako `appMiddleware`. Oprava dopĺňa staršiu, ktorá nebola úplná.
- **Vývojový server.** Chyba s nízkou závažnosťou mohla odhaliť súkromné nastavenia, ak bol `nuxt dev` dostupný z nedôveryhodnej siete. Produkčných webov sa netýka.

Samotná aktualizácia už uložené súbory nevymaže. Ak takéto pravidlá používate na stránkach s osobnými údajmi, tím Nuxt odporúča vyprázdniť každú CDN alebo inú cache, ktorá môže obsahovať `_payload.json`.

## Menší a rýchlejší

Podľa merania tímu klesla veľkosť serverového kódu štartovacieho projektu z 2,17 MB na 1,23 MB, teda o 43 %. Vykresľovanie na serveri stúplo z 245 na 292 požiadaviek za sekundu. Úvodné sťahovanie pre návštevníka sa zmenšilo z 80,4 kB na 66,3 kB.

Nitro je jadro, ktoré spúšťa Nuxt na serveri. Pridaním balíka `nitro` prejde projekt na verziu 3, jeho odstránením sa vráti späť. V testovacej aplikácii s približne 170 stránkami zvládla úvodná stránka o 33 % viac požiadaviek než s Nitro v2. Verzia 3 je stále iba kandidátom na vydanie a tím ju odporúča skúšať v samostatnej vetve, nie v produkcii. Inak sa správajú aj vzory trás, napríklad `/blog/*` zachytí aj hlbšie adresy.

## Nástroje pre AI agentov

WebMCP je navrhovaný spôsob, ako môže web oznámiť AI agentovi v prehliadači, aké akcie ponúka. V Nuxte stačí funkciu v komponente označiť komentárom `@tool`. Cez funkcie naviazané na šablónu môže agent urobiť iba to, čo návštevník kliknutím, a vypnuté tlačidlá použiť nemôže.

Funkcia je predvolene vypnutá. Funguje len v skorej ukážke pre Chrome po zapnutí príznaku, v iných prehliadačoch sa nič nezaregistruje.

Novinkou je aj kontrola konfigurácie. Nastavenia možno opísať pomocou Zod, Valibot alebo ArkType. Ak povinná hodnota chýba alebo je nesprávna, server sa nespustí a naraz vypíše všetky problémy.

## Čo to znamená pre vašu firmu

Ak váš web beží na Nuxte, opýtajte sa vývojára na tri veci: akú verziu používa, či sa stránky s údajmi zákazníkov ukladajú do cache a kedy prebehne aktualizácia.

Aktualizačný príkaz je `npx nuxt upgrade --dedupe`. Nuxt 4.7 vyžaduje Vue 3.5.46 alebo novšie. DevTools sa už neinštalujú automaticky, kto ich používa, musí balík pridať. Aktualizáciu vyskúšajte v testovacom prostredí, nasaďte ju a potom vymažte cache.

Nitro v3 a WebMCP môžu počkať. Testovacia vetva sa oplatí, ak chcete, aby na vašom webe mohli AI agenti rezervovať, vyhľadávať alebo objednávať.

Zdroj: [Nuxt](https://nuxt.com/blog/v4-7), [InfoQ](https://www.infoq.com/news/2026/12/nuxt-4-7-mcp/)
