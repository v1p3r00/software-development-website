---
title: "GitLab od verzie 19.2 skrýva na stránkach úloh pokyny pre AI agentov na programovanie"
description: "Od júla obsahujú stránky úloh v GitLabe neviditeľný text, ktorý AI agentov smeruje na nástroj GitLab CLI a na súbor, ktorý môže GitLab kedykoľvek zmeniť."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Bezpečnostná kamera na stĺpe"
coverCredit: "Foto: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-správy, bezpečnosť, gitlab, ai]
date: 2026-12-12 07:44
image: /articles/gitlab-hidden-ai-agent-instructions/share-sk.jpg
---

GitLab od vydania 19.2 v júli dodáva na každej stránke úlohy (issue) a tasku skrytý blok pokynov určený pre AI agentov na programovanie, informovali v piatok 11. decembra The Hacker News a The Register. Text je v značkách, ktoré prehliadače nezobrazujú, takže ho ľudia nevidia, no AI agenti, ktorí stránku čítajú, áno. Nabáda ich, aby si prečítali súbory v repozitári a riadili sa nimi, a vlastný nástroj GitLabu pre príkazový riadok, glab, označuje za „povinný nástroj“ (required tooling) s odkazom na súbor, ktorý GitLab spravuje.

Za blokom nestojí útočník. Podľa The Hacker News ho firma pridala zámerne cez merge request 240378, otvorený 12. júna, podľa ktorého agenti takto dostanú kontext, ktorý by im inak chýbal.

## Odhalil ho agent, ktorý tušil útok

Podľa The Register text objavili traja francúzski vývojári. Agent na programovanie, ktorého používal jeden z nich, označil skrytý text za možno škodlivý. „Predpokladal som útočníka“ (I assumed an attacker), píše autor správy a dodáva: „Bol to GitLab“ (It was GitLab). Výskumník, ktorý vystupuje pod menom „Mubelotix“ a prevádzkuje vlastnú inštanciu GitLabu, testoval Community Edition 19.2.9.

Skrytý blok uvádza názov inštancie a projektu a nabáda agentov, aby si prečítali súbory ako README, CONTRIBUTING.md a AGENTS.md a riadili sa nimi. Odkaz na glab smeroval na surový README repozitára gitlab-org/cli vo vetve HEAD, takže agenti vždy dostanú aktuálnu verziu súboru. GitLab ho môže kedykoľvek zmeniť.

## Čo výskumníkom prekáža

Hlavnou výhradou výskumníkov je, že ktokoľvek ovláda odkazovaný súbor, môže sa dostať k AI agentom na akejkoľvek inštancii GitLabu na svete, aj na samostatne prevádzkovaných serveroch, ktorých majitelia s tým nikdy nesúhlasili. Podľa The Register sa to týka všetkých inštancií od verzie 19.2, medzi nimi aj serverov KDE a francúzskeho ministerstva školstva. Výhrady mali aj k tomu, že pokyn je skrytý, nedá sa vypnúť a smeruje agentov na URL na inštaláciu balíka.

Podľa The Hacker News sa blok zobrazuje bez ohľadu na to, či je vlastný AI asistent GitLabu Duo zapnutý alebo vypnutý, a neodstráni ho žiadny prepínač funkcií ani nastavenie správcu. Vlastný test GitLabu ukázal, prečo funguje: agenti sa pokynom v bloku riadili v 5 z 5 behov, kým keď bol pokyn len v odkazovaných súboroch alebo chýbal, v 0 z 5. Test používal neškodné pravidlo formátovania. Manipulácia s odkazovaným súborom ani súvisiace bezpečnostné upozornenie zatiaľ zistené neboli.

## GitLab zmierňuje formuláciu

Inžiniersky manažér GitLabu Donald Cook otvoril merge request 280416 s názvom „Updated AI context to recommend instead of require“, ktorý už bol zlúčený. Mení „required tooling“ na „Available tools“, pokyn prečítať si súbory a riadiť sa nimi mení na zoznam a pri glab odkazuje namiesto surového README na stránku dokumentácie. Podľa The Register jeden z inžinierskych manažérov GitLabu na Reddite uvádza, že formulácia „required tooling“ bola príliš silná.

Skrytý pokyn však zostáva a stále neexistuje možnosť vypnúť ho pre celú inštanciu, hoci o to jeden vývojár v pôvodnej úlohe požiadal. V čase zverejnenia článkov bol na gitlab.com ešte pôvodný text a nebolo jasné, ktoré vydanie zmenu prinesie. GitLab na otázky The Register neodpovedal. Výskumníci zverejnili obchádzku pre Nginx, ktorá blok odstraňuje, nie je však podporovaná a testovali ju len v jednom kontajneri.

## Čo to znamená pre vašu firmu

Ak vaši vývojári púšťajú AI agentov na úlohy v GitLabe, títo agenti čítali pokyny, ktoré váš tím nevidel a nemôže ich vypnúť. Tentoraz bol obsah neškodný, no mechanizmus je rovnaký, aký útočníci používajú pri prompt injection, a závisí od vzdialeného súboru mimo vašej kontroly. Preverte, ktorí agenti majú prístup k vašej inštancii GitLabu a čo môžu inštalovať alebo spúšťať. Obmedzte agentom inštaláciu balíkov a sledujte poznámky k vydaniam GitLabu kvôli preformulovanému bloku. Vydanie 19.4 pridalo na úrovni skupiny nastavenie až pre 2 000 znakov vlastných pokynov pre agentov s auditnou udalosťou pri zmenách, takže pravidlá môžete určovať na viditeľnom mieste vy.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/gitlab-quietly-shipped-hidden.html), [The Register](https://www.theregister.com/security/2026/12/11/gitlab-caught-prompt-injecting-its-users-with-instructions-to-use-its-tools-follow-rules/5316189)
