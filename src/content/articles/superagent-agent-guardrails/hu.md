---
title: "Nyílt forrású korlátozó keretrendszer MI-ügynököknek a Superagent"
description: "A fejlesztők szabályozhatják, mihez férnek hozzá és mit tesznek az ügynökök."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Munkaasztalok egy hackerkonferencia versenyterében"
coverCredit: "Fotó: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-hírek, biztonság, AI, nyílt forráskód]
date: 2025-12-29 08:45
---

A Superagent nyílt forráskódú keretrendszer MI-ügynökök építéséhez, futtatásához és ellenőrzéséhez, amelybe a biztonság a munkafolyamat részeként van beépítve. A Help Net Security 2025. december 29-én mutatta be a projektet, amely ingyenesen elérhető a GitHubon, a superagent-ai szervezet alatt.

## A probléma

Az MI-ügynökök egyre gyakrabban hívnak API-kat, olvasnak adatforrásokat és használnak külső szolgáltatásokat önállóan. Így több módon okozhatnak kárt, például érzékeny adatok kiszivárogtatásával vagy tiltott művelet végrehajtásával. A Superagent olyan környezetekre készült, ahol az ügynököknek egyértelmű határok kellenek.

## Szerepek, jogosultságok, korlátok

A fejlesztők meghatározott szerepekkel és jogosultságokkal hozzák létre az ügynököket. A korlátok szabályozzák, mely API-kat hívhat egy ügynök, mely adatokhoz fér hozzá és milyen végrehajtási utakat követhet. Ezeket a konfigurációban adják meg, és futás közben érvényesülnek. A keretrendszer támogatja az eszközhívást, a memóriát és több ügynök összehangolását, a gyakori modellszolgáltatókkal működik, és saját eszközökkel bővíthető.

## A Safety Agent

A Safety Agent nevű komponens a végrehajtás előtt értékeli az ügynök műveleteit, az adatok érzékenységére, az eszközhasználatra és a működési határokra vonatkozó szabályok alapján. Szabálysértéskor a művelet blokkolható, módosítható vagy csak naplózható. Az ügynökök interakciói naplózhatók, ami a hibakeresést, az auditot és az incidenskezelést segíti.

A forráskód a github.com/superagent-ai/superagent címen érhető el.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2025/12/29/superagent-framework-guardrails-agentic-ai/), 2025. december 29.
