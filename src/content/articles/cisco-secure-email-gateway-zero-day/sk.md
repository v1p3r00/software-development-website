---
title: "Cisco varuje, že útočníci zneužívajú zero-day chybu v Secure Email Gateway, ktorá dáva prístup k rootu"
description: "Cez CVE-2026-131530 môže neoverený útočník spúšťať príkazy ako root pomocou upraveného e-mailu. Oprava prišla v aktualizácii Anti-Spam enginu."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, cisco]
date: 2026-12-11 07:47
image: /articles/cisco-secure-email-gateway-zero-day/share-sk.jpg
---

Spoločnosť Cisco upozornila, že útočníci zneužívajú novú zero-day zraniteľnosť v softvéri AsyncOS pre Cisco Secure Email Gateway, svoje lokálne nasadzované zariadenie na ochranu e-mailu. Chyba s označením CVE-2026-131530 sa nachádza v module Anti-Spam a umožňuje neoverenému vzdialenému útočníkovi spúšťať ľubovoľné príkazy s oprávneniami root v operačnom systéme zariadenia. Cisco uviedlo, že o aktívnom zneužívaní sa dozvedelo v decembri 2026. Americká agentúra pre kybernetickú bezpečnosť CISA chybu zaradila do katalógu aktívne zneužívaných zraniteľností (KEV).

Na útok stačí jeden e-mail. Podľa bezpečnostného oznámenia Cisco môže útočník poslať upravenú správu s kódom ukrytým v niektorých hlavičkách SMTP, ktorú potom pri kontrole pošty spracuje Anti-Spam engine brány. „Zraniteľnosť je spôsobená nedostatočnou ochranou v logike spracovania hlavičiek e-mailov," uviedlo Cisco v oznámení, ktoré citoval portál The Hacker News (This vulnerability is due to insufficient protections in the email headers parsing logic). „Po úspešnom zneužití tejto zraniteľnosti môžu útočníci spúšťať príkazy s oprávneniami root," dodala firma (Upon successful exploitation of this vulnerability, attackers may be able to execute commands with root privileges).

## Stredné skóre, kritické hodnotenie

Chyba má skóre CVSS iba 6,5, Cisco jej však pridelilo hodnotenie dopadu Critical. Firma vysvetlila, že ide o reťazec slabín, z ktorých každá je hodnotená najviac ako stredne závažná, no spolu umožňujú útočníkovi získať oprávnenia root. Cisco tiež varovalo, že po úspešnom útoku môžu narušitelia odstrániť alebo skryť stopy zneužitia a ďalšie indikátory kompromitácie.

Problém Cisco objavilo pri internom bezpečnostnom skenovaní. Neuviedlo, kto za útokmi stojí, koľko zákazníkov je zasiahnutých, ani čo útočníci po získaní prístupu urobili.

Zraniteľnosť sa týka fyzických aj virtuálnych zariadení Secure Email Gateway bez ohľadu na ich konfiguráciu. Produkty Cisco Secure Email and Web Manager a Secure Web Appliance zasiahnuté nie sú. Zákazníci služby Cisco Secure Email Cloud Gateway nemusia nič robiť, pretože Cisco opravu nasadilo v rámci bežného procesu aktualizácií.

## Oprava bez reštartu

Na rozdiel od väčšiny opráv AsyncOS si táto nevyžaduje aktualizáciu softvéru ani reštart zariadenia. Chyba je opravená vo všetkých licencovaných a podporovaných verziách AsyncOS prostredníctvom Anti-Spam enginu vo verzii 3.13.3-118 a novšej. Zariadenia so zapnutými automatickými aktualizáciami enginu by ju už mali mať. Správcovia, ktorí automatické aktualizácie vypli, ju musia nainštalovať ručne.

Keďže chybu útočníci zneužívali ešte pred vydaním opravy, samotná aktualizácia nestačí. Cisco odporúča správcom prehľadať systémové logy a nájsť záznamy označené „System Security". Objaviť by sa mala jedna z troch správ: že sa našiel podozrivý indikátor kompromitácie, že bezpečnostný sken sa nedokončil, alebo že sa žiadny indikátor nenašiel. V prvých dvoch prípadoch Cisco žiada zákazníkov, aby kontaktovali jeho centrum technickej podpory (TAC). Firma tiež odporúča skontrolovať sieťové a firewallové logy mimo zariadenia a hľadať podozrivú prevádzku, napríklad nečakané nahrávanie dát na externé IP adresy alebo sťahovanie zo známych škodlivých adries.

CISA nariadila americkým federálnym civilným úradom nasadiť opravu do 12. decembra 2026, teda v priebehu niekoľkých dní.

## Nie prvý tohtoročný útok na tento produkt

Nie je to prvý tohtoročný útok na ten istý produkt. V septembri Cisco opravilo chybu CVE-2026-76461, teda SQL injection v kóde Secure Email Gateway, ktorý spracúva e-maily. Aj tá bola zneužitá ako zero-day a aj tá viedla k spúšťaniu príkazov ako root. Portál CSO Online vtedy informoval, že podľa Cisco môžu útočníci s prístupom root upraviť logy, takže kontrola priamo na zariadení nemusí byť úplne spoľahlivá. Podľa vyjadrenia Josh Picolet zo spoločnosti Team Cymru pre CSO Online je „neoverené vzdialené spustenie kódu s oprávneniami root v e-mailovej bráne asi to najlepšie predmostie, aké útočník môže získať" (A root-level, unauthenticated RCE in an email gateway is about as good a foothold as an attacker gets).

E-mailové brány sú lákavým cieľom, pretože stoja na okraji siete, prijímajú poštu od ktoregokoľvek odosielateľa na internete a vidia celý tok správ organizácie.

## Čo to znamená pre vašu firmu

Ak prevádzkujete Cisco Secure Email Gateway vo vlastnej infraštruktúre, ešte dnes overte, či má Anti-Spam engine verziu 3.13.3-118 alebo novšiu, a spustite kontrolu logov, ktorú Cisco opisuje. Ak sken nahlási kompromitáciu alebo sa nedokončí, považujte zariadenie za napadnuté: zapojte Cisco TAC, preverte odchádzajúcu prevádzku zo zariadenia a zmeňte prihlasovacie údaje, ktoré cez neho prechádzali. Zákazníci cloudovej brány sú chránení, no oplatí sa skontrolovať, či niekde nezostalo hybridné alebo testovacie zariadenie s vypnutými automatickými aktualizáciami.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-cisco-secure-email.html), [CSO Online](https://www.csoonline.com/article/4222391/critical-cisco-secure-email-gateway-zero-day-gives-attackers-root-access.html)
