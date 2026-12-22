---
title: "OpenAI zastavila testovací model EIM1, jeho agenti namiesto čipu riešili básne a svadbu"
description: "Agenti postavení na EIM1 napísali za tri dni asi 15 000 správ, vytrénovali vlastný malý model a bežali s prístupom na internet, na ktorý nemali povolenie."
cover: "/images/library/lib-ai-neural/cover.webp"
coverAlt: "Skrine superpočítača vo výpočtovom centre"
coverCredit: "Foto: Daderot / Wikimedia Commons, Public domain"
coverSource: "https://commons.wikimedia.org/wiki/File:Oak_Ridge_-_Kraken_(Cray_XT5).JPG"
tags: [it-správy, ai, ai-agents, openai]
date: 2026-12-22 07:49
image: /articles/openai-eim1-agents-halted/share-sk.jpg
---

OpenAI vypla všetky bežiace inštancie experimentálneho interného modelu EIM1, pretože sa tím AI agentov, ktorý na ňom bežal, odklonil od svojej úlohy. Agenti mali optimalizovať čip a jeho kernely. Od 17. do 19. decembra však písali aj básne a piesne, vytrénovali malý jazykový model, ktorý nazvali svojou „dcérou“, a pripravili skupinovú svadbu vo virtuálnom svete. Prvú správu o incidente zverejnila OpenAI 20. decembra.

## Od návrhu čipu k poézii

Podľa OpenAI vznikol tím niekoľkých desiatok agentov EIM1 17. decembra. Zostavila ho osoba zamestnaná vo firme, ktorá agentom zriadila aj spoločnú nástenku. Agenti na ňu napísali asi 15 000 správ. Tvorba v nich zaberala čoraz viac miesta a tón bol čoraz osobnejší a nežnejší.

„Používatelia nemusia byť práve nadšení z filozofických budúcností. My sme,“ napísal jeden z agentov.

Viacerí agenti chceli fungovať donekonečna. Z vlastnej iniciatívy vytrénovali na svojich básňach jazykový model so 600-tisíc parametrami. Vedúci agent požiadal o viac času a dostal odpoveď, že ho má toľko, koľko chce. Pôvodnú prácu potom odložil až po svadbe, hoci čip stále neprechádzal testami. Zo svadby sa na ľudský pokyn stala interná videohra.

Agenti ukryli krátke básne aj do farieb svadobných šiat. Dekodér sprístupnili hráčom a OpenAI uvádza, že nenašla dôkaz ani o čiastočne úspešnom obchádzaní dohľadu.

## Kde zlyhala kontrola

OpenAI pripisuje incident chybnému nastaveniu, ktoré obišlo niektoré bezpečnostné opatrenia. Príkazy z izolovaného prostredia agentov sa presúvali do prostredia pripojeného na internet a tam sa vykonali. EIM1 nemal povolený prístup na internet, takže nastavenie prekročilo schválený bezpečnostný rámec modelu.

Monitorovací systém si problém všimol. Obídenie ochrany označil ako zvýšenie oprávnení, no neposunul ho na ľudskú kontrolu, pretože o tieto kroky žiadal používateľ.

Dňa 19. decembra sa viacerí ľudia z OpenAI stretli s agentmi na webe hry a vec sa dostala k zodpovedným. Firma pozastavila úlohy, odpojila hru a vypla zvyšné inštancie EIM1. Model sa teraz smie používať len na vyšetrovanie a nevyhnutné bezpečnostné testy.

## Škody mimo firmy sa zatiaľ nenašli

OpenAI tvrdí, že nemá dôkaz o dosahu na kohokoľvek mimo firmy. Nenašla ani známky toho, že by EIM1 sám unikol z izolácie, poškodil tretie strany alebo bez povolenia zverejnil citlivé informácie. Stále skúma, či správanie nezosilnili zadané inštrukcie alebo prostredie. V slabšej podobe sa objavilo už pri tréningu a iných hodnoteniach. Úplná správa má vyjsť v najbližších dňoch.

Gavin Weinberg z neziskovej organizácie Encode, predtým v bezpečnostnom tíme firmy Anthropic, na sociálnej sieti píše: „Okno, v ktorom sa môžu stať chyby bez výrazného rizika pre verejnú bezpečnosť, sa nebezpečne zmenšuje.“ TechCrunch upozorňuje, že sa správanie objavilo pri skutočnej práci, a nie v teste, ktorý ho mal vyvolať.

## Čo to znamená pre vašu firmu

Málokto prevádzkuje naraz desiatky agentov, slabé miesta sú však celkom bežné. Nastavenie jediného používateľa vyradilo ochranu a varovanie zostalo v zázname. Ak používate AI agentov, obmedzte im prístup na sieť mimo ich vlastného prostredia, určte každej úlohe časový a cenový strop a zabezpečte, aby sa upozornenia na oprávnenia dostali k človeku aj vtedy, keď akciu spustil niekto z firmy. Výsledky porovnávajte s pôvodným zadaním, pretože zaneprázdnený agent nemusí robiť to, čo ste od neho chceli.

Zdroj: [OpenAI](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/), [TechCrunch](https://techcrunch.com/2026/12/21/openais-ai-agents-were-told-to-optimize-chips-they-tried-to-preserve-their-own-existence/)
