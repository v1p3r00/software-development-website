---
title: "Po 38 rokoch sa našiel pôvodný zdrojový kód Morrisovho červa z roku 1988"
description: "Nález predstavili na kongrese 40C3 a je dostupný v Internet Archive. Obsahuje šesť verzií červa z vlastných záloh jeho autora."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, security, history]
date: 2026-12-31 07:28
image: /articles/morris-worm-source-code-found/share-sk.jpg
---

Pôvodný zdrojový kód Morrisovho červa, programu, ktorý v novembri 1988 ochromil veľkú časť internetu, je nájdený a zverejnený. Za objavom stojí Sebastian Garcia z výskumného pracoviska Stratosphere Laboratory. Prednáška o ňom odznela 28. decembra 2026 na kongrese Chaos Communication Congress (40C3) a podrobnosti sú aj v príspevku na blogu. Súbory sú dostupné v Internet Archive.

Verejnosť doteraz poznala červa najmä z kódu, ktorý odborníci v roku 1988 zrekonštruovali z bežiaceho programu. Rekonštrukcia dostupná na Purdue University je podľa Garciu cenzurovaná, neúplná a zámerne pokazená.

## Pátranie po starých páskach

E-mail s otázkou dostalo od Garciu viac ako 30 ľudí, ktorí sa na vyšetrovaní v roku 1988 podieľali. Mnohí už svoje kópie nemali. Gene Spafford, jeden z najznámejších analytikov červa, uložil kód koncom 90. rokov na pásku, tá však asi pred 15 rokmi prestala byť čitateľná.

Stopa napokon viedla k organizácii, ktorá uchovávala materiály zo súdneho procesu s autorom červa Robertom Morrisom. V jej súpise boli dve magnetické pásky. Fyzický prístup pracovníci odmietli, neskôr však poslali odkaz na stiahnutie. Názov organizácie blog neuvádza.

Pri hodnotení nálezu je to dôležité, lebo pôvod súborov si nikto zvonka nemôže overiť. Garcia sa opiera o iné dôkazy: súbory do seba zapadajú a zhodujú sa s výpismi pamäte, ktoré v noci útoku uložili na Berkeley.

## Čo je v súboroch

Balík obsahuje asi 300 súborov vrátane programov, listov a článkov. Najcennejších je šesť verzií červa z Morrisových vlastných záloh s dátumami od 15. októbra do 2. novembra 1988. Zálohy boli zašifrované, no Dean Krafft z Cornellovej univerzity šifru prelomil už v novembri 1988.

Verzie ukazujú, ako sa červ vyvíjal. Prvé sa šírili cez dve sieťové služby. Neskôr pribudlo náhodné skenovanie, hádanie hesiel a útok na poštový program sendmail. V poslednej verzii z 2. novembra už boli testovacie hlásenia vypnuté a texty v programe skryté.

## Známe vysvetlenie je otázne

Podľa bežného výkladu spôsobilo katastrofu jediné rozhodnutie. Keď červ narazil na už nakazený počítač, v jednom zo siedmich prípadov ho nakazil znova, a počítače sa preto zahltili kópiami.

Garciova simulácia siete so 60 000 počítačmi priniesla iný výsledok. Sieť sa zrútila aj bez pravidla jeden zo siedmich. Kópiám, ktoré sa mali ukončiť, to trvalo asi 23 minút a nové nákazy prichádzali rýchlejšie.

Otvorená zostáva iná stará otázka, a to či Morrisovi niekto pomáhal. Rozbor štýlu kódu ukazuje takmer všade na jedného autora. Výnimkou je rýchla rutina na overovanie hesiel, ktorá má zvláštnu históriu. Dôkazy sú podľa Garciu nejednoznačné.

## Čo to znamená pre vašu firmu

Metódy červa sú povedomé. Hádal slabé heslá, zneužíval dôveru medzi počítačmi a útočil na služby so známymi slabinami. Obrana stojí aj v roku 2026 na tom istom: jedinečné heslá s druhým krokom prihlásenia, oddelené časti siete a rýchle aktualizácie.

Príbeh je poučný aj pre archivovanie. Viacerí odborníci boli presvedčení, že kópiu majú, kým sa ju nepokúsili prečítať. Zálohy si overte skúšobnou obnovou a staré včas preneste na nové médiá.

Zdroj: [Stratosphere Laboratory](https://www.stratosphereips.org/blog/2026/12/26/hunting-for-the-worm), [40C3](https://events.ccc.de/congress/2026/hub/en/event/40c3-3056-hunting-for-the-worm-the-recovery-of-the-morris-worm-s-original-source-code-after-38-years/)
