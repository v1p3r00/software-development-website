---
title: "Descope spravuje AI agentov ako identity"
description: "Agentic Identity Hub 2.0 pridáva do MCP serverov OAuth 2.1 a rozsahy nástrojov."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, AI, identita]
date: 2026-01-27 09:45
---

Descope, firma, ktorá ponúka vývojárom nástroje na overovanie a správu identít, vydala Agentic Identity Hub 2.0, sadu nástrojov na správu identít a prístupových práv AI agentov. Help Net Security o uvedení informoval 27. januára 2026. Produkt sa zameriava na agentov, ktorí sa k nástrojom pripájajú cez Model Context Protocol (MCP).

## Problém

AI agenti čoraz častejšie konajú v mene používateľov: čítajú dáta, volajú API a používajú ďalšie služby. Tradičné systémy identít vznikli pre ľudí a pevne dané aplikácie, nie pre softvér, ktorý sám rozhoduje, ktoré nástroje použije. Podľa vedenia Descope (Slavik Markovich) AI agenti rozbíjajú tradičné systémy identít.

## Čo hub robí

Agentic Identity Hub 2.0 dáva každému AI agentovi vlastnú identitu s atribútmi, ako je používateľ, v mene ktorého koná, nájomca, pridelené oprávnenia na úrovni nástrojov a OAuth ID klienta. Správcovia vidia všetky identity agentov na jednom mieste.

Vývojárom serverov MCP hub pridáva overovanie podľa špecifikácie MCP. Zahŕňa súhlas používateľa, posilnenú dynamickú registráciu klientov, Client ID Metadata Documents, oprávnenia pre jednotlivých agentov a nástroje a oddelenie nájomcov pre firemných zákazníkov.

Trezor prihlasovacích údajov ukladá a obnovuje tokeny OAuth a kľúče API, ktoré agenti používajú na prístup k systémom tretích strán, s viac ako 50 pripravenými šablónami pripojení. Pravidlá určujú, ktorí agenti majú prístup k akým serverom MCP a aké oprávnenia nástrojov môžu volať, podľa rolí používateľov, údajov v JWT, nájomcov a typov agentov. Hub zaznamenáva aktivitu agentov, upozorňuje na chybné nastavenia, môže odobrať prístup agentom, ktorí sa správajú nesprávne, a posiela auditné udalosti do externých platforiem SIEM.

## Prví používatelia

K uvedeniu sa vyjadrili dvaja zákazníci. Podľa Cequence Security je Descope kľúčovou súčasťou pod kapotou brány Cequence AI Gateway. Podľa WisdomAI hub oslobodzuje jej vývojárov od práce s nástrojmi a integráciami.

Descope v oznámení neuviedol cenu ani konkrétny dátum dostupnosti.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/01/27/descope-agentic-identity-hub-2-0/), 27. januára 2026
