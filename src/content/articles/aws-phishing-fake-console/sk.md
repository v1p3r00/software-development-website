---
title: "Phisheri kradnú účty cez falošné upozornenia AWS"
description: "Podľa Datadogu odkazy vedú na kópiu prihlasovania do konzoly AWS."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, phishing, cloud]
date: 2026-03-10 15:45
---

Útočníci posielajú falošné bezpečnostné upozornenia AWS, ktoré vedú na presvedčivú kópiu prihlasovacej stránky AWS Management Console, kde v reálnom čase kradnú prihlasovacie údaje a pravdepodobne aj kódy MFA. Výskum zverejnilo Datadog Security Labs a Help Net Security o ňom informoval 10. marca 2026. Kampaň beží najmenej od konca februára 2026.

## Návnada

E-maily sa vydávajú za „AWS Organization Security Email" a falšujú adresu odosielateľa noreply@security[.]aws. Varujú pred podozrivou aktivitou na účte a naliehajú na rýchly zásah, čo je klasická taktika nátlaku.

Odkazy vedú na kvalitnú kópiu prihlasovacej stránky konzoly AWS. Phishingové stránky bežia na doménach s preklepmi, ktoré pripomínajú služby AWS alebo interné cloudové nástroje. Domény boli zaregistrované krátko pred použitím, takže ich filtre založené na reputácii zachytia ťažšie a ich odstránenie trvá dlhšie.

## Útočník uprostred

Phishingová sada je typu adversary-in-the-middle (AiTM). Nezbiera len heslo, ale funguje ako živé proxy medzi obeťou a skutočnou prihlasovacou službou AWS. Všetko, čo obeť zadá, vrátane hesla a jednorazového kódu z overovacej aplikácie, sa v reálnom čase posiela do AWS, zatiaľ čo útočník to spolu s autentifikačnými tokenmi zachytáva. Keďže prihlásenie naozaj prebehne, obeť si nemusí nič všimnúť.

Táto technika obchádza bežné formy viacfaktorového overenia, napríklad kódy z aplikácie alebo SMS, pretože útočník kód použije okamžite.

## Rýchle pokračovanie

Útočníci konali rýchlo. Podľa výskumného tímu Datadog sa v jednom pozorovanom prípade útočník prihlásil do kompromitovaného účtu AWS do 20 minút od odoslania prihlasovacích údajov. Prihlásenie prišlo z adresy 185.209.196[.]132, výstupného uzla služby Mullvad VPN.

Datadog neopísal, čo útočník v účte robil. Možné dôsledky takého prístupu zahŕňajú prezeranie citlivých dát, zmeny zdrojov, spúšťanie novej infraštruktúry a vytváranie nových používateľov IAM na udržanie prístupu.

## Zdieľaná sada

Výskumný tím našiel ďalšie dva servery s rovnakým administračným panelom phishingovej sady. Súviseli s novo vytvorenými doménami napodobňujúcimi Microsoft 365 a Apple iCloud, ktoré ešte neboli aktívne. Datadog sa domnieva, že sadu môže zdieľať viacero skupín útočníkov.

## Ako sa brániť

Datadog a Help Net Security odporúčajú:

- sledovať nezvyčajné prihlásenia do konzoly AWS, napríklad z výstupných uzlov VPN alebo z nových lokalít
- vyžadovať silné MFA, najmä hardvérové bezpečnostné kľúče, ktoré proxy AiTM nedokáže preposlať, pretože sú viazané na skutočný web
- učiť zamestnancov podozrievavo pristupovať k naliehavým cloudovým bezpečnostným upozorneniam a otvárať konzolu priamo, nie cez odkazy v e-mailoch

## Prečo je to dôležité

Administrátorské účty v cloude dávajú útočníkom prístup k celým prostrediam, nie len k jednej schránke. Keďže phishingové sady obchádzajúce MFA založené na kódoch sú čoraz dostupnejšie, overovanie odolné voči phishingu sa stáva základnou požiadavkou pre každého, kto má prístup ku cloudovým konzolám.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/10/aitm-phishing-aws-accounts/), 10. marca 2026
