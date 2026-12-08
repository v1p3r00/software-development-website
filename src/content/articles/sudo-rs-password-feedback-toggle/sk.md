---
title: "Ubuntu 26.04 umožňuje skryť hviezdičky hesla v sudo skratkou"
description: "sudo-rs predvolene zobrazuje odozvu, kombinácia kláves ju vypne."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, distribúcie, bezpečnosť]
date: 2026-04-02 19:15
---

Používatelia Ubuntu 26.04 LTS, ktorí radšej píšu heslo pre sudo bez akejkoľvek odozvy, môžu hviezdičky vypnúť jedným klávesom. Aktualizácia sudo-rs, prepisu sudo do jazyka Rust, ktorý Ubuntu dodáva ako predvolený, umožňuje počas zadávania hesla stlačiť Tab a skryť tak spätnú väzbu. Web OMG! Ubuntu o zmene informoval 2. apríla 2026, niekoľko týždňov pred finálnym vydaním 26.04.

## Predvolene hviezdičky

Ubuntu prešlo z klasického sudo na sudo-rs vo vydaní 25.10. Pre 26.04 LTS zašli vývojári ďalej a sudo-rs zobrazuje hviezdičku pri každom napísanom znaku. Podľa OMG! Ubuntu to znamená koniec takmer 40 rokov naučeného a mätúceho správania, pretože tradičné sudo počas písania nezobrazuje vôbec nič.

Ticho nebolo náhoda. Hviezdičky prezradia dĺžku hesla každému, kto sa pozerá cez plece alebo sleduje zdieľanú obrazovku. Časť používateľov na to upozornila pri ohlásení novej predvoľby a projekt sudo-rs vo svojom hlásení na GitHube diskutoval o núdzovom východe pre nich.

## Ako funguje Tab

Nová aktualizácia tento núdzový východ prináša. Stlačením Tab kedykoľvek počas zadávania hesla, na začiatku aj v polovici, sudo-rs prestane vypisovať hviezdičky a zobrazí správu `(no-echo)`. Oprava zabezpečuje, aby sa samotný Tab nepočítal ako znak hesla.

Aktualizácia bola nahraná do archívu Ubuntu 26.04 v týždni vydania článku a prichádza cez Aktualizátor softvéru alebo príkaz `apt`. Ubuntu 25.10 sa netýka, tam zostáva tiché správanie.

## Trvalé vypnutie hviezdičiek

Tab ovplyvní iba aktuálnu výzvu na heslo. Správcovia, ktorí chcú staré, úplne tiché správanie pri každej výzve, ho môžu stále obnoviť úpravou konfigurácie sudoers.

## Prečo na tom záleží

Drobná zmena ukazuje, aké citlivé sú dlhoročné predvolené nastavenia. Hviezdičky robia sudo prívetivejším pre začiatočníkov, ktorí si pri tichej výzve často myslia, že im prestala fungovať klávesnica. Skúsení používatelia a ľudia, ktorí prezentujú svoju obrazovku, dostávajú rýchly návrat k starému správaniu bez úprav konfiguračných súborov.

Súvisiaci odkaz: [hlásenie sudo-rs na GitHube](https://github.com/trifectatechfoundation/sudo-rs/issues/1487), kde sa o núdzovom východe diskutovalo.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/04/sudo-rs-password-feedback-toggle), 2. apríla 2026
