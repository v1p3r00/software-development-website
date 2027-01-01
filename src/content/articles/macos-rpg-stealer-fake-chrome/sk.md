---
title: "RPG Stealer sa na Macoch vydáva za aktualizáciu Chromu a zneužíva prihlásené účty"
description: "Jamf opísal škodlivý program pre Mac, ktorý kradne heslá, kryptopeňaženky a vývojárske kľúče. Spúšťa ho príkaz vložený do Terminálu. Poradíme, ako sa brániť."
cover: "/images/library/lib-hw-mac-mini/cover.webp"
coverAlt: "Stolový počítač Apple Mac mini"
coverCredit: "Foto: Seasider53 / Wikimedia Commons, CC BY 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Mac_mini_2024_(cropped).jpg"
tags: [it-správy, security]
date: 2027-01-01 07:01
image: /articles/macos-rpg-stealer-fake-chrome/share-sk.jpg
---

Bezpečnostná firma Jamf opísala nový škodlivý program pre počítače Mac, ktorý sa vydáva za aktualizáciu prehliadača Google Chrome. RPG Stealer zbiera heslá, súbory cookie, kryptopeňaženky a vývojárske kľúče a útočníkovi umožňuje ovládať počítač na diaľku. Jamf Threat Labs zverejnil analýzu 29. decembra 2026 a informoval o nej aj portál The Hacker News.

Program sa do počítača nedostáva cez chybu v macOS ani v Chrome. Obeť ho po presviedčaní spustí sama.

## Stačí jeden vložený príkaz

Metóda sa volá ClickFix. Stránka alebo správa vyzve používateľa, aby skopíroval príkaz a vložil ho do Terminálu, napríklad na vyriešenie údajného problému. Príkaz potichu stiahne škodlivý program a spustí ho.

Takto stiahnutý súbor nedostane značku karantény, ktorú k stiahnutým súborom pridáva prehliadač. Gatekeeper, teda funkcia macOS na kontrolu stiahnutých programov, ho preto vôbec nepreverí.

Program bol navyše podpísaný platným vývojárskym identifikátorom Apple vydaným na meno firmy. Jamf ho nahlásil a Apple certifikát zrušil. Certifikát platil od 7. decembra a prvá vzorka sa o 11 dní neskôr objavila v službe VirusTotal, ktorá kontroluje podozrivé súbory.

## O zvyšok požiadajú falošné okná

Po spustení program zobrazuje viacero presvedčivých okien:

- Jedno tvrdí, že Google Chrome potrebuje bezpečnostnú aktualizáciu. V macOS 27 a novšom posiela používateľa do nastavenia úplného prístupu k disku.
- Falošné systémové okno žiada heslo k Macu a overí, či je správne.
- Napodobeniny aplikácií Ledger Live a Trezor Suite žiadajú 24-slovnú frázu na obnovu kryptopeňaženky.

## Čo kradne

Cieľom sú podľa Jamfu heslá a cookies z prehliadačov, Kľúčenka v macOS, správcovia hesiel, Poznámky Apple a komunikačné aplikácie ako Telegram, Signal, WhatsApp a Slack. Program hľadá aj kľúče SSH, prihlásenia do cloudu, prístupové tokeny AI nástrojov na programovanie a súbory so záložnými kódmi dvojfaktorového overenia.

Útočník môže otvoriť skrytý prehliadač s kópiou profilu obete. Weby potom vidia už prihlásenú reláciu, takže heslo ani druhý faktor nemusia znova vyžadovať.

Druhý program, zamaskovaný ako systémová služba, po každom zastavení škodlivý kód znova spustí. Jamf páchateľa nemenuje. Ovládací panel je v ruštine, správa ho však nespája so žiadnou známou skupinou.

## Čo to znamená pre vašu firmu

Jediný napadnutý Mac môže ohroziť firemné cloudové účty, zdrojový kód aj správy zákazníkov. Riziko znížia tieto kroky:

- **Nikdy nevkladajte do Terminálu príkazy z webu alebo zo správ.** Povedzte to celému tímu, aj ľuďom, ktorí neprogramujú.
- **Chrome aktualizujte iba v Chrome.** Otvorte ponuku, potom Pomocníka a položku Google Chrome. Aktualizácia nikdy nepotrebuje úplný prístup k disku.
- **Frázu na obnovu nepíšte do počítača.** Pravá hardvérová peňaženka vás nežiada, aby ste ju zadali v Macu.
- **Záložné kódy neukladajte ako obyčajné súbory** do priečinkov Dokumenty alebo Stiahnuté.

Pri podozrení na nákazu odpojte Mac od siete a požiadajte o pomoc odborníka. Heslá zmeňte z iného, čistého zariadenia a odhláste všetky aktívne relácie, pretože nové heslo nemusí ukradnutú reláciu ukončiť. Vymeňte kľúče SSH a cloudové tokeny, skontrolujte záznamy o prístupoch a prostriedky z dotknutých peňaženiek presuňte do novej.

Zdroj: [Jamf Threat Labs](https://www.jamf.com/blog/rpg-stealer-signed-macos-stealer/), [The Hacker News](https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html)
