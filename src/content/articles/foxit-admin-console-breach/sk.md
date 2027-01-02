---
title: "Foxit potvrdil prienik do konzoly Admin Console, zákazníci majú zrušiť kľúče v Microsoft Entra"
description: "Útočníci sa za 16 minút prihlásili do aplikácií Foxit asi v 100 firemných prostrediach Microsoftu. Oprava už ukradnuté kľúče nezneplatní."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, security, cloud]
date: 2027-01-02 07:41
image: /articles/foxit-admin-console-breach/share-sk.jpg
---

Výrobca softvéru na prácu s PDF Foxit potvrdil koordinovaný útok na svoje systémy vrátane konzoly Foxit Admin Console, v ktorej firmy spravujú licencie a používateľov. Útočníci sa dostali k nastaveniam integrácií a prihlasovacím údajom niektorých zákazníkov. Foxit žiada zákazníkov s Microsoft Entra, aby súvisiace kľúče aplikácií okamžite zrušili.

O prípade informoval web The Hacker News 1. januára 2027. Vyšetrovanie pokračuje a počet zasiahnutých zákazníkov nie je známy.

## Kde bola chyba

Foxit vo svojom oznámení uvádza zraniteľnosť autorizácie medzi zákazníckymi prostrediami v Admin Console. V spoločnej cloudovej službe majú byť údaje každého zákazníka oddelené od ostatných. Chyba tohto typu umožňuje túto hranicu prekročiť.

Mnohé firmy prepájajú konzolu so službou Microsoft Entra, ktorá spravuje identity. Zamestnanci sa potom prihlasujú jedným účtom a zoznam používateľov sa aktualizuje sám. Spojenie používa tajný kľúč, takzvaný client secret, ktorý funguje ako heslo aplikácie. Kto ho má, môže sa prihlásiť v mene aplikácie aj bez hesla zamestnanca.

Foxit vydal na chybu núdzovú opravu. Tá však nezruší kľúče, ktoré už unikli, a zákazníci to musia urobiť sami.

## Ako útok prebiehal

Časová os podľa vyjadrenia Foxitu a údajov bezpečnostnej firmy Huntress:

- 24. novembra 2026: prvý náznak neoprávnenej činnosti spojenej s incidentom
- 29. decembra: Foxit zachytáva nezvyčajnú aktivitu v Admin Console
- 31. decembra od 07:18 do 07:34 UTC: z jednej IP adresy prebehne 591 prihlásení do aplikácií Foxit v 100 prostrediach
- 31. decembra: Foxit blokuje známe adresy útočníkov a začína informovať zákazníkov

Huntress opisuje dve kolá. V prvom útočníci vyskúšali každý kľúč jednou požiadavkou. Kde fungoval, žiadali potom o prístup k ďalším službám Microsoftu, napríklad Azure Resource Manager, Key Vault, Storage a Exchange Online. U svojich zákazníkov narátal Huntress 400 pokusov, z toho 237 úspešných.

Úspešné prihlásenie neznamená, že útočník mohol čítať všetko. Závisí to od oprávnení, ktoré firma aplikácii udelila.

## Čo mohlo uniknúť

Uniknutý kľúč môže podľa Foxitu umožniť prístup k údajom adresára cez Microsoft Graph. Ak aplikácia mohla iba čítať používateľov a skupiny, pravdepodobne ide o zoznam zamestnancov a skupín. Ak mala aj prístup k pošte alebo rolu v Azure, je namieste úplné vyšetrovanie.

Foxit stále preveruje, či útok zasiahol aj ďalšie údaje, integrácie alebo systémy.

## Čo to znamená pre vašu firmu

Ak používate Foxit Admin Console spolu s Entra, Foxit odporúča tieto kroky:

1. Vyhľadajte v záznamoch prihlásení adresu 149.88.98.71.
2. Zrušte kľúč aplikácie vytvorenej pre jednotné prihlasovanie alebo synchronizáciu adresára Foxit a tiež staršie kľúče Foxit.
3. Pozastavte synchronizáciu adresára a nový kľúč nevytvárajte, kým k tomu Foxit nedá pokyn.
4. Skontrolujte oprávnenia a činnosť aplikácie, najmä z 31. decembra.
5. Exportujte auditné záznamy a záznamy prihlásení skôr, než uplynie lehota ich uchovávania.

Zmazanie kľúča zastaví synchronizáciu adresára. Jednotné prihlasovanie funguje ďalej, ak nevypnete aj samotnú podnikovú aplikáciu.

Ak Foxit nepoužívate, prípad je aj tak dobrým dôvodom spísať si externé aplikácie pripojené k vášmu prostrediu Microsoft. Každej dajte iba potrebné oprávnenia, kľúčom nastavte platnosť a nepoužívané zmažte. Opýtajte sa svojho IT dodávateľa, kto dostane upozornenie, keď sa aplikácia prihlási z neznámej adresy. Mnohé firmy totiž sledujú iba účty ľudí.

Zdroj: [The Hacker News](https://thehackernews.com/2027/01/foxit-confirms-admin-console-breach.html), [Secure.com](https://www.secure.com/news/foxit-breach)
