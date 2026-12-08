---
title: "Push Security blokuje škodlivé kopírovanie a vkladanie v prehliadači"
description: "Funkcia mieri na útoky typu ClickFix."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Bezpečnostná kamera na stĺpe"
coverCredit: "Foto: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-správy, bezpečnosť, phishing, prehliadače]
date: 2025-12-18 11:15
---

Push Security spustila funkciu, ktorá v prehliadači rozpoznáva a blokuje škodlivé kopírovanie a vkladanie, zameranú na útoky typu ClickFix. Help Net Security o tom informoval 18. decembra 2025.

## Čo je ClickFix

Útoky ClickFix, známe aj ako falošné CAPTCHA, nalákajú obeť, aby z falošnej webovej úlohy, napríklad CAPTCHA alebo hlásenia o chybe stránky, skopírovala škodlivý kód a spustila ho na svojom počítači. Podobne fungujú aj varianty ako FileFix. Po spustení kódu môžu útočníci nasadiť malvér, ukradnúť prihlasovacie údaje a cookies relácií a často nasadia aj ransomvér.

Podľa správ citovaných v oznámení útoky ClickFix medziročne vzrástli o 400 % a iná štúdia zaznamenala nárast o 517 % za šesť mesiacov. Skupina Interlock, ktorá šíri ransomvér, metódu často používa pri útokoch na finančné služby, zdravotníctvo, obchod a samosprávy.

## Ako rozpoznávanie funguje

Push sleduje v prehliadači udalosti kopírovania a rozlišuje legitímny kód, napríklad z GitHubu, od škodlivých skriptov. Pri škodlivom skripte kopírovanie zablokuje, takže sa nedostane do príkazového riadka. Podľa firmy je falošných poplachov málo a bežná práca nie je narušená.

## ConsentFix

Push oznámil aj ConsentFix, techniku podobnú ClickFixu, ktorú jeho výskumný tím našiel o týždeň skôr. Preberá účty cez kopírovanie a vkladanie a ak je používateľ už prihlásený, nepotrebuje heslo ani viacfaktorové overenie, takže obíde aj passkeys.

Podľa vedenia produktu v Push Security (Jacques Louw) je ClickFix dnes jedným z najúčinnejších nástrojov útočníkov a nová funkcia ich zastaví tam, kde začínajú: v prehliadači.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2025/12/18/push-security-malicious-copy-and-paste-detection/), 18. decembra 2025
