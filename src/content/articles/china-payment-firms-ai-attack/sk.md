---
title: "Útok s pomocou AI zasiahol bankové prepojenia vyše 50 čínskych platobných firiem, píše Caixin"
description: "Útočníci sa mali dostať cez podnikové systémy a posielať bankám príkazy na prevod. Posledná vlna prišla na Štedrý večer, známa je škoda jednej firmy."
cover: "/images/library/lib-business-stock-2/cover.webp"
coverAlt: "Obchodná sála frankfurtskej burzy"
coverCredit: "Foto: Ank Kumar / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Frankfurt_Stock_Exchange_(Ank_Kumar,_Infosys)_01.jpg"
tags: [it-správy, security, fintech]
date: 2026-12-28 07:44
image: /articles/china-payment-firms-ai-attack/share-sk.jpg
---

Hackeri s pomocou nástrojov AI zaútočili na účty s priamym bankovým prepojením pri viac ako 50 platobných firmách v Číne. Informoval o tom 26. decembra ekonomický magazín Caixin. Posledná vlna prišla v noci 24. decembra. Z niektorých firemných účtov odišli peniaze a jeden zo zdrojov Caixinu hovorí o niekoľkých miliónoch jüanov, teda o státisícoch dolárov.

Podrobnosti pochádzajú od Caixinu a jeho nemenovaných zdrojov. Správu prevzali TechCrunch aj Reuters. Názvy zasiahnutých firiem zverejnené neboli.

## Ako útok prebiehal

Väčšie firmy často prepájajú svoje interné systémy priamo s bankou. Z faktúry schválenej v účtovnom programe potom vznikne platobný príkaz bez toho, aby sa niekto prihlasoval do internetbankingu. V Číne sa táto služba nazýva priame prepojenie banky a podniku.

Podľa Caixinu sa útočníci zamerali na podnikovú stranu:

- Cez zraniteľnosti sa dostali do podnikového softvéru ERP, ktorý spracúva účtovníctvo a nákup, a do kancelárskych systémov.
- Zmenili kód v týchto systémoch.
- Bankám poslali príkazy na prevod, ktoré vyzerali ako príkazy firmy.

Väčšina dotknutých prepojení beží na softvéri spoločností Kingdee a Yonyou, dvoch veľkých čínskych dodávateľov ERP. To ešte nedokazuje chybu v ich produktoch. TechCrunch upozorňuje, že úloha softvérových zraniteľností nie je jasná a nevie sa ani, aké nástroje AI boli použité.

## Slabým miestom bol sprostredkovateľ

Je známe, že jedna firma prišla o peniaze. Prepojenie jej dodal agent šanghajskej platobnej firmy, ktorého Caixin označuje ako „štvrtú stranu“. Ide o sprostredkovateľov medzi platobnou firmou a zákazníkom.

Zdroj z UnionPay magazínu potvrdil, že prelomené bolo rozhranie jednej takejto štvrtej strany. Priame transakcie podľa neho neprechádzajú cez UnionPay, ale idú priamo medzi firmou a jej bankou.

Platobné firmy s licenciou musia podľa zdroja z odvetvia spĺňať rovnakú úroveň bezpečnosti ako banky. Pri štvrtých stranách je situácia menej jasná.

## Súčasť širšej vlny

Caixin píše, že ide o prvý taký prípad v pevninskej Číne od konca septembra, keď vo svete začalo pribúdať útokov na finančné systémy s podporou AI. Čínske finančné úrady údajne vyzvali na silnejšiu ochranu.

Incidenty okolo Vianoc hlásili aj ďalšie krajiny regiónu. Juhokórejská colná správa oznámila [útok s pravdepodobným využitím AI](/sk/articles/south-korea-customs-ai-hack/), ktorý sa môže týkať asi 860-tisíc cestujúcich. V Singapure [prienik do systému NHG Health](/sk/articles/singapore-nhg-health-breach/) odhalil údaje približne 1,1 milióna ľudí. Dôkaz o súvislosti medzi prípadmi zverejnený nebol.

## Čo to znamená pre vašu firmu

Aj európske firmy prepájajú účtovný softvér s bankou, cez API alebo automatickú výmenu súborov. Rovnaká cesta sa dá zneužiť kdekoľvek, s AI aj bez nej.

- **Vyžadujte druhé schválenie.** Platby nad určenú sumu a všetky platby novým príjemcom má potvrdiť človek priamo v banke, mimo systému ERP.
- **Nastavte limity v banke.** Denný limit a zoznam povolených príjemcov chránia aj vtedy, keď už váš server ovláda niekto iný.
- **Zistite, kto prepojenie prevádzkuje.** Spýtajte sa dodávateľa, či je zapojená ďalšia firma, kto môže meniť kód a ako sa zmeny zaznamenávajú.
- **Aktualizujte a uzavrite systém ERP.** Z internetu má byť dostupný iba cez VPN a s viacfaktorovým prihlásením.
- **Myslite na sviatky.** Útok prišiel v noci 24. decembra, keď pracuje menej ľudí. Zapnite si upozornenia na platby a dohodnite sa, kto bude reagovať.

Ak uvidíte prevod, ktorý nepoznáte, najprv zavolajte do banky a až potom hľadajte príčinu. Šanca platbu zastaviť rýchlo klesá.

Zdroje: [Caixin na stránke Sina](https://3g.sina.com.cn/news/detail/5380483986752176.html), [TechCrunch](https://techcrunch.com/2026/12/27/asia-pacific-ends-2026-on-high-cyber-alert/)
