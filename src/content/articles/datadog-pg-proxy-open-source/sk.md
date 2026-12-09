---
title: "Datadog zverejnil ako open source PG Proxy, ktorý beží pred tisíckami serverov Postgres"
description: "PG Proxy v jazyku Go spája pooling pripojení k PostgreSQL, smerovanie čítania a zápisu a správu cieľov do jednej viacjadrovej služby."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, open-source, cloud, databázy]
date: 2026-12-09 07:14
---

Spoločnosť Datadog zverejnila na GitHube ako open source PG Proxy, proxy pre PostgreSQL a pooler pripojení na úrovni transakcií, ktorý interne používa. Nástroj je napísaný v jazyku Go a v jednej službe spája pooling pripojení, smerovanie dopytov a správu cieľových serverov. Podľa portálu InfoQ, ktorý o vydaní informoval 6. decembra, Datadog prevádzkuje PG Proxy pred tisíckami serverov PostgreSQL a stovkami logických klastrov.

## Prečo ho Datadog postavil

Pred PG Proxy sa aplikácie Datadogu pripájali k PostgreSQL kombináciou priamych spojení a troch samostatných nástrojov. PgBouncer zabezpečoval pooling pripojení, HAProxy vyvažovanie záťaže a presúvanie prevádzky a Envoy objavovanie služieb a kontroly stavu. Každý mal vlastnú konfiguráciu, metriky a nastavenia škálovania. Migrácie databáz boli obzvlášť náročné, pretože záznamy DNS, nastavenia proxy a koncové body aplikácií sa museli meniť naraz.

PG Proxy spája tieto úlohy do jednej prístupovej vrstvy. Prevádzkovatelia môžu centrálne meniť cieľové servery, zatiaľ čo klienti používajú stále rovnaký koncový bod proxy a názov databázy. Pri migrácii sa tak napríklad časť čítacej prevádzky môže presunúť na nový klaster ešte pred prepnutím zápisov.

## Ako funguje

Proxy používa transakčný pooling, takže veľa dlhodobých klientskych relácií zdieľa menší počet pripojení k serveru. Pomenované pripravené príkazy (prepared statements) fungujú aj vtedy, keď sa klient presunie na iné pripojenie: pooler si eviduje príkazy každého klienta a pripraví ich na tom pripojení, ktoré obslúži ďalšiu transakciu. Keď Datadog s projektom začínal, PgBouncer ešte nepodporoval pomenované pripravené príkazy na úrovni protokolu v transakčnom režime.

Pri zapnutom dynamickom smerovaní môžu transakcie len na čítanie ísť na repliky, zatiaľ čo zápisy zostávajú na primárnom serveri. Klienti si to zapínajú pre každé pripojenie zvlášť pomocou štartovacej voľby. Zamykajúce čítania a väčšina volaní funkcií ide naďalej na primárny server.

Na rozdiel od PgBouncera, ktorý beží ako jednovláknový proces, môže každá inštancia PG Proxy využívať viac jadier procesora. Datadog uvádza, že proxy spracuje viac než 1 000 správ za sekundu na jedno jadro, viac než 200 miliónov autentifikácií denne a viac než 600 000 otvorených klientskych pripojení a mesačne prepošle približne 4 bilióny správ. Ide o vlastné údaje Datadogu, nezávislé merania zatiaľ nevyšli.

## Čo v balíku chýba

Niektoré interné časti zostávajú uzavreté. Služby Datadogu sa voči proxy autentifikujú pomocou JWT posielaných v poli hesla PostgreSQL, tento systém JWT však nie je súčasťou vydania. Open source verzia namiesto neho ponúka body rozšírenia pre autentifikáciu a trasovanie. Trasovanie pokrýva spracovanie protokolu a preposielanie dopytov a dá sa prepojiť s trasami aplikácií cez telemetriu Datadogu alebo OpenTelemetry. Vo verejnej verzii chýba aj interné obmedzovanie záťaže a napojenie na Database Monitoring.

Prvé otázky používateľov ukazujú, kde sú medzery. Na sieti X zaznela otázka, či proxy podporuje priame TLS pripojenia s ALPN z libpq 17. Vývojársky účet Datadogu odpovedal, že túto funkciu zatiaľ nepodporuje, a vyzval na založenie hlásenia na GitHube.

## Čo to znamená pre vašu firmu

Firmy, ktoré prevádzkujú veľa klastrov PostgreSQL, často súčasne udržiavajú PgBouncer, HAProxy a objavovanie služieb a pri každej migrácii za to platia. PG Proxy ponúka jeden komponent so škálovaním na viac jadier a podporou pripravených príkazov, preverený vo veľkom rozsahu priamo v Datadogu. Pred nahradením fungujúceho PgBouncera by si tímy mali overiť licenciu v repozitári, pripraviť vlastný modul autentifikácie a spustiť vlastné záťažové testy.

Zdroj: [InfoQ](https://www.infoq.com/news/2026/12/datadog-pg-proxy/), [GitHub: DataDog/pg-proxy](https://github.com/DataDog/pg-proxy)
