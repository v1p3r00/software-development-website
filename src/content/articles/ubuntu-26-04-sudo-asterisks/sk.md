---
title: "Ubuntu 26.04 zobrazuje pri hesle do sudo hviezdičky"
description: "Canonical upravil sudo-rs a končí 40-ročný zvyk tichého zadávania."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, distribúcie, bezpečnosť]
date: 2026-02-27 00:45
---

Ubuntu 26.04 LTS bude pri zadávaní hesla pre sudo zobrazovať hviezdičku za každý napísaný znak, čím sa rozchádza so starým unixovým zvykom nezobrazovať pri písaní nijakú odozvu. O zmene informoval OMG! Ubuntu 26. februára 2026. Canonical prevzal opravu z projektu sudo-rs, ktorá odozvu pri zadávaní hesla predvolene zapína.

## Čo sa zmenilo

Ubuntu nahradil klasické sudo nástrojom sudo-rs, jeho prepisom do jazyka Rust, už vo verzii 25.10. Toto vydanie však výzvu na heslo nechalo tichú. Vo verzii 26.04 sa pri zadávaní hesla pre sudo za každý znak vypíše hviezdička vďaka voľbe pwfeedback v súbore sudoers, ktorá je teraz predvolene zapnutá. Klasického balíka sudo, známeho ako sudo-ws, sa zmena netýka a funguje po starom.

## Prečo sudo desaťročia mlčalo

Úplné skrytie odozvy bolo bezpečnostné opatrenie. Kto sa pozerá používateľovi cez plece, nemá spočítať stlačenia klávesov a odhadnúť dĺžku hesla.

Tím sudo-rs považuje bezpečnostný prínos za zanedbateľný a tvrdí, že tichá výzva viac ľudí mätie, než im pomáha. Pre nových používateľov je sudo často prvým programom, ktorý pri písaní hesla neukazuje vôbec nič, a mnohí si myslia, že prestala fungovať klávesnica. OMG! Ubuntu upozornil aj na to, že pre väčšinu ľudí je heslo pre sudo rovnaké ako prihlasovacie heslo, ktoré sa na grafickej prihlasovacej obrazovke aj tak zobrazuje ako bodky pred každým, kto sa pozerá. Podľa webu tím Ubuntu s argumentmi sudo-rs súhlasí.

## Námietky

Nie každý zmenu privítal. Na Launchpade pribudlo hlásenie chyby, podľa ktorého hviezdičky porušujú bezpečnostnú prax staršiu, než je osoba, ktorá ho podala. Ubuntu ho označil stavom "Won't Fix", teda bez opravy. Ani projekt sudo-rs svoj postoj nezmenil a pripomenul, že na Linuxe len málo polí na heslo predvolene skrýva všetku odozvu.

## Ako to vypnúť

Kto uprednostňuje tichú výzvu, môže ju obnoviť. Príkazom sudo visudo treba otvoriť súbor sudoers a pridať riadok Defaults !pwfeedback. Po uložení sudo pri písaní hesla opäť nič nezobrazuje.

## Kedy príde

Zmena je súčasťou Ubuntu 26.04 LTS s kódovým názvom Resolute Raccoon, ktoré vyjde 23. apríla 2026. Keďže ide o vydanie s dlhodobou podporou, nové správanie sa v nasledujúcich rokoch dostane na množstvo serverov a desktopov, a preto táto drobná zmena vzbudila nezvyčajnú pozornosť.
Písali o tom aj: [Launchpad, hlásenie 2142721](https://bugs.launchpad.net/ubuntu/+source/rust-sudo-rs/+bug/2142721)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/ubuntu-26-04-sudo-password-asterisks), 26. februára 2026
