---
title: "Identitásként kezeli az MI-ügynököket a Descope"
description: "Az Agentic Identity Hub 2.0 OAuth 2.1-et és eszközszintű jogokat ad az MCP szerverekhez."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, AI, identitás]
date: 2026-01-27 09:45
---

A Descope, amely hitelesítési és identitáskezelő eszközöket kínál fejlesztőknek, kiadta az Agentic Identity Hub 2.0-t, egy eszközkészletet az AI-ügynökök identitásának és hozzáférési jogainak kezelésére. A Help Net Security 2026. január 27-én számolt be a bejelentésről. A termék azokra az ügynökökre összpontosít, amelyek a Model Context Protocolon (MCP) keresztül kapcsolódnak eszközökhöz.

## A probléma

Az AI-ügynökök egyre gyakrabban cselekszenek a felhasználók nevében: adatokat olvasnak, API-kat hívnak és más szolgáltatásokat használnak. A hagyományos identitásrendszereket emberekre és rögzített alkalmazásokra tervezték, nem olyan szoftverre, amely maga dönti el, milyen eszközöket használ. A Descope vezérigazgatója, Slavik Markovich szerint az AI-ügynökök szétfeszítik a hagyományos identitásrendszereket.

## Mit tud a hub

Az Agentic Identity Hub 2.0 minden AI-ügynöknek saját identitást ad olyan jellemzőkkel, mint a felhasználó, akinek a nevében eljár, a bérlő, a kapott eszközszintű jogosultsági körök és az OAuth kliensazonosító. A rendszergazdák egy helyen látják az összes ügynökidentitást.

Az MCP-szerverek fejlesztőinek a hub az MCP specifikációját követő hitelesítést ad. Ebben benne van a felhasználói hozzájárulás folyamata, a megerősített dinamikus kliensregisztráció, a Client ID Metadata Documents, az ügynökönkénti és eszközönkénti jogosultsági kör, valamint a bérlők elkülönítése az üzleti ügyfeleknek.

Egy hitelesítőadat-tároló őrzi és frissíti azokat az OAuth-tokeneket és API-kulcsokat, amelyekkel az ügynökök külső rendszerekhez férnek hozzá, több mint 50 előre elkészített kapcsolódási sablonnal. A szabályok eldöntik, mely ügynökök férhetnek hozzá mely MCP-szerverekhez, és mely eszközszintű jogosultságokat hívhatnak meg, a felhasználói szerepkörök, a JWT-állítások, a bérlők és az ügynöktípusok alapján. A hub naplózza az ügynökök tevékenységét, jelzi a hibás beállításokat, visszavonhatja a rosszul viselkedő ügynökök hozzáférését, és külső SIEM-platformokra küldi az auditeseményeket.

## Első felhasználók

Két ügyfél is nyilatkozott. Shreyans Mehta, a Cequence Security technológiai igazgatója szerint a Descope a Cequence AI Gateway egyik kulcsfontosságú, háttérben működő összetevője. Soham Mazumdar, a WisdomAI vezérigazgatója szerint a hub felszabadítja fejlesztőiket az eszközökkel és integrációval kapcsolatos munka alól.

A Descope a bejelentésben nem közölt árat és pontos elérhetőségi dátumot.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/01/27/descope-agentic-identity-hub-2-0/), 2026. január 27.
