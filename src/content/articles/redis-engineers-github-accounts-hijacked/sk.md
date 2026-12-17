---
title: "Unesené GitHub účty dvoch inžinierov Redis sa dostali až ku kľúču na podpisovanie balíkov"
description: "Útočník 14. decembra nahral do deviatich repozitárov Redis 26 workflow na kradnutie tajomstiev. Jeden z nich mohol načítať podpisový kľúč linuxových balíkov."
cover: "/images/library/lib-code-screen/cover.webp"
coverAlt: "Programový kód na monitore počítača"
coverCredit: "Foto: Markus Spiske markusspiske / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg"
tags: [it-správy, bezpečnosť, dodávateľský reťazec]
date: 2026-12-17 07:39
image: /articles/redis-engineers-github-accounts-hijacked/share-sk.jpg
---

Útočník v pondelok 14. decembra zneužil GitHub účty dvoch inžinierov spoločnosti Redis a nahral do deviatich jej repozitárov workflow pre GitHub Actions, ktoré vyťahovali tajné údaje. Dva z nich sa dostali do časti build systému, kde je uložený kľúč na podpisovanie linuxových balíkov Redis. Incident zverejnili bezpečnostné firmy StepSecurity a Aikido Security. Redis do stredy nevydal žiadne vyhlásenie.

## 27 commitov za 15 minút

Podľa časovej osi StepSecurity prvý účet odoslal medzi 18:45 a 19:00 UTC celkovo 27 commitov. Jeden bol neškodný test, zvyšných 26 tvorili workflow, ktoré prečítali všetky tajomstvá dostupné pre daný job. Tie potom buď vypísali do verejného build logu v hexadecimálnom kódovaní, aby obišli maskovanie na GitHube, alebo ich zapísali priamo do repozitára. Žiadny z nich neposielal dáta na externý server.

Medzi zasiahnutými repozitármi sú RediSearch, RedisJSON, RedisTimeSeries, knižnica jsonpath_rs, redis/docs a nástroj na záťažové testy memtier_benchmark. Ako sa útočník dostal k obom účtom, nie je verejne známe.

Druhý účet trikrát vytvoril a zmazal vetvu v Terraform provideri pre Redis Cloud a nahral tag, ktorý spustil vydanie verzie 2.21.0. Zmeny v tomto vydaní StepSecurity hodnotí ako bežné. Kto tag nahral, nie je jasné.

## Prečo bol ohrozený podpisový kľúč

Slabým miestom bol memtier_benchmark. Jeho vydanie z 8. decembra spúšťalo podpisovací job v prostredí GitHubu s názvom „Build“, ktoré načítavalo APT podpisový kľúč pre packages.redis.io. Práve tomuto kľúču majú dôverovať používatelia Debianu a Ubuntu. Prostredie nemalo pravidlo pre vetvy ani povinných schvaľovateľov, takže ho mohol použiť aj job z jednorazovej vetvy.

Ako upozorňuje The Hacker News, samotná kópia kľúča na podvrhnutie balíkov nestačí. Útočník by potreboval aj prístup na zápis do úložiska za repozitárom. StepSecurity nenašla žiadne známky zneužitia ani APT indexový súbor novší ako 8. decembra.

Aikido uvádza ďalšie ohrozené tajomstvá: kľúče AWS, dva súkromné kľúče GitHub App, publikačný token pre jsonpath_rs a tokeny pre OpenAI a Claude Code. Firma považuje za pravdepodobné, že workflow sa spustili a tajomstvá útočník získal, no nenašla záznam o tom, že by opustili GitHub. Štyri staršie behy boli zmazané. Upravené vydanie sa zatiaľ nenašlo.

Ide o tretí veľký útok na GitHub infraštruktúru softvérovej firmy v tomto mesiaci, po incidente HashiCorp z 5. decembra a útoku na bex, ktorý použil takmer rovnakú šablónu workflow.

## Čo to znamená pre vašu firmu

- Pozastavte automatické aktualizácie a zafixujte balíky Redis, kontajnerové obrazy a Terraform provider na verzie vydané pred 14. decembrom. Zmapujte, čo ste odvtedy nainštalovali.
- Fixujte kontrolné súčty balíkov a Docker obrazy podľa digestu, prípadne inštalujte z vlastného zrkadla. Číslo verzie neodhalí súbor vymenený pod rovnakým názvom.
- Sledujte odtlačok podpisového kľúča Redis (5431 8FA4 052D 1E61 A6B6 F7BB 5F43 49D6 BF53 AA0C). Ak sa zmení, nový kľúč overte iným kanálom.
- Skontrolujte aj vlastné pipeline: publikačné tajomstvá patria do chránených prostredí s pravidlami pre vetvy a povinným schválením, chráňte release tagy a exportujte audit logy GitHubu, ktorý Git udalosti uchováva len asi sedem dní.

Zdroj: [The Hacker News](https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html), [StepSecurity](https://www.stepsecurity.io/blog/redis-ci-account-compromise-timeline)
