---
title: "Chyba v AirDrope: iPhone prijal súbor od útočníka v okolí bez ťuknutia, opravuje ju iOS 27.3.1"
description: "Podľa firmy Calif sa útočník mohol cez chybu v certifikátoch vydávať za majiteľa telefónu. Apple ju opravil 21. decembra. Aktualizujte všetky zariadenia."
cover: "/images/library/lib-network-router-2/cover.webp"
coverAlt: "Vnútorné súčiastky bezdrôtového routera"
coverCredit: "Foto: Mk2010 / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wireless_router,_internal_components_(LevelOne_WBR-6002).jpg"
tags: [it-správy, security, apple]
date: 2026-12-26 07:46
image: /articles/airdrop-zero-click-pdf-iphone/share-sk.jpg
---

Chyba v kontrole digitálnych certifikátov umožnila útočníkovi v blízkosti vydávať sa v AirDrope za majiteľa iPhonu. Oznámila to 24. decembra bezpečnostná firma Calif. Telefón potom prijal súbor sám, bez jediného ťuknutia majiteľa. Apple chybu opravil 21. decembra v systéme iOS 27.3.1.

Chyba má označenie CVE-2026-114015. Bezpečnostné poznámky Applu spomínajú len riziko odpočúvania sieťovej komunikácie. AirDrop sa v nich podľa The Hacker News neuvádza.

## Ako to v hrubých rysoch fungovalo

AirDrop si nepýta súhlas, keď posielate súbor medzi dvoma zariadeniami prihlásenými do rovnakého účtu Apple. Útok využil práve to. Pre chybu v certifikátoch telefón veril, že odosielateľom je jedno z vlastných zariadení majiteľa.

Calif, kde výskum viedol Stefan Esser, skúšal iPhone 18 Pro so systémom iOS 27.3 a iPhone 15 Pro s iOS 27.2.1. Útok nezastavilo ani nastavenie, pri ktorom AirDrop prijíma súbory len od kontaktov.

Chyba je vo verzii šifrovacej knižnice BoringSSL, ktorú si upravil Apple. Pôvodná knižnica podľa jej správcov zasiahnutá nie je. Objav chyby v certifikátoch pripisuje Calif firmám Substrate, OpenAI a Anthropic a Katherine Joan Leaver. Útok cez AirDrop uvádza ako vlastnú prácu.

## Čo nie je dokázané

Calif tvrdí, že sa dostal ešte ďalej. Pomocou troch ďalších chýb, z ktorých prvá je v prehliadači PDF, vraj úplne ovládol testovací telefón. Tieto kroky nezverejnil a podrobnosti sľubuje neskôr. Úplné ovládnutie telefónu nikto nezávislý nepotvrdil.

O útokoch na skutočných používateľov nie sú správy. Skóre závažnosti 8,1 z 10 sa týka len chyby v certifikátoch, nie útoku cez AirDrop, ktorý na nej stojí.

## Aktualizácia nerieši všetko

Podľa výskumníkov zostávajú dva problémy:

- Ak útočník už ovládol jedno zariadenie s vaším účtom Apple, môže skopírovať jeho kľúč pre AirDrop. S týmto kľúčom telefón prijal súbor automaticky aj v systéme iOS 27.3.1.
- Iná chyba podľa Essera umožňuje doručenie bez ťuknutia aj v iOS 27.3.1. Apple o nej vie, podrobnosti zverejnené nie sú.

Apple sa k zisteniam o AirDrope do vydania článku The Hacker News 25. decembra verejne nevyjadril.

Pri testoch pomohol Režim blokovania, prísne ochranné nastavenie Applu. Telefón vtedy zobrazil bežnú žiadosť a súbor sám neprijal. Falošný odosielateľ však stále vyzeral dôveryhodne.

## Čo to znamená pre vás

Otvorte Nastavenia, Všeobecné, Aktualizácia softvéru a nainštalujte iOS 27.3.1 alebo novší. Urobte to na každom zariadení, ktoré používa váš účet Apple, pretože jedno zastarané zariadenie môže ohroziť aj ostatné. Staršie iPhony, napríklad XS a XR, dostávajú opravu v iOS 18.7.13. Aktualizácie sú aj pre iPady, Macy a Apple Watch.

Ak sa zariadenie už aktualizovať nedá, vypnite na ňom prijímanie cez AirDrop. Odmietnite každú nečakanú žiadosť, aj keď je pri nej známe meno.

Firmy by mali overiť, či sa aktualizácia na pracovné iPhony naozaj nainštalovala. Ľudia s vyšším rizikom cieleného útoku, napríklad novinári a manažéri, si môžu zapnúť aj Režim blokovania.

Zdroje: [Calif](https://calif.io/research/airdrop), [The Hacker News](https://thehackernews.com/2026/12/researchers-exploit-ios-certificate.html)
