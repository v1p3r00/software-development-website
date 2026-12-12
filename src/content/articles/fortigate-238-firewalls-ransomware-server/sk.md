---
title: "Odhalený server ransomvéru ukázal 238 napadnutých firewallov FortiGate v 27 krajinách"
description: "SOCRadar našiel zle nakonfigurovaný server útočníka s ukradnutými konfiguráciami FortiGate, session cookies a nástrojmi ransomvéru Contracon."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-správy, bezpečnosť, fortinet, ransomware]
date: 2026-12-12 07:21
image: /articles/fortigate-238-firewalls-ransomware-server/share-sk.jpg
---

Zle nakonfigurovaný server prevádzkovateľa ransomvéru odhalil rozsah kampane proti firewallom Fortinet: ukázal 238 napadnutých zariadení FortiGate v 27 krajinách. Vystavený prípravný (staging) server identifikovala firma SOCRadar, ktorá sa zaoberá analýzou hrozieb. O zisteniach tento týždeň informoval portál BleepingComputer a v piatok 11. decembra aj SC Media. Na serveri boli ukradnuté konfigurácie firewallov, session cookies a vlastné ransomvérové nástroje útočníka.

Podľa správ boli dáta na serveri zhromaždené medzi 3. a 7. októbrom 2026. Rozdelenie podľa krajín ani mená zasiahnutých organizácií správy neuvádzajú.

## Čo bolo na serveri

Prípravný server slúžil ako pracovný adresár celej operácie. Popri ukradnutých konfiguračných súboroch FortiGate, ktoré zvyčajne obsahujú usporiadanie siete, nastavenia VPN a údaje o účtoch, uchovával aj session cookies, s ktorými môže útočník znovu použiť overené relácie bez hesiel.

Nachádzala sa tam aj sada nástrojov útočníka. Ransomvér sa volá Contracon a opisuje sa ako upravená verzia šifrovača skupiny The Gentlemen. Server obsahoval aj nástroje na krádež dát spojené s operáciou známou ako Krybit. Okrem týchto prepojení nástrojov zistenia kampaň nepripisujú žiadnej pomenovanej skupine.

## Ako si útočník udržiava prístup

Pre obrancov je najznepokojivejšie, ako si útočník udržiava prístup. Na napadnutých firewalloch vytvára falošné administrátorské účty vrátane jedného s názvom „forticloud-sync“, ktorý mal splynúť s legitímnymi cloudovými funkciami Fortinetu.

Následne zneužíva funkciu FortiOS Automation Stitches, ktorá automaticky vykonáva akcie pri určitých udalostiach, na opätovné vytvorenie týchto účtov, ak ich administrátor vymazal. Samotné odstránenie podozrivého účtu teda na vyčistenie zariadenia nestačí.

Spôsob prvotného prieniku nie je potvrdený. Výskumníci majú podozrenie na zneužitie zraniteľností umožňujúcich obídenie autentifikácie, ktoré Fortinet opravil začiatkom roka 2025, konkrétne identifikátory CVE však neuviedli.

## Z firewallu do siete

Po prevzatí kontroly nad firewallom útočník cez VPN spojenia preniká do interných sietí. Tam mieri na domény Windows, servery VMware vCenter a zálohovaciu infraštruktúru Veeam. Je to typický postup ransomvérových skupín: ovládnuť systémy identít, dostať sa k virtualizačnej vrstve, kde sa dajú servery hromadne zašifrovať, a zaútočiť na zálohy, aby sa obeť nemohla ľahko zotaviť.

## Čo to znamená pre vašu firmu

Firewally a VPN brány zostávajú jednou z najčastejších ciest do firemných sietí a tento prípad ukazuje, že aj aktualizované zariadenie môže byť kompromitované, ak sa doň útočník dostane skôr a zanechá si trvalý prístup. Ak prevádzkujete FortiGate, skontrolujte na každom zariadení administrátorské účty, ktoré nepoznáte, najmä tie, ktorých názvy napodobňujú služby Fortinetu. Prejdite všetky Automation Stitches a odstráňte tie, ktoré ste nevytvorili vy.

SOCRadar odporúča zmeniť všetky prihlasovacie údaje uložené na firewalle alebo ním používané vrátane VPN účtov a obmedziť prístup k rozhraniu na správu. Vzhľadom na ciele sa oplatí skontrolovať aj logy vCenter a Veeam kvôli neočakávaným prihláseniam a zabezpečiť, aby aspoň jedna kópia záloh bola offline alebo nemenná. Organizácie, ktoré mali v roku 2025 neaktualizované zariadenia FortiGate vystavené internetu, by ich mali považovať za potenciálne kompromitované, kým sa nepreukáže opak.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/exposed-ransomware-server-reveals-238-compromised-fortigate-firewalls/), [SC Media](https://www.scworld.com/brief/exposed-server-reveals-campaign-targeting-fortinet-firewalls-with-contracon-ransomware)
