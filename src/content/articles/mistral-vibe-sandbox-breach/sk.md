---
title: "Mistral potvrdil novembrový prienik do pracovných prostredí niektorých používateľov Vibe"
description: "Zo sandboxov vytvorených 3. a 4. novembra mohol uniknúť kód z GitHubu, súbory aj heslá. Mistral to oznámil 24. decembra. Prinášame postup, čo vymeniť."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Ulička medzi serverovými rackmi v dátovom centre"
coverCredit: "Foto: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-správy, security, ai]
date: 2026-12-28 07:47
image: /articles/mistral-vibe-sandbox-breach/share-sk.jpg
---

Francúzska AI firma Mistral potvrdila, že neznáma tretia strana získala prístup k niektorým cloudovým pracovným prostrediam programovacieho asistenta Vibe. Dotknuté prostredia vznikli 3. a 4. novembra. Používatelia dostali e-mail 24. decembra a agentúre AFP firma incident potvrdila v nedeľu 27. decembra.

## Čo mohlo uniknúť

Vibe je produkt, ktorý sa do mája volal Le Chat. Keď v prehliadači pracuje s kódom, spustí sandbox, teda dočasný počítač v cloude, na ktorom otvára súbory a spúšťa programy.

E-mail cituje portál ActuIA. Interné vyšetrovanie Mistralu podľa neho práve potvrdilo neoprávnený prístup neznámej tretej strany k obmedzenému počtu sandboxov. Mohlo v nich byť:

- zdrojový kód načítaný z GitHubu
- súbory, ktoré používateľ nahral
- obsah a história relácií
- heslá, kľúče a iné tajné údaje uložené v prostredí

Firma píše, že nevie presne potvrdiť, aké údaje boli v ktorom sandboxe. Nie je preukázané ani to, že niekto niečo skopíroval.

## Čo urobil Mistral

Startup Fortune s odvolaním na AFP uvádza, že prienik bol zastavený v priebehu hodín. Mistral zrušil ukradnuté systémové prístupy, vypol dotknuté prostredia a posilnil ochranu platformy. Sandboxom vytvoreným pred týmito dvoma dňami alebo po nich podľa firmy riziko nehrozí. To isté platí pre všetko, čo ste s Vibe zdieľali po 4. novembri.

## Čo ešte nie je jasné

Mistral neuviedol, koľkých ľudí sa incident týka, ako sa útočník dostal dnu ani kedy si to firma všimla. ActuIA upozorňuje, že medzi 4. novembrom a e-mailom uplynulo 50 dní.

Európske pravidlá ochrany údajov dávajú firme spravidla 72 hodín na oznámenie úradu od chvíle, keď sa o úniku osobných údajov dozvie. Keďže dátum zistenia nie je známy, nedá sa povedať, či bola lehota dodržaná. Verejný zoznam bezpečnostných upozornení Mistralu prípad k 27. decembru neobsahoval.

Osobitnú pozornosť si zaslúži prepojenie s GitHubom. ActuIA cituje dokumentáciu Mistralu, podľa ktorej každý webový sandbox Vibe Code dostane token pre GitHub. Ten umožňuje čítať vybrané úložiská a nahrávať do nich kód. Či sa útočník k takému tokenu dostal, známe nie je.

V máji zasiahol Mistral iný incident, pri ktorom sa v útoku na dodávateľský reťazec šírili upravené vývojárske balíky. Súvislosť medzi nimi sa nepreukázala.

## Čo robiť, ak ste Vibe v tie dni používali

- Vymeňte všetky heslá, API kľúče a tokeny, ktoré mohli byť v sandboxe, aj keď ste e-mail nedostali.
- Prezrite si vetvy a commity na GitHube vytvorené od 3. novembra. Zrušenie tokenu nevráti zmeny, ktoré už boli nahraté.
- Skontrolujte neobvyklé prihlásenia vo svojich cloudových účtoch a na GitHube.
- Ak prepojenie už nepoužívate, odstráňte aplikáciu Mistralu v nastaveniach GitHubu.

## Čo to znamená pre vašu firmu

Programovací AI asistenti dnes dostávajú rovnaký prístup ako zamestnanci, často s menším dohľadom. Sandbox chráni váš vlastný počítač, no všetko, čo doň vložíte, je uložené u poskytovateľa.

Takýmto nástrojom sprístupnite len úložiská, ktoré naozaj potrebujú. Používajte testovacie kľúče s obmedzenými právami a tajné údaje ostrej prevádzky držte mimo priečinka projektu. Odporúča to aj samotný Mistral. Veďte si zoznam AI služieb pripojených k vášmu kódu, aby ste po podobnej správe do pár minút vedeli, čo treba vymeniť. Ak boli v sandboxe osobné údaje vašich zákazníkov, overte si s poradcom pre ochranu údajov, či nemáte vlastnú oznamovaciu povinnosť.

Zdroje: [ActuIA](https://www.actuia.com/en/news/mistral-ai-warns-some-vibe-users-of-an-intrusion-in-early-november/), [Startup Fortune](https://startupfortune.com/mistral-ai-says-an-intruder-got-into-some-users-vibe-coding-sandboxes/)
