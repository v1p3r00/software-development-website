---
title: "Britský daňový úrad dostal napomenutie: cez neopravenú chybu z roku 2017 unikli údaje 8,5 milióna ľudí"
description: "HMRC o chybe vo WebLogicu vedel mesiace a riziko označil za prijateľné. Ľudí, ktorým ukradli mená a adresy, dodnes neinformoval."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Káble na zadnej strane servera"
coverCredit: "Foto: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-správy, security, data-breach]
date: 2026-12-23 07:45
image: /articles/hmrc-breach-8-5-million-reprimand/share-sk.jpg
---

Britský daňový úrad HMRC dostal napomenutie za únik z roku 2023, pri ktorom útočník skopíroval kontaktné záznamy 8,5 milióna ľudí. Rozhodnutie zverejnil v piatok 18. decembra britský úrad na ochranu údajov Information Commission, známy aj pod skratkou ICO. HMRC vedel o zraniteľnom serveri približne päť mesiacov pred prienikom a rozhodol sa ho neopraviť.

## Šesť rokov stará chyba

Útočník využil chybu CVE-2017-10271 v serverovom softvéri WebLogic od firmy Oracle. Oprava je dostupná od októbra 2017. Podľa webu The Record na ňu HMRC v marci 2023 upozornil niekto zvonka.

Vlastné pravidlá úradu z januára 2023 vyžadovali opravu vysoko rizikových chýb do 30 dní. Britský vládny štandard Cyber Essentials požaduje 14 dní. HMRC označil riziko za prijateľné, pretože sa chystal odísť z dátového centra, v ktorom server bežal. Presun sa mal skončiť do decembra 2023, termín sa však posunul.

HMRC argumentoval, že aktualizácia starého systému si vyžadovala náročné plánovanie a mohla narušiť služby pre verejnosť. Podľa regulátora riziko pre osobné údaje prevážilo nad nákladmi a úniku sa dalo predísť.

## Takmer dva mesiace v systéme

Útočník sa dostal dnu 1. septembra 2023, aktívny bol najmenej do 25. októbra a údaje sťahoval opakovane. HMRC si nič nevšimol. Podľa regulátora úrad pred útokom na dotknutom systéme nehľadal zraniteľnosti ani nerobil penetračné testy.

Varovanie prišlo zvonka. Britské národné centrum kybernetickej bezpečnosti (NCSC) upozornilo HMRC v januári 2024 a úrad krádež potvrdil 5. februára. Útočník skúšal preniknúť hlbšie do siete aj cez druhú chybu, CVE-2020-2555, no neúspešne.

## Čo útočník získal

Záznamy pochádzajú z telefonickej linky HMRC. Obsahovali:

- mená a adresy
- dátumy a časy, keď ľudia úrad kontaktovali
- najmenej v jednom prípade číslo národného poistenia

HMRC tvrdí, že sa nikto nedostal k daňovým účtom ľudí ani firiem. Nenašiel vraj ani dôkazy o podvodoch či finančných stratách spojených s incidentom.

## Prečo sa to ľudia nedozvedeli

HMRC 8,5 milióna ľudí neinformoval a neplánuje to ani teraz. Regulátor uznal, že britské právo to nevyžadovalo, najmä pre nízku citlivosť údajov.

Zároveň však upozornil, že bez oznámenia si ľudia nemuseli vedieť spojiť prípadnú škodu s týmto únikom. Samotný HMRC v hlásení pre regulátora varoval, že dotknutí sa môžu stať cieľom phishingu.

## Čo hovorí HMRC dnes

Šéf úradu John-Paul Marks prijíma závery v plnom rozsahu. HMRC uvádza, že riziko zraniteľností v starom dátovom centre odstránil počas roka 2024 a posilnil monitorovanie. Zvyšné zastarané dátové centrá chce zavrieť do konca roka 2028.

Úrad neprezradil, kto schválil ponechanie chyby bez opravy, ani či majú neopravené diery aj iné staré systémy. Totožnosť útočníka nie je známa.

## Čo to znamená pre vašu firmu

Blížiaca sa výmena systému je častý dôvod, prečo firmy odkladajú aktualizáciu. Tento prípad ukazuje, čo sa stane, keď výmena mešká. Ak také riziko prijmete, zapíšte, kto ho schválil, určte dátum, dokedy platí, a pridajte dočasnú ochranu, napríklad odpojte server od verejného internetu.

Overte si aj to, či niekto pravidelne kontroluje vaše staré servery. HMRC mal pravidlo na papieri, zraniteľný stroj však nikto neskenoval ani netestoval. Opatrní buďte aj pri telefonátoch a e-mailoch v mene daňového úradu, pretože správne meno a adresa ešte nedokazujú, kto vám píše.

Zdroje: [The Record](https://therecord.media/british-tax-agency-hacked-and-never-told-victims), [SecurityWeek](https://www.securityweek.com/british-tax-agency-data-breach-impacts-8-5-million/), [Vyhlásenie HMRC](https://www.gov.uk/government/publications/hmrcs-response-to-the-information-commission-report/hmrcs-response-to-the-information-commission-report-on-a-2023-data-incident)
