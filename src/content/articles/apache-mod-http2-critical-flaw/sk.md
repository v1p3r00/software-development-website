---
title: "Apache HTTP Server 2.4.72 opravuje kritickú chybu v mod_http2, ktorá ohrozuje servery s reverzným DNS vyhľadávaním"
description: "CVE-2026-137827 môže poškodiť pamäť haldy a možno umožniť vzdialené spustenie kódu. Vydanie opravuje celkovo 14 bezpečnostných chýb."
cover: "/images/library/lib-security-cctv-2/cover.webp"
coverAlt: "Kamery CCTV na okraji strechy"
coverCredit: "Foto: Fourhazzy / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Closed-circuit_television_(CCTV)_cameras.jpg"
tags: [it-správy, bezpečnosť, apache]
date: 2026-12-11 07:32
image: /articles/apache-mod-http2-critical-flaw/share-sk.jpg
---

Apache Software Foundation v stredu 9. decembra vydala Apache HTTP Server 2.4.72, ktorý opravuje kritickú zraniteľnosť v module mod_http2, ktorý spracúva prevádzku HTTP/2. Chyba CVE-2026-137827 umožňuje vzdialenému útočníkovi poškodiť pamäť haldy a zhodiť podriadený proces servera, čo môže viesť až k vzdialenému spusteniu kódu. Týka sa verzií 2.4.17 až 2.4.71, ale iba na serveroch so zapnutým HTTP/2, ktoré pri klientskych adresách robia reverzné DNS vyhľadávanie.

Podľa bezpečnostného oznámenia projektu chybu spôsobuje chýbajúca synchronizácia v mod_http2 a dá sa vyvolať „súbežnými požiadavkami HTTP/2 na zdroj, ktorý vyžaduje reverzné DNS vyhľadanie adresy klienta" (via concurrent HTTP/2 requests to a resource that requires a reverse DNS lookup of the client address). Tímu Apache ju 24. novembra nahlásil Bartlomiej Dmitruk zo spoločnosti striga.ai.

## Koho sa to týka

Podmienky riziko zužujú, správcovia by však nemali automaticky predpokladať, že sú v bezpečí. Apache v predvolenom stave ponúka iba HTTP/1.1, kým direktíva Protocols nepridá HTTP/2, no mnohé hostingové konfigurácie ho zapínajú. Direktíva HostnameLookups má predvolenú hodnotu Off, The Hacker News však upozorňuje, že pravidlo prístupu ako „Require host" spustí reverzné DNS vyhľadávanie, aj keď je HostnameLookups vypnuté. Samotné oznámenie uvádza „Require host" a „HostnameLookups On" ako príklady zasiahnutých konfigurácií.

Oznámenie tiež varuje, že „všetky vydania mod_http2 z GitHubu sú touto chybou zasiahnuté" (All releases of mod_http2 from GitHub are affected by this issue). Repozitár samostatného modulu na GitHube jeho vlastník v júni archivoval a opravené samostatné vydanie zatiaľ nebolo uvedené.

V čase zverejnenia neexistoval verejný exploit ani správy o útokoch. Novembrový prieskum Netcraftu napočítal Apache na približne 2,66 milióna počítačov dostupných z internetu, teda na 16,77 percenta meraných strojov. Koľko z nich beží v zraniteľnej konfigurácii, nie je známe.

## Ďalších trinásť opráv

Verzia 2.4.72 opravuje celkovo 14 zraniteľností: jednu kritickú, štyri dôležité, štyri stredne závažné a päť nízkej závažnosti. Medzi dôležité patrí CVE-2026-130807, chyba typu use-after-free v mod_ssl, ktorú môže neoverený klient vyvolať odoslaním chyby protokolu TLS v spojení HTTP/2, v ktorom ešte prebiehajú požiadavky. Môže zhodiť podriadený proces a možno umožniť spustenie kódu, pričom nezávisí od reverzného DNS. Objavili ju Simon Scannell a Anthony Weems z Google Cloud Vulnerability Research a Adam Kues zo spoločnosti Assetnote.

Ďalšia dôležitá chyba, CVE-2026-121991, je use-after-free v mod_ssl, ktorá môže spôsobiť pád alebo prijatie neovereného klientskeho certifikátu. Dve ďalšie dôležité chyby v mod_http2 umožňujú zhadzovať podriadené procesy. Medzi stredne a menej závažnými opravami je obídenie autentifikácie na úrovni umiestnenia pri HTTP/2 a TLS 1.2, súbehy pri autentifikácii z vyrovnávacej pamäte, ktoré môžu s určitou pravdepodobnosťou obísť autentifikáciu Basic alebo Digest, nesprávna autorizácia v mod_authnz_ldap a lokálne zvýšenie oprávnení v nástroji htcacheclean.

Ide už o druhú kritickú opravu mod_http2 v priebehu mesiaca. Apache 11. novembra opravil CVE-2026-119618, ktorá mohla umožniť neoverené spustenie kódu na serveroch so zapnutým HTTP/2. Za jej objavenie projekt poďakoval nástroju Anthropic OSS Scanner a tímu Google Cloud Vulnerability Research. Dmitruk sa podieľal aj na objavení staršej kritickej chyby v HTTP/2, opravenej v máji.

## Ako to opraviť

Projekt odporúča aktualizovať na 2.4.72. Dočasné riešenie oznámenie neuvádza. Vypnutie HTTP/2 uzavrie cestu k tejto konkrétnej chybe, no aktualizáciu nenahrádza, pretože ďalšie opravy vo vydaní sa týkajú kódu, ktorý s HTTP/2 nesúvisí. Odstránenie pravidiel „Require host" zastaví vyhľadávanie, ale zároveň zruší jednu kontrolu prístupu, preto treba najprv nasadiť rovnocenné pravidlo.

Používatelia Linuxu by mali sledovať balíky svojich distribúcií. Podľa The Hacker News mal Debian 12 už opravený balík (2.4.72-1~deb12u1), kým Debian 13 bol ešte vedený ako zraniteľný.

## Čo to znamená pre vašu firmu

Apache stále poháňa veľkú časť firemných webov, intranetov a reverzných proxy. Zistite, ktoré vaše servery bežia na verziách 2.4.17 až 2.4.71 so zapnutým HTTP/2, prehľadajte konfigurácie kvôli „Require host" a „HostnameLookups On" a naplánujte aktualizáciu alebo inštaláciu balíka distribúcie ako prioritu. Ak používate mod_http2 z GitHubu, musíte prejsť na modul dodávaný s verziou 2.4.72.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/apache-patches-critical-http2-flaw-that.html), [Bezpečnostné oznámenia Apache HTTP Server](https://httpd.apache.org/security/vulnerabilities_24.html)
