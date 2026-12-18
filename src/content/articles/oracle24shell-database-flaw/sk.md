---
title: "Oracle24Shell: Oracle opravil 24 rokov starú chybu v databáze, útočník mohol spúšťať príkazy bez hesla"
description: "CVE-2026-127507 v Oracle XML DB má skóre 9.8 a pochádza z Oracle Database 9.2.0.1 z roku 2002. Oprava prišla v decembrovej aktualizácii."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Súprava nástrojov na otváranie zámkov"
coverCredit: "Foto: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-správy, bezpečnosť, databázy, oracle]
date: 2026-12-18 07:48
image: /articles/oracle24shell-database-flaw/share-sk.jpg
---

Oracle opravil kritickú chybu v Oracle Database, ktorá umožňuje vzdialené spustenie kódu a v kóde prežila 24 rokov. Zraniteľnosť s označením CVE-2026-127507 pomenovali výskumníci z firmy Xint, ktorí ju objavili, Oracle24Shell. Má skóre CVSS 9.8 a na jej zneužitie netreba používateľské meno ani heslo do databázy. Oprava vyšla tento týždeň v decembrovom balíku Oracle Critical Security Patch Update, informujú The Register a BleepingComputer.

## Kde je chyba

Problém je v komponente Oracle XML DB (XDB), ktorá spracúva XML dáta a webový prístup cez HTTP a WebDAV. Podľa BleepingComputer chybne sformovaná hlavička HTTP Authorization pri nesprávnom spracovaní vyvolá podtečenie celého čísla, čo vedie k zápisu mimo pridelenej pamäte. Keďže sa to deje počas overovania požiadavky, útočník môže poškodiť pamäť ešte pred kontrolou prihlasovacích údajov.

Xint vystopoval kód až k verzii Oracle Database 9.2.0.1 z roku 2002 a našiel ho aj v Oracle Database Free 23.26.3. Názov odkazuje práve na tých 24 rokov. Výskumníci pre The Register uvádzajú, že XDB je pomerne zanedbaný komponent a väčšina bezpečnostného výskumu Oracle Database sa sústreďovala na jej hlavné funkcie.

## Ako sa dá zneužiť

Podľa Xint útočník potrebuje sieťový prístup k listeneru databázy a názov služby XDB, platný účet však nie. BleepingComputer dopĺňa, že v predvolenej konfigurácii je komponent dostupný cez TCP port 8080 alebo 1521 a Oracle Database Free používa predvídateľný predvolený názov služby. Výskumník Taisic Yun z Xint predviedol spúšťanie ľubovoľných príkazov operačného systému pod účtom "oracle" na predvolenej inštalácii Oracle Database Free 23.26.3 na x86-64 Linuxe. Tento účet nemá práva roota, ale môže čítať a meniť databázové súbory.

Oracle chybu označuje za "easily exploitable", teda ľahko zneužiteľnú, s možným prevzatím XML Database. V čase publikovania nebol v obehu funkčný verejný exploit a ukážka Xint sa týkala len najnovšej vetvy.

## Zasiahnuté a opravené verzie

Zasiahnuté podporované vydania sú 19.3 až 19.32, 21.3 až 21.24 a 23.4.0 až 23.26.3. Opravené verzie sú 19.33 a 23.26.4, pre vetvu 21.x je k dispozícii decembrová záplata. Rizikové sú aj staré, dávno nepodporované vydania, Oracle ich však bežne netestuje a zákazníkom odporúča prechod na novšiu verziu.

Chybu nahlásili spoločnosti Oracle 28. októbra cez program Zero Day Initiative. Decembrový balík s opravou obsahoval spolu 305 nových bezpečnostných záplat naprieč produktmi Oracle.

## Reakcie

NHS England považuje budúce zneužitie za pravdepodobné a dotknutým organizáciám odporúča nasadiť záplaty do 72 hodín. Xint upozorňuje, že s rozvojom útokov a obrany pomocou umelej inteligencie, najmä pri modeloch s otvorenými váhami, možno v najbližších troch až šiestich mesiacoch čakať viac útokov na prehliadané pomocné funkcie. The Register požiadal Oracle o vyjadrenie, odpoveď v článku nebola.

## Čo to znamená pre vašu firmu

- Spíšte všetky inštancie Oracle Database vrátane testovacích a zabudnutých serverov a porovnajte ich verzie s opravenými vydaniami.
- Vetvu 19.x aktualizujte na 19.33, 23.x na 23.26.4 a na 21.x nasaďte decembrovú záplatu.
- Ak aktualizácia musí počkať, obmedzte port 1521 na dôveryhodných klientov a vypnite alebo zablokujte nepoužívaný HTTP prístup k XDB. Oracle varuje, že obmedzenie siete môže narušiť niektoré aplikácie, preto zmeny najprv otestujte.
- Pre nepodporované vydania v produkcii pripravte plán migrácie, pretože opravu nedostanú.

Zdroj: [The Register](https://www.theregister.com/security/2026/12/17/oracle-squashes-critical-database-bug-thats-been-lurking-since-2002/5317373), [BleepingComputer](https://www.bleepingcomputer.com/news/security/24-year-old-oracle24shell-database-flaw-lets-remote-hackers-run-commands/)
