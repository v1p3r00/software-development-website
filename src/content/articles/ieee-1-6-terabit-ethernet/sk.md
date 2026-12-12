---
title: "IEEE schválila P802.3dj, Ethernet dosahuje 1,6 terabitu za sekundu"
description: "IEEE Standards Association schválila 1,6 Tb Ethernet s ôsmimi linkami po 200 Gb/s. Cisco, Broadcom, Nvidia a Dell už kompatibilný hardvér dodávajú."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Ulička medzi serverovými rackmi v dátovom centre"
coverCredit: "Foto: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-správy, hardvér, ethernet, ieee]
date: 2026-12-12 07:35
image: /articles/ieee-1-6-terabit-ethernet/share-sk.jpg
---

IEEE Standards Association schválila štandard IEEE P802.3dj, ktorý zvyšuje najvyššiu rýchlosť Ethernetu na 1,6 terabitu za sekundu. O schválení informoval portál The Register v piatok 11. decembra. Štandard, známy aj ako 1,6 Tb Ethernet alebo 1.6TbE, prenáša 200 Gb/s na linku cez osem liniek. Doterajšie maximum, 800 GbE, používalo rovnakých osem liniek po 100 Gb/s, takže nový štandard približne zdvojnásobuje kapacitu každého portu prepínača.

Dopyt prichádza z oblasti AI. Trénovanie veľkých jazykových modelov si vyžaduje presúvať medzi GPU obrovské množstvá dát a podľa The Register sa očakáva aj rast prevádzky agentovej AI.

## Hardvér predbehol štandard

Ako je pri najvýkonnejších sieťach bežné, výrobcovia na finálne schválenie nečakali. Cisco už dodáva čip G300 Silicon One pripravený na 1,6 Tb/s v niektorých prepínačoch Nexus 9000 a smerovačoch radu 8000. Broadcom aj Nvidia majú pre túto rýchlosť vlastné čipy a Dell dodáva prepínače pre 1,6 Tb/s siete.

Pre zákazníkov je schválenie napriek tomu dôležité. Carl Solder, technologický riaditeľ Cisco pre Austráliu a Nový Zéland, pre The Register uvádza, že finálne schválenie „potvrdzuje vzájomnú prepojiteľnosť medzi všetkými výrobcami a je ďalším evolučným krokom vo zvyšovaní šírky pásma Ethernetu“ (validates interconnectivity across all vendors and is the next evolutionary step in increasing bandwidth in Ethernet).

Projekt vznikal niekoľko rokov. V blogu IEEE z roku 2024 John D'Ambrosia, predseda skoršej pracovnej skupiny P802.3df pre 800 GbE, píše, že skupina P802.3dj sa zameria „na vývoj riešení založených na elektrickej a optickej signalizácii s rýchlosťou 200 Gb/s alebo vyššou“ (on developing solutions based on 200 Gb/s or greater electrical and optical signaling) s jednou, dvoma, štyrmi a ôsmimi linkami pre 200 GbE, 400 GbE, 800 GbE a 1,6 Tb/s. Dokončenie bolo vtedy plánované na rok 2026 a tento termín sa podarilo dodržať.

## Náročnejšia fyzika, nový dizajn dátových centier

Analytici upozorňujú, že zdvojnásobenie rýchlosti linky nie je jednoduché. Tom Hollingsworth, riaditeľ výskumu vo Futurum Group, v augustovej štúdii píše: „Prechod z 800GbE na 1.6 TbE nie je jednoduché zdvojnásobenie šírky pásma“ (Moving from 800GbE to 1.6 TbE is not a simple doubling of bandwidth). A dodáva: „Pri 200 Gbps na linku sa integrita signálu stáva mimoriadne nemilosrdnou“ (At 200Gbps per lane, signal integrity becomes exceptionally unforgiving). Medené káble majú kratší dosah, optické stratové rozpočty sa zužujú a teplo sa stáva veľkým problémom.

Hollingsworth očakáva, že prepínače sa presunú bližšie ku GPU, možno priamo do výpočtových rackov, čo rozbíja tradičnú trojúrovňovú hierarchiu siete. „Organizácie, ktoré plánujú infraštruktúru izolovane, sa ocitnú v pasci opakovaných cyklov prepracovania“ (Organizations that maintain siloed infrastructure planning will find themselves trapped in iterative redesign cycles), píše a podľa neho musia sieťové, prevádzkové a serverové tímy úzko spolupracovať.

Gartner dospel k podobným záverom vo svojej októbrovej správe Emerging Tech Impact Radar o hardvéri pre AI z roku 2026. Podľa nej si 1.6 TbE „môže vyžiadať aj prepracovanie serverovej infraštruktúry“ (may also necessitate rearchitecting server infrastructure), čo môže znamenať optické komponenty priamo na kremíkovej doske a kvapalinové chladenie privedené až k čipu.

## Čo bude ďalej

Gartner očakáva, že rozsiahle nasadenie potrvá jeden až tri roky, aj v dátových centrách pre AI a pri exascale superpočítačoch. Okrem AI budú podľa neho dopyt po 1,6 Tb/s spojeniach poháňať aplikácie pre médiá v reálnom čase a priemysel, napríklad streamovanie videa vo veľmi vysokom rozlíšení, pokročilá robotika a automatizovaná kontrola kvality.

Vo väčšine podnikových sietí zostane 1.6TbE ešte nejaký čas v jadre veľkých dátových centier. Organizácie, ktoré plánujú AI klastre, však teraz môžu nakupovať podľa ratifikovaného štandardu, čo znižuje riziko závislosti od jedného výrobcu pri skorom hardvéri. Praktickými prekážkami budú skôr dĺžky káblov, optika, napájanie a chladenie než samotné čipy prepínačov.

Zdroj: [The Register](https://www.theregister.com/networks/2026/12/11/newly-approved-p8023dj-standard-spins-ethernet-to-16-terabits-per-second/5316002), [IEEE Standards Association](https://standards.ieee.org/beyond-standards/ethernets-next-bar/)
