---
title: "Tvorca Basecampu a HEY omylom zverejnil interný kľúč, unikli údaje o 76 000 účtoch"
description: "Kľúč spoločnosti 37signals bol vo verejnom kóde vyše roka. Niekto cezeň 30. decembra čítal mená, e-maily a fakturačné údaje. Heslá neunikli."
cover: "/images/library/lib-security-locks/cover.webp"
coverAlt: "Súprava nástrojov na otváranie zámkov"
coverCredit: "Foto: Lukkojaska / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Rake_Lock_Picks.png"
tags: [it-správy, security, data-breach]
date: 2026-12-31 07:46
image: /articles/basecamp-hey-data-breach/share-sk.jpg
---

Spoločnosť 37signals, ktorá vyvíja nástroj na riadenie projektov Basecamp a e-mailovú službu HEY, oznámila 30. decembra 2026, že niekto čítal údaje o približne 76 000 zákazníckych účtoch. Použil na to jej vlastný interný kľúč, ktorý firma omylom zverejnila vo verejnom kóde. Únik sa týka Basecampu, HEY, Fizzy a starších produktov spoločnosti.

„Bola to naša chyba a je nám to naozaj ľúto,“ píše firma vo svojom oznámení.

## Aké údaje unikli

Pri každom dotknutom účte ide o meno a e-mailovú adresu majiteľa, názov účtu, predplatený balík a dátum založenia. Pri časti účtov je údajov viac:

- fakturačná adresa, dátum obnovenia, dátumy a sumy faktúr
- značka platobnej karty, posledné štyri číslice a dátum platnosti
- ďalšia e-mailová adresa na faktúry a vlastné poznámky na nich
- čas posledného použitia účtu a obsadené úložisko
- krátka interná poznámka tímu o účte

Podľa 37signals sa nikto nedostal k heslám, k celým číslam kariet ani k obsahu, ktorý zákazníci v produktoch ukladajú. Uniknuté údaje o karte nestačia na to, aby z nej niekto strhol peniaze. Zmeny v účtoch zákazníkov firma nenašla.

## Kľúč bol verejný vyše roka

Kľúč bol voľne viditeľný viac ako rok. Spoločnosť ho vypla 30. decembra, teda v deň, keď k prístupu došlo.

Záznamy o prevádzke siahajú len asi mesiac dozadu. Pred 30. decembrom v nich nie je žiadne použitie kľúča zvonka. Staršie obdobie sa už overiť nedá, a preto 37signals skorší prístup nevylučuje. Približne o jednom roku tak nie sú žiadne informácie.

Firma medzitým kľúč vymenila a obmedzila, odkiaľ sa dajú používať kľúče k fakturačnému systému. Informuje aj úrady na ochranu osobných údajov.

## Koho budú kontaktovať

Majiteľom dotknutých účtov posiela 37signals e-mail. V predmete je po anglicky približne toto: „Údaje o vašom účte Basecamp boli odhalené“. Niektorým bývalým používateľom HEY správa nepríde, pretože ich stará adresa je už zrušená. Na svoje údaje sa môžu opýtať na adrese privacy@37signals.com.

V účtoch netreba nič meniť. Spoločnosť však varuje pred falošnými e-mailmi a zdôrazňuje, že heslo ani číslo karty nikdy nepýta e-mailom.

## Čo to znamená pre vašu firmu

Ak vaša firma používa Basecamp alebo HEY, počítajte s dôveryhodne pôsobiacimi podvodnými správami. Kto pozná váš balík, sumu poslednej faktúry a posledné štyri číslice karty, dokáže napísať presvedčivú výzvu na platbu. Upozornite kolegov, ktorí majú na starosti faktúry, a službu otvárajte zadaním adresy, nie cez odkaz v e-maile.

Rovnakú chybu môže urobiť každý tím, ktorý píše softvér:

- **Hľadajte kľúče vo svojom kóde.** Prejdite verejné aj súkromné repozitáre vrátane histórie nástrojom na hľadanie tajných údajov.
- **Uniknutý kľúč hneď vymeňte.** Zmazať ho z kódu je málo, lebo niekto už môže mať kópiu.
- **Obmedzte práva kľúčov.** Kľúč má mať prístup len k potrebným údajom a len zo známych serverov.
- **Uchovávajte záznamy dlhšie.** Mesačná história tu na hlavnú otázku neodpovedala.

Zdroj: [37signals](https://37signals.com/notice/2026-12-30), [9to5Mac](https://9to5mac.com/2026/12/30/basecamp-and-hey-maker-discloses-data-breach-affecting-76000-accounts/)
