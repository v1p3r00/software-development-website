---
title: "Apache varuje pred kritickou chybou 9.8 v ukončenej platforme Submarine, oprava nebude"
description: "Chyba CVE-2026-129817 umožňuje obísť autorizáciu API vo všetkých verziách Apache Submarine. Projekt je v archíve Attic, opravu neplánujú."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, open source, strojové učenie]
date: 2026-12-08 07:06
---

Nadácia Apache Software Foundation varuje používateľov platformy Apache Submarine pred kritickou chybou v autentifikácii, ktorá postihuje všetky verzie tejto platformy na strojové učenie a nikdy nebude opravená. Zraniteľnosť s označením CVE-2026-129817 má skóre CVSS 9.8. Záznam CVE bol zverejnený 27. novembra 2026, web The Hacker News o varovaní informoval 7. decembra.

Odporúčanie Apache je jednoznačné: keďže projekt je ukončený, správcovia neplánujú vydať verziu, ktorá by chybu opravila. Používatelia majú obmedziť prístup alebo prejsť na inú platformu.

## Čo je Submarine

Apache Submarine je komplexná platforma na vývoj, trénovanie, správu a nasadzovanie úloh strojového učenia na Kubernetes a Apache Hadoop YARN. Podporovala okrem iného frameworky TensorFlow, PyTorch a MXNet.

Podľa The Hacker News bol projekt v júli 2024 ukončený a presunutý do Apache Attic. Tam nadácia odkladá projekty, ktoré už nemajú aktívnu komunitu. Kód zostáva dostupný, ale nikto ho neudržiava.

## Zraniteľnosť

Chyba patrí do kategórie nesprávnej autentifikácie (CWE-287). Podľa zhrnutia v upozornení sa dajú obísť autorizačné pravidlá API, takže útočník môže vykonávať operácie, na ktoré nemá oprávnenie.

Vektor CVSS 3.1, ktorý dodal program Vulnrichment agentúry CISA, opisuje sieťový útok s nízkou zložitosťou, bez potreby oprávnení a bez interakcie používateľa, s vysokým dopadom na dôvernosť, integritu aj dostupnosť. Podľa OpenCVE je zasiahnutý balík org.apache.submarine:server-core v repozitári Maven, a to od prvého vydania. Záznam CVE nesie označenie „unsupported when assigned“, ktoré sa používa pri produktoch bez podpory.

Chybu objavil bezpečnostný výskumník Gjoko Krstic, ktorého Apache uviedol ako nálezcu. Upozornenie sa 27. novembra objavilo v mailovej konferencii Apache aj v konferencii oss-security. Podľa webu SecurityOnline nebolo pri poslednej kontrole potvrdené žiadne zneužitie.

## Čo odporúča Apache

Keďže oprava nepríde, Apache podľa The Hacker News odporúča:

- Obmedziť verejne dostupné inštancie Submarine len na dôveryhodných používateľov.
- Preveriť záznamy API, či v nich nie je podozrivá aktivita.
- Zvážiť alternatívy ako Kubeflow, MLflow, Ray alebo KServe.

## Rušný týždeň pre chyby v Apache

Varovanie k Submarine prišlo spolu s ďalšími kritickými chybami v projektoch Apache, o ktorých písal The Hacker News. Súbeh (race condition) v module mod_http2 servera Apache HTTP Server, CVE-2026-119618, tiež so skóre 9.8, môže umožniť vzdialené spustenie kódu bez autentifikácie na serveroch so zapnutým HTTP/2. Oprava je k dispozícii. Ďalšie dve chyby so skóre 9.8, CVE-2026-90436 v Apache Axis a CVE-2026-129448 v Apache Roller, sa podľa webu už aktívne zneužívajú.

## Čo to znamená pre vašu firmu

Opustený open-source softvér často zostáva v prostrediach dátovej vedy. Platforma na strojové učenie nasadená pre pilotný projekt môže na klastri Kubernetes bežať ešte dlho po tom, čo sa tím posunul ďalej, a často má prístup k trénovacím dátam, modelom a prihlasovacím údajom do cloudu.

Praktické kroky:

- Prehľadajte klastre a prostredia Hadoop, či v nich nie sú serverové komponenty Submarine. Najčastejšie sa skrývajú v kontajnerových obrazoch a Helm chartoch.
- Ak ho nájdete a stále ho potrebujete, odpojte ho od verejného internetu a obmedzte prístup k API na malú dôveryhodnú sieť.
- Skontrolujte záznamy API, či neobsahujú neočakávané volania, pretože obídenie autorizácie nezanechá stopu neúspešného prihlásenia.
- Naplánujte prechod na udržiavanú platformu. Samotné Apache spomína Kubeflow, MLflow, Ray a KServe.
- Projekty v Apache Attic vedte v evidencii softvéru ako produkty na konci životnosti, aby vás ďalšia neopravená chyba neprekvapila.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/apache-warns-of-critical-98-rated.html), [OpenCVE](https://app.opencve.io/cve/CVE-2026-129817), [SecurityOnline](https://securityonline.info/cve-watchtower/cve-2026-129817/)
