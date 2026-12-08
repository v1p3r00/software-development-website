---
title: "Microsoft vydal opatrenia proti zneužívanej zero-day chybe v Exchange Server"
description: "Kritická chyba sa používa pri XSS útokoch na používateľov Outlook Web Access."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, zraniteľnosti]
date: 2026-12-07 13:45
---

Microsoft potvrdil, že útočníci zneužívajú novú zraniteľnosť nultého dňa v lokálne inštalovanom Exchange Serveri, a kým pracuje na oprave, zapol dočasné zmiernenie. Chyba CVE-2026-145693 je zraniteľnosť typu cross-site scripting vo webovom rozhraní Outlook Web Access (OWA) so skóre CVSS 9,3. Microsoft ju zverejnil v nedeľu 7. decembra.

## Ako útok funguje

Útočník pošle upravený e-mail. Keď ho obeť otvorí v OWA a sú splnené určité ďalšie podmienky, v jej webovej poštovej relácii sa spustí škodlivý JavaScript. Skript beží v prehliadači, nie na serveri, ale môže v mene obete čítať alebo posielať poštu. Útočník nepotrebuje na serveri účet. Microsoft neuviedol, aká ďalšia interakcia okrem otvorenia správy je potrebná.

Chyba sa týka Exchange Server Subscription Edition na všetkých úrovniach aktualizácií. Exchange Online zasiahnutý nie je. Bezpečnostné upozornenie Microsoftu len uvádza, že bolo zistené zneužívanie. Nepomenoval obete ani odvetvia a útoky nespojil so žiadnou skupinou. Chybu nahlásil Gregory Lesnewich zo spoločnosti Proofpoint.

## Zmiernenie a háčik

Oprava zatiaľ nie je a Microsoft neuviedol, kedy bude. Medzitým opäť zapol ochranu, ktorú prvýkrát použil v máji pri staršej chybe nultého dňa v OWA, CVE-2026-42897. Na serveroch s aktualizáciou z júna 2026 alebo novšou ju automaticky nasadí služba Exchange Emergency Mitigation (EM). Služba je predvolene zapnutá a nové zmiernenia hľadá približne raz za hodinu.

Háčik je v tom, že júlová aktualizácia Microsoftu vyzvala správcov, aby túto ochranu odstránili, a vysvetlila, ako zabrániť jej návratu. Zablokované zmiernenie sa samo nevráti, takže servery, ktoré sa riadili júlovou radou, zostávajú nechránené, kým správca blokovanie nezruší. Správcovia to môžu skontrolovať príkazom PowerShell `Get-ExchangeServer | Format-List Name,MitigationsApplied,MitigationsBlocked` alebo nástrojom Exchange Health Checker. Servery, ktoré službu EM používať nemôžu, napríklad odpojené systémy, môžu zmiernenie nasadiť ručne skriptom EOMT od Microsoftu s májovým číslom CVE.

Zmiernenie má vedľajšie účinky. Tlač kalendárov z OWA prestane fungovať, vložené obrázky sa nemusia zobraziť, zverejnené kalendáre môžu vracať chybu HTTP 500 a kontrola stavu kalendára môže hlásiť problém. V Internet Exploreri a v režime IE prehliadača Edge nechráni vôbec.

## Staršie verzie bez opravy

Exchange 2016 a 2019 opravu nedostanú. Ich platený program rozšírenej bezpečnostnej podpory sa skončil v októbri a Microsoft odporúča považovať ich za trvalo zraniteľné. Organizácie, ktoré ich stále používajú, by mali naplánovať prechod na Subscription Edition alebo Exchange Online.

Prečítajte si [príspevok tímu Microsoft Exchange](https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588). Písal o tom aj [The Hacker News](https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html).

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/microsoft-warns-of-exchange-server-zero-day-exploited-in-attacks/), 7. decembra 2026
