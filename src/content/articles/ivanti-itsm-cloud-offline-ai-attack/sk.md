---
title: "Ivanti odstavil cloud ITSM po útoku s pomocou AI, útočníci získali prístupové údaje zákazníkov"
description: "Ukradnuté údaje útočníci použili proti niektorým zákazníkom. Microsoft kampaň sleduje ako Storm-3429 a radí skontrolovať prihlásenia v Entra ID."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, security, cloud]
date: 2026-12-23 07:43
image: /articles/ivanti-itsm-cloud-offline-ai-attack/share-sk.jpg
---

Ivanti odstavil cloudovú verziu svojho softvéru na správu IT služieb ITSM po útoku, pri ktorom unikli prístupové údaje zákazníkov. Firmy v ňom prevádzkujú helpdesk a vybavujú požiadavky na IT oddelenie. Microsoft v pondelok 21. decembra uviedol, že útočníci od 19. decembra používajú aplikačné prístupové údaje spojené s Ivanti na vstup do prostredí zákazníkov.

## Čo sa stalo

Ivanti zaznamenal podozrivé prihlásenia z Hongkongu, Číny a Singapuru, píše The Hacker News. Miesto prihlásenia samo o sebe nedokazuje, odkiaľ útočník pochádza. Firma spolu s cloudovou službou zastavila aj viaceré podporné služby vrátane VPN.

Ivanti tvrdí, že vie len o niekoľkých zákazníkoch, ktorých údajov sa incident mohol dotknúť. Zároveň potvrdil, že prístupové údaje získané pri útoku niekto použil v prostrediach obmedzeného počtu zákazníkov. Dôkazy o zraniteľnosti typu zero-day podľa firmy neexistujú.

## Ako s tým súvisí Microsoft 365

Helpdesk býva prepojený s mnohými ďalšími systémami, napríklad s poštou, adresárom používateľov či chatom, a ukladá si k nim kľúče. Podľa Microsoftu útočníci cez aplikačné prístupové údaje pristupovali k rozhraniu Microsoft Graph, cez ktoré sa programy dostávajú k dátam v Microsoft 365.

Zamerali sa na takzvané service principals, teda účty aplikácií v službe Entra ID. Pri takom prístupe sa nemusí prihlásiť žiadny človek, a preto ľahko unikne pozornosti, ak firma sleduje len prihlásenia používateľov.

Microsoft túto aktivitu označuje ako Storm-3429.

## Akú úlohu mala umelá inteligencia

Microsoft aj Ivanti hovoria o automatizovanom útoku. Ivanti potvrdil použitie nástroja ARTEX, v ktorom časti útoku vykonávajú AI agenti. Podľa Microsoftu prípad ukazuje, ako sa dá prieskum a prienik zrýchliť, keď útočníci spoja ukradnuté aplikačné údaje s nástrojmi AI.

ARTEX sa neobjavil prvýkrát. V novembri ho Microsoft spojil s napadnutím zákazníkov firmy ConnectWise, ktoré však pripísal inej skupine napojenej na čínsky štát. Bezpečnostná firma ReliaQuest minulý mesiac napísala, že väčšinu používateľov ARTEX tvoria príležitostné skupiny, ktoré vydierajú ukradnutými dátami.

The Hacker News dodáva, že nástroj stále riadi človek, väčšinu práce však robí AI.

## Dlhý zoznam kľúčov na výmenu

Ivanti odporúča okamžite vymeniť prístupové údaje a zverejnil 29 kategórií, ktorých sa to môže týkať. Patria k nim:

- tajné kľúče pre Microsoft Entra ID, Graph, Exchange a Teams
- heslá k poštovým schránkam a kľúče servisných účtov Gmail
- heslá pre LDAP a Active Directory
- kľúče pre GitHub, Azure DevOps, Jira, SAP a Salesforce
- API kľúče k AI a prekladateľským službám
- heslá k Wi-Fi, FTP a telefónnej ústredni

Ak výmenu musíte rozdeliť na etapy, začnite podľa Ivanti poštou, nástrojmi na spoluprácu a správou identít a prístupov.

## Čo bude ďalej

Podľa najnovších správ, ktoré sme videli, výpadok stále trvá a potvrdený termín obnovenia sme nenašli. Počet dotknutých zákazníkov sa môže zmeniť, keď si firmy skontrolujú záznamy.

## Čo to znamená pre vašu firmu

Ak používate Ivanti ITSM v cloude, považujte všetky heslá a kľúče uložené v ňom za prezradené. Vymeňte ich, začnite poštou a identitami, a staré zrušte, aby prestali fungovať. V Entra ID skontrolujte prihlásenia aplikačných účtov od 19. decembra a hľadajte prístupové údaje, ktoré nepridal nikto z vášho tímu.

Ak máte iný helpdesk alebo automatizačný nástroj, spíšte si, kam všade má prístup. Mnohé prepojenia vznikli pred rokmi a majú širšie práva, než potrebujú. Obmedzte ich a vopred sa dohodnite, kde budú kolegovia hlásiť problémy, ak systém na týždeň vypadne.

Zdroje: [The Hacker News](https://thehackernews.com/2026/12/microsoft-links-ivanti-credential-abuse.html), [CyberScoop](https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/), [TechTarget](https://www.techtarget.com/news/ivanti-cloud-itsm-outage-continues-following-security-incident/886593/), [Infosecurity Magazine](https://infosecurity-magazine.com/news/microsoft-chinese-ai-connectwise)
