---
title: "Falošní pracovníci IT podpory si vystačili s menami a e-mailmi"
description: "Podľa Cisco Talos zamestnanci volajúcim otvorili vzdialený prístup a jeden prípad skončil ransomvérom."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, ransomvér]
date: 2026-10-30 08:45
---

Útočníkom, ktorí sa vydávali za pracovníkov IT podpory, stačili na presvedčenie zamestnancov, aby otvorili reláciu vzdialeného prístupu, len mená a e-mailové adresy. Vyplýva to zo správy Cisco Talos Incident Response za tretí štvrťrok 2026. V jednom prípade viedol prístup k útoku ransomvéru. O zisteniach informoval web Help Net Security 30. októbra 2026 v článku s podpisom Mirko Zorz.

## Ako podvody fungovali

Útočníci kontaktovali zamestnancov telefonicky, e-mailom a cez Microsoft Teams a vydávali sa za internú IT podporu. Podľa Alizy Johnson (výskum v Talos), ktorú cituje Help Net Security, volajúci zrejme poznali mená a e-mailové adresy zamestnancov a používali identity napodobňujúce skutočných pracovníkov podpory, no jasné známky hlbšieho skúmania firiem alebo obetí neboli.

Ciele sa líšili medzi organizáciami aj v rámci nich. Útočníci zrejme hľadali kohokoľvek, kto na hovor naletí, nie konkrétnych pracovníkov s vyššími oprávneniami, takže ochrana zameraná na administrátorov a vedenie by mnohých nezachytila. Niektoré útoky boli príležitostné. V jednom obeť zavolala na falošné číslo podpory zo všeobecného podvodného okna v prehliadači, ktoré organizáciu ani nenapodobňovalo.

## Prípad ransomvéru VYPR

V prípade ransomvéru hlasový phishingový hovor presvedčil používateľa, aby spustil reláciu Microsoft Quick Assist. Softvér na vzdialenú správu, ktorý už v sieti bol, potom spustil príkazy PowerShell, ktoré zo vzdialenej IP adresy stiahli a nainštalovali inštalačný balík.

Talos považuje VYPR za novú a ešte nevyzretú rodinu ransomvéru. Používa starší uniknutý zdrojový kód odvodený od Conti s minimálnymi zmenami. Prevádzkovatelia načítali zraniteľné ovládače, aby získali prístup k jadru a vypli nástroje na detekciu na koncových bodoch, čo je metóda známa ako „bring your own vulnerable driver“. Dáta kradli niekoľko dní, čo je podľa Talos nezvyčajné. Skupina nemala stránku na zverejňovanie ukradnutých dát až do skončenia vyšetrovania.

## AI nástroje na programovanie v prípadoch

Talos zaznamenal v prípadoch aj AI nástroje pre vývojárov. Na jednom infikovanom Macu hľadal skript útočníka v kľúčenke prihlasovacie údaje Claude Code, hoci nič nenaznačuje, že by ich použil. V inom prípade si GitHub Copilot CLI a Claude Code nainštalovala osoba prijatá do práce na základe falošných údajov. Vyšetrovatelia nenašli škodlivú činnosť, ale upozornili, že takýto prístup mohol umožniť automatizované zneužitie.

## Čísla

Podiel ransomvéru vzrástol v štvrťroku na 27 % prípadov, ktoré Talos riešil. V prípadoch so známym vstupným bodom tvoril phishing 37 %, oproti viac ako polovici v predchádzajúcom štvrťroku. Zneužitie verejne dostupných aplikácií, problémy so správou prihlasovacích údajov a tajomstiev a slabé overovanie alebo MFA mali po 33 %. Najčastejšou slabinou bolo nedostatočné logovanie, vo viac ako 40 % prípadov.

## Čo Talos odporúča

Talos odporúča viacfaktorové overovanie odolné voči phishingu, napríklad hardvérové kľúče FIDO2 alebo WebAuthn namiesto push notifikácií či SMS, a overenie cez podporu predtým, ako si zamestnanci zaregistrujú novú metódu MFA. Organizácie by mali uchovávať aspoň 90 dní centralizovaných logov, posielaných mimo každé zariadenie, aby prežili manipuláciu aj preinštalovanie.

Písali o tom aj [Cisco Talos](https://talosintelligence.com/IR).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/10/30/cisco-talos-it-help-desk-vishing/), 30. októbra 2026
