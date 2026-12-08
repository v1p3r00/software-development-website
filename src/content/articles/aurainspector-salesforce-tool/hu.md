---
title: "AuraInspector néven Salesforce-hozzáférést ellenőrző eszközt adott ki a Mandiant"
description: "A nyílt forrású eszköz az Experience Cloud appok hibás beállításait keresi."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Zárnyitó szerszámok készlete"
coverCredit: "Fotó: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-hírek, biztonság, nyílt forráskód, eszközök]
date: 2026-01-13 15:45
---

A Google és a hozzá tartozó Mandiant fenyegetésfelderítő egység kiadta az AuraInspectort, egy ingyenes, nyílt forráskódú eszközt, amely a Salesforce Experience Cloud alkalmazásokban felejtett adatszivárgási lehetőségeket keresi. A Help Net Security 2026. január 13-án számolt be a kiadásról.

## Miért az Aura keretrendszer

A Salesforce Experience Cloud segítségével a cégek portálokat és weboldalakat építhetnek ügyfeleiknek, partnereiknek és a nyilvánosságnak a Salesforce-adataikra. Sok ilyen oldal az Aura keretrendszert használja, amelynek komponensei lekérik a rekordokat a Salesforce-ból, és megjelenítik őket a felhasználóknak. Egyes telepítéseknél ezek közé külső vagy bejelentkezés nélküli látogatók is tartoznak.

A Salesforce jogosultsági rendszere miatt nehéz nagy léptékben ellenőrizni, hogy az egyes felhasználótípusok ténylegesen mely rekordokhoz férnek hozzá. Egy kis konfigurációs hiba miatt egy kívülálló a szándékoltnál sokkal több adatot kérhet le. A Mandiant tanácsadói szerint az Aura végpont az egyik leggyakrabban támadott végpont a Salesforce Experience Cloud alkalmazásokban.

## Mit csinál az eszköz

Az AuraInspector parancssori eszköz, amely az Experience Cloud alkalmazások adat-hozzáférési útjait vizsgálja. Az eszköz:

- lekérdezi az Aura végpontokat, és a válaszokban túlzott adatkiadás jeleit keresi
- ellenőrzi a rekordlista-komponenseket, az objektumjogosultságokat és az önregisztrációs beállításokat, amelyek befolyásolják, milyen adatot kapnak a felhasználók
- teszteli az olyan lekérdezési mintákat, mint a rendezés és a lapozás, amelyekkel nagyobb adathalmaz is lekérhető, ha a jogosultságok engedik
- automatizálja ezeket az ellenőrzéseket, és áttekintésre kész eredményeket ad

A cél az, hogy a Salesforce-rendszergazdák és biztonsági csapatok még a támadók előtt megtalálják a kitett adatokat, anélkül hogy minden komponenst kézzel ellenőriznének.

## Honnan szerezhető be

Az AuraInspector ingyenesen elérhető a GitHubon, a github.com/google/aura-inspector címen. A szervezetek a saját Salesforce-környezetük tesztelésére használhatják.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/01/13/aurainspector-open-source-tool-salesforce-aura/), 2026. január 13.
