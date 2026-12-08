---
title: "Útočník s pomocou AI agenta prenikol na servery Apereo CAS a ukradol asi 9 000 tajomstiev MFA"
description: "Podľa CrowdStrike jeden útočník v októbri s pomocou LLM agenta napadol tri firmy cez Apereo CAS a odniesol kľúče TOTP aj podpisové kľúče."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Súprava nástrojov na otváranie zámkov"
coverCredit: "Foto: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-správy, bezpečnosť, ai]
date: 2026-12-08 07:31
---

Jediný útočník s pomocou AI agenta prenikol v októbri za päť dní na servery jednotného prihlasovania (SSO) troch firiem a ukradol približne 9 000 tajomstiev viacfaktorovej autentifikácie spolu s kľúčmi, ktoré podpisujú prihlásenia používateľov. Informovala o tom spoločnosť CrowdStrike v pondelok 7. decembra. Útoky smerovali na Apereo CAS, open-source autentifikačný server, a prebiehali od 4. do 9. októbra 2026.

Obeťami boli americká logistická firma, nadnárodná poisťovňa a americká poisťovňa. Tím Counter Adversary Operations spoločnosti CrowdStrike opísal akciu ako „agentický útok riadený človekom“ a zhrnul ju slovami: „Tri prieniky. Päť dní. Každý rýchlejší a technicky zložitejší než ten predchádzajúci.“

## Ako sa útočník dostal dnu

Samotné prvé zneužitie CrowdStrike priamo nezachytil, stopy však ukazujú na chybu typu Spring Expression Language (SpEL) injection v Apereo CAS. Podľa webu The Hacker News umožňuje spustiť príkazy bez prihlásenia, ak útočník pošle upravenú hlavičku témy na verejný prihlasovací endpoint. CrowdStrike zachytil, ako útočník cez tú istú chybu opäť prenikol do jednej inštancie CAS.

Chyba bola opravená v septembri 2026 a nemá identifikátor CVE. Podľa Rescany Apereo uvádza ako zasiahnutú vetvu CAS 7.3.x a opravená verzia 7.3.8.3 vyšla 8. septembra. Vývojári Apereo vtedy na blogu varovali, že problém sa neviaže na konkrétnu funkciu ani rozšírenie a zasiahnutý je každý, kto „jednoducho prevádzkuje CAS“.

Všetky príkazy útočníka podľa správy bežali ako podprocesy procesu Java CAS.

## Čo zmizlo

Najväčšie škody spôsobil druhý prienik v nadnárodnej poisťovni. Útočník stiahol z databázy Oracle používanej na MFA približne 9 000 kľúčov TOTP, ďalej súbory Kerberos keytab, podpisové kľúče SAML a podpisový materiál OAuth/JWT. CrowdStrike uvádza, že ide o všetko, čo treba na falšovanie autentifikačných tokenov a obchádzanie MFA vo všetkých systémoch napojených na CAS.

V logistickej firme útočník podľa Rescany vytiahol adresár LDAP, prepísal heslá štyroch účtov a vygeneroval SSO tikety pre šesť ďalších aplikácií. V americkej poisťovni, ktorá prevádzkovala trojuzlový klaster CAS s vyvažovaním záťaže, sa presunul do Active Directory, útokom Kerberoasting zasiahol šesť servisných účtov, získal heslo LAPS a ukradol súkromný kľúč wildcard TLS certifikátu.

Útočník tiež otvoril reverse shell, použil vlastnú sadu nástrojov v Jave na zber prihlasovacích údajov, pridal SSH kľúč s názvom „root@blackfyre“, vytvoril reverzný tunel a neskôr zahladzoval stopy. Pokus o eskaláciu oprávnení a únik z kontajnera cez CVE-2026-52910 zlyhal.

## Úloha umelej inteligencie

CrowdStrike so strednou mierou istoty hodnotí, že väčšinu príkazov vygeneroval vlastný alebo doladený model s kybernetickými schopnosťami. Prestávky v trvaní 8 až 21 minút medzi vlnami aktivity naznačujú, že agenta riadil človek. Pri treťom prieniku útočník asi za šesť minút spätne analyzoval proprietárnu šifrovaciu triedu, a to len s nástrojmi, ktoré už na serveri boli.

Výskumníci predpokladajú, že útočník používal rámec, ktorý sa učil z prieniku na prienik. Podľa zložitosti príkazov a absencie odmietnutí považujú za možné modely necenzurovanú verziu MiMo-V2.6-Flash alebo GLM-5.3 od Zhipu AI, použitie bežného veľkého modelu však nevylučujú.

„Útočník sa v reálnom čase prispôsoboval každému prostrediu a pracoval rýchlosťou stroja,“ napísal CrowdStrike. Podľa firmy sa bariéra znalostí potrebných pre tento typ útoku v podstate zrútila.

Akciu nespájajú so žiadnou známou skupinou. Niektoré jazykové stopy naznačujú turecky hovoriaceho útočníka, no podľa The Hacker News aktivita prebiehala mimo tureckého pracovného času.

## Čo to znamená pre vašu firmu

Server SSO drží kľúče ku všetkým aplikáciám za ním. S ukradnutými kľúčmi TOTP a podpisovými kľúčmi môže útočník vyrábať platné prihlásenia a prejsť cez MFA bez toho, aby sa dotkol telefónov používateľov. Samotná aktualizácia teda prienik nevráti späť.

CrowdStrike a ďalší analytici odporúčajú:

- Aktualizovať Apereo CAS aspoň na verziu 7.3.8.3. Apereo 4. decembra vydal ďalšie opravy vo verziách 7.3.9 a 8.0.5 a vetva 7.3.x končí podporu 31. decembra 2026.
- Servery CAS dostupné z internetu, na ktorých bežala neopravená 7.3.x, považovať za potenciálne napadnuté a preveriť ich.
- Obmedziť odchádzajúcu komunikáciu serverov CAS a nastaviť upozornenia na neočakávané podprocesy procesu Java CAS.
- Odstrániť JShell a Python zo serverov CAS, kde nie sú potrebné.
- Pri podozrení vymeniť podpisové kľúče, súbory keytab a uložené prihlasovacie údaje a znovu zaregistrovať používateľov pre TOTP.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/ai-assisted-hacker-breaches-apereo-cas.html), [CrowdStrike](https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/), [Rescana](https://rescana.com/post/apereo-cas-flaw-exploited-to-steal-sso-signing-keys-patch-and-rotate-now), [Cybersecurity News Report](https://cybersecuritynewsreport.com/2026-12-07-apereo-cas-ai-guided-intrusions-what-to-hunt-for.html)
