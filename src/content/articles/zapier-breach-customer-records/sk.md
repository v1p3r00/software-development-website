---
title: "Únik v Zapieri: cudzia osoba čítala údaje zákazníkov, ohrozené sú aj kľúče API v Zapoch"
description: "Neoprávnený prístup k internému analytickému nástroju trval od 30. marca do 27. júla 2026. Časť zákazníkov musí vymeniť heslá a kľúče API."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, security, cloud]
date: 2027-01-02 07:44
image: /articles/zapier-breach-customer-records/share-sk.jpg
---

Neoprávnená osoba sa takmer štyri mesiace mohla dopytovať na údaje zákazníkov a nastavenia Zapov v internom analytickom nástroji firmy Zapier. Prístup trval od 30. marca do 27. júla 2026. Automatizačná služba zverejnila bezpečnostné oznámenie 31. decembra 2026 a uvádza, že vyšetrovanie stále prebieha.

Najnaliehavejšia je otázka prihlasovacích údajov. Ak ste kľúč API alebo heslo napísali priamo do niektorého kroku Zapu, Zapier odporúča považovať ho za prezradený a vymeniť ho.

## Ako sa útočník dostal dnu

Útočník použil účet člena tímu Zapieru, cez ktorý sa dostal do analytického nástroja Looker, a využil oprávnenia, ktoré účet už mal. Zapier neuviedol, ako bol účet získaný. Nezverejnil ani počet dotknutých zákazníkov.

Firma účet pozastavila a ukončila jeho relácie. Interné analytické nástroje teraz bez výnimky vyžadujú jednotné prihlásenie (SSO) a viacfaktorové overenie.

## Čo bolo ohrozené a čo nie

Podľa oznámenia sa dopyty týkali týchto údajov:

- mená a e-mailové adresy zákazníkov
- hashované heslá, ktoré sa nedajú priamo prečítať
- časť obsahu požiadaviek na zákaznícku podporu
- nastavenia Zapov vrátane hodnôt napísaných priamo do krokov

Posledný bod zahŕňa kľúče API, tokeny typu bearer, autorizačné hlavičky a heslá v krokoch Webhooks a Code by Zapier alebo v adresách URL. Zapier nevie potvrdiť, ktoré z týchto hodnôt si útočník ponechal alebo použil.

Iná je situácia pri údajoch uložených cez App Connections. Zapier nemá dôkaz, že by unikli, a netreba ich meniť, pokiaľ ste rovnakú hodnotu nenapísali aj do niektorého kroku. Platí to pre oficiálne integrácie, API by Zapier a súkromné aplikácie.

Zapier nemá ani dôkaz, že by útočník videl dáta, ktoré cez Zapy prechádzajú pri spustení, alebo že by sa prihlásil do účtov jednotlivých zákazníkov. Presný rozsah sa ešte zisťuje. Firma informuje organizácie, pri ktorých našla údaje pravdepodobne zapísané v krokoch.

## Vymazať Zap nestačí

Medzi dopytovanými údajmi boli aj pozastavené a vymazané Zapy. „Pozastavenie alebo vymazanie Zapu nestačí na odstránenie rizika,“ píše sa v oznámení. Starý kľúč treba zrušiť v službe, ktorá ho vydala.

Zapier sprístupnil nástroj Credential Cleanup Tool, ktorý hľadá rizikové kroky a pomáha presunúť údaje do App Connections. Má však obmedzenia. Kľúče v adresách URL alebo v nezvyčajných hlavičkách môže prehliadnuť a vymazané Zapy ani staršie verzie nekontroluje. Čistý výsledok teda nie je dôkazom, že žiadny kľúč neunikol.

## Čo to znamená pre vašu firmu

Zapier často spája e-shop, CRM, fakturáciu a e-mail. Jeden kľúč v zabudnutom Zape môže otvoriť iný systém, preto postupujte v tomto poradí:

1. **Spustite kontrolný nástroj** vo svojom účte Zapier a spíšte všetky označené kroky.
2. **Hľadajte aj ručne.** Pozrite si kroky Webhooks a Code a spýtajte sa kolegov na Zapy, ktoré od jari vymazali alebo zmenili.
3. **Vytvorte nové kľúče a staré zrušte** priamo v danej službe. Ak kľúč iba odstránite zo Zapieru, bude ďalej fungovať.
4. **Skontrolujte záznamy** týchto služieb od 30. marca 2026 a hľadajte volania, ktoré nepoznáte.
5. **Zapnite dvojfaktorové overenie** v Zapieri a zmeňte heslo, ak to isté používate aj inde.

Opatrne zaobchádzajte so správami, ktoré sa na incident odvolávajú. Mená, e-mailové adresy a časti požiadaviek na podporu môžu dodať falošnej správe dôveryhodnosť. Zapier uvádza, že heslá ani kľúče API nikdy nežiada e-mailom, telefonicky ani cez čet.

Ak boli v požiadavkách na podporu osobné údaje vašich zákazníkov alebo prezradený kľúč otváral systém s takýmito údajmi, overte si u poradcu pre ochranu údajov, či máte oznamovaciu povinnosť podľa GDPR.

Zdroj: [Bezpečnostné oznámenie Zapieru](https://help.zapier.com/hc/en-us/articles/51564498263181-Security-Bulletin-December-31-2026-Unauthorized-access-to-internal-analytics-tool), [The Hacker News](https://thehackernews.com/2027/01/zapier-breach-exposes-customer-records.html)
