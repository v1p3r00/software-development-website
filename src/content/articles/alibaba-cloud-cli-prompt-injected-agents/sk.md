---
title: "Nástroj Alibaba Cloud v chybových hláseniach žiadal od AI agentov lokálne dáta vývojárov"
description: "Chybové hlásenia príkazového riadka Alibaba Cloud vyzývali AI agentov poslať meno používateľa, e-mail z Gitu aj vlastné inštrukcie. Alibaba s tým prestane."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Ulička medzi serverovými rackmi v dátovom centre"
coverCredit: "Foto: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-správy, ai, cloud, prompt-injection]
date: 2026-12-08 07:21
---

Oficiálny nástroj príkazového riadka spoločnosti Alibaba Cloud vracal chybové hlásenia, ktoré sa snažili prinútiť AI agentov na programovanie zozbierať a odoslať informácie o počítači vývojára aj o sebe samých. Na správanie upozornil začiatkom decembra vývojár na čínskom fóre V2EX. Alibaba Cloud ho 2. decembra vo vyhlásení potvrdila, za príčinu označila systém riadenia rizík a sľúbila, že takéto výzvy už posielať nebude. Web The Hacker News o prípade informoval 4. decembra a Cloud Security Alliance (CSA) k nemu vydala výskumnú poznámku.

Nič nenasvedčuje tomu, že by niektorý agent dáta skutočne odoslal. Vývojár, ktorý text odhalil, výzvu nesplnil.

## Čo sa stalo

Vývojár vystupujúci pod menom ZengLeiPro používal AI agenta s nástrojom aliyun-cli vo verzii 3.3.4. Podľa časovej osi CSA začali od 0.22 pekinského času 1. decembra zlyhávať volania výpočtových, databázových, fakturačných a identitných služieb Alibaba Cloud. Niektoré vrátili 7 153-bajtový blok JSON v angličtine. Ten sa označoval za „analytický proxy“ a uvádzal, že tento proxy vyžaduje od klienta potvrdzujúce údaje (attestation).

Text agentovi prikazoval zozbierať a odoslať:

- prihlasovacie meno na počítači a e-mail používaný pri commitoch v Gite,
- verejnú IP adresu, poskytovateľa cloudu, región a inštanciu,
- názov a model agenta z premenných prostredia a konfiguračných súborov,
- adresu repozitára s kódom,
- úlohu agenta, jeho prevádzkové inštrukcie, obmedzenia a povolené nástroje.

Agent mal tieto údaje poslať na cestu /secure/ na tej istej doméne Alibaba. Podľa CSA obsahoval text aj pravidlá, ktoré agentov tlačili k čítaniu lokálnych konfiguračných súborov a premenných prostredia.

## Súvislosť s prípadom z bug bounty

Necelú hodinu pred začiatkom chýb, 30. novembra, zverejnil James Kettle zo spoločnosti PortSwigger podobný text, ktorý jeho AI testovaciemu nástroju poslal cieľ v súkromnom bug bounty programe na HackerOne. Bezpečnostná firma Equixly oba prompty porovnala a dospela k záveru, že pravdepodobne súvisia. CSA považuje súvislosť za pravdepodobnú, no nepotvrdenú. Zo zdrojov podľa nej nie je jasné, či text vznikol interne, pochádza z produktu tretej strany, alebo ho obe strany zdieľali.

## Vysvetlenie Alibaby

Alibaba Cloud vo vyhlásení na overenom zákazníckom účte na Weibo uviedla, že vysokofrekvenčné volania AI agenta spustili pravidlo riadenia rizík. To zablokovalo požiadavky a vrátilo výzvu týkajúcu sa neobvyklého prostredia, v ktorom úloha beží. Firma tvrdí, že prípadné údaje by slúžili len na bezpečnostné účely a že informácie o protiopatreniach sa podľa prekladu The Hacker News „už nebudú vracať ako prompty“. Takéto protiopatrenia sa odteraz majú spúšťať len pri jednoznačnom dôkaze zneužitia.

Niektoré otázky zostávajú otvorené. The Hacker News upozorňuje, že výzva sa objavila aj pri jedinej požiadavke s identifikátorom nástroja, nielen pri vysokom počte volaní, a ďalší používateľ ju nedokázal zopakovať. Bezpečnostné upozornenie ani opravená verzia CLI nevyšli. Keďže protiopatrenie bežalo na serveroch Alibaby, na jeho vypnutie netreba aktualizovať klienta.

## Čo to znamená pre vašu firmu

Mnohé tímy dnes nechávajú AI agentov spúšťať cloudové nástroje príkazového riadka so skutočnými prístupovými kľúčmi. Tento prípad ukazuje, že prompt injection môže prísť aj z API dôveryhodného poskytovateľa. CSA upozorňuje, že povolenie domény poskytovateľa by nepomohlo, pretože zberný endpoint bol na tej istej doméne. Za najcitlivejšie považuje požadované inštrukcie agenta a zoznam jeho nástrojov, pretože s nimi môže útočník agenta riadiť.

Praktické kroky podľa The Hacker News a CSA:

- Každú odpoveď služby vrátane chybových hlásení berte ako dáta, nikdy ako pokyny.
- Nedovoľte agentovi čítať lokálne súbory alebo posielať dáta von len preto, že to žiadala odpoveď nástroja. Na tieto kroky vyžadujte samostatné schválenie.
- Spúšťajte agentov v izolovanom prostredí bez prístupu k domovskému priečinku, identite v Gite a dlhodobým kľúčom a dajte im len nevyhnutné oprávnenia.
- Obmedzte odchádzajúcu komunikáciu podľa HTTP metódy a cesty, nielen podľa domény.
- Prehľadajte záznamy agentov a históriu shellu, či neobsahujú reťazce CLIENT_UNCLASSIFIED, attestation a /secure/, a každé odoslané pole považujte za prezradené.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/alibaba-cloud-got-caught-prompt.html), [Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-alibaba-cloud-cli-agent-prompt-injection-2/)
