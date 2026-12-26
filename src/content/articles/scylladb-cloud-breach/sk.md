---
title: "Útok na ScyllaDB Cloud zasiahol 11 zákazníkov a odhalil zdrojový kód firmy"
description: "Útočník sa medzi 16. a 19. decembrom dostal dnu cez neznámu chybu v nástroji na zostavovanie a po odstránení sa vrátil. Zákazníci majú zmeniť heslá."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Ulička medzi serverovými rackmi v dátovom centre"
coverCredit: "Foto: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-správy, security, databases]
date: 2026-12-26 07:24
image: /articles/scylladb-cloud-breach/share-sk.jpg
---

Útočník prenikol do cloudovej služby databázovej firmy ScyllaDB a prečítal si údaje niektorých jej zákazníkov. Podľa firmy sa to týka jedenástich zákazníkov. Útok prebiehal medzi 16. a 19. decembrom a útočník skopíroval aj súkromný zdrojový kód, uviedol 24. decembra SecurityWeek.

ScyllaDB vyvíja databázu pre aplikácie, ktoré pracujú s veľkým množstvom údajov. Útok sa týka služby ScyllaDB Cloud, teda verzie, ktorú firma prevádzkuje pre zákazníkov. Vydania samotného databázového softvéru podľa ScyllaDB nikto nepozmenil.

## Ako sa útočník dostal dnu

Útočník sa najprv neúspešne pokúšal prihlásiť do externých služieb ScyllaDB vrátane systémov na správu a podporu zákazníkov. Potom využil dovtedy neznámu chybu v internom nástroji na sledovanie zostavovania softvéru, ktorý bol dostupný z internetu.

Odtiaľ získal správcovský kľúč k systému Jenkins, ktorý automatizuje zostavovanie softvéru vo firme. Jenkins uchovával heslá a kľúče k ďalším systémom a útočník ich zobral všetky. Podľa bezpečnostnej firmy NebuSec, ktorá prípad vyšetrovala, sa do 17 hodín dostal do časti cloudu, ktorá riadi databázy zákazníkov.

Databázy zákazníkov prijímajú spojenia len zo schválených adries. Útočník do týchto zoznamov pridal vlastné servery a z niektorých databáz potom čítal údaje.

## Útočník sa vrátil

ScyllaDB odhalila prienik 18. decembra, keď si všimla nečakané pravidlá firewallu v cloudovom účte jedného zákazníka. Zablokovala adresy útočníka a zrušila ukradnuté prístupy, o ktorých vedela.

O deň neskôr, 19. decembra, bol útočník späť. Časť ukradnutých prístupov zo systému Jenkins zostala platná a stále fungovala. Nasledovalo druhé kolo blokovania, ktoré zahŕňalo aj repozitáre firmy na GitHube a prístup k účtom zákazníkov v Amazone.

Firma 20. decembra nasadila opravenú verziu nástroja, ktorá už z internetu dostupná nie je. NebuSec uvádza, že na serveri Jenkins nenašla žiadny skrytý prístup, ktorý by tam útočník nechal. Potvrdila tiež, že cloudový používateľ, ktorého útočník vytvoril, je vypnutý.

## K čomu mal útočník prístup

NebuSec vymenúva zdrojový kód, heslá a tajné údaje zákazníkov, kľúče k produkčným systémom, konfiguračné súbory cloudovej infraštruktúry a obchodné údaje zákazníkov. Podľa ScyllaDB sa údaje skopírovali z malého počtu databáz a nič nenasvedčuje tomu, že by ich niekto menil.

Článok neuvádza meno útočníka, dotknutých zákazníkov ani presné množstvo odnesených údajov.

## Čo majú urobiť zákazníci

ScyllaDB odporúča používateľom svojho cloudu:

- zmeniť heslá a kľúče všetkých databáz
- skontrolovať, ako sa tieto prístupy používali od 16. decembra
- odstrániť neznáme adresy zo zoznamu povolených spojení
- zmazať používateľov, roly a oprávnenia, ktoré nevytvorili sami

## Čo to znamená pre vašu firmu

Dva detaily sú užitočné, aj keď ste ScyllaDB nikdy nepoužívali. Prvým je, že vstupnou bránou bol interný pomocný nástroj. Monitorovacie stránky, testovacie servery a zostavovacie systémy dostávajú často menej pozornosti než hlavný web, hoci sú v nich kľúče ku všetkému ostatnému. Do internetu by otvorené byť nemali.

Druhým je návrat útočníka. Po prieniku nestačí zmazať heslo vo vlastnom systéme. Treba ho zneplatniť aj v službe, ktorá ho vydala. Veďte si zoznam, kde máte kľúče uložené a čo ktorý otvára, aby ste ich v prípade potreby vedeli zrušiť všetky naraz.

Zdroj: [SecurityWeek](https://www.securityweek.com/scylladb-cloud-breach-exposes-customer-data-and-source-code/)
