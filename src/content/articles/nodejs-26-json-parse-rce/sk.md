---
title: "Kritická chyba v Node.js 26: chybný JSON zhodí server, oprava je vo verzii 26.15.1"
description: "CVE-2026-143945 je chyba typu use-after-free vo V8 pri JSON.parse() s CVSS 9,8. Používatelia Node.js 26 musia aktualizovať a reštartovať procesy."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, bezpečnosť, nodejs, zraniteľnosť]
date: 2026-12-18 07:39
image: /articles/nodejs-26-json-parse-rce/share-sk.jpg
---

Projekt Node.js zverejnil kritickú chybu poškodenia pamäte vo funkcii `JSON.parse()`, ktorá postihuje všetky vydania Node.js 26 pred verziou 26.15.1. Chyba má označenie CVE-2026-143945 a v stupnici CVSS dostala 9,8 z 10 bodov. Vzdialený útočník bez prihlásenia, ktorý môže aplikácii v Node.js 26 poslať JSON, dokáže proces zhodiť a za určitých podmienok aj spustiť kód na serveri. Verzie Node.js 22 a 24 postihnuté nie sú.

## O akú chybu ide

Chyba je vo V8, teda v JavaScriptovom jadre vnútri Node.js, nie v balíku z npm ani v kóde aplikácie. Podľa The Hacker News určitý hlboko vnorený a chybný JSON spôsobí, že `JSON.parse()` vyhodí očakávanú chybu SyntaxError, no pri jej spracovaní sa uvoľní pamäť, ktorá sa ešte používa. Tá sa neskôr znovu využije. Ide o klasickú chybu typu use-after-free.

Proces potom beží ďalej s poškodenou pamäťou. Oficiálne upozornenie uvádza, že zachytenie výnimky nepomáha. Bežný parser JSON v rámcoch tiež spúšťač nezablokuje. Verejné hlásenie na GitHube zo 6. novembra už opisovalo pád po zachytenej chybe pri vstupe vnorenom zhruba do 10 000 úrovní polí.

## Postihnuté a opravené verzie

- Node.js 26 (LTS): postihnuté sú všetky vydania vrátane 26.15.0, oprava je v 26.15.1.
- Node.js 27 alfa: postihnuté sú zostavenia do 27.0.0-alpha.0.3.0, oprava je v 27.0.0-alpha.0.4.0.
- Node.js 22 a 24: nie sú postihnuté.

Tím V8 zapísal opravu 1. októbra a vydanie 26.15.1 ju preberá. Podľa upozornenia vyšla oprava 12. decembra v bežnom vydaní 26.15.1. The Hacker News poznamenáva, že poznámky k vydaniu uvádzajú trochu iný dátum. Samotná verzia 26.15.0 vyšla len týždeň predtým v bezpečnostnom vydaní, ktoré opravilo 17 iných chýb.

## Aké nebezpečné je to v praxi

Na zhodenie procesu stačí možnosť poslať aplikácii JSON, prihlásenie netreba. Útok so spustením kódu, ktorý videl bezpečnostný tím Node.js, potreboval tri podmienky: endpoint, ktorý vracia prijaté dáta, presne binárku 26.15.0 a priamy prístup bez reverzného proxy. V teste tímu útok zastavil nginx umiestnený pred aplikáciou.

Upozornenie však varuje pred unáhlenými závermi. Aplikácie, ktoré tieto podmienky nespĺňajú, vrátane tých za nginx, sa dajú stále zhodiť a môžu existovať aj iné spôsoby, ako to isté poškodenie pamäte zneužiť. Jedinou opravou je aktualizácia. V čase správy neboli verejné známky útokov a chyba nebola v katalógu aktívne zneužívaných zraniteľností agentúry CISA.

## Objav s pomocou AI

Upozornenie ďakuje Tylerovi Nighswanderovi, ktorý chybu nahlásil v spolupráci s Claude a Anthropic Research, a tímu V8 za opravu. Neuvádza, ktoré časti práce urobil výskumník a ktoré model AI. Bezpečnostný tím Node.js útok sám zopakoval. V novembri Node.js už opravil päť ďalších chýb nájdených s pomocou AI, ktoré nahlásil Chris Rohlf s tými istými partnermi.

## Čo to znamená pre vašu firmu

- Každé API alebo webová služba na Node.js 26 dostupná z internetu, ktorá prijíma JSON, je vystavená aspoň útoku na dostupnosť.
- Spustite `node --version` všade, kde bežia služby, aj na CI strojoch, v serverless funkciách a v kontajnerových obrazoch.
- Aktualizujte na 26.15.1 alebo novšiu verziu a potom reštartujte každý proces Node.js. Dlho bežiace služby a kontajnery zo starších základných obrazov používajú zraniteľnú binárku, kým ich znovu nezostavíte a nereštartujete.
- Projekt neponúka oficiálne dočasné riešenie. Komunitné obídenie, ktoré pred volaním `JSON.parse()` kontroluje hĺbku vnorenia, pokrýva len známy spúšťač a projekt ho neschválil.
- Tímy na Node.js 22 alebo 24 kvôli tejto chybe konať nemusia, pravidelné bezpečnostné vydania by však mali sledovať.

## Čo bude ďalej

Projekt očakáva, že používatelia prejdú na opravené vydanie hneď. Vzhľadom na sériu nálezov tej istej výskumnej skupiny počas jesene sa dajú čakať ďalšie hlásenia, preto sa oplatí počítať s častejšími aktualizáciami aj samotného runtime.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/critical-nodejs-26-jsonparse-flaw-could.html), [Bezpečnostné upozornenie Node.js](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability)
