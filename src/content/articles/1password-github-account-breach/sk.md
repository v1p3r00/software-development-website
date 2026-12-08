---
title: "1Password napadli cez unesený účet zamestnanca na GitHube"
description: "Útočník skopíroval mená a e-maily časti zákazníkov a súkromný zdrojový kód."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, únik dát]
date: 2026-11-26 10:45
---

Výrobca správcu hesiel 1Password oznámil bezpečnostný incident: útočník cez firemný účet zamestnanca na GitHube nahral škodlivý kód do backendových služieb a stiahol záznamy o zákazníckych účtoch. Podľa firmy trezory s heslami zasiahnuté neboli. O oznámení informoval web Help Net Security 26. novembra 2026 v článku s podpisom Sinisa Markovic.

## Čo sa stalo

Podľa 1Password útočník získal prístup k účtu zamestnanca na GitHube, dostal sa k zdrojovému kódu firmy a nahral škodlivý kód do backendových služieb. Ten stiahol administratívne údaje o zákazníkoch. Firma uvádza, že vyšetrovanie začala 19. novembra 2026. Oznámenie neuvádza, ako bol účet kompromitovaný.

## Čo uniklo

Pri časti používateľov útočník získal záznamy účtov s menom, e-mailovou adresou, identifikátormi účtu a používateľa, dátumom vytvorenia účtu a časom posledného prihlásenia. 1Password neuviedol, koľkých ľudí sa to týka. K útočníkovi sa dostali aj verejné kľúče a parametre prihlasovacieho protokolu SRP. Podľa firmy sú kľúče verejné už zo svojej podstaty a parametre SRP sa na prístup k účtu použiť nedajú. Pri menšej skupine unikli aj tokeny z pozvánok, e-mailov na zriadenie účtu a obnovenie. Fungujú len spolu s prihlásením SSO alebo šesťmiestnym kódom. Útočník získal aj zdrojový kód zo súkromných repozitárov, ktorý podľa 1Password neobsahuje tajomstvá používateľov.

Kľúčové je vyhlásenie o trezoroch: podľa firmy útočník v žiadnom momente nemal prístup k obsahu zákazníckych trezorov. Nedostal sa ani ku kľúčom trezorov a kľúčom na obnovenie účtov.

## Reakcia

1Password zablokoval kompromitovaný účet, zrušil ukradnutý token a odstránil prístup útočníka. Vymenil alebo zrušil prihlasovacie údaje, ktoré mohli uniknúť, vrátane tajomstiev v zostavovacom procese CI/CD. Kódy na obnovenie predĺžil zo šiestich číslic na desať alfanumerických znakov. Firma kontaktovala dotknutých používateľov, sprísnila kontroly na GitHube, v CI/CD a na zariadeniach zamestnancov a najala externých expertov na overenie nápravy. Podľa nej nie sú známky prevzatia účtov pomocou uniknutých tokenov.

## Čo majú robiť používatelia

Podľa 1Password netreba na účtoch nič meniť. Keďže unikli mená a e-mailové adresy, oplatí sa dávať pozor na nečakané e-maily, SMS a hovory, ktoré sa tvária, že sú od 1Password, najmä ak sa týkajú pozvánok alebo obnovenia účtu. Incident ukazuje, že vývojárske účty a zostavovacie procesy sú dnes hlavným cieľom, aj v bezpečnostných firmách.

Písali o tom aj [1Password](https://1password.com/blog/update-on-nov-2026-security-incident).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/11/26/1password-breach-github-customer-records/), 26. novembra 2026
