---
title: "Vyšiel GNOME 50 s predvolene zapnutým VRR a zlomkovým škálovaním"
description: "Pridáva aj širšiu rodičovskú kontrolu a GPU akcelerovanú vzdialenú plochu."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, linux, GNOME]
date: 2026-03-18 18:45
---

Vyšiel GNOME 50 s kódovým názvom „Tokyo". OMG! Ubuntu o vydaní informoval 18. marca 2026. Nová verzia predvolene zapína premenlivú obnovovaciu frekvenciu a zlomkové škálovanie, rozširuje rodičovskú kontrolu a prináša relácie vzdialenej plochy akcelerované cez GPU. Je to aj prvé vydanie GNOME bez relácie X11.

## Pomenovaný podľa GNOME Asia

Kódový názov pochádza z Tokia, kde sa konal GNOME Asia Summit 2025. GNOME pomenúva každé veľké vydanie podľa miesta komunitného podujatia.

## Len Wayland

GNOME 50 úplne odstraňuje reláciu X11. Do GNOME sa už nedá prihlásiť pod X.org, ani keď ho používateľ nainštaluje ručne. Aplikácie napísané pre X11 naďalej fungujú cez XWayland, ktorý je súčasťou. Relácia X11 bola predvolene vypnutá už v GNOME 49, takže toto vydanie uzatvára dlhý prechod.

## Displej a vzdialená plocha

Premenlivá obnovovacia frekvencia, ktorá prispôsobuje frekvenciu displeja snímkovej frekvencii hier a videa, je teraz predvolene zapnutá. Rovnako zlomkové škálovanie, ktoré na displejoch s vysokým rozlíšením umožňuje zvoliť napríklad 125 alebo 150 percent, nielen celé kroky. Vzdialená plocha teraz podporuje relácie akcelerované cez GPU, čo by malo spríjemniť prácu na diaľku.

## Rodičovská kontrola a prístupnosť

Rodičovská kontrola pridáva denné limity času pred obrazovkou a večierku, ktorá v nastavený čas uzamkne reláciu. V oblasti prístupnosti nové nastavenie Obmedzenie pohybu znižuje množstvo animácií a čítačku obrazovky Orca prepracovali.

## Aplikácie

- Prehliadač dokumentov, teraz s názvom Papers, dostáva nástroje na písanie perom a voľný text
- Súbory, správca súborov predtým známy ako Nautilus, rýchlejšie vytvára náhľady
- Kalendár zobrazuje účastníkov udalostí
- na hornej lište pribudol indikátor profilu napájania

GNOME 50 prichádza s GTK 4.22.

## Kde sa objaví

GNOME 50 je prostredím Ubuntu 26.04 LTS, ktoré vyjde v apríli 2026, takže mnohí používatelia Ubuntu ho budú používať roky. GNOME 50 používa aj Fedora 44, v tom čase v bete. Distribúcie s priebežným vydávaním, napríklad Arch Linux, ho môžu začať balíkovať hneď.

## Prečo je to dôležité

Odchod od X11 je najvýznamnejšou zmenou tohto vydania. Väčšina používateľov si ho nevšimne, pretože Wayland je predvolený už dlho a XWayland udržiava staré aplikácie v chode. Kto sa spolieha na nástroje fungujúce len pod X11, napríklad niektoré programy na zdieľanie obrazovky alebo automatizáciu, mal by ich pred aktualizáciou overiť, najmä pri prechode na vydanie s dlhodobou podporou, ako je Ubuntu 26.04.
Písali o tom aj: [Poznámky k vydaniu GNOME](https://release.gnome.org/50/)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/03/gnome-50-released), 18. marca 2026
