---
title: "Let's Encrypt spúšťa 6-dňové certifikáty a certifikáty pre IP adresy"
description: "Krátkodobé certifikáty sú voliteľný profil."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, TLS, open source]
date: 2026-01-20 12:45
---

Let's Encrypt sprístupnil pre všetkých šesťdňové TLS certifikáty a certifikáty pre IP adresy. Certifikačná autorita zmenu oznámila 15. januára 2026 a Help Net Security o nej písal 20. januára.

## Šesť dní, teda 160 hodín

Krátkodobé certifikáty platia 160 hodín, teda niečo viac ako šesť dní, uvádza oznámenie, pod ktorým je podpísaný Matthew McPherrin z prevádzkového tímu Internet Security Research Group, neziskovej organizácie, ktorá Let's Encrypt prevádzkuje. Na získanie takého certifikátu treba v ACME klientovi s podporou profilov zvoliť profil shortlived.

Možnosť je dobrovoľná. Podľa oznámenia sa krátkodobé certifikáty musia zvoliť samostatne a v súčasnosti sa neplánuje, že by sa stali predvolenými.

## Prečo kratšia platnosť

Hlavným dôvodom je odvolávanie certifikátov, ktoré Let's Encrypt považuje za nespoľahlivé. Ak niekto ukradne súkromný kľúč certifikátu, prehliadače mu môžu dôverovať až do vypršania platnosti, čo pri bežných certifikátoch trvá až 90 dní. Šesťdňová platnosť toto okno zmenšuje. Daňou je častejšie overovanie a obnovovanie, ktoré funguje len pri plne automatizovanej obnove.

## Certifikáty pre IP adresy

Rovnaká aktualizácia sprístupnila aj certifikáty pre IP adresy. Overujú službu podľa jej adresy IPv4 alebo IPv6 namiesto doménového mena. Tieto certifikáty musia používať krátkodobý profil, pretože IP adresy menia majiteľa častejšie ako domény.

## Širší trend

Let's Encrypt plánuje v najbližších rokoch skrátiť predvolenú platnosť bežných certifikátov z 90 na 45 dní. Krátku platnosť ponúkajú aj iné autority. Google Trust Services podporuje vlastné doby platnosti vyžiadané cez ACME, napríklad 6, 12 alebo 33 dní.

Bezpečnostný blog Scott Helme uvádza, že šesťdňové certifikáty používa už týždne a strieda Let's Encrypt s Google Trust Services. Podľa tohto blogu pri automatizovanej obnove doba platnosti v skutočnosti už nehrá rolu.
Písali o tom aj: https://letsencrypt.org/2026/01/15/6day-and-ip-general-availability

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/01/20/lets-encrypt-6-day-tls-certificates/), 20. januára 2026
