---
title: "Holandská polícia rozbila botnet so 17 miliónmi zariadení"
description: "Polícia a NCSC vypli 200 riadiacich serverov."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť, malvér]
date: 2026-05-29 17:45
---

Holandská polícia a národné centrum kybernetickej bezpečnosti (NCSC) vyradili botnet s najmenej 17 miliónmi infikovaných zariadení. Help Net Security 29. mája 2026 informoval, že úrady vypli 200 serverov v Holandsku, ktoré sieť riadili. Zásah oznámili vo štvrtok 28. mája.

## Čo bolo zaistené

Medzi infikovanými zariadeniami boli počítače, mobilné telefóny, routery a ďalšie zariadenia pripojené na internet (IoT). Dvesto riadiacich serverov sa fyzicky nachádzalo v Holandsku. Útvar polície v Haagu pre počítačovú kriminalitu ich zaistil u poskytovateľa hostingu, ktorý botnet sám odpojil, pretože slúžil na trestnú činnosť.

Vyšetrovanie sa začalo hlásením bezpečnostného výskumu, ktoré dostalo NCSC. Polícia botnet nepomenovala a neoznámila zatknutia, obvinenia ani názov operácie.

## Proxy sieť pre zločincov

Podľa NL Times boli servery súčasťou infraštruktúry služby Asocks, ktorá predáva rezidenčné a mobilné proxy. Takéto služby smerujú prevádzku zákazníka cez bežné domáce a mobilné pripojenia, takže vyzerá, akoby prichádzala od obyčajného používateľa, a nie z dátového centra.

NCSC vymenovalo, na čo sieť slúžila: DDoS útoky, spam, skúšanie ukradnutých prihlasovacích údajov (credential stuffing), útoky hrubou silou na prihlásenie, podvody s klikmi, SMS pumping a šírenie malvéru. Agentúra vysvetlila, prečo sú tieto služby pre zločincov cenné: rezidenčné proxy využívajú skutočné, dôveryhodné IP adresy, preto je škodlivú prevádzku ťažšie odhaliť a zablokovať. Dodala, že slúžia na zachovanie anonymity a obchádzanie geografických obmedzení.

Mnohí majitelia infikovaných zariadení ani nevedia, že ich pripojenie niekto prenajíma. Kód takých sietí často prichádza v bezplatných aplikáciách alebo lacných zariadeniach.

## Súčasť širšieho zásahu

Prepojenie na Asocks nie je nové. V roku 2024 výskumný tím Satori zo spoločnosti HUMAN Security našiel knižnicu kódu PROXYLIB pridanú do vývojárskej sady LumiApps a s vysokou istotou spojil Asocks s doménou bproxy[.]one. Bezpečnostné firmy Sekoia.io a Orange Cyberdefense varovali, že trh s rezidenčnými proxy je neprehľadný a nie je jasné, ako sa pripojenia získavajú.

Orgány činné v trestnom konaní proti týmto službám postupujú čoraz častejšie. V máji 2025 americké a holandské úrady narušili služby 5socks a Anyproxy a začiatkom roka 2026 európske a americké agentúry rozložili SocksEscort.

Pre používateľov sa rady zúžia na základnú hygienu: aktualizovať routery a zariadenia, vymeniť techniku, ktorá už nedostáva bezpečnostné aktualizácie, a vyhýbať sa aplikáciám z neznámych zdrojov, ktoré môžu z telefónu potichu urobiť výstupný bod proxy.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/05/29/dutch-police-disrupts-botnet-composed-of-17-million-devices/), 29. mája 2026
