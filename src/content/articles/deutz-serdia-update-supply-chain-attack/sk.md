---
title: "Unesené aktualizácie DEUTZ SerDia rozšírili infostealer na viac ako 1 000 zariadení"
description: "Podľa Microsoftu útočníci pravdepodobne s agentným útočným frameworkom prenikli na server aktualizácií diagnostického softvéru DEUTZ a kradli prihlasovacie údaje."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Súprava nástrojov na otváranie zámkov"
coverCredit: "Foto: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-správy, bezpečnosť, dodávateľský reťazec]
date: 2026-12-17 07:01
image: /articles/deutz-serdia-update-supply-chain-attack/share-sk.jpg
---

Útočníci uniesli aktualizačný kanál softvéru SerDia, diagnostického nástroja nemeckého výrobcu motorov DEUTZ AG, a cez neho doručili malvér na krádež prihlasovacích údajov na viac ako 1 000 zariadení v stovkách organizácií. Microsoft Threat Intelligence zverejnil analýzu v pondelok 14. decembra a BleepingComputer o nej informoval v utorok. Podľa Microsoftu útočníci operáciu pravdepodobne viedli pomocou agentného útočného frameworku poháňaného umelou inteligenciou.

SerDia je aplikácia pre Windows, ktorú servisní technici používajú na diagnostiku motorov DEUTZ, údržbu, analýzu prevádzkových dát a aktualizáciu softvéru riadiacich jednotiek motora (ECU). Beží na dielenských a terénnych notebookoch firiem, ktoré prevádzkujú alebo opravujú stroje s motormi DEUTZ.

## Ako útok prebiehal

Podľa [Microsoftu](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/) útočníci prenikli do hostingovej služby za aktualizačným kanálom na doméne deutz-diagnose[.]de. Hlavná doména DEUTZ podľa Microsoftu nevykazuje známky kompromitácie. Microsoft nevedel potvrdiť, ktorý aktualizačný skript bol upravený, aktualizačný kanál však považuje za pravdepodobnú cestu doručenia.

Prvé beacony sa inštalovali 2. decembra o 19:00 UTC a rozsiahla distribúcia začala 3. decembra o 01:00 UTC. Kanadská bezpečnostná firma Field Effect zdokumentovala rovnakú kampaň 4. decembra.

Malvér tvoria komponenty vo VBScripte, PowerShelli a DLL. Pretrváva cez priečinok Po spustení vo Windows a skripty skupinovej politiky. Zameriava sa na:

- heslá, cookies a kľúče uložené v prehliadačoch a Správcu poverení Windows
- kľúče SSH, cloudové a npm prihlasovacie údaje a ďalšie vývojárske tokeny
- nástroje na vzdialený prístup a konfigurácie VPN
- dáta e-mailových aplikácií
- konfiguračné a licenčné súbory SerDia a Sontheim

Zozbierané dáta si najprv uloží lokálne a potom ich cez HTTPS odošle na PHP endpoint na kompromitovanej aktualizačnej infraštruktúre.

## Stopy AI agenta

Microsoft spája útok s agentným frameworkom na penetračné testy, ktorý môže vychádzať z nástroja ARTEX. ARTEX bol predtým open source, v októbri 2026 zmizol z GitHubu a používalo ho viacero nesúvisiacich skupín. Microsoft priznáva, že istota tohto priradenia je nižšia.

Medzi dôkazy patrí sedem rôznych verzií skriptu na zber údajov doručených v priebehu 1 hodiny a 43 minút, číselné identifikátory úloh v názvoch súborov a priečinkov, popisné názvy ako „probe“ a „beacon“ a artefakty zhodné s predchádzajúcimi útokmi ARTEX. Microsoft dodáva, že iteratívne skripty a pomenovania samy osebe nedokazujú, že operáciu riadil AI agent.

Microsoft Defender rozpoznáva komponenty ako niekoľko variantov trójskeho koňa CredStealer vo forme VBScriptu, PowerShellu a 64-bitového programu pre Windows. BleepingComputer požiadal DEUTZ aj Microsoft o vyjadrenie. V čase správy Microsoftu DEUTZ ešte nezverejnil návod na obnovu.

## Čo to znamená pre vašu firmu

- Ak vaši technici alebo servisní partneri používajú SerDia, izolujte tieto zariadenia a podľa odporúčania Microsoftu vypnite aktualizátor DEUTZ, kým nebude k dispozícii overené vydanie a návod od výrobcu.
- Skontrolujte priečinky Po spustení a umiestnenia skriptov skupinovej politiky a v sieťových logoch hľadajte odchádzajúcu HTTPS komunikáciu na aktualizačný server.
- Z čistého zariadenia zmeňte všetky prihlasovacie údaje, ktoré mohli byť na zasiahnutých počítačoch: heslá v prehliadačoch, kľúče SSH, cloudové a npm tokeny, profily VPN. Zrušte aktívne relácie a preinštalujte potvrdene kompromitované systémy.
- Nástroje dodávateľov na servisných notebookoch považujte za súčasť dodávateľského reťazca. Špecializovaný priemyselný softvér má často široký prístup a málo dohľadu, a preto je atraktívnym cieľom.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/ai-powered-attack-hijacked-deutz-serdia-updates-to-push-infostealer/), [Field Effect](https://fieldeffect.com/blog/credential-stealing-vbs-malware-deutz)
