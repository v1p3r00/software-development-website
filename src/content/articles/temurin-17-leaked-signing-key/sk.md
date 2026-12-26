---
title: "Uniknutým kľúčom Adoptium niekto podpísal zmenený odkaz na stiahnutie Javy 17"
description: "Položka Temurin JDK 17 v katalógu ukazovala štyri minúty na cudzí server. Vydané súbory sa nezmenili, projekt však odpojil svoje API."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Súprava nástrojov na otváranie zámkov"
coverCredit: "Foto: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-správy, security, java]
date: 2026-12-26 07:22
image: /articles/temurin-17-leaked-signing-key/share-sk.jpg
---

Útočníci získali podpisový kľúč projektu Eclipse Adoptium, ktorý vytvára rozšírenú distribúciu Javy s názvom Temurin. Kľúčom 24. decembra podpísali zmenenú položku v katalógu projektu. Položka Temurin JDK 17.0.21.1+2 pre 64-bitový Linux tak o niečo viac než štyri minúty ukazovala na server mimo projektu.

Samotné súbory Temurinu sa podľa bezpečnostných firiem, ktoré prípad skúmali, nezmenili. Adoptium incident potvrdilo ešte v ten večer. Uviedlo, že vymenilo všetky dotknuté kľúče a heslá a že API Adoptium počas vyšetrovania preventívne odpojilo.

## Čo sa stalo

Zmenu urobil automatizovaný účet projektu adoptium-bot. O 15:26 UTC ju otvoril a zároveň schválil bez kontroly človekom. O 15:31 ju ten istý účet vrátil späť.

Nie je známe, či katalóg zmenenú položku vôbec niekomu poskytol. Názov súboru aj kontrolný súčet SHA-256 zostali rovnaké, takže program, ktorý súčet overuje, by iný súbor z cudzieho servera odmietol.

Kľúč unikol o niekoľko hodín skôr. Automatické úlohy vo verejných repozitároch projektu podľa firmy SafeDep vypisovali heslá a kľúče do záznamov, ktoré si mohol prečítať ktokoľvek. Zapisovali ich v podobe, ktorú automatické skrývanie nerozpoznalo. Okrem kľúča ku katalógu boli cieľom aj prístupy k službám Docker Hub, Jenkins a Artifactory.

StepSecurity píše, že sfalšované podpisy v katalógu dokazujú získanie podpisového kľúča.

## Čo zatiaľ nie je jasné

- Ako útočníci ovládli dva automatizované účty.
- Či sa im podarilo spustiť kód na zostavovacích serveroch Jenkins.
- Kedy sa vráti API na sťahovanie. V článku z 25. decembra termín nebol.
- Či nešlo o bezpečnostný test. Jedna zo zmien mala v popise schválený penetračný test, nikto to však nepotvrdil.

Kľúč ku katalógu podpisuje len jeho položky. Vydania Temurinu majú samostatný podpis GPG. StepSecurity pri najnovších zostavách šiestich verzií Javy nenašla po 8. decembri žiadne zmeny vydaných súborov.

## Čo robiť, ak používate Temurin

- Ak ste 24. decembra stiahli JDK 17.0.21.1+2 pre Linux cez katalóg, porovnajte jeho súčet SHA-256 a podpis GPG s oficiálnym vydaním na GitHube.
- StepSecurity odporúča pozastaviť inštalácie a aktualizácie z packages.adoptium.net, kým projekt nepotvrdí kontrolu tohto úložiska.
- V GitHub Actions sťahuje setup-java Temurin cez API Adoptium, takže zostavenia môžu počas výpadku zlyhať. Vo verzii 6 nastavte `verify-signature: true`, inak je neúspešná kontrola len upozornením.
- Oficiálny obraz eclipse-temurin zostavuje Docker a pri poslednej kontrole opísanej v článku bol nezmenený.

## Čo to znamená pre vašu firmu

V júnovej vzorke firmy Datadog bežal Temurin na 35 percentách produkčných služieb v Jave, viac než ktorákoľvek iná distribúcia. Ak je váš firemný softvér napísaný v Jave, je dosť pravdepodobné, že ho používa.

Skôr nainštalovanú Javu pre tento incident vymieňať nemusíte. Opýtajte sa vývojárov na dve veci: či 24. decembra niečo sťahovali z Adoptium a či vaše zostavenia overujú podpisy a kontrolné súčty. Prípad ukazuje aj to, prečo heslá a kľúče nepatria do záznamov zo zostavovania a prečo by automatizovaný účet nemal schvaľovať vlastné zmeny.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/leaked-adoptium-key-used-to-sign.html)
