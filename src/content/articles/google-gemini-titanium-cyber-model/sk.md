---
title: "Google spúšťa Titanium, samostatný AI model pre kybernetickú obranu"
description: "Prvý špičkový kyberbezpečnostný model Googlu dostanú len overení partneri. Testeri s ním za 48 hodín našli viac ako 100 zero-day chýb."
cover: "/images/library/lib-co-google-hq/cover.webp"
coverAlt: "Sídlo Googlu v Mountain View v Kalifornii"
coverCredit: "Foto: Asoundd / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Googleplex_HQ_(cropped).jpg"
tags: [it-správy, umelá inteligencia, bezpečnosť AI]
date: 2026-12-17 07:49
image: /articles/google-gemini-titanium-cyber-model/share-sk.jpg
---

Google v stredu 16. decembra predstavil Titanium, svoj prvý špičkový AI model určený výlučne na kybernetickú bezpečnosť. Model, ktorý sa označuje aj ako Gemini Titanium, sa nedostane do bežnej aplikácie Gemini. Google ho poskytuje len malej skupine overených partnerov, napríklad prevádzkovateľom kritickej infraštruktúry, spojeneckým vládam a autorizovaným red team a bezpečnostným výskumným firmám.

Podľa Googlu ide o model na „state-of-the-art“ úrovni, ktorý v niekoľkých benchmarkoch prekonáva kybernetické modely OpenAI (GPT Astra) a Anthropic (Claude Fable). Firma v blogovom príspevku píše, že keď útočníci začínajú automatizovať kybernetické útoky pomocou agentov, štandardná obrana už nestačí.

## Na čo je model určený

Podľa TechCrunch pokrýva Titanium sedem oblastí: hľadanie zraniteľností, ich zneužitie, penetračné testy, opravu chýb, spätnú analýzu malvéru, podporu bezpečnostných operácií a red teaming AI systémov.

Web 9to5Google zhrnul výsledky, ktoré Google zverejnil:

- hľadanie zraniteľností: 92,2 % v teste SEC-bench Pro
- validácia: 63,5 % v teste ExploitBench PLUS
- opravy: 76,9 % v teste CWE-Bench v2
- spätná analýza malvéru: 99,2 % v teste SRE-Bench

Google uvádza aj vyššiu efektivitu: o 16 % menej tokenov a o 40 % menej volaní nástrojov. Chrome a ďalšie interné tímy ho už používajú. Podľa firmy našiel päťkrát viac overených zraniteľností ako konkurenčné modely v rovnakej triede, vrátane 140 dovtedy neznámych chýb v Chromiu. Pri opravách mal byť lepší ako iné popredné modely vo viac ako 97 % testovaných prípadov.

## Sto zero-day chýb za dva dni

Pred spustením model 48 hodín testovalo päť externých výskumníkov a výskumných skupín. Podľa Googlu počas tejto doby našli viac ako 100 zero-day zraniteľností v kritických systémoch na internete. Všetky nálezy prešli zodpovedným nahlásením. Mená skupín Google nezverejnil.

Titanium nadväzuje na Gemini 4 Carbon, ktorý Google vydal koncom októbra. Ten mal silnejšie kybernetické schopnosti, no bol to všeobecný model, nie špecializovaný bezpečnostný nástroj.

## Prístup cez Fairwind Beacon

Prístup vedie cez [program Fairwind](https://deepmind.google/fairwind-program/), v ktorom dôveryhodní partneri používajú bezpečnostné AI nástroje Googlu. Google pridal novú, prísnejšiu úroveň s názvom Fairwind Beacon. Je určená na obranu kritickej infraštruktúry a špecializované bezpečnostné testovanie a majú k nej prístup len vybrané vládne orgány, red teamy a prevádzkovatelia infraštruktúry. Cenu ani termín širšej dostupnosti Google nezverejnil.

Oznámenie prichádza v čase, keď bezpečnostné úrady varujú pred útokmi s pomocou AI. Nástroje, ktoré dokážu nájsť a zneužiť chyby strojovou rýchlosťou, pomáhajú obrancom, ale v nesprávnych rukách sú nebezpečné. Preto Google, OpenAI aj Anthropic držia svoje najsilnejšie kybernetické modely za overovacími programami.

## Čo to znamená pre vašu firmu

- Väčšina firiem sa k Titaniu v blízkej dobe priamo nedostane. Jeho vplyv sa k vám dostane cez dodávateľov: prehliadače, operačné systémy a bezpečnostné produkty, ktorých výrobcovia budú s takýmito modelmi rýchlejšie hľadať a opravovať chyby.
- Počítajte s viac aktualizáciami. Ak AI nájde sto zero-day chýb za dva dni, výrobcovia budú vydávať viac opráv. Rýchly a rutinný proces aktualizácií je dôležitejší ako kedykoľvek predtým.
- Aj útočníci používajú AI agentov. Overte si, či vaše monitorovanie a reakcia na incidenty zvládnu rýchlejšie, automatizované útoky.
- Ak prevádzkujete kritickú infraštruktúru, oplatí sa zistiť, či vaša organizácia môže získať prístup k programom ako Fairwind Beacon.

Zdroj: [TechCrunch](https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/), [9to5Google](https://9to5google.com/2026/12/16/gemini-titanium/)
