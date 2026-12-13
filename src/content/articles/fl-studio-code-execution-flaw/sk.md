---
title: "FL Studio vyzýva na aktualizáciu, projektové súbory mohli spustiť škodlivý kód"
description: "Image-Line opravil chybu, ktorá postihuje všetky verzie od FruityLoops 2.7 po FL Studio 2026.1. Upravený projektový súbor mohol spustiť kód v počítači."
cover: "/images/library/lib-creative-audio/cover.webp"
coverAlt: "Posuvné regulátory zvukového mixážneho pultu"
coverCredit: "Foto: Lchader / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Audio_mixer_close_up.jpg"
tags: [it-správy, kreatívne nástroje, bezpečnosť, hudobná produkcia]
date: 2026-12-13 07:30
image: /articles/fl-studio-code-execution-flaw/share-sk.jpg
---

Spoločnosť Image-Line, ktorá vyvíja hudobný softvér FL Studio, žiada používateľov o aktualizáciu. Opravila totiž zraniteľnosť umožňujúcu spustenie kódu, ktorá sa týka mimoriadne dlhého radu vydaní. Chyba je vo všetkých verziách od FruityLoops 2.7 po FL Studio 2026.1. Podľa štvrtkovej správy webu BleepingComputer stačilo otvoriť špeciálne upravený projektový súbor a v počítači používateľa sa mohol spustiť kód.

Oprava je vo verzii FL Studio 2026.2. Pre majiteľov licencie je bezplatná v rámci zásady Lifetime Free Updates a dostanú ju aj používatelia skúšobnej verzie.

## Spoločný spracovateľ obrázkov

Chyba je v parseri bitmapových obrázkov, ktorý FL Studio používa na načítanie grafiky. Ten istý parser využíva aj niekoľko doplnkov, napríklad BeepMap a Harmor. Škodlivý projekt .flp alebo projektový archív .zip, ktorý obsahuje súčasť závislú od tohto parsera, môže spustenie kódu vyvolať.

Image-Line uvádza, že chybu odhalila analýza s pomocou umelej inteligencie. Kto ju našiel, firma neuvádza a správa neobsahuje ani identifikátor CVE.

Firma prvé upozornenie zverejnila na svojom fóre 3. decembra. Neskôr používateľom poslala e-mail o „dôležitej bezpečnostnej oprave“ vo verzii 2026.2 a správa sa rýchlo rozšírila na sieti X. BleepingComputer pripomína, že výrobcovia len zriedka posielajú zákazníkom e-maily kvôli lokálnym chybám so spustením kódu, ak nemajú dôkazy o aktívnom zneužívaní. Upozorňuje aj na to, že používatelia pirátskych kópií e-mail nedostanú.

## Žiadne potvrdené útoky

BleepingComputer zneužívanie v praxi nepotvrdil. Oznámenie Image-Line uvádza, že v princípe vždy bolo možné, aby projektový súbor FL Studio od tretej strany urobil niečo neočakávané alebo škodlivé. Neskoršia verzia oznámenia dopĺňa, že do konca roka 2026 sa firma s tým nikdy nestretla. Táto veta v pôvodnom upozornení na fóre z 3. decembra nebola.

BleepingComputer sa Image-Line pýtal, či bola chyba zneužitá, kto ju objavil a či sú postihnuté doplnky zraniteľné aj v iných hudobných programoch. Do zverejnenia článku firma neodpovedala.

## Staré inštalátory zmizli

Image-Line zároveň prestal distribuovať inštalátory všetkých verzií starších ako 2026.2. Existujúce inštalácie fungujú ďalej. Podľa firmy sa už stiahnuté staršie inštalátory dajú nainštalovať a odomknúť rovnako ako doteraz.

Rozhodnutie vyvolalo kritiku. Na fóre KVR Audio sa majiteľ doplnku Harmor sťažuje, že znalostná báza Harmor výslovne spomína, no neuvádza, či je zasiahnutá aj jeho verzia VST. Používateľ Redditu tvrdí, že stiahnutie starých inštalátorov môže ľudí posunúť k stránkam tretích strán, ktoré môžu šíriť malvér.

Samotná verzia 2026.2 je inak bežná funkčná aktualizácia. Podľa magazínu Mixdown pridáva doplnok PitchHiker na korekciu výšky tónu, masteringový kompresor Pressure, separáciu na šesť stôp s vlastnou gitarovou a klavírnou stopou a až 25 insert efektov na kanál mixéra.

## Čo to znamená pre vašu firmu

Štúdiá, agentúry a školy si projektové súbory často vymieňajú medzi hudobníkmi, klientmi a študentmi. Projektový súbor je preto reálnou cestou útoku.

- Všetky inštalácie FL Studio aktualizujte aspoň na verziu 2026.2, a to výhradne z oficiálnej stránky Image-Line.
- Bez ohľadu na verziu neotvárajte súbory .flp ani zbalené projektové archívy z neznámych či nedôveryhodných zdrojov.
- Ak kvôli kompatibilite potrebujete staršiu verziu, počítač s ňou oddeľte a otvárajte na ňom len vlastné projekty.
- Staré inštalátory nehľadajte na cudzích stránkach. Sú častým spôsobom šírenia malvéru.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/fl-studio-tells-users-please-update-to-fix-code-execution-flaw/), [Mixdown](https://mixdownmag.com.au/news/image-line-adds-pitch-correction-and-a-mastering-compressor-in-fl-studio-2026-2/)
