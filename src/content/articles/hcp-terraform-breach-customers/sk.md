---
title: "HashiCorp: prienik do HCP Terraform zasiahol malú časť zákazníkov, služba je stále mimo prevádzky"
description: "HashiCorp priamo upozornil dotknutých zákazníkov HCP Terraform na neoprávnený prístup. Cloudová služba je od stredy pozastavená a termín obnovy chýba."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, bezpečnosť, cloud, devops]
date: 2026-12-13 07:46
image: /articles/hcp-terraform-breach-customers/share-sk.jpg
---

Spoločnosť HashiCorp, ktorú vlastní IBM, potvrdila, že neoprávnený prístup do služby HCP Terraform zasiahol „malú časť“ zákazníkov a tých už priamo informovala. Hostovaná služba, predtým známa ako Terraform Cloud, je mimo prevádzky od stredy 9. decembra. Firma vtedy prvýkrát ohlásila prienik a službu pozastavila, aby útok obmedzila. Podľa sobotňajších správ stránka incidentu stále uvádzala úplný výpadok bez termínu obnovenia. Súčasťou výpadku je aj HCP Waypoint.

## Čo HashiCorp povedal a čo nie

Informácia pochádza z bezpečnostného bulletinu HCSEC-2026-64, ktorý bol naposledy aktualizovaný 11. decembra. Podľa The Hacker News bulletin neuvádza, ako a kedy prístup začal, ani to, či útočníci získali údaje zákazníkov. To je podstatné, pretože HCP Terraform môže uchovávať stavové súbory Terraformu, premenné, prístupové údaje k poskytovateľom a tokeny používateľov, tímov a organizácií.

Firma uvádza, že samostatne spravované a lokálne inštalácie produktov Vault, Terraform, Packer, Boundary, Consul a Nomad zasiahnuté nie sú. Overila pravosť vydaných verzií týchto šiestich produktov a integritu Terraform providerov a pluginov pre Vault, ktoré sama udržiava. Bezpečnostná firma Aikido pripomína, že to platí pre providery od HashiCorpu, napríklad AWS, Azure a GCP, nie pre providery tretích strán a komunity.

HashiCorp chce službu obnoviť až po sprísnení zabezpečenia.

## Samostatný útok na CI systémy

Cloudovému incidentu predchádzal útok na zostavovací systém firmy. Podľa časovej osi od Aikido sa prvá škodlivá vetva objavila v repozitári hashicorp/vault 5. decembra. Cez dva automatizačné účty HashiCorpu sa do 12 repozitárov dostali workflowy GitHub Actions, ktoré kradli tajné údaje. Aikido tento kód nenašlo v žiadnej predvolenej vetve ani vo vydaní.

Podľa Aikido mohli medzi ukradnutými údajmi byť kľúče na vydávanie, prístupový údaj k podpisovej službe, token pre Artifactory a synchronizačný token pre Terraform Registry. HashiCorp neskôr oznámil, že nenašiel dôkaz o kompromitácii podpisového kľúča a kontrola záznamov o podpisovaní od 4. do 8. decembra neukázala žiadne úspešné neoprávnené podpísanie. Výmena prístupových údajov pokračuje.

Oba incidenty opisuje ten istý bulletin, firma však neuviedla, či spolu súvisia.

## Indikátory a odporúčania

Bulletin obsahuje indikátory kompromitácie, ktoré cituje aj Aikido: IP adresy 154.192.25[.]245, 32.197.127[.]15 a 84.75.40[.]249 a domény euploading[.]com a app.lhr[.]life.

HashiCorp odporúča overiť, či zákazník dostal priame upozornenie, prejsť záznamy o aktivite a hľadať podozrivé udalosti a uvedené indikátory, zamknúť závislosti Terraformu pomocou lock súborov, sťahovať providery len z oficiálnych zdrojov, napríklad z Terraform Registry, a zatiaľ pozastaviť automatické aktualizácie Terraformu, providerov a ďalšieho softvéru HashiCorp.

## Čo to znamená pre vašu firmu

Ak váš tím spravuje infraštruktúru cez HCP Terraform, berte situáciu ako riziko úniku prístupových údajov, kým HashiCorp neoznámi niečo iné. Na základe odporúčaní HashiCorpu a Aikido:

- Overte e-mail a kontakty vašej HCP organizácie, či prišlo priame upozornenie.
- Spíšte všetky prístupové údaje vo workspace premenných a sadách premenných, spolu s vlastníkom a postupom výmeny.
- Prehľadajte stavové súbory Terraformu. Často v nich zostávajú heslá a kľúče, o ktorých nikto nevie.
- Zaznamenajte, ktoré tokeny používateľov, tímov, organizácií a agentov sa používajú a ku ktorým repozitárom má prístup VCS pripojenie.
- Skontrolujte roly a pravidlá dôvery pri dynamických prístupových údajoch k providerom.
- Porovnajte auditné záznamy v cloude (CloudTrail, Azure Activity Log, Google Cloud Audit Logs) s vlastnými behmi Terraformu.
- Ak sa krádež potvrdí, Aikido odporúča najprv vymeniť cloudové prístupové údaje, potom tokeny a tajomstvá v stave a sledovať ďalšie použitie starých údajov.

Aj ak používate len open source nástroj Terraform CLI, uložte do repozitára súbor `.terraform.lock.hcl`, vypnite automatické aktualizácie a pripravte si postup nasadzovania počas výpadku hostovanej služby.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html), [Aikido](https://www.aikido.dev/blog/hcp-terraform-unauthorized-access)
