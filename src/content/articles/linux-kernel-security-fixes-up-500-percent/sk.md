---
title: "Bezpečnostných opráv v jadre Linuxu je v roku 2026 o 500 % viac, za dva týždne vyšlo vyše 2 300 CVE"
description: "Podľa Grega Kroah-Hartmana pribudlo tento rok o 500 % viac bezpečnostných opráv jadra. Za dva týždne vyšlo vyše 2 300 oznámení CVE vrátane chyby umožňujúcej prevziať port TCP."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, bezpečnosť]
date: 2026-12-10 07:44
---

Počet bezpečnostných opráv v jadre Linuxu sa v roku 2026 zvýšil o 500 %. Vyplýva to z údajov, ktoré zverejnil Greg Kroah-Hartman, správca stabilných vetiev jadra. Štatistiku zdieľal na social.kernel.org pred svojou prednáškou na konferencii Open Source Summit Japan v Tokiu s názvom "Linux in the Land of LLMs", informoval 8. decembra server Phoronix. Tím jadra pre CVE zároveň vydáva oznámenia rekordným tempom: podľa The Hacker News ich bolo od 24. novembra do 7. decembra viac ako 2 300.

## Náročný rok pre správcov

Čísla od Kroah-Hartmana pokrývajú celý vývoj jadra. Bezpečnostných opráv je tento rok o 500 % viac, opráv chýb o 200 % a prijatých zmien o 40 %. Rok 2026 označil pre správcov jadra za "rough year" a dodal, že kvôli množstvu práce sú "being stressed", teda pod veľkým tlakom.

Názov prednášky naznačuje jeden z dôvodov. Veľké jazykové modely sa stali bežným nástrojom na hľadanie chýb a písanie opráv a jadro patrí k najdôkladnejšie skúmaným kódovým základniam na svete. Phoronix spojil nárast s touto širšou aktivitou AI okolo vývoja jadra, z čísel však nevyplýva, koľko opráv pochádza z nástrojov AI.

## 2 300 oznámení CVE za dva týždne

Vlna CVE ukazuje ten istý tlak z inej strany. The Hacker News napočítal v dvoch týždňoch do 7. decembra 2 310 správ vo verejnom oznamovacom zozname jadra: 2 306 nových identifikátorov CVE a štyri zrušenia starších. To je 4,4-násobok 521 správ za predchádzajúce dva týždne. Približne 97 % z nich prišlo počas troch dní, 30. novembra, 3. decembra a 7. decembra.

Portál upozorňuje, že nejde o nárast útokov. Tím jadra pre CVE prideľuje identifikátor automaticky každej oprave, ktorá sa dostane do stabilnej vetvy, a vlastná dokumentácia tímu tento prístup nazýva "overly cautious", teda prehnane opatrný. Dva záznamy v dávke uvádzajú nástroje AI, jeden z nich napríklad našiel Anthropic pomocou Claude a overila ho firma Ada Logics. Veľkosť dávky to však podľa The Hacker News nevysvetľuje.

## Prevzatie portu TCP od roku 2017

Jednou z prakticky významnejších chýb v dávke je CVE-2026-143532. Umožňuje miestnemu používateľovi bez oprávnení prevziať port TCP, na ktorom počúva služba iného používateľa, takže nové spojenia určené pre túto službu skončia u útočníka. Chyba siaha až k jadru 4.11 z apríla 2017, keď pribudla vyrovnávacia pamäť na zrýchlenie opakovaného viazania portov. Tá neporovnávala nastavenia ako naviazané sieťové zariadenie a voľbu IPv6-only, takže konfliktný socket mohol prejsť kontrolou, ktorá inak bráni jednému používateľovi obsadiť port iného.

Prípad, ktorý ukázal výskumník Juan Agustin Niccolini, sa týka služby počúvajúcej na všetkých adresách IPv4, ale nie na IPv6. Útočníkovi stačí spustiť kód na tom istom počítači a v tom istom sieťovom mennom priestore. Chybu objavil 6. novembra, oprava sa do hlavnej vetvy dostala 22. novembra a obsahujú ju jadrá 6.1.194, 6.6.164, 6.12.121, 6.18.67 a 7.3.8. O zneužití správy nie sú.

Ďalšie pozoruhodné záznamy sú CVE-2026-139219, použitie po uvoľnení v paketových bufferoch so skóre 7,8, a CVE-2026-143136, vzdialene zneužiteľná chyba pamäte pri spracovaní Generic Receive Offload so skóre 8,1, pre ktorú vo vetvách 6.1 a 6.6 nie je uvedené opravené vydanie.

## Čo to znamená pre vašu firmu

Pre firmy so servermi na Linuxe je pri takom množstve CVE nereálne posudzovať každú chybu jadra zvlášť. The Hacker News to zhrnul jasne: "The only complete remedy is updating", teda jediným úplným riešením je aktualizácia.

Čo sa oplatí skontrolovať:

- Či servery bežia na podporovanej dlhodobej vetve. Kernel.org momentálne uvádza 6.1, 6.6, 6.12 a 6.18. Vetvy 5.10 a 5.15 už dostali posledné upstream vydania.
- Na zdieľaných systémoch s viacerými používateľmi je chyba s prevzatím portu dôvodom na rýchlu aktualizáciu. Dočasným opatrením môže byť obmedzenie viazania portov bez oprávnení, treba ho však otestovať.
- Skenery zraniteľností budú hlásiť oveľa viac CVE v jadre než predtým. Plánujte údržbové okná podľa pravidelných aktualizácií jadra, nie podľa jednotlivých identifikátorov CVE.

Keďže hľadanie chýb s pomocou AI ďalej rastie, podľa čísel Kroah-Hartmana sa záťaž správcov ani ľudí, ktorí aktualizujú servery, v roku 2027 pravdepodobne nezníži.

Zdroj: [Phoronix](https://www.phoronix.com/news/Linux-500p-Security-Fixes), [The Hacker News](https://thehackernews.com/2026/12/linux-issues-2300-cve-notices-in-2.html)
