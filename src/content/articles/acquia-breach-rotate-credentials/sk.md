---
title: "Únik v Acquia ohrozil prístupové údaje zákazníkov"
description: "Hostingová firma pre Drupal žiada zákazníkov, aby zmenili údaje uložené v prostrediach a pipeline."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, únik dát]
date: 2026-12-04 18:45
---

Acquia, firma stojaca za široko používanou cloudovou platformou pre weby na Drupale, oznámila prienik, pri ktorom útočníci mohli z prostredí zákazníkov ukradnúť konfiguračné údaje vrátane prihlasovacích údajov. SecurityWeek o incidente informoval 4. decembra 2026 v článku s podpisom Ionut Arghire na základe aktualizácií od Acquie.

## Časová os

Podľa Acquie sa škodlivá činnosť pravdepodobne začala 19. novembra a prienik bol odhalený 21. novembra. Na druhý deň začala Acquia dočasne vypínať služby kvôli náprave, živé weby zákazníkov však fungovali. Od 23. novembra sa začali vracať nástroje ako Cloud UI, Acquia AI, Acquia Source, Code Studio, Content Hub a Web Governance.

Dňa 27. novembra Acquia zaznamenala novú podozrivú aktivitu a obnovu pozastavila, aby ju zastavila. Práca pokračovala 28. novembra a hlavné služby boli obnovené 30. novembra. K 2. decembru niektoré funkcie stále neboli dostupné.

## Čo bolo v ohrození

Útočníci sa zamerali na zber prihlasovacích údajov zo súborov, konfigurácií a databáz. Cieľom boli aj súbory secrets.settings.php a priečinok nobackup, kde weby na Drupale často uchovávajú heslá a API kľúče. Ukradnuté mohli byť konfiguračné údaje z prostredí zákazníkov vrátane premenných prostredia. Aktivita prichádzala z viacerých IP adries.

Acquia v reakcii aktualizovala prihlasovacie údaje vo svojich službách a v Code Studio zrušila tajné a API kľúče používateľov. Zasiahnuté mohli byť aj súkromné kľúče a certifikáty SAML na jednotné prihlásenie. Acquia neuviedla, koľkých zákazníkov sa to týka.

## Čo musia zákazníci urobiť

Acquia zverejnila dlhý zoznam krokov. Zákazníci by mali zrušiť a znova vydať všetky prihlasovacie údaje uložené vo svojich prostrediach, znova aktivovať pipeliny a znova vytvoriť prostredia Cloud IDE a Cloud CD. Používatelia modulu Acquia DAM pre Drupal potrebujú verziu 1.1.21. Zákazníci by mali zablokovať IP adresy, ktoré Acquia zverejnila, zmeniť prihlasovacie údaje služieb tretích strán prepojených s Acquiou priamo u každého poskytovateľa a skontrolovať prístupové logy od 19. novembra a sieťové logy od 16. novembra.

Pri jednotnom prihlásení je pokyn Acquie jasný: vygenerovať nový súkromný kľúč a certifikát a starý kľúč znova nepoužiť. Nový certifikát treba potom zaregistrovať, overiť prihlásenie a starý kľúč vymazať.

## Prečo na tom záleží

Platformy ako Acquia hosťujú weby veľkých firiem, univerzít a štátnych inštitúcií. Prienik na úrovni hostingu môže naraz odhaliť tajomstvá mnohých zákazníkov a ukradnuté API kľúče môžu útočníkom otvoriť prístup k prepojeným službám, ako sú platobné brány, e-mailové systémy či cloudové úložiská. Výmena všetkých tajomstiev je prácna, ale je to jediná bezpečná reakcia, keď mohli byť konfiguračné údaje skopírované.

Úplný zoznam krokov je v [príručke pre zákazníkov](https://docs.acquia.com/resources/help/102016-customer-actions-november-2026-security-incident) od Acquie.

Zdroj: [SecurityWeek](https://www.securityweek.com/acquia-data-breach-puts-customer-credentials-at-risk/), 4. decembra 2026
