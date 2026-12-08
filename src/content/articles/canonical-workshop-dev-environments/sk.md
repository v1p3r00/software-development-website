---
title: "Canonical vydal Workshop pre reprodukovateľné vývojové prostredia"
description: "Open-source nástroj zostavuje sandboxy z YAML a ponúka SDK pre Ollama, CUDA a ROCm."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, vývoj, DevOps]
date: 2026-05-27 17:15
---

Canonical vydal Workshop, open source nástroj, ktorý jedným príkazom vytvára reprodukovateľné vývojové prostredia v sandboxe. OMG! Ubuntu o vydaní informoval 27. mája 2026. Nástroj cieli na vývojárov, ktorí chcú rovnaké nastavenie na každom počítači a čoraz častejšie aj bezpečné miesto na spúšťanie AI agentov na programovanie.

## Ako funguje

Prostredie Workshop opisuje obyčajný textový súbor YAML, ktorý je súčasťou projektu a dá sa verzovať spolu s kódom. Ktokoľvek si projekt stiahne, môže z neho niekoľkými príkazmi zostaviť rovnaké prostredie.

Prostredia sa skladajú zo SDK, teda balíkov, ktoré inštalujú jazyky, frameworky a nástroje. Väčšina pochádza zo SDK Store, ktorý používa verzované kanály podobne ako Snap Store. Vývojári môžu písať aj vlastné SDK a buď ich zverejniť v obchode, alebo ich ponechať v priečinku projektu `.workshop/`. Pri štarte obchod ponúka SDK pre Ollama, OpenCode, NVIDIA CUDA a AMD ROCm.

## Kontajnery s prísnymi oprávneniami

Workshop pod kapotou používa neprivilegované systémové kontajnery LXD. Sú od hostiteľa izolované na úrovni procesov, súborového systému aj siete, ale zdieľajú jeho jadro, takže sú ľahšie než plné virtuálne stroje. Prístup k prostriedkom hostiteľa, napríklad ku GPU alebo SSH agentovi, riadi systém rozhraní podľa vzoru snapd, služby za balíkmi Snap. Každý prostriedok treba výslovne povoliť.

Workshop vyžaduje LXD 6.8 alebo novšie a inštaluje sa ako snap zo Snap Store. Kód je na GitHube a dokumentácia na dokumentačnej stránke Ubuntu.

## Navrhnutý s ohľadom na AI agentov

Prísny sandbox je jadrom toho, ako Canonical nástroj predstavuje. AI agenti na programovanie môžu sami spúšťať príkazy, inštalovať balíky a upravovať súbory, preto vývojári čoraz viac chcú obmedziť, kam sa dostanú. Podľa vyjadrenia z inžinierskeho vedenia Canonicalu (Dmitry Lyfar) jednoduché používanie pre vývojárov nemá znamenať jednoduchý prístup pre AI agentov. Podľa ďalšieho vyjadrenia neprivilegované predvolené nastavenia účinne obmedzujú možnosti spúšťaných úloh.

## Porovnanie

OMG! Ubuntu poznamenáva, že Workshop sa prekrýva s existujúcimi nástrojmi ako Dev Containers, Nix shelly a Docker Compose, ktoré tiež opisujú vývojové prostredia v súboroch. Rozdielom je prísnejšia izolácia a model výslovných povolení.

Písali o tom aj: [Canonical Workshop na GitHube](https://github.com/canonical/workshop)

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/canonical-workshop-dev-environments), 27. mája 2026
