---
title: "Útočníci mieria na poštové servery mailcow cez chybu v SOGo, opravuje ju verzia 2026-12b"
description: "Chyba vo webmaile môže bez hesla sprístupniť všetky schránky na serveri. Opravu obsahuje iba mailcow 2026-12b, ktorý vyšiel 28. decembra."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Tenký notebook s pracovnou plochou Linux Mint"
coverCredit: "Foto: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-správy, security, email]
date: 2026-12-30 07:13
image: /articles/mailcow-sogo-flaw-attacks/share-sk.jpg
---

Vývojári balíka mailcow, bezplatného riešenia na prevádzku vlastného poštového servera, varujú pred útokmi na jeho súčasť SOGo. Tá zabezpečuje webmail a kalendár. Opravená verzia mailcow 2026-12b vyšla 28. decembra 2026. Útočník sa cez chybu môže bez hesla dostať do všetkých schránok na serveri.

SOGo je v mailcow predvolene zapnuté, takže varovanie sa týka takmer každého, kto ho prevádzkuje a ešte neaktualizoval.

## Čo chyba umožňuje

Cudzí človek môže čítať súbory v kontajneri SOGo, teda v oddelenej časti systému, kde beží webmail. Je medzi nimi aj interné hlavné heslo k programu Dovecot, ktorý ukladá poštu. Kto ho má, môže sa prihlásiť ako ktorýkoľvek používateľ servera.

Číslo CVE chyba zatiaľ nemá. Projekt neuvádza, ako nahlásené útoky vyzerali, koľko serverov zasiahli ani či niekto čítal poštu. Neposkytol ani zoznam stôp, ktoré by sa dali hľadať v záznamoch.

Hlásenie aj pravidlá na dočasnú ochranu prišli od účtu s prezývkou TeamAggroDEV.

## Číslo verzie nepomôže

Zraniteľné aj opravené zostavenie obsahuje SOGo 5.12.14, takže z verzie SOGo nič nezistíte. Rozdiel je v obrazoch kontajnerov:

- sogo-mailcow: 5.12.14-1 je zraniteľný, 5.12.14-2 opravený
- dovecot-mailcow: 2.3.21.1-7 je nový, 2.3.21.1-6 starý

Vydania 2026-12 zo 16. decembra a 2026-12a zo 17. decembra opravu nemajú. Varovanie platí aj pre staršie inštalácie.

## Ako chybu opraviť

- V priečinku `mailcow-dockerized` spustite `./update.sh`, čím získate 2026-12b.
- Ak ste v súbore `mailcow.conf` ručne nastavili `DOVECOT_MASTER_PASS`, po aktualizácii ho zmeňte a použite príkazom `docker compose up -d`. Ak ste ho nikdy nenastavovali, nemusíte robiť nič, pretože mailcow vytvára nové interné heslo pri každom reštarte Dovecotu.
- Ak teraz aktualizovať nemôžete, vypnite SOGo riadkom `SKIP_SOGO=y` v `mailcow.conf` a spustite `docker compose up -d`. Kým ho znova nezapnete, nepôjde webmail ani synchronizácia kalendárov, kontaktov a ActiveSync. Projekt ponúka ako iné dočasné riešenie aj tri pravidlá pre nginx.

Po aktualizácii systém prijme interné heslo iba zo samotného servera a z kontajnera SOGo, takže zlodejovi by poslúžilo menej.

## SOGo mimo mailcow oficiálnu opravu nemá

The Hacker News upozorňuje, že opravy v SOPE, teda v základe, na ktorom SOGo stojí, boli na GitHube verejné už od 9. decembra. Do mailcow sa dostali o 19 dní neskôr. Firma Alinto, ktorá SOGo spravuje, s nimi zatiaľ novú verziu nevydala. Jej posledné vydanie je 5.12.14 z 24. novembra. Správcovia, ktorí používajú SOGo bez mailcow, preto nemajú opravenú oficiálnu verziu, ktorú by nainštalovali.

## Čo to znamená pre vašu firmu

Schránka je kľúčom k väčšine ostatných účtov, lebo do nej chodia odkazy na obnovu hesla. Ak vaša firma alebo váš dodávateľ IT prevádzkuje mailcow, ešte dnes sa opýtajte, ktoré vydanie tam beží. Jediná správna odpoveď je 2026-12b alebo novšie.

Ak bol server pred aktualizáciou prístupný z internetu, zmeňte heslá najdôležitejších schránok a skontrolujte pravidlá preposielania. Pozrite si aj posledné prihlásenia do banky, k registrátorovi domén a na sociálne siete. Ak používate SOGo inde, zvážte, či ho do vydania opravy nesprístupniť iba cez VPN.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/mailcow-warns-of-attacks-targeting-sogo.html)
