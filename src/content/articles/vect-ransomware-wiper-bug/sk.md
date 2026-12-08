---
title: "Chybný ransomvér Vect ničí dáta, ktoré už nevie dešifrovať"
description: "Výskumníci našli chybu, pre ktorú nemá zmysel platiť výkupné."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, ransomvér]
date: 2026-04-29 16:15
---

Ransomvér Vect má v kóde chybu, ktorá väčšinu veľkých súborov namiesto zadržania za výkupné zničí, uvádza Check Point. Pre túto chybu nemožno súbory väčšie ako 128 KB dešifrovať, a to ani samotnými útočníkmi. Help Net Security o zisteniach informoval 29. apríla 2026.

## Ako sa k tomu výskumný tím dostal

Vect funguje ako ransomvér ako služba (RaaS), teda jeho tvorcovia prenajímajú malvér partnerom, ktorí útoky vykonávajú. Vect ohlásil partnerstvo s kyberzločineckým fórom BreachForums a každému registrovanému používateľovi ponúkol partnerský kľúč. Check Point si na BreachForums založil účet a získal tak prístup k panelu Vect aj k nástroju na zostavenie ransomvéru.

Pomocou neho tím Check Point vytvoril a analyzoval verzie Vect 2.0 pre Windows, Linux a VMware ESXi. Všetky tri sú staticky kompilované programy v C++, obsahujú kryptografickú knižnicu libsodium, podporujú pohyb v rámci siete a zapisujú rovnaký šifrovaný formát súborov.

## Chyba

Vect delí súbory väčšie ako 128 KB na štyri časti a šifruje ich postupne, každú s vlastným náhodným nonce, teda jednorazovou hodnotou potrebnou na dešifrovanie. Programátorská chyba spôsobuje, že každý prechod cyklu prepíše tú istú pamäťovú oblasť novým nonce. Do súboru sa uloží len nonce poslednej časti. Prvé tri sa nikde neuložia, takže dáta, ktoré chránia, sú stratené.

Podľa Check Point nie je úplná obnova možná pre nikoho, ani pre útočníka. Zaplatenie výkupného teda veľké súbory nevráti. Chyba je vo všetkých platformových verziách Vect 2.0 aj v staršej verzii, ktorá sa objavila pri skutočných útokoch.

## Ďalší nedbalý kód

Check Point našiel aj ďalšie chyby. Ransomvér používa holé šifrovanie ChaCha20-IETF bez autentifikačnej vrstvy. Rýchly, stredný a bezpečný režim načíta, ale potichu ignoruje. Zahmlievacie rutiny sa navzájom rušia, kód proti analýze je nedosiahnuteľný a plánovač vlákien spomaľuje šifrovanie, ktoré mal zrýchliť.

Podľa záveru Check Point kryptografická a softvérová vyspelosť operácie nezodpovedá jej rozsahu.

## Čo by mali vedieť obete

Vect propaguje dvojité vydieranie, teda krádež dát a hrozbu ich zverejnenia na stránke s uniknutými dátami. Jeho nástroj však nástroj na krádež dát nevytvorí, partneri by na to potrebovali samostatný. Niektorí partneri môžu nasadiť len šifrovač, čo obetiam dáva ešte menej dôvodov platiť. Help Net Security spojil Vect aj s kampaňou TeamPCP zameranou na dodávateľský reťazec. Pre obrancov prípad opäť ukazuje, že offline zálohy sú dôležitejšie než akýkoľvek sľub útočníkov.

Písali o tom aj: [The Register](https://www.theregister.com/2026/04/28/dont_pay_vect_a_ransom/)

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/04/29/vect-ransomware-bug/), 29. apríla 2026
