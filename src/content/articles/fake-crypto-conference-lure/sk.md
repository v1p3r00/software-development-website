---
title: "Falošná pozvánka na kryptokonferenciu mierila na bezpečnostných výskumníkov"
description: "Podvodník vydávajúci sa za redaktora kryptoportálu šíril malvér cez Google Docs."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, malvér]
date: 2026-08-20 23:15
---

Niekto sa zameral na odborníkov na kybernetickú bezpečnosť pozvánkami na kryptokonferenciu, ktorá neexistuje. Kampaň prebiehala v auguste 2026 okolo konferencií Black Hat a Def Con v Las Vegas a ako návnadu použila skutočný dokument Google. Bezpečnostná firma Huntress ju opísala na blogu a TechCrunch o nej informoval 20. augusta.

## Ako oslovenie fungovalo

Útočná strana sa vydávala za človeka z redakcie známeho kryptospravodajského webu s tvrdením, že web organizuje konferenciu. Kontakt sa začal na X, verejnými odpoveďami a potom súkromnými správami. Ciele, ktoré prejavili záujem, dostali odkaz na pravý dokument Google, ktorý vyzeral ako plánovací materiál podujatia.

Trik bol v samotnom dokumente. Google Apps Script doň pridal bočný panel, vďaka ktorému dokument vyzeral ako zašifrovaný, a cieľ mal na prečítanie zadať dešifrovací kľúč. Zadanie kľúča spustilo reťazec vedúci k malvéru. Keďže súbor ležal na serveroch Google, prešiel bežnými kontrolami, na ktorých by odkaz na neznámy web mohol zlyhať.

## Iný malvér pre Mac a Windows

Podľa Huntress závisel malvér od operačného systému cieľa. Používateľov Macu smeroval reťazec k nástroju na krádež údajov pre macOS, ktorý zbiera heslá, údaje z prehliadača a kryptopeňaženky. Používatelia Windows dostali upravený nástroj na vzdialené zobrazenie plochy, cez ktorý má útočná strana prístup k počítaču. Súčasťou sady bol aj falošný inštalátor populárnej hardvérovej peňaženky Ledger.

Celý reťazec vyšiel najavo vďaka tomu, že výskumný tím Huntress pristúpil na hru a zisťoval, o čo útočnej strane ide.

## Kto za tým stojí

Nikto nebol menovaný. Bezpečnostní odborníci sú lákavým cieľom, pretože na ich počítačoch často býva exploitový kód, detaily zraniteľností a prístup do sietí klientov. Podobné akcie proti výskumníkom v minulosti viedli severokórejskí štátni hackeri aj iné vládne skupiny, no TechCrunch ani Huntress túto kampaň nepripísali žiadnej z nich. Z účtu na X na správu TechCrunch neprišla odpoveď a Google sa hneď nevyjadril.

## Ponaučenie pre všetkých

Kampaň spája viacero bežných varovných signálov: nečakané pozvanie, dôveryhodnú platformu ako kanál doručenia a žiadosť zadať kód alebo niečo spustiť na odomknutie obsahu. Skutočné zdieľané dokumenty nepotrebujú samostatný dešifrovací kľúč. Kto dostane takúto žiadosť, najmä počas veľkých odborných podujatí, keď je pozvánok veľa, by mal odosielateľa najprv overiť iným kanálom a až potom klikať ďalej.

Písali o tom aj [Huntress](https://www.huntress.com/blog/google-doc-sidebar-malware-mac-windows).

Zdroj: [TechCrunch](https://techcrunch.com/2026/08/20/someone-targeted-security-researchers-using-a-fake-crypto-conference-as-a-lure/), 20. augusta 2026
