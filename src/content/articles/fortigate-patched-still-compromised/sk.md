---
title: "Aj záplatované FortiGate môžu podľahnúť CVE-2025-59718"
description: "Obchádzanie môže pretrvávať aj vo verziách označených ako opravené."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, zraniteľnosti]
date: 2026-01-21 22:15
---

Firewally FortiGate, ktoré už dostali opravu kritickej chyby obchádzania autentifikácie, útočníci stále napádajú, informoval Help Net Security 21. januára 2026. Správcovia a bezpečnostná firma Arctic Wolf opisujú prihlásenia cez jednotné prihlásenie FortiCloud (SSO) a vytváranie nových administrátorských účtov na úplne aktualizovaných zariadeniach.

## Pôvodná chyba

CVE-2025-59718 je chyba obchádzania autentifikácie vo FortiCloud SSO, ktorú útočníci zneužívali v decembri 2025. Fortinet ju opravil vo FortiOS 7.6.4 a novších, 7.4.9 a novších, 7.2.12 a novších a 7.0.18 a novších verziách.

## Hlásenia správcov

Na Reddite sa objavilo hlásenie, že na FortiGate s verziou 7.4.9, teda už opravenou, prebehlo škodlivé prihlásenie cez SSO a potom vznikol nový lokálny administrátorský účet. Dvaja ďalší používatelia odpovedali, že to isté videli na svojich zariadeniach.

## Čo zistil Arctic Wolf

Podľa Arctic Wolf sa od 15. januára 2026 objavila nová vlna automatizovanej aktivity, ktorá zasiahla úplne aktualizované zariadenia. Vzorec bol rovnaký:

- prihlásenia cez SSO účtom cloud-init@mail.io z IP adries DigitalOcean, Kaopu Cloud v Hongkongu a Cloudflare
- export celej konfigurácie zariadenia cez webové rozhranie
- vytvorenie ďalších administrátorských účtov s názvami ako secadmin, itadmin, support, backup, remoteadmin alebo audit

Arctic Wolf uviedol, že nepotvrdil, ako útočníci získali prvotný prístup.

## Čo robiť

Odporúča sa zablokovať prístup k administrátorským rozhraniam z internetu alebo ho pravidlom local-in obmedziť na dôveryhodné IP adresy a vypnúť FortiCloud SSO tam, kde nie je potrebné. Organizácie, ktoré nájdu známky prieniku, by mali obnoviť overenú čistú konfiguráciu a zmeniť prihlasovacie údaje vrátane účtov LDAP a Active Directory, ktoré firewall uchováva alebo používa.

Keďže útočníci exportovali celé konfigurácie, všetky tajné údaje v nich treba považovať za vyzradené.
Písali o tom aj: https://arcticwolf.com/resources/blog/arctic-wolf-observes-malicious-configuration-changes-fortinet-fortigate-devices-via-sso-accounts/

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/01/21/patched-fortigate-compromised-via-cve-2025-59718/), 21. januára 2026
