---
title: "Útok na Latitude.sh ochromil poskytovateľa bare metal serverov a viedol k napadnutiu piatich zákazníckych strojov"
description: "Latitude.sh zo skupiny Megaport uvádza, že útočník sa dostal k 20 zákazníckym serverom a päť kompromitoval. Zákazníci hlásia vykradnuté kryptopeňaženky."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Sieťové prepínače s prepojovacími káblami"
coverCredit: "Foto: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-správy, bezpečnosť]
date: 2026-12-11 07:16
image: /articles/latitude-sh-breach-customer-servers/share-sk.jpg
---

Latitude.sh, poskytovateľ dedikovaných fyzických serverov (bare metal), ktorý patrí austrálskej sieťovej spoločnosti Megaport, potvrdil bezpečnostný incident. Ten narušil jeho platformu a viedol k napadnutiu zákazníckych serverov. Megaport v oznámení pre Austrálsku burzu cenných papierov (ASX) uviedol, že po preverení logov z približne 13-tisíc z viac ako 16-tisíc zákazníckych serverov našiel 20 fyzických strojov, ku ktorým získal prístup niekto neoprávnený, a päť z nich bolo kompromitovaných. K obmedzeným zákazníckym údajom v internej databáze sa podľa firmy útočník „zrejme dostal" (appears to have been accessed).

Výpadok sa začal v pondelok 7. decembra o 15:16 UTC, vyplýva z časovej osi na stavovej stránke Latitude.sh, ktorú zhrnul portál Cloud News. API a zákaznícky portál sa 9. decembra skoro ráno vrátili s obmedzenou funkčnosťou a obnova pokračovala aj neskôr počas dňa. Latitude.sh neuviedol, ako sa útočník dostal dnu, a k útoku sa neprihlásila žiadna skupina.

## Na problém upozornili najprv kryptoužívatelia

Latitude.sh ponúka servery najmä validátorom siete Solana a ďalším prevádzkovateľom kryptoinfraštruktúry. Prvé verejné varovania prišli práve z tejto komunity. V pondelok popoludní podľa východoamerického času upozornil účet Shardo na sieti X na možný vážny bezpečnostný incident s radou: „Ak máte na ich serveri nejaké súkromné kľúče, okamžite ich odtiaľ dostaňte" (if you have any private keys on their server get them off right away). O pár minút neskôr účet Shardo hlásil vykradnuté peňaženky, podľa príspevku išlo iba o tie, ktorých kľúče boli uložené na serveri.

Na sieti X sa objavil aj príspevok od Chaofan Shou, podľa ktorého „Latitude bol veľmi pravdepodobne včera hacknutý" (Latitude is very likely hacked yesterday) a kompromitované boli aj bare metal stroje Shou a známych. Cointelegraph informoval o odhade strát z tohto zdroja na úrovni takmer 1 milióna dolárov. Portál Unchained, ktorý časovú os zverejnil, uviedol, že straty nedokázal nezávisle overiť. Latitude.sh ani Megaport žiadnu krádež nepotvrdili a oznámenie Megaportu kryptostraty nespomína.

Megaport požiadal o pozastavenie obchodovania a oznámenie na ASX podal v utorok 8. decembra podľa amerického času, približne 27 hodín po prvom varovaní na X. Jeho akcie do pozastavenia obchodovania klesli asi o 13,7 percenta, zo 14,08 na 12,15 austrálskeho dolára, a po obnovení obchodovania v stredu stúpli asi o 12,7 percenta na 13,63 austrálskeho dolára.

## Čo urobila firma

Megaport uviedol, že vymenil autentifikačné kľúče a prihlasovacie údaje, prizval externých odborníkov na kybernetickú bezpečnosť a informoval austrálske centrum kybernetickej bezpečnosti (Australian Cyber Security Centre). Dočasne obmedzil prístup zákazníkov k API a riadiacej vrstve Latitude.sh, teda k rozhraniu a nástrojom na správu serverov, a pozastavil prístup k virtuálnym strojom, ktoré podľa firmy tvorili približne 0,3 percenta novembrových tržieb za výpočtové služby. Bare metal servery zostali online a samostatnú sieť Megaport incident nezasiahol.

Firma uviedla, že „neočakáva podstatný dopad na svoju prevádzku ani finančné výsledky" (anticipate a material impact on its operations or financial performance), upozornila však, že forenzná analýza „bude chvíľu trvať" (will take time). V odpovedi na otázku burzy k pohybu ceny akcií Megaport pokles spojil s incidentom, „vzhľadom na súčasný vyšší výskyt kybernetických incidentov, ktoré postihujú firmy na celom svete".

Kontrola zvyšných približne 3 000 serverov ešte prebieha, takže počet zasiahnutých strojov sa môže zmeniť.

## Čo majú urobiť zákazníci

Latitude.sh odporúča všetkým zákazníkom, nielen tým, ktorých kontaktoval, zmeniť heslá k účtu root, skontrolovať autorizované kľúče SSH a odstrániť neznáme, vymeniť tajné údaje uložené na serveroch a sledovať podozrivú aktivitu. Cloud News dodáva, že každý kľúč, ktorý bol na zasiahnutom stroji, vrátane prístupových údajov k API, databázam a zálohám, treba považovať za prezradený a server, ktorého integrita je otázna, treba preinštalovať od nuly.

## Čo to znamená pre vašu firmu

Prienik u poskytovateľa hostingu môže zasiahnuť vaše servery, aj keď máte vlastnú bezpečnosť v poriadku, pretože riadiaca vrstva poskytovateľa má k strojom privilegovaný prístup. Ak si prenajímate bare metal alebo cloudové servery, neukladajte tajné údaje ako súkromné kľúče a API tokeny v obyčajných súboroch na serveri, ak sa tomu dá vyhnúť. Používajte hardvérové alebo spravované úložisko kľúčov, po každom incidente u poskytovateľa vymeňte prihlasovacie údaje a majte otestovaný plán na obnovu serverov z čistých obrazov.

Zdroj: [Unchained](https://unchainedcrypto.com/megaport-discloses-latitude-sh-breach-a-day-after-a-user-said-wallets-were-drained/), [Cloud News](https://cloudnews.tech/latitude-sh-breach-customer-servers-compromised/)
