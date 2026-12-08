---
title: "Microsoft vyradil phishingovú službu EvilTokens"
description: "Služba prenikla do viac ako 12 000 schránok vo viac ako 10 000 organizáciách."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť, malvér]
date: 2026-09-23 11:45
---

Microsoft vyradil z prevádzky EvilTokens, phishingovú službu, ktorá kompromitovala viac ako 12 000 e-mailových schránok vo viac ako 10 000 organizáciách a pomocou AI chatbota pomáhala zločincom ich zneužívať. Zásah povolil americký federálny súd. Help Net Security o ňom informoval 23. septembra 2026.

## Ako EvilTokens fungoval

EvilTokens vznikol vo februári 2026 a predával sa na Telegrame za vstupný poplatok 1500 dolárov a predplatné 500 dolárov. Namiesto kradnutia hesiel prinútil obete zadať overovací kód na skutočnej prihlasovacej stránke Microsoftu, čím útočníkom odovzdali prístup k účtom. Podľa Stevena Masadu z právneho vedenia útvaru Microsoft Digital Crimes Unit môže tento prístup pretrvať aj po zmene hesla, ak sa nezrušia aj súvisiace relácie a tokeny.

Služba obsahovala AI chatbota, ktorý analyzoval ukradnuté schránky. Zhrňoval a prekladal e-maily, zvýrazňoval finančné konverzácie, mapoval, kto má akú úlohu, identifikoval dôveryhodné vzťahy a písal správy vydávajúce sa za dôveryhodné kontakty. Prednastavené požiadavky hľadali bankové prevody, faktúry dodávateľov a ľudí, ktorí v organizácii presúvajú peniaze. Podľa Masadu AI pomáhala rozhodnúť, na koho cieliť a za koho sa vydávať.

## Obete a odvetvia

Najväčšia aktivita bola v USA, Kanade, Spojenom kráľovstve, Austrálii, Indii a Francúzsku. Zasiahnuté odvetvia zahŕňali veľkoobchod, stavebníctvo, finančné služby, vysoké školstvo a zdravotníctvo.

## Zásah

S povolením federálneho súdu pre východný obvod Virgínie Microsoft zaistil 50 webových stránok a vyradil viac ako 150 súvisiacich domén. Spolupracoval s Health-ISAC, Cloudflare, Coinbase, OpenAI, Railway, SpyCloud, The Shadowserver Foundation a TRM Labs a infraštruktúru zmapoval pomocou spätného inžinierstva a AI nástrojov. Podľa Masadu by žiadna organizácia nedokázala EvilTokens narušiť sama. Microsoft upozornil dotknutých zákazníkov a pomohol im zabezpečiť účty.

Londýnska Metropolitan Police 11. septembra zatkla dvoch mužov vo veku 32 a 38 rokov pre podozrenie z trestných činov spojených s prevádzkou služby. Obaja boli prepustení na kauciu a vyšetrovanie pokračuje.

## Čo majú organizácie urobiť

Podľa Masadu je infraštruktúra EvilTokens narušená, no model, ktorý ukázala, s ňou nezmizne. Požiadavky na zmenu platobných údajov, presmerovanie peňazí alebo schválenie nezvyčajných transakcií treba overiť cez dôveryhodný druhý kanál. Po podozrení na prienik by správcovia mali okrem zmeny hesla zrušiť aj relácie a tokeny a zvážiť obmedzenie prihlasovania pomocou jednorazových kódov zadávaných na inom zariadení.

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/09/23/microsoft-eviltokens-phishing-service-disrupted/), 23. septembra 2026
