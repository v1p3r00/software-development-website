---
title: "HashiCorp pozastavil vydania, unesené GitHub boty ukradli podpisové kľúče"
description: "Dva kompromitované botové účty nahrali do 12 repozitárov HashiCorp kód na krádež tajomstiev. Uniknúť mohli kľúče a tokeny pre Terraform a Vault."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Tímy na hackerskej súťaži capture-the-flag na DEF CON"
coverCredit: "Foto: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-správy, bezpečnosť, devops, cloud]
date: 2026-12-09 07:47
---

HashiCorp obmedzil nové vydania softvéru a vyzýva používateľov, aby pozastavili automatické aktualizácie. Útočníci totiž prevzali kontrolu nad dvoma botovými účtami firmy na GitHube a cez ne ukradli prístupové údaje z build pipeline. Podľa bezpečnostnej firmy Aikido sa útok odohral 5. decembra a mohol odhaliť produkčné podpisové kľúče, cloudové tokeny a publikačné prístupy pre Terraform, Vault a ďalšie rozšírené infraštruktúrne nástroje.

Účty `hc-github-team-secure-vault-core` a `hashibot-web` nahrali vetvy do 12 repozitárov HashiCorp. Obsahovali workflow pre GitHub Actions a testy v jazyku Go, ktoré vyťahovali tajomstvá z prostredia CI/CD. Útočník vytvoril dočasné vetvy, otvoril pull requesty, aby sa kód spustil v testovacích úlohách, a potom väčšinu vetiev zmazal a pull requesty krátko nato zavrel.

## Čo sa dostalo k útočníkom

BleepingComputer s odvolaním na Aikido menoval šesť zasiahnutých repozitárov: Vault, Packer, Terraform providery pre AWS, Google Cloud a Azure a vývojársky portál HashiCorp. Zvyšných šesť zoznam neuvádza.

Medzi odhalenými údajmi mali byť produkčné aj testovacie kľúče na vydávanie, prístupy k podpisovej službe, token pre Artifactory, synchronizačný token pre Terraform Registry, viacero GitHub tokenov a API token pre Vercel. Ten je dôležitý, pretože by umožnil meniť odkazy na stiahnutie a inštalačné návody na vývojárskom webe HashiCorp.

Škodlivý kód posielal tajomstvá na externé servery a webhooky. Zároveň ich vypisoval do verejných logov úloh, zakódované v Base64 alebo v šestnástkovej sústave, aby ich GitHub automaticky nezamaskoval.

Aikido nenašlo škodlivý kód v predvolených ani vydávacích vetvách, v zverejnených vydaniach ani na produkčnom webe. Väčší problém je budúcnosť. Kým sa kľúče nevymenia, nemožno automaticky dôverovať ani novému vydaniu s platným podpisom HashiCorp.

## Reakcia HashiCorp

TechTarget 8. decembra informoval, že HashiCorp vydal bezpečnostné upozornenie HCSEC-2026-64 a počas vyšetrovania obmedzil nové vydania. HashiCorp ani jeho vlastník IBM na otázky novinárov neodpovedali a verejne nepotvrdili, že kľúče už vymenili.

Oliver Smith z Aikida pre TechTarget uviedol, že nové vydania dotknutých projektov treba odložiť, „until HashiCorp confirms that exposed credentials have been rotated“, teda kým HashiCorp nepotvrdí výmenu uniknutých údajov.

IBM kúpila HashiCorp vo februári 2025 za 6,4 miliardy dolárov. Firma uvádza viac ako 4 800 zákazníkov vrátane 85 percent spoločností z rebríčka Fortune 500.

## Čo to znamená pre vašu firmu

Terraform providery a Vault sú v mnohých firmách jadrom cloudovej infraštruktúry. Výskumníci zatiaľ odporúčajú:

- Zafixovať aktuálne verzie a vypnúť automatické aktualizácie nástrojov a providerov HashiCorp.
- Ponechať a verzovať lock súbory závislostí Terraformu, aby build potichu nestiahol nového providera.
- Skontrolovať logy kvôli neobvyklej aktivite a s novými vydaniami počkať na potvrdenie výmeny kľúčov.

Prípad tiež ukazuje, že botové účty s právom zápisu do mnohých repozitárov môžu byť jediným slabým miestom celého CI/CD. Oplatí sa preveriť, čo môžu nahrávať vlastné automatizačné účty a aké tajomstvá vidia testovacie úlohy.

Zdroj: [BleepingComputer](https://bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software), [TechTarget](https://www.techtarget.com/news/hashicorp-tells-users-to-pause-upgrades-after-signing-keys-stolen/876773/), [Aikido](https://aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk)
