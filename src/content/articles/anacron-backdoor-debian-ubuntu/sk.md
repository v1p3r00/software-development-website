---
title: "Google našiel rok staré zadné vrátka v Anacrone, týkajú sa Debianu aj Ubuntu 26.10"
description: "Verzie Anacronu 2.3-46 až 2.3-53 obsahujú skrytý kód, ktorý môže spustiť súbor útočníka ako root. Debian ho odstránil vo verzii 2.3-53.1."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, security, linux]
date: 2026-12-26 07:49
image: /articles/anacron-backdoor-debian-ubuntu/share-sk.jpg
---

Bezpečnostný tím Googlu našiel zadné vrátka v Anacrone. Je to malý linuxový program, ktorý spúšťa naplánované úlohy na počítačoch, ktoré nie sú stále zapnuté. Skrytý kód sa dostal do balíka Debianu v decembri 2025 a zostal v ňom približne rok. Nález zverejnil Charlie Schaezlein z Googlu v e-mailovej konferencii oss-security v správe s dátumom 23. decembra.

Chyba má označenie CVE-2026-159651 a závažnosť 7,0 z 10. Debian kód odstránil a vydal verziu 2.3-53.1. Ubuntu zverejnilo opravu 25. decembra.

## Ktorých verzií sa to týka

Podľa Schaezleinovej správy sa na zadné vrátka prišlo pri audite balíkov Debianu a obsahujú ich verzie Anacronu 2.3-46 až 2.3-53.

The Hacker News uvádza, že z vydaní Ubuntu ide o 26.10 s verziou balíka 2.3-50ubuntu1. Bezpečnostný vývojár Matthew Garrett píše, že sa kód dostal aj do Debian Testing a pravdepodobne aj do ďalších systémov založených na Debiane. Zverejnené návody na kontrolu spomínajú aj Kali Linux. Vydania Ubuntu s dlhodobou podporou (LTS) podľa nich zasiahnuté nie sú.

## Čo zadné vrátka robia

Skrytý kód čaká na súbor s presne určenou veľkosťou v dočasnom priečinku a jeho odtlačok porovná s hodnotou uloženou v programe. Ak sa zhodujú, spustí súbor ako root, teda s účtom, ktorý má plnú kontrolu nad systémom.

Kontrolou prejde len jeden konkrétny súbor a okrem strany útočníka nikto nevie, čo obsahuje. Google predpokladá, že ide o malý zavádzač, ktorý by spustil ďalší kód. Garrett opisuje problém ako spôsob, ktorým môže získať vyššie práva niekto, kto už má k počítaču lokálny prístup. Priamy vstup z internetu podľa všetkého neotvára.

Neexistuje verejný dôkaz, že zadné vrátka niekto použil. Nie je známe ani to, kto za nimi stojí. Výskumník Lukasz Olejnik na sieti X píše, že nikto nevie, kto je pôvodcom, ani či a ako boli použité.

## Ako sa tam dostali

Kód pribudol 16. decembra 2025 ako súčasť opravy chyby. Chybu asi o mesiac skôr nahlásil ten istý účet, z ktorého prišla oprava. Zmena mala pridať kontrolu súborov Anacronu. Garrett upozorňuje, že ju pred prijatím skontroloval ešte niekto ďalší, a obviňovanie správcu balíka považuje za neprimerané.

Prípad pripomína zadné vrátka v XZ Utils z marca 2024. Garrett vidí dôležitý rozdiel. Tentoraz bol kód vo verejnom úložisku zdrojového kódu, takže opatrenia zavedené po XZ by ho nezachytili. Zmenu skúšobne predložil aj AI modelu strednej triedy a ten ju označil za podozrivú.

## Čo urobiť teraz

- Nainštalovanú verziu zistíte príkazom `dpkg -l anacron`. Ak príkaz balík nenájde, daného počítača sa problém netýka.
- Ak je verzia medzi 2.3-46 a 2.3-53, nainštalujte aktualizácie svojej distribúcie a verziu skontrolujte znova. Opravená verzia je v Debiane 2.3-53.1 a v Ubuntu 26.10 2.3-50ubuntu1.1.
- Ak aktualizácia ešte nie je dostupná, zvážte odstránenie balíka. Najprv však overte, ktoré naplánované úlohy od neho závisia.
- Začnite spoločnými počítačmi, na ktorých môže vytvárať súbory viac ľudí alebo služieb.

Krok potvrdil aj Salvatore Bonaccorso z Debianu. Podľa jeho vyjadrenia stále nie je známe, aký kód sa mal spustiť, no pridaná zmena je vrátená späť.

## Čo to znamená pre vašu firmu

Anacron sa typicky používa na stolových počítačoch a notebookoch, preto najskôr skontrolujte počítače vývojárov. Pozornosť si zaslúžia aj testovacie servery a zostavovacie stroje s testovacím vydaním Debianu. Ak máte aktuálny zoznam balíkov pre každý počítač, je to práca na pár minút.

Aktualizácia dieru zavrie, ale neukáže, či ju predtým niekto využil. Na počítačoch s citlivým prístupom preverte aj nedávne prihlásenia a naplánované úlohy.

Zdroje: [oss-security](https://www.openwall.com/lists/oss-security/2026/12/24/12), [The Hacker News](https://thehackernews.com/2026/12/google-uncovers-linux-backdoor-hidden.html), [Matthew Garrett](https://codon.org.uk/~mjg59/blog/p/anacron-was-backdoored-what-now/), [Nacionale](https://www.nacionale.com/en/articles/is-ubuntu-affected-anacron-backdoor-cve-2026-159651-debian-kali-how-to-check), [Computing for Geeks](https://computingforgeeks.com/anacron-backdoor-debian-check-fix/), [Ubuntu USN-9926-1](https://ubuntu.com/security/notices/USN-9926-1)
