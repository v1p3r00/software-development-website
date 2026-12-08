---
title: "Zle nastavené aplikácie na Supabase zverejňujú údaje používateľov"
description: "Mnohé z nich vznikli pomocou AI nástrojov na programovanie a išli do prevádzky bez pravidiel prístupu."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, únik dát, vývoj]
date: 2026-09-25 20:45
---

Tisíce aplikácií postavených na platforme Supabase, obľúbenom backende vývojárov aj nástrojov na programovanie s AI, odhaľujú osobné údaje na otvorenom webe. Vyplýva to z výskumu bezpečnostnej firmy UpGuard. Výskumníci našli 16 326 databáz Supabase s čitateľnými tabuľkami. TechCrunch o zisteniach informoval 25. septembra 2026.

## Čo bolo odhalené

Podľa správy UpGuard z 23. septembra obsahuje 55,8 percenta odhalených databáz nejaké osobné údaje. Mená sa objavili v 42,8 percenta, e-mailové adresy v 38,8 percenta a telefónne čísla v 25,8 percenta. Prihlasovacie údaje boli v 9,7 percenta a heslá alebo PIN kódy v 8,2 percenta. TechCrunch spomína aj adresy a overovacie tokeny.

Príklady sú rôznorodé. Patria medzi ne súkromné konverzácie so sexuálnymi pracovníkmi na indickej stránke s obsahom pre dospelých, tisíce evidenčných čísel z americkej parkovacej služby, kontakty používateľov služby pre imigráciu a sťahovanie, databáza konzulátu africkej vlády vo Francúzsku a databáza virtuálnej SIM farmy na zachytávanie jednorazových kódov, typicky na podvody.

## Ako k tomu dochádza

UpGuard identifikoval približne 300 000 domén so stopami Supabase a overoval, či sa dá prečítať tabuľka users. Správa uvádza viacero príčin. Row Level Security, funkcia Supabase, ktorá obmedzuje, ktoré riadky vidí každý používateľ, nebola predvolene zapnutá pri tabuľkách vytvorených cez API, a práve tak ich zvyčajne vytvárajú kódovacie agenty. Supabase ju predvolene zapínal len pri tabuľkách vytvorených v Table Editore. V iných prípadoch pravidlá existovali, ale prístup dostatočne neobmedzovali, alebo sa verejné kľúče v kóde na strane klienta používali, akoby boli tajné.

UpGuard problém spája s takzvaným vibe codingom s pomocou AI. Supabase je obľúbeným backendom kódovacích agentov a mnohí, ktorí takto stavajú aplikácie, majú málo inžinierskych skúseností a nemusia vedieť, že treba ďalšie nastavenie.

## Reakcia Supabase

Bil Harmer z bezpečnostného vedenia Supabase pre TechCrunch uvádza, že firma výskum nevidela a projekty sú predvolene zabezpečené. Podľa Harmera je bezpečnosť zdieľanou zodpovednosťou: Supabase poskytuje bezpečné predvolené nastavenia a nástroje a zákazníci si sami určujú, ako svoje projekty nakonfigurujú. Supabase zákazníkov upozorní, keď nájde problém.

## Prečo je to dôležité

Situácia pripomína skoršie vlny verejne prístupných cloudových úložísk a databáz, ktoré ustúpili až po zmene predvolených nastavení u poskytovateľov. Podľa UpGuard je podobná zmena potrebná aj tu. Kto prevádzkuje aplikáciu na Supabase, mal by overiť, že Row Level Security je zapnutá pri každej tabuľke a že v kóde klienta je iba verejný kľúč.

Písali o tom aj: [UpGuard](https://www.upguard.com/labs/research/everything-everywhere-systemic-data-exposure-in-supabase-apps)

Zdroj: [TechCrunch](https://techcrunch.com/2026/09/25/some-supabase-customers-are-publicly-exposing-reams-of-peoples-data-to-the-web/), 25. septembra 2026
