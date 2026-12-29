---
title: "OpenSSH 10.7 prechádza pri nových kľúčoch na P-384 a opravuje desiatky bezpečnostných chýb"
description: "Vydanie z 28. decembra uprednostňuje postkvantové podpisy, sprísňuje pravidlá a ohlasuje koniec kompresie. Pred nasadením ho otestujte."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, open-source, security, linux]
date: 2026-12-29 07:40
image: /articles/openssh-10-7-released/share-sk.jpg
---

Projekt OpenSSH vydal 28. decembra 2026 verziu 10.7. Podľa poznámok k vydaniu obsahuje viac zmien než všetky verzie z roku 2025 dokopy. Patrí medzi ne desiatky bezpečnostných opráv a desiatky zmien, ktoré môžu narušiť existujúce nastavenia.

OpenSSH používa väčšina správcov na prihlásenie k vzdialeným serverom a na kopírovanie súborov medzi nimi. Je súčasťou takmer každého Linuxu a beží aj na macOS a Windows.

## Prečo toľko opráv naraz

Vývojári píšu, že dostali veľké množstvo hlásení o bezpečnostných chybách a mnohé z nich našli modely AI. Takéto hlásenia vítajú, ak ich skontroloval človek a pridal test alebo opravu. Tie isté chyby objavujú viacerí ľudia nezávisle od seba, preto bude tím zatiaľ vydávať verzie častejšie.

Veľa hlásení sa pripisuje spoločnosti Anthropic, ktorá vyvíja model AI Claude. Medzi ďalšími menami sú Christopher Liebchen, Mohammed Alquraini z HUMAIN a Graziano Stefani z Nokie.

## Najvážnejšie opravy

- **Nepriateľský server mohol zaútočiť na klienta.** Išlo o chybu pamäte zneužiteľnú na diaľku, ale len pri zdieľaní spojenia v režime `-O proxy`, ktorý nie je predvolený.
- **Zámena lístka Kerberos.** Útočník medzi serverom a prihlasovacou službou Kerberos mohol lístok vymeniť. Potreboval na to aj platné prihlasovacie údaje.
- **Overovanie kľúčov cez DNS.** Pri určitom nastavení mohol škodlivý DNS resolver vydávať falošný server za dôveryhodný.
- **Odvolané kľúče.** Zatvorilo sa niekoľko medzier, pri ktorých klient úplne nerešpektoval kľúče označené ako odvolané.

## Príprava na kvantové počítače

Projekt chce čo najrýchlejšie uľahčiť prechod na postkvantovú kryptografiu. Verzia 10.7 pridáva kombinovaný podpis ML-DSA-87 s ECDSA P-384 a takéto hybridné podpisy predvolene uprednostňuje.

V bežnej práci si všimnete zmenu v `ssh-keygen`. Ak nezadáte typ, vytvorí kľúč ECDSA na krivke P-384, kým doteraz vytváral ed25519. Overte si, či ho prijmú aj vaše staršie zariadenia a služby.

## Čo sa môže pokaziť

- Názvy počítačov a používateľov zadané v príkazovom riadku už nesmú obsahovať zástupné znaky ani špeciálne znaky shellu. V konfiguračných súboroch sú naďalej povolené.
- Hodnoty `%C` a `%j` sa počítajú inak, takže sockety zo staršej verzie nebudú sedieť.
- Ak zlyhá `KnownHostsCommand`, spojenie sa ukončí.
- Limit `RequiredRSASize` platí aj pre kľúče certifikačných autorít.
- `scp` ide najviac do hĺbky 64 priečinkov.

## Čo neskôr zmizne

Podpora kompresie sa bude odstraňovať postupne, lebo jej kryptografické problémy sú podľa vývojárov neopraviteľné. Ako prvé sa predvolene vypne na serveri. Prísnejšie sa budú vypínať aj staršie spôsoby výmeny kľúčov.

## Čo to znamená pre vašu firmu

Neinštalujte túto verziu na všetky servery naraz. Vyskúšajte ju na testovacom stroji a nechajte si pritom otvorené druhé spojenie alebo prístup cez konzolu, aby ste sa nevymkli. Skontrolujte zálohovacie skripty, automatické nasadzovanie a zariadenia ako routery, pretože tieto spojenia nikto nesleduje.

Väčšina firiem dostane opravy cez svoju linuxovú distribúciu, často pod starším číslom verzie. Čo všetko obsahujú, zistíte z jej bezpečnostných oznámení.

Zdroj: [Poznámky k vydaniu OpenSSH](https://www.openssh.org/releasenotes.html)
