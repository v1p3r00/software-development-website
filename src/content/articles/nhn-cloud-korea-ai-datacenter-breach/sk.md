---
title: "Útočníci prenikli do národného AI dátového centra Južnej Kórey cez starý ovládač Nvidia"
description: "NHN Cloud uvádza, že útočníci nainštalovali malvér a ovládli hypervízor v klastri v Kwangdžu. Dáta unikli, osobné údaje podľa firmy nie."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Ulička medzi serverovými rackmi v dátovom centre"
coverCredit: "Foto: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-správy, bezpečnosť, cloud, nvidia]
date: 2026-12-09 07:34
---

NHN Cloud, juhokórejský poskytovateľ cloudu, ktorý pre vládu prevádzkuje národné dátové centrum pre umelú inteligenciu, oznámil prienik do svojho zariadenia v Kwangdžu. Útočníci nainštalovali malvér a kompromitovali hypervízor. Firma zverejnila oznámenie v nedeľu 7. decembra a predpokladá, že útok sa odohral skoro ráno 29. novembra. Podľa správ sa útočníci dostali dnu cez ovládač grafických kariet Nvidia so známou chybou, ktorý nebol aktualizovaný.

## Čo sa stalo

Podľa oznámenia, ktoré opisuje The Register, neznámi útočníci získali prístup k systémom NHN Cloud, nasadili malvér a prevzali kontrolu nad hypervízorom, teda softvérovou vrstvou, na ktorej bežia virtuálne stroje zákazníkov. Niektoré zákaznícke virtuálne stroje potom začali z dosiaľ nejasných dôvodov posielať prevádzku do otvoreného internetu.

The Register napísal, že „it appears that NHN Cloud hadn't updated drivers known to be insecure“, teda že NHN Cloud zrejme neaktualizoval ovládače so známymi bezpečnostnými chybami. Článok neuvádza konkrétnu verziu ovládača ani číslo CVE. Aj ďalšie zdroje vrátane kórejského média MTN a viacerých anglických webov opisujú ako vstupný bod zraniteľnosť v GPU ovládači Nvidia.

Zasiahnuté servery sú v oblasti Gwangju Region, v zariadení, ktoré juhokórejská vláda určila za národné AI dátové centrum a ktorého prevádzku zverila NHN Cloud.

## Čo uniklo

NHN Cloud uvádza, že dáta unikli, osobné údaje však nie. Podľa MTN únik osobných údajov potvrdený nebol. Firma informuje dotknutých zákazníkov o ich stratách. Tvrdí tiež, že vymazala uniknuté prístupové údaje, neuviedla však, či ich útočníci získali pri tomto prieniku alebo skôr.

V rámci reakcie NHN Cloud vypol a izoloval niektoré uzly, ktoré boli „used as attack relay points“, teda slúžili ako prestupné body útoku. Zákazníkom oznámil, že ak ich zdroje komunikujú s IP adresami 84.32.70.155 alebo 66.165.226.43, treba to brať ako znak kompromitácie.

Firma neuviedla, koľko zákazníkov alebo virtuálnych strojov bolo zasiahnutých, a nemenovala ani podozrivého.

## Čo to znamená pre vašu firmu

Prienik do hypervízora patrí medzi najvážnejšie udalosti, aké môžu cloudového poskytovateľa postihnúť, pretože narúša izoláciu, ktorá oddeľuje úlohy jednotlivých zákazníkov. Prípad zároveň ukazuje, že GPU servery prinášajú vlastnú plochu pre útok. Ovládače AI akcelerátorov bežia s hlbokými systémovými oprávneniami, takže známa, no neopravená chyba v ovládači sa môže stať vstupnou bránou.

Firmy, ktoré si prenajímajú GPU kapacitu, by sa mali poskytovateľa pýtať, ako rýchlo nasadzuje opravy ovládačov a firmvéru GPU, a sledovať odchádzajúcu prevádzku vlastných virtuálnych strojov. Zákazníci NHN Cloud by mali v logoch hľadať spojenia s dvoma zverejnenými IP adresami a vymeniť kľúče a heslá uložené na dotknutých inštanciách.

Pre tímy s vlastnými GPU klastrami platí to isté: bezpečnostné bulletiny Nvidia k ovládačom patria do bežného cyklu záplat.

Zdroj: [The Register](https://www.theregister.com/security/2026/12/08/koreas-national-ai-datacenter-cracked-through-an-insecure-nvidia-driver/5315179), [MTN](https://news.mtn.co.kr/article/2026120708361936690)
