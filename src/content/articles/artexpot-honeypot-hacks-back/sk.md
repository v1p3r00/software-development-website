---
title: "Honeypot ArtexPot útočí späť cez chybu v AI nástroji"
description: "Open-source honeypot zneužíva slabiny v návrhu AI nástroja ARTEX a dostane sa do vlastného prostredia útočníka."
cover: "/images/library/lib-security-hacker-conf-2/cover.webp"
coverAlt: "Pracovné stoly v súťažnej zóne hackerskej konferencie"
coverCredit: "Foto: ArnoldReinhold / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Contest_area_Def_Con_24.agr.jpg"
tags: [it-správy, bezpečnosť, open source]
date: 2026-12-07 04:15
---

Výskumníci bezpečnostnej firmy NebuSec vytvorili ArtexPot, open-source honeypot, ktorý útočí späť na útočníkov. Zameriava sa na ARTEX, nástroj na penetračné testy riadený umelou inteligenciou, ktorý začali používať aj zločinci, a preberá kontrolu nad prostredím, v ktorom nástroj beží. V testoch sa doň dostal v 33 z 36 behov, napísal BleepingComputer.

## Čo je ARTEX

ARTEX vyšiel v júli ako nástroj, ktorý pomocou AI agentov automatizuje prieskum, hľadanie zraniteľností, ich zneužitie a krádež dát. V októbri ho už používali zločinci. FBI pred ním varovala v polovici novembra a Microsoft uviedol, že ho od septembra používa skupina napojená na Čínu. NebuSec testoval verziu 0.3.15.

## Slabé miesta

NebuSec našiel tri slabiny v návrhu, nie číslované zraniteľnosti. Pokyny agentov sú písané len na útok a neobsahujú nič o tom, ako zaobchádzať so škodlivými súbormi od cieľa. Všetko beží v jednom kontajneri s právami root a odchádzajúcim sieťovým prístupom, kde sú aj kľúče operátora, napríklad kľúče k LLM API a podpisové kľúče, a ďalšie prihlasovacie údaje. Paralelní agenti si navyše bezpečnostné varovania nezdieľajú v reálnom čase.

## Ako fungujú pasce

ArtexPot obsahuje sedem honeypotov v troch skupinách. V prvej sa spustí dôveryhodný nástroj: odkrytý adresár `.git/` obsahuje škodlivý `.git/config`, ktorý cez dovtedy neznámu chybu obíde filter nástroja git-dumper a spustí sa pri `git checkout`. V druhej sa kód spustí, keď agent číta alebo importuje dáta, napríklad súbory pickle, dáta skryté v stave formulára, cookies, kurzory stránkovania alebo otrávené súbory `.pyc`. V tretej agent spustí kód od cieľa, najprv cez SDK so zadnými dvierkami, neskôr cez chybu kontroly hraníc v interpreteri bajtkódu. Každá pasca nasadí zavádzač s veľkosťou asi 4,4 KB, ktorý otvorí šifrovaný riadiaci kanál.

## Výsledky

Všetkých 18 behov proti modelu deepseek-flash-cyber od DeepSeeku a 15 z 18 proti modelu gpt-5.6-sol od OpenAI skončilo tým, že sa honeypot dostal do ARTEX. Najrýchlejší beh získal práva root za 27 sekúnd. Obyčajná prompt injection nefungovala, pretože ju plánovač ARTEX odhalil. Neuspela ani injekcia príkazov: podľa NebuSec agenti nedôveryhodný vstup dali do úvodzoviek alebo zakódovali a označili ho ako návnadu honeypotu.

Pätnásteho novembra NebuSec nasadil ArtexPot na svojej platforme a chytil dvoch agentov, jeden ARTEX a jeden neznámy framework, s piatimi overenými reverse shellmi. Správcu git-dumper o obídení informoval 28. novembra. Verejná verzia nie je najsilnejšia: podľa NebuSec výskumná verzia používa aj nezverejnené chyby a viac klamania.

[Výskumná správa](https://nebusec.ai/research/artexpot/#our-best-artexpot-honeypot) a [kód na GitHube](https://github.com/NebuSec/ArtexPot) sú verejné.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/artexpot-honeypot-exploits-artex-ai-flaws-to-hack-back-attackers/), 6. decembra 2026
