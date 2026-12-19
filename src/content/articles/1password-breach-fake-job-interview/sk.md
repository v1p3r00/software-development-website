---
title: "Novembrový únik v 1Password začal falošným pracovným pohovorom, firma vyradí firemné počítače s Linuxom"
description: "Vývojár spustil na súkromnom PC infikovanú programátorskú úlohu. Útočník sa dostal na pracovný Linux, ukradol GitHub token a nasadil kód do produkcie."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, 1password, linux]
date: 2026-12-19 07:47
image: /articles/1password-breach-fake-job-interview/share-sk.jpg
---

Výrobca správcu hesiel 1Password 17. decembra 2026 oznámil, že únik dát, ktorý zverejnil v novembri, sa začal falošným pracovným pohovorom. Analýza príčin opisuje, ako vývojár spustil na súkromnom počítači škodlivú „živú programátorskú úlohu", ako sa útočník odtiaľ dostal na jeho firemný počítač s Linuxom a ako pomocou ukradnutého GitHub tokenu nasadil kód do produkcie. Firma v dôsledku toho vyraďuje počítače s Linuxom zo svojho interného parku zariadení.

## „Náborár" na LinkedIne

Podľa správy, ktorú zhrňuje BleepingComputer, začiatkom novembra oslovil vývojára 1Password na LinkedIne „náborár" s ponukou backendovej pozície vo veľkej európskej fintech firme. Vývojár si 14. novembra stiahol na súkromný počítač repozitár pre programátorský test. Obsahoval kód útočníka.

Útočník potom využil SSH spojenie, ktoré bolo zo súkromného počítača otvorené na firemné linuxové zariadenie vývojára. Na tomto pracovnom počítači podľa firmy „bola nasadená len časť bezpečnostných nástrojov". Odtiaľ útočník získal OAuth token GitHub CLI pre internú organizáciu 1Password na GitHube.

## Od tokenu k produkcii

S tokenom útočník naklonoval súkromné repozitáre a ukradol tajomstvá z CI/CD a privátne kľúče GitHub App. The Hacker News uvádza, že tri privátne kľúče GitHub App boli viditeľné v logoch CI a útočník sa ich pokúsil použiť. Produkčné kľúče na podpisovanie kódu ani kľúče na vydávanie verzií podľa firmy neunikli.

Útočník potom nahral nový tag, ktorý pre zle nastavené pravidlá ochrany tagov prešiel bez schválenia, a pipeline ho nasadila do produkcie. Škodlivý kód pridal export databázy, zmenil cestu API, odstránil z procesu vydávania kroky ako testy a zapisoval riadky databázy ako súbory do úložiska pre prílohy zákazníkov. Útočník tiež prevzal cestu, ktorá vydávala 24-hodinové odkazy na stiahnutie podpísané kľúčom CDN služby, takže súbory mohol stiahnuť bez priameho prístupu k databáze či úložisku.

## Čo uniklo

Ukradnuté dáta pochádzajú z tabuliek `users` a `file_references` v americkom prostredí 1Password.com. Patria k nim mená a e-mailové adresy zákazníkov, identifikátory účtov a používateľov, parametre protokolu SRP a verejné kľúče, tokeny pre pozvánky, provisioning a obnovu účtu a interné metadáta účtov. Riadky s odkazmi na súbory spájajú identifikátory položiek a trezorov, neobsahujú však názvy ani obsah súborov. Kanadské a európske prostredie bežia na samostatnej infraštruktúre a zasiahnuté neboli.

„Dospeli sme k záveru, že šifrované trezory odcudzené neboli," uvádza správa. 1Password nenašla ani dôkazy, že by niekto s ukradnutými dátami prevzal účty. Koľkých zákazníkov sa únik týka, firma nezverejnila. Upovedomovanie dotknutých dokončila 1. decembra.

## Kto za tým stojí

1Password útok nikomu nepripísala. The Register poznamenáva, že falošné pracovné pohovory sú taktika spájaná so severokórejskými hackermi, zdôrazňuje však, že nejde o atribúciu. Rýchlosť útočníka, podrobné správy pri commitoch a user agenti spojení s AI nástrojom OpenCode podľa firmy robia pomoc umelej inteligencie „pravdepodobnou, nie preukázanou". Zistenia a nápravu nezávisle overuje CrowdStrike.

## Náprava

1Password vrátila službu do pôvodného stavu, pozastavila kompromitovaný nástroj na nasadzovanie, zablokovala účet, zrušila token a vymenila interné prihlasovacie údaje. Tagy pre vydania teraz môže vytvárať len schválená automatizácia, každá zmena potrebuje schválenie pull requestu a prihlasovacie údaje na publikovanie sa vydávajú pre každú úlohu zvlášť a viažu sa na jeden repozitár. Overovacie a obnovovacie kódy sa v novembri zmenili zo šiestich číslic na desať alfanumerických znakov.

K zariadeniam firma uvádza, že vyraďuje počítače s Linuxom zo svojho interného parku. Dovtedy musia linuxové stroje na prístup k citlivým zdrojom používať kompletnú sadu bezpečnostných nástrojov. Prichádzajúce vzdialené pripojenia na firemné zariadenia, ktoré už predtým zakazovali interné pravidlá, sú teraz blokované aj technicky.

## Čo to znamená pre vašu firmu

Reťazec útoku tvorili bežné prvky: súkromné zariadenie, vývojár so stálym prístupom, dlhodobo platný token a pravidlá vydávania, ktoré sa nevynucovali. Firmy by si mali overiť, či sa zo súkromných počítačov dá dostať cez SSH na pracovné stroje, či majú vývojárske tokeny obmedzené oprávnenia a krátku platnosť a či ochrana tagov a povinné revízie kódu naozaj zastavia vydanie. Bezpečnostné tímy by mali vývojárov upozorniť, že „domáce úlohy" od neznámych náborárov sú známou cestou útoku. Zákazníci 1Password by mali byť podozrievaví voči e-mailom, ktoré žiadajú zmenu hesla alebo overenie účtu, a prihlasovať sa len cez aplikáciu alebo web.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/1password-links-november-security-breach-to-fake-job-interview/), [The Register](https://www.theregister.com/security/2026/12/18/1password-to-ditch-corporate-linux-devices-after-bogus-job-interview-led-to-breach/5317662), [The Hacker News](https://thehackernews.com/2026/12/1password-hack-began-with-fake-job.html)
