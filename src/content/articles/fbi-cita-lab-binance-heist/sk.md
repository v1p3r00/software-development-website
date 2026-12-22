---
title: "FBI odhalila falošnú firmu CITA Lab, cez ktorú severokórejskí hackeri lákali inžinierov na pohovory"
description: "Skupina TraderTraitor posielala DevOps inžinierom testovaciu úlohu s malvérom. Bloomberg spája falošnú firmu s krádežou 6,3 miliardy dolárov z Binance."
cover: "/images/library/lib-crypto-2/cover.webp"
coverAlt: "Medailón bitcoinu vkladaný do peňaženky"
coverCredit: "Foto: CryptoWallet.com Images / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Bitcoin_Medallion_in_Wallet.jpg"
tags: [it-správy, security, crypto, north-korea]
date: 2026-12-22 07:27
image: /articles/fbi-cita-lab-binance-heist/share-sk.jpg
---

FBI varuje, že severokórejskí hackeri prevádzkovali vymyslenú firmu CITA Lab, aby prinútili inžinierov z kryptomenových spoločností nainštalovať si malvér. O varovaní písal 21. decembra web The Hacker News. Podľa agentúry Bloomberg tá istá firma vylákala na falošný pohovor softvérového inžiniera z Binance, čo pripravilo cestu ku krádeži 6,3 miliardy dolárov z tejto burzy v októbri 2026. Severná Kórea účasť popiera.

## Ako falošná firma fungovala

„Aktéri skupiny TraderTraitor prevádzkovali fiktívnu spoločnosť ‚CITA Lab‘, aby nalákali obete na podvodné pracovné pohovory,“ uvádza FBI. TraderTraitor je hackerská skupina spájaná so Severnou Kóreou, známa aj ako Jade Sleet, Slow Pisces a UNC4899. Mierila na DevOps pracovníkov kryptomenových a blockchainových firiem, teda na ľudí, ktorí spravujú servery a vydávanie softvéru.

CITA Lab údajne pôsobila od konca júla 2026. Na Mediu o sebe tvrdila, že vznikla v apríli v Singapure, a v októbri zverejnila príručku bezpečnostného testovania Web3 projektov. Jej ponuky práce boli na LinkedIne, X, Facebooku a viacerých pracovných portáloch, falošní náborári oslovovali kandidátov cez LinkedIn a MaiMai. Niekoľko týždňov pred útokom na Binance sa firma objavila dokonca na konferencii TOKEN2049 v Singapure.

## Pasca bola v testovacej úlohe

Kandidáti si mali z vlastného Git servera CITA Lab stiahnuť repozitár na test zručností alebo kontrolu kódu. Repozitár priniesol malvér, ktorý zbieral prihlasovacie údaje, získal vyššie oprávnenia a otvoril cestu ku krádeži kryptomien.

Varovanie FBI uvádza domény citalab[.]com a citalab[.]net a ich subdomény git. Infraštruktúra bola v októbri 2026 už nedostupná. Organizácia Security Alliance, ktorá sleduje útoky v kryptosvete, uvádza, že TraderTraitor si ciele starostlivo vyberá a sústreďuje sa na backendových, cloudových a DevOps inžinierov, najmä na používateľov nástroja HashiCorp Terraform. Tento rok zaznamenala aj ďalšie dve falošné firmy, bitfit[.]io a oddium[.]io.

## Podobný trik sa skrýva priamo v Gite

Článok opisuje aj samostatnú kampaň známu ako Contagious Interview. Falošné domáce zadania v nej obsahujú pripravený priečinok .git, v ktorom nastavenie „clean filter“ spustí skript, keď Git číta súbory. Podľa Security Alliance stačí aj nevinne vyzerajúci príkaz, napríklad git status.

Skript potom nainštaluje OtterCandy, program, ktorý kradne údaje a dáva útočníkovi vzdialený prístup. NTT Security uvádza, že zneužívanie filtrov Gitu siaha do septembra 2026. Prepojenie s kampaňou je určené so strednou mierou istoty.

## Čo to znamená pre vašu firmu

Táto metóda nezávisí od kryptomien. Presvedčivú pracovnú ponuku môže dostať každý, kto má prístup k serverom, cloudovým účtom alebo údajom zákazníkov, a testovaciu úlohu si ľahko otvorí na pracovnom notebooku. Povedzte svojim vývojárom jasne, že kód od náborára sa na firemnom počítači nesmie spustiť nikdy. Bezpečnejším miestom je samostatný virtuálny počítač bez uložených hesiel.

Obmedzte aj to, kam sa dá dostať z jediného notebooku. Používajte krátkodobé prístupy do cloudu, pri citlivých zmenách vyžadujte súhlas druhej osoby a umožnite kolegom nahlásiť podozrivý pohovor bez obáv z postihu za to, že si hľadali inú prácu.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/fbi-exposes-north-korea-linked-fake.html)
