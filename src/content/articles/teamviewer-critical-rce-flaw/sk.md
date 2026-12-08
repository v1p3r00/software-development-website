---
title: "TeamViewer opravil reťazec zraniteľností s maximálnym hodnotením CVSS 10.0"
description: "Chyba CVE-2026-125690 umožňuje cez sieť spustiť kód v klientoch TeamViewer Remote, Tensor a ONE. Firma vyzýva na okamžitú aktualizáciu."
cover: "/images/library/lib-business-office-2/cover.webp"
coverAlt: "Pracovník pri stole v tichej kancelárii"
coverCredit: "Foto: Jadon Barnes xjadonx / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lone_office_worker_(Unsplash).jpg"
tags: [it-správy, bezpečnosť, vzdialený prístup]
date: 2026-12-08 07:47
---

Spoločnosť TeamViewer vydala bezpečnostné aktualizácie pre kritický reťazec zraniteľností vo svojich klientoch na vzdialený prístup. Útočník by cez neho mohol cez sieť spustiť kód na zasiahnutých zariadeniach. Chyba s označením CVE-2026-125690 dostala najvyššie možné skóre CVSS 10.0. Firma zverejnila bezpečnostný bulletin TV-2026-1017 v pondelok 7. decembra a v ten istý deň vydala opravy pre všetky podporované platformy.

Zasiahnuté sú produkty TeamViewer Remote, TeamViewer Tensor a TeamViewer ONE. Podľa bulletinu sa problém netýka produktov TeamViewer DEX, Frontline a Engage.

## Ako sa chyba našla

Zraniteľnosť nahlásil nezávislý výskumník cez program bug bounty 4. decembra 2026. Podľa webu The Hacker News hovorca firmy uviedol, že hlásenie prišlo „v piatok neskoro večer“. Meno výskumníka neuvádza bulletin ani záznam CVE.

TeamViewer tvrdí, že nič nenasvedčuje zneužitiu reťazca a že pred zverejnením bulletinu nebol verejne známy. „Momentálne nič nenasvedčuje tomu, že by bol reťazec zraniteľností zneužitý,“ uviedol hovorca pre The Hacker News.

Technické podrobnosti firma zatiaľ nezverejnila, aby znížila riziko útokov. Doplní ich do bulletinu na svojom portáli Trust Center, keď budú mať zákazníci čas aktualizovať.

## Závažnosť a opravené verzie

Vektor CVSS 3.1, ktorý TeamViewer zverejnil, opisuje sieťový útok s nízkou zložitosťou, bez potreby oprávnení a bez interakcie používateľa, s vysokým dopadom na dôvernosť, integritu aj dostupnosť. Z toho vychádza maximálne skóre.

Opravené verzie podľa bulletinu:

- Desktopové klienty pre Windows, Linux a macOS (Full Client, Host, QuickSupport, aj prenosná verzia pre Windows a Windows ARM): 15.84.7
- Android: QuickSupport 15.84.325, Host 15.84.326, Assist AR (Pilot) 15.84.322, Assist AR Smartglasses 15.84.317, SDK 15.84.316
- iOS: QuickSupport 15.84.419, Assist AR (Pilot) 15.84.425
- Staršie vetvy: 15.64.12 pre Windows 7 a 8, 14.7.48883 pre vetvu 14.7 a 13.2.36233 (Windows), 13.2.154025 (Linux) a 13.2.154024 (macOS) pre vetvu 13.2

Niektoré staršie verzie Full Client sa dajú aktualizovať len priamo v aplikácii, bez samostatného stiahnutia.

## Dočasná ochrana na strane servera

Kým zákazníci nasadzujú opravu, TeamViewer pridal ochranu aj do svojej infraštruktúry. Klienty so zraniteľnou verziou prijímajú spojenia iba od partnerov, ktorí sa k nim už v minulosti pripojili. Nové spojenia budú možné až po aktualizácii zariadenia.

Firma zdôrazňuje, že ide len o dočasné riešenie. „Toto opatrenie nenahrádza bezpečnostnú aktualizáciu,“ píše TeamViewer. Spoločnosť zároveň dôrazne vyzýva všetkých používateľov, aby okamžite aktualizovali na najnovšiu verziu.

Ak okamžitá aktualizácia nie je možná, TeamViewer odporúča zastaviť jeho aplikácie a služby na zasiahnutých zariadeniach, kým sa oprava nenainštaluje. Odporúča tiež zapnúť automatické aktualizácie.

## Rušné mesiace pre TeamViewer

Ide o ďalšie z radu tohtoročných upozornení. Firma 3. decembra vydala dva iné bulletiny: TV-2026-1015 opravil päť chýb v klientoch so skóre do 8.8 a TV-2026-1016 sa týkal lokálneho zvýšenia oprávnení v doplnku Remote Management Backup. V septembri web BleepingComputer informoval, že TeamViewer vyzval používateľov na inštaláciu verzie 15.82 pre päť chýb vrátane obídenia kontroly prístupu k vzdialenej relácii.

## Čo to znamená pre vašu firmu

Nástroje na vzdialený prístup sú obľúbeným cieľom útočníkov, pretože jeden napadnutý klient môže dať priamu kontrolu nad pracovnou stanicou alebo serverom. TeamViewer používa veľa tímov IT podpory a poskytovateľov služieb, takže chyba bez potreby prihlásenia a bez kliknutia používateľa je vážne riziko aj bez známych útokov.

Praktické kroky pre IT tímy:

- Zmapovať všetky inštalácie TeamViewer vrátane QuickSupport a Host na serveroch a mobiloch a nasadiť opravené verzie.
- Skontrolovať staré vetvy 13.x, 14.x a 15.64, ktoré mohli zostať na starších počítačoch.
- Kde musí aktualizácia počkať, zastaviť služby TeamViewer podľa odporúčania výrobcu.
- Sledovať aktualizáciu bulletinu, pretože zverejnené technické detaily často urýchlia vznik exploitov.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html), [TeamViewer TV-2026-1017](https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/), [TeamViewer Trust Center](https://www.teamviewer.com/pt/resources/trust-center/security-bulletins/), [BleepingComputer](https://bleepingcomputer.com/news/security/teamviewer-urges-users-to-patch-severe-flaws-as-soon-as-possible)
