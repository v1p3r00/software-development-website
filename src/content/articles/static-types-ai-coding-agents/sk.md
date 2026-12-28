---
title: "Statické typy nezlepšujú výsledky AI agentov pri programovaní, ukazuje štúdia Evil Martians"
description: "TypeScript, Sorbet ani RBS nezvýšili podiel vyriešených úloh. V jednom teste s Ruby zabrali typové nástroje 20 až 28 % času a nenašli žiadnu chybu navyše."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, programming, ai]
date: 2026-12-28 07:09
image: /articles/static-types-ai-coding-agents/share-sk.jpg
---

AI agenti na programovanie nevyriešia viac úloh len preto, že kód používa statické typy. Vyplýva to zo štúdie vývojárskej firmy Evil Martians, ktorá vyšla 24. novembra a o ktorej 27. decembra informoval InfoQ. Text podpisuje Irina Nazarova z čela firmy. Odporúčanie je stručné: od prechodu na typovaný jazyk nečakajte lepších agentov.

Statické typy opisujú, aké údaje očakáva každá časť programu. Do JavaScriptu ich pridáva TypeScript, do Ruby zasa Sorbet a RBS. Často sa tvrdí, že by mali pomáhať aj AI, pretože kontrola typov na chybu hneď upozorní.

## Čo ukazujú verejné testy

Tím sa najprv pozrel na existujúce merania. Pri desiatich jazykoch vychádza typovaným aj dynamickým približne 65 % vyriešených úloh, ak sa zohľadní ich náročnosť.

TypeScript nebol lepší než čistý JavaScript v žiadnom z troch porovnaných testov:

- v SWE-bench Multilingual zaostal o 2 body
- v Multi-SWE-bench o 4 body, a len tento rozdiel presahuje štatistický šum
- v SWE-PolyBench o 6 bodov

Autori upozorňujú, že označenie jazykov je nespoľahlivé. Pri 472 z 823 úloh oprava menila iný druh kódu, než naznačoval štítok. Čísla navyše porovnávajú najmä rôzne projekty, nielen rôzne jazyky.

## Tá istá aplikácia v Ruby v troch verziách

Priamejší pokus využil aplikáciu Fizzy od 37signals. Vladimir Dementyev na nej skúša štyri modely AI. Každý riešil štyri úlohy v troch verziách kódu a spolu prebehlo 104 pokusov.

- Čisté Ruby: 58 % vyriešených úloh
- Ruby s RBS a Steep: 61 %
- Ruby so Sorbet a Tapioca: 57 %

Takéto rozdiely sú príliš malé na to, aby niečo znamenali. Cena je viditeľnejšia. Typové nástroje zabrali agentom 28 % času pri RBS a 20 % pri Sorbet, pričom nezachytili žiadnu chybu, ktorú by neodhalili testy.

## Agenti kontrolu typov používajú zriedka

Pri TypeScripte spustili agenti kontrolu typov iba v jednom z desiatich behov. Tím preto vyskúšal Claude Code s doplnkom, ktorý typové chyby hlási automaticky. V 70 zo 75 behov však agent upravoval súbory cez príkazový riadok, takže doplnok zmeny vôbec nevidel.

Pravidlo, ktoré agenta prinútilo používať bežný nástroj na úpravy, to vyriešilo, no výsledok sa nezlepšil. Pri úlohách v TypeScripte bola úspešnosť 92 % bez doplnku a 77 % s doplnkom a pravidlom. Čistý JavaScript dosiahol 75 %. Táto časť zahŕňala len 25 úloh zo siedmich projektov a jediný model Opus 5.5, preto ju nemožno zovšeobecniť.

## Kam odchádza čas

Typové chyby boli od začiatku malým problémom. Agenti v Ruby im venovali asi 0,5 % času. V Ruste to bolo menej než 1 % pri novom projekte a 3 % pri väčšej existujúcej aplikácii.

Čítanie kódu zabralo 14 až 44 % času. Overovanie, teda testy, kompilácia a vyskúšanie aplikácie, 30 až 55 %.

InfoQ spomína aj často citované tvrdenie, že 94 % chýb AI v kóde sú typové chyby. Podľa Nazarovej pochádza z výskumnej práce z roku 2025 o obmedzenom generovaní kódu, ktorá nemerala agentov v skutočných projektoch. Reakcie vývojárov na Reddite a Hacker News boli podľa InfoQ rozdelené.

## Čo to znamená pre vašu firmu

Ide o vlastný experiment jednej firmy s malými vzorkami a o stav nástrojov v novembri 2026. Zíde sa však, ak niekto navrhuje drahý prepis kódu a ako hlavný dôvod uvádza AI.

- **Existujúce typy si nechajte.** Štúdia nenašla dôkaz, že by škodili, a ich prínos pre ľudských vývojárov nemerala.
- **Najprv investujte do rýchlych testov.** Overovanie tvorí veľkú časť času agenta, takže rýchlejšie testy sa vrátia pri každej úlohe.
- **Udržujte kód čitateľný.** Ak agent potrebuje na zmenu otvoriť menej súborov, skončí skôr.
- **Merajte na vlastnom kóde.** Niekoľko skutočných úloh z vášho projektu povie viac než verejný rebríček.

Zdroje: [Evil Martians](https://evilmartians.com/chronicles/type-errors-cost-our-coding-agents-under-one-percent-of-their-time), [InfoQ](https://www.infoq.com/news/2026/12/types-make-agents-no-better/)
