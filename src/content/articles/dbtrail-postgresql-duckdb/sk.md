---
title: "DBTrail zrýchľuje náročné reporty z PostgreSQL pomocou živej kópie v Parquete"
description: "Nástroj s otvoreným kódom drží kópiu produkčných dát starú pár sekúnd a číta ju cez DuckDB. Vo vlastnom teste boli reporty asi desaťkrát rýchlejšie."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, programming, open-source]
date: 2027-01-02 07:08
image: /articles/dbtrail-postgresql-duckdb/share-sk.jpg
---

DBTrail, nástroj s otvoreným kódom na databázové reporty, už podporuje aj PostgreSQL. Udržiava takmer živú kópiu produkčných dát v súboroch Parquet a náročné reporty na nej spúšťa pomocou DuckDB. Web InfoQ novinku opisuje 31. decembra 2026, vlastné meranie projekt zverejnil 1. decembra.

Cieľom je, aby veľké reporty nespomaľovali aplikáciu, ktorú používajú zákazníci.

## Aký problém rieši

PostgreSQL ukladá dáta po riadkoch. To vyhovuje e-shopu, ktorý naraz číta alebo mení jednu objednávku. Report, ktorý spočíta objednávky za celý rok, však musí prejsť obrovské množstvo riadkov a o procesor a disk súperí s predajom.

Bežným riešením je replika na čítanie, teda druhý server s rovnakými dátami. Hlavnému serveru uľaví, no samotný report zostane pomalý, lebo dáta sú uložené rovnakým spôsobom.

Parquet ukladá dáta po stĺpcoch. Ak report potrebuje iba dátum a sumu, prečíta len tieto dva stĺpce. DuckDB je analytický databázový stroj určený práve na takúto prácu.

## Ako DBTrail funguje

Nástroj prijíma zmeny cez logickú replikáciu PostgreSQL a zapisuje ich do kópie. Programy na reporty sa pripájajú na samostatnú adresu, ktorá sa správa ako PostgreSQL, takže často môže stačiť zmena pripojenia.

Môžete určiť, aké staré smú dáta byť. Ak kópia zaostane viac, report sa spustí na hlavnej databáze. Smerujú tam aj príkazy, ktoré kópia nezvládne.

DBTrail uchováva aj staršie verzie riadkov. Pomôže to, keď niekto spustí `UPDATE` alebo `DELETE` na nesprávnych dátach, pretože nástroj vie pripraviť SQL na vrátenie zmeny.

## Čo ukázal test

Projekt porovnal DBTrail s replikou PostgreSQL 18 na rovnako veľkom serveri AWS. Test trval šesť hodín a obsahoval 22 analytických dotazov, pričom do hlavnej databázy stále prichádzali objednávky.

- Reporty boli v priemere 10,5-krát rýchlejšie (geometrický priemer).
- Celá sada trvala na DBTraile asi 1 minútu, na replike asi 18 minút.
- Kópia zaostávala zvyčajne o 5 sekúnd, najviac o 10 sekúnd.
- Krátke čítania poslané cez DBTrail boli pomalšie, s mediánom 3 milisekundy oproti 0,8 milisekundy pri priamom spojení.

Ide o vlastné čísla tvorcov pri jednom type záťaže. V zdrojovej databáze sa menilo približne 260 riadkov za sekundu a vyťaženejší systém sa môže správať inak. Aj Daniel Guzman-Burgos v príspevku uvádza, že vaše výsledky sa budú líšiť. Meranie vychádza zo známych testov TPC, nie je to však oficiálny výsledok TPC.

## Na čo si dať pozor pred inštaláciou

DBTrail podporuje PostgreSQL 15 až 18 na vlastných serveroch, v Amazon RDS aj v službe Aurora. Netreba rozšírenie ani zmenu tabuliek, platia však podmienky:

- `wal_level` musí mať hodnotu `logical` a jej zmena vyžaduje reštart PostgreSQL.
- Server potrebuje publikáciu a replikačný slot.
- Ak sa DBTrail zastaví, slot uchováva na hlavnom serveri staré logy a tie môžu zaplniť disk.

Ešte pred začiatkom si nastavte upozornenie na veľkosť replikačného slotu. Serverová časť beží iba na Linuxe a RHEL 8 ani systémy z neho odvodené nie sú podporované. Licencia je Apache 2.0.

## Čo to znamená pre vašu firmu

Ak sa váš e-shop alebo interný systém spomalí pri každom mesačnom reporte pre účtovníctvo, najskôr hľadajte príčinu. Môže stačiť index, lepší dotaz alebo tabuľka s vopred vypočítanými súčtami a údržba vyjde lacnejšie.

Samostatná analytická kópia má zmysel, keď je reportov veľa, dáta sú rozsiahle a niekoľko sekúnd oneskorenia neprekáža. Ďalšou možnosťou je ClickHouse alebo pravidelný export pre DuckDB. Kópiu nepoužívajte tam, kde potrebujete najnovšiu hodnotu, napríklad pri overení skladu v okamihu nákupu.

Začnite testovacou kópiou databázy a tromi najpomalšími reportmi. Okrem času porovnajte s originálom aj samotné výsledky.

Zdroj: [InfoQ](https://www.infoq.com/news/2026/12/dbtrail-postgresql-analytics/), [DBTrail](https://blog.dbtrail.com/postgresql-heavy-reports-in-seconds/), [GitHub](https://github.com/dbtrail/dbtrail)
