---
title: "Cloudflare zverejnil kód Infire, svojho motora v Ruste na spúšťanie AI modelov"
description: "Infire v teste Cloudflaru predbehol SGLang, firma ho však pre nové modely použiť neplánuje. Kód je voľne dostupný s licenciou Apache 2.0."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servery v racku"
coverCredit: "Foto: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-správy, programming, ai]
date: 2026-12-28 07:10
image: /articles/cloudflare-infire-open-source/share-sk.jpg
---

Cloudflare zverejnil zdrojový kód motora Infire, ktorý vytvoril v jazyku Rust na spúšťanie veľkých jazykových modelov. Oznámenie s podpisom Sven Sauleau vyšlo na blogu firmy 11. decembra 2026 a InfoQ o ňom píše 26. decembra. Nezvyčajné je posolstvo, ktoré kód sprevádza. Cloudflare v súčasnosti neplánuje Infire používať pre nové modely.

## Na čo taký motor slúži

Inferenčný motor je softvér medzi AI modelom a grafickými kartami. Načíta model, zoskupuje prichádzajúce požiadavky a po častiach vytvára odpoveď. Od jeho kvality závisí, koľko používateľov obslúži jedna drahá karta.

Cloudflare napísal Infire pre Workers AI, službu na spúšťanie modelov vo vlastných dátových centrách. Cieľom bolo lepšie využiť karty a znížiť cenu jednej odpovede. Prvým modelom bola Llama 3.1 8B, neskôr pribudli Llama 4, Kimi K2.5 a Kimi K2.7 Code.

## V teste rýchly, vo funkciách pozadu

V teste s modelom Kimi K2.7 Code nameral Cloudflare až o 44 % rýchlejší prefill a asi o 14 % rýchlejší decode než pri obľúbenom otvorenom motore SGLang 0.5.18. Prefill je fáza, v ktorej model číta zadanie, decode fáza, v ktorej píše odpoveď. Použité stroje mali po osem kariet Nvidia H200 a test prebehol v izolovanom prostredí. Sú to vlastné výsledky firmy a nezávislé potvrdenie sme nenašli.

Rýchlosť však nerozhodla. V podpore novších modelov a funkcií je Infire o generáciu za ostatnými motormi. Každý nový model znamená ďalšiu prácu a držať krok je drahé. Cloudflare ho preto označuje za výskumný projekt a referenčnú ukážku, ktorá nie je pripravená na ostrú prevádzku.

## Čítanie a písanie na rôznych strojoch

Pre iných vývojárov bude asi najužitočnejšie rozdelenie práce. Infire môže bežať ako tri časti: smerovač, server pre prefill a server pre decode. Obe fázy zaťažujú grafickú kartu inak, preto má každá vlastné stroje a nastavenia. Priebežné dáta sa medzi nimi prenášajú rýchlym priamym spojením RDMA s pomocou otvoreného projektu Mooncake.

Podľa Cloudflaru klesol po prechode Workers AI na takéto rozdelenie čas na jeden token zhruba na tretinu, merané na 90. percentile. To je hodnota, pod ktorou zostáva deväť z desiatich meraní.

## Čo potrebujete na vyskúšanie

- Kód je na GitHube s licenciou Apache 2.0, ktorá povoľuje aj komerčné použitie.
- Potrebujete nástroje jazyka Rust, ovládač Nvidia a CUDA toolkit 13.0 alebo novší.
- K dispozícii je HTTP rozhranie kompatibilné s OpenAI a rozhranie pre Python.
- Servery nemajú zabudované overovanie prístupu. Podľa Cloudflaru majú zostať v súkromnej sieti.

## Čo to znamená pre vašu firmu

Ak chcete spúšťať jazykový model na vlastných serveroch, z Infire sa môžete učiť, ale službu na ňom nestavajte. Hovoria to aj jeho tvorcovia. Pre ostrú prevádzku si najprv pozrite motory, ktoré rýchlo podporujú nové modely, napríklad SGLang a vLLM. Cloudflare ich uvádza ako projekty, na ktorých stavia.

Príbeh je poučný aj pre vývoj na mieru. Firma s možnosťami Cloudflaru vytvorila pre jeden model rýchlejší motor, a aj tak pre ňu bolo ťažké držať krok s otvorenými projektmi. Skôr než si objednáte vlastnú náhradu bežného komponentu, započítajte okrem prvej verzie aj každoročnú údržbu. Vývoj na mieru sa oplatí tam, kde sa vaše potreby naozaj líšia od ostatných.

Zdroje: [Cloudflare](https://blog.cloudflare.com/open-sourcing-infire), [InfoQ](https://www.infoq.com/news/2026/12/cloudflare-infire-rust-inference/)
