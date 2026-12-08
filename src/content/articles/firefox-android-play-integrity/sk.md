---
title: "Firefox pre Android pridáva kontrolu Play Integrity, čo zasahuje vlastné ROM"
description: "Mozilla token používa na obmedzenie serverových AI funkcií."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, open source, mobil]
date: 2026-06-10 00:15
---

Mozilla pridala do Firefoxu pre Android podporu rozhrania Google Play Integrity API, čo môže obmedziť niektoré funkcie pre ľudí s vlastnými ROM alebo rootnutými telefónmi. OMG! Ubuntu 9. júna 2026 informoval, že kontrola slúži na riadenie prístupu k serverovým AI nástrojom Firefoxu, napríklad k Smart Window.

## Čo sa zmenilo

Podľa uzavretého hlásenia v systéme chýb Mozilly pribudla do kódu Firefoxu pre Android knižnica `lib-integrity-googleplay`. Tá si od Googlu vyžiada token Play Integrity, ktorý Firefox pošle na server MLPA (Machine Learning Proxy) od Mozilly.

Token slúži ako brána k AI funkciám bežiacim na serveroch. Podľa OMG! Ubuntu je cieľom obmedzenie záťaže: infraštruktúru Mozilly majú využívať len nezmenené kópie Firefoxu nainštalované z Google Play na zariadeniach certifikovaných Googlom. Podľa dokumentácie Googlu môžu vývojári rozhranie použiť na overenie, že akcie a požiadavky používateľov prichádzajú z nezmenenej aplikácie.

Samotný Smart Window stojí na AI modeloch tretích strán. Požiadavky idú cez server Mozilly, ktorý ich preposiela, takže každá požiadavka Mozillu stojí peniaze, čo vysvetľuje záujem blokovať zneužívanie.

## Koho sa to týka

Zmena nebráni inštalácii ani používaniu Firefoxu na necertifikovaných alebo rootnutých zariadeniach. OMG! Ubuntu zdôrazňuje, že neznamená, že Firefox sa na nich už nedá nainštalovať či spustiť. Používatelia takých zariadení však možno nebudú môcť využívať všetky AI funkcie.

Play Integrity je známe tým, že používateľom vlastných ROM blokuje bankové aplikácie. Projekty ako GrapheneOS a LineageOS, ktoré stoja na otvorenom kóde Androidu a neobsahujú služby Google Play, vyjadrili nad zmenou obavy.

## Kritika

Podľa OMG! Ubuntu krok vyvolal v komunite slobodného a otvoreného softvéru prekvapenie. Mnohí používajú Firefox na Androide práve preto, že je otvorenou alternatívou k Chromu zameranou na súkromie, a viazanie funkcií na certifikáciu Googlu sa s týmto obrazom ťažko zlučuje. Zmena prichádza po roku, v ktorom nové vedenie Mozilly ohlásilo smerovanie celého projektu k AI a pridalo do prehliadača viac sponzorovaného obsahu a obchodných integrácií.

Existujú aj iné rozhrania na overenie zariadenia, no podľa OMG! Ubuntu sú rovnako reštriktívne. V samostatnom hlásení Mozilla predtým uviedla, že je otvorená skúmaniu alternatív.

Pôvodná zmena je zdokumentovaná v [systéme chýb Mozilly](https://bugzilla.mozilla.org/show_bug.cgi?id=2015109).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/06/mozilla-firefox-android-google-play-integrity), 9. júna 2026
