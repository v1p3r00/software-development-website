---
title: "SonicWall varuje pred podozrivými útokmi na kritickú chybu autentifikácie v SMA 1000"
description: "CVE-2026-152654 (CVSS 9.8) v správcovskom REST API zariadení SMA 1000 umožňuje bez prihlásenia čítať a meniť nastavenia. Oprava: 12.4.3-04052."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, sonicwall]
date: 2026-12-19 07:36
image: /articles/sonicwall-sma-1000-flaw/share-sk.jpg
---

SonicWall varuje zákazníkov pred podozrivými pokusmi o zneužitie kritickej chyby obídenia autentifikácie v zariadeniach na vzdialený prístup Secure Mobile Access (SMA) série 1000. Zraniteľnosť CVE-2026-152654 má skóre CVSS 9.8 a nachádza sa v správcovskom REST API zariadení. Informuje o tom bezpečnostný bulletin SonicWall SNWLID-2026-0024 a The Hacker News v článku z 18. decembra 2026.

## Chyba

Podľa SonicWall môže vzdialený neautentifikovaný útočník, ktorý sa dostane k správcovskému rozhraniu, čítať konfiguráciu zariadenia a meniť nastavenia dôležité pre bezpečnosť. Ak je dostupný aj prístup cez SSH, útočník môže prevziať kontrolu nad operačným systémom zariadenia.

Firma uvádza, že sa dozvedela o podozrivých pokusoch o zneužitie tejto zraniteľnosti. Zneužitie, ktoré by zasiahlo systémy zákazníkov, zatiaľ nepotvrdila. Podľa The Hacker News chybu objavil Vlad Stolyarov, ktorého portál predstavuje ako člena technického tímu Anthropicu.

## Zasiahnuté a opravené verzie

- Zasiahnuté: modely SMA 1000 6210, 7210 a 8200v s firmvérom 12.4.3-03670 (platform-hotfix) a starším vo vetve 12.4.x
- Opravené: 12.4.3-04052 (platform-hotfix) a novšie
- Nezasiahnuté: rovnaké modely s verziou 12.5.0-03082 (platform-hotfix) alebo staršou 12.5 a séria SMA 100

## Dočasné opatrenia a znaky napadnutia

Ak nie je možné hneď aktualizovať, SonicWall odporúča obmedziť správcovský prístup na dôveryhodné administrátorské siete a povoliť SSH len z konkrétnych adries správcov.

Firma uvádza aj znaky, ktoré môžu svedčiť o manipulácii so zariadením:

- požiadavky na správcovské API spoza administrátorských sietí, najmä tie, ktoré uspeli bez prihlásenia správcu
- neočakávané exporty konfigurácie
- zmeny nastavení SSH alebo povolených hostiteľov, ktoré nevykonal žiadny správca
- neznáme záznamy v súbore SSH authorized_keys
- prihlásenia cez SSH z neznámych adries, najmä ako root
- nové alebo zmenené účty, plánované úlohy či štartovacie skripty

## Súvislosti

Zariadenia SMA 1000 poskytujú zamestnancom vzdialený prístup do firemných sietí, a preto sú častým cieľom. Rok 2026 bol pre túto produktovú radu náročný. V októbri singapurská agentúra pre kybernetickú bezpečnosť varovala pred ďalšou kritickou chybou SMA 1000, CVE-2026-102255 so skóre CVSS 10.0, a bezpečnostné firmy počas roka hlásili viacero vĺn útokov typu zero-day na túto sériu.

Nová chyba sa týka len správcovského rozhrania. Zariadenia, ktorých správcovské API je dostupné iba z interných administrátorských sietí, sa napádajú oveľa ťažšie.

## Čo bude ďalej

SonicWall nezverejnil, koľko pokusov o zneužitie zaznamenal ani kedy sa začali. Nemenuje ani útočníka. Správcovia by mali sledovať bulletin SNWLID-2026-0024, pretože stav zneužívania sa môže s pokračujúcim vyšetrovaním zmeniť.

## Čo to znamená pre vašu firmu

- Skontrolujte verziu firmvéru všetkých zariadení SMA 1000 a systémy 12.4.x aktualizujte na 12.4.3-04052 alebo novšiu.
- Uistite sa, že správcovské rozhranie a SSH nie sú dostupné z internetu, ale len zo sietí správcov.
- Prejdite uvedené znaky napadnutia, najmä súbor authorized_keys a nedávne exporty konfigurácie, aj po aktualizácii.
- Ak nájdete stopy napadnutia, predpokladajte, že konfigurácia bola prečítaná, a vymeňte heslá a kľúče uložené v zariadení.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html), [SonicWall PSIRT](https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024)
