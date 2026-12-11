---
title: "Ransomvér Emperador využíva ovládač podpísaný Microsoftom, ktorý vypína produkty 30 bezpečnostných firiem"
description: "Podľa Symantecu nástroj SystemKiller zneužíva legitímny podpísaný ovládač na vypnutie ochrany od Microsoftu, CrowdStrike, SentinelOne, ESET a ďalších."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Sieťové káble zapojené do prepínača"
coverCredit: "Foto: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-správy, bezpečnosť]
date: 2026-12-11 07:09
image: /articles/emperador-ransomware-systemkiller/share-sk.jpg
---

Ransomvérová skupina Emperador používa doteraz neznámy nástroj SystemKiller, ktorým pred zašifrovaním systémov obetí vypína bezpečnostný softvér. Vyplýva to z výskumu tímu Symantec Threat Hunter Team, o ktorom informoval portál BleepingComputer. Nástroj zneužíva KSLDriver.sys, legitímny ovládač jadra podpísaný Microsoftom, aby získal prístup na úrovni jadra a ukončil procesy produktov najmenej 30 bezpečnostných firiem vrátane Microsoftu, CrowdStrike, SentinelOne, Sophos, ESET, Kaspersky, McAfee, Trend Micro a Bitdefender.

Symantec uviedol, že SystemKiller doteraz nevidel vo vlastnej telemetrii ani vo verejných správach. Nástroj sa objavil najmenej v troch útokoch skupiny Emperador.

## Ako SystemKiller funguje

SystemKiller patrí medzi nástroje typu BYOVD (bring your own vulnerable driver, teda prines si vlastný zraniteľný ovládač). Útočníci nezneužívajú chybu priamo vo Windows, ale nainštalujú legitímny podpísaný ovládač so zneužiteľným správaním a cez neho konajú s oprávneniami jadra. Keďže ovládač má platný podpis Microsoftu, Windows ho bez problémov načíta. Výskum nevysvetľuje, ako útočníci ovládač získali.

Podľa Symantecu je SystemKiller upravenou a rozšírenou verziou open source nástroja DefenderKiller. Obsahuje zoznam 1 210 hashovaných názvov procesov, z ktorých výskumníci identifikovali 138. Nástroj ukončí uvedené bezpečnostné procesy, zabráni ich opätovnému spusteniu a ukončenie opakuje každých päť sekúnd, takže ochrana sa počas behu ransomvéru nemôže vrátiť.

## Rýchlo rastúca skupina

Emperador je pomerne nová skupina. Podľa BleepingComputer je aktívna najmenej od augusta, na svojej stránke s uniknutými dátami uvádza 63 obetí a nedávno sa prihlásila k útoku na Nestlé. Sledovač ransomvéru spoločnosti WatchGuard skupinu prvýkrát zaznamenal v júli 2026 a zaraďuje ju medzi ransomvér ako službu (RaaS) s dvojitým vydieraním: okrem šifrovania hrozí aj zverejnením ukradnutých súborov.

V jednom nedávnom prípade, ktorý Symantec opísal, útočníci prenikli do firmy poskytujúcej finančné služby a potom sa dostali k výrobcovi high-tech produktov z tej istej skupiny firiem. Šifrovač nasadili v oboch.

Šifrovač je napísaný v jazyku Rust a existuje vo verziách pre Windows aj Linux. Používa šifru ChaCha20 s napevno zakódovaným 32-bajtovým kľúčom a náhodnou hodnotou nonce pre každý súbor a podporuje úplné aj čiastočné šifrovanie. Pred šifrovaním vypne zálohy, tieňové kópie zväzkov Windows, núdzový režim, Správcu úloh a Editor databázy Registry, zastaví databázové, zálohovacie a Exchange služby a zašifruje aj sieťové zdieľané priečinky. Výkupné požaduje v bitcoinoch alebo monero. Prevádzkovatelia tvrdia, že ich šifrovač spracuje 100-tisíc súborov za 103,47 sekundy.

Malvér vynecháva 12 krajín Spoločenstva nezávislých štátov (SNŠ), čo naznačuje možný ruský pôvod. Prevádzkovatelia sa vo svojom manifeste označujú za „apolitickú modernú RaaS skupinu" (apolitical modern RaaS group) a vysvetľujú, že výnimkou sa chcú vyhnúť konfliktom, pretože z tohto regiónu pochádza veľa ich vývojárov a partnerov.

## Stopy vývoja s pomocou AI

Symantec tiež upozornil, že „niektoré skripty pozorované pri incidentoch s ransomvérom Emperador vykazujú vzorce zodpovedajúce vývoju s pomocou AI" (some of the scripts observed in Emperador ransomware incidents show patterns consistent with AI-assisted development), napríklad rýchle opakované úpravy skriptov. Presvedčivý dôkaz, že by sa AI použila priamo pri útokoch, výskumníci nenašli.

Symantec zverejnil indikátory kompromitácie z útokov, ktoré pozoroval.

## Čo to znamená pre vašu firmu

Nástroje ako SystemKiller znamenajú, že ochranu koncových bodov možno potichu vypnúť v minútach pred spustením ransomvéru. Zoznam blokovaných zraniteľných ovládačov od Microsoftu a funkcie ako Hypervisor-protected Code Integrity dokážu zabrániť načítaniu známych zneužívaných ovládačov, preto overte, či sú zapnuté. Nastavte upozornenia na inštaláciu nových ovládačov jadra a na nečakané zastavenie bezpečnostných agentov, uchovávajte offline alebo nemenné zálohy, ktoré útočníci nedokážu vypnúť, a nahrajte indikátory zverejnené Symantecom do svojich detekčných nástrojov.

Zdroj: [BleepingComputer](https://www.bleepingcomputer.com/news/security/emperador-ransomware-uses-new-systemkiller-tool-to-disable-security/), [WatchGuard Ransomware Tracker](https://www.watchguard.com/es/wgrd-security-hub/ransomware-tracker/emperador)
