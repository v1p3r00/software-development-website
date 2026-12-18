---
title: "Exchange Online od konca januára 2027 blokuje základné overovanie SMTP AUTH"
description: "Microsoft od konca januára vypína SMTP AUTH s menom a heslom v Exchange Online. Výnimku môže dostať najviac 50 schránok do 31. marca 2027."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, cloud, bezpečnosť-e-mailu]
date: 2026-12-18 07:19
image: /articles/exchange-online-smtp-basic-auth/share-sk.jpg
---

Microsoft začne koncom januára 2027 vypínať základné overovanie (Basic Authentication) pre SMTP AUTH v Exchange Online. Uvádza to pripomienka tímu Exchange zverejnená 16. decembra 2026. Aplikácie a zariadenia, ktoré stále posielajú poštu s menom a heslom, prestanú fungovať, keď zmena dorazí do ich tenantu. Nový samoobslužný nástroj umožňuje správcom vyňať najviac 50 schránok, no iba do 31. marca 2027.

## Dlhá rozlúčka s heslami

Microsoft začal odstraňovať základné overovanie z Exchange Online v roku 2019. Plán sa viackrát posúval a menil, aktualizácia zo septembra 2022 sa venovala práve meniacim sa termínom. Keď sa základné overovanie rušilo pri iných protokoloch, SMTP AUTH zostalo výnimkou, pretože naň spoliehajú tlačiarne, skenery, firemné aplikácie a skripty, ktoré odosielajú poštu.

Začiatkom roka 2026 Microsoft plán opäť upravil. Podľa tejto verzie sa malo základné overovanie pre SMTP AUTH v existujúcich tenantoch predvolene vypnúť od konca decembra 2026, správcovia ho mali v prípade potreby ešte zapnúť a konečný termín odstránenia mal prísť v druhej polovici roka 2027. Najnovšia zmena podľa The Register posúva začiatok vynucovania z decembra na koniec januára 2027.

Základné overovanie posiela namiesto tokenu meno a heslo. Spojenia klientov SMTP sú pri prenose chránené cez TLS, no samotná metóda prihlasovacie údaje nechráni a ukradnuté heslo stačí na odosielanie pošty v mene účtu.

## Ako funguje nasadenie a výnimky

Podľa tímu Exchange bude nasadenie postupné a nezasiahne všetky tenanty a všetku prevádzku naraz. O výnimku sa teraz žiada cez samoobslužnú diagnostiku v centre spravovania Microsoft 365, na čo treba rolu globálneho správcu alebo správcu Exchange. Predtým museli správcovia kontaktovať podporu Microsoftu.

Diagnostika prijme najviac 10 adries schránok na jedno spustenie a spolu najviac 50 schránok. Vyňaté schránky môžu základné overovanie používať do 31. marca 2027. Microsoft upozorňuje, že bežné nastavenia sa za výnimku nepovažujú. Ak správca nastaví SmtpClientAuthenticationDisabled na false, schránku to nezachráni.

Čo sa pokazí, ukáže prehľad SMTP AUTH Clients Submission v centre spravovania Exchange. Obsahuje účty, ktoré stále odosielajú poštu cez SMTP so základným overovaním.

Microsoft odporúča presunúť aplikácie a zariadenia všade, kde sa dá, na moderné overovanie cez OAuth. Konečný termín odstránenia nový príspevok neuvádza. V odpovedi na komentár firma píše, že ďalšie informácie zverejní pred 31. marcom 2027.

## Núdzová pomoc nebude

Microsoft sa k podpore vyjadruje jasne. Podľa vyjadrenia, ktoré cituje The Register, ide o plánovanú zmenu služby, na ktorú boli zákazníci s dostatočným predstihom upozornení. Zákazníci, ktorým sa náhle zastaví tok pošty, vrátane obchodne kritických správ, nebudú môcť žiadať urgentnú eskaláciu, pretože blokovanie je zámerné.

The Register k tomu dodáva, že termíny sa posunuli, smer nie, a dočasné výnimky dávajú čas, nie trvalé riešenie.

## Čo to znamená pre vašu firmu

- Pozrite si hneď prehľad SMTP AUTH Clients Submission. SMTP AUTH typicky používajú multifunkčné tlačiarne, skenery, monitorovacie nástroje, ERP systémy a staré skripty.
- Čo sa dá, prepnite na OAuth. Pri zariadeniach, ktoré to nezvládnu, naplánujte do marca výmenu alebo iný spôsob odosielania.
- Výnimku pre 50 schránok berte len ako most. Končí 31. marca 2027.
- Nečakajte, kým kolegovia nahlásia chýbajúce faktúry či upozornenia. Microsoft tieto výpadky nebude riešiť ako urgentné.
- Informujte ľudí, ktorí dotknuté zariadenia a aplikácie spravujú. Vlastník schránky a ten, kto nastavoval skener, často nie sú tá istá osoba.

## Čo bude ďalej

Vynucovanie sa začne koncom januára a bude sa šíriť postupne. Výnimky vypršia 31. marca 2027 a Microsoft do tohto dátumu sľubuje ďalšie informácie vrátane konečného harmonogramu.

Zdroj: [The Register](https://www.theregister.com/saas/2026/12/17/happy-new-year-exchange-online-to-start-blocking-smtp-basic-auth-in-january/5317272), [Microsoft Exchange Team Blog](https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078)
