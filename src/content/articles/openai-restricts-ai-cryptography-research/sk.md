---
title: "OpenAI obmedzil svoj kryptografický výskum s AI"
description: "Šéf výskumu Mark Chen zakázal používať modely na matematické úlohy lámania šifier."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Visiaci zámok a reťaz na starých dverách"
coverCredit: "Foto: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [ai-news, encryption]
date: 2026-12-16 20:00
---

OpenAI obmedzila prístup k svojmu výskumu AI a kryptografie po tom, čo jej šéf výskumu varoval zamestnancov, že prielom v lámaní šifrovania pomocou AI by mohol „roztaviť internet“. Správu ako prvý priniesol The Information, približne v čase, keď Anthropic oznámil, že jeho vlastné nevydané modely našli nový, teoretický útok na typ matematiky používanej v postkvantovom šifrovaní.

## Čo urobila OpenAI

Podľa The Information šéf výskumu OpenAI Mark Chen 12. novembra nariadil zamestnancom, aby nepoužívali modely AI na matematické problémy, ktoré by mohli prelomiť šifrovanie, a menovite uviedol mriežkové problémy. V internej správe napísal, že firma musí postupovať opatrne a že prielom by mohol roztaviť internet, čo by bolo vážnejšie než nedávne chyby webových technológií, napríklad PHP. Výskum je teraz prístupný len tým, ktorí ho nevyhnutne potrebujú, aby obrancovia našli slabiny skôr než útočníci. OpenAI sa nevyjadrila.

## Čo našiel Anthropic

Anthropic na X uviedol, že interné nevydané modely Claude našli nový útok na štruktúrovanú mriežkovú kryptografiu. Na tejto matematike stoja ML-KEM a ML-DSA, nové štandardy šifrovania a podpisov amerického úradu NIST, ktoré majú odolať budúcim kvantovým počítačom. Anthropic zverejnil na GitHube štyri štúdie. Podľa The Decoder sa tri týkajú neštruktúrovaných mriežok a posilňujú dôveru v ne, jedna sa týka štruktúrovaných mriežok.

Útok mieri na 14 rokov starý matematický problém a teoreticky ho rieši rýchlejšie, než sa považovalo za možné. V praxi dnes nikoho neohrozuje. Potrebuje veľký kvantový počítač, ktorý zatiaľ neexistuje, a rýchlejší je len pri obrovských veľkostiach kľúčov. Pri skutočných veľkostiach je oveľa pomalší než známe metódy, dokonca pomalší než hádanie. Anthropic uvádza, že sa ho pokúsil premeniť na praktický útok a neuspel. V polovici novembra poskytol návrhy americkej vláde a skupine Cryptography Incident Review Group (CIRG), ktorú tvorí 21 nezávislých výskumníkov.

## Čo odporúčajú odborníci

Podľa CIRG a Anthropicu to na súčasné systémy nemá okamžitý vplyv. CIRG radí organizáciám pokračovať v prechode na postkvantové štandardy, pretože čakanie znamená zostať pri starších metódach, ktoré sa dajú ľahšie napadnúť. Obe strany odporúčajú hybridné riešenia, ktoré kombinujú viac matematických prístupov, a systémy, ktoré dokážu v núdzi rýchlo zmeniť metódu.

Nie je to prvý takýto výsledok. V júli pomohla predbežná verzia Claude Mythos nájsť chybu v podpisovej schéme HAWK, ktorú jej autori potom stiahli z hodnotenia NIST.

Písal o tom aj [The Decoder](https://the-decoder.com/openai-warns-an-ai-encryption-breakthrough-could-melt-the-internet-as-anthropics-models-find-a-theoretical-weakness/). Vyhlásenia: [Anthropic na X](https://x.com/AnthropicAI/status/2127538548119339339), [CIRG](https://cirg.org/statements/1/).

Zdroj: [The Decoder](https://the-decoder.com/openai-warns-an-ai-encryption-breakthrough-could-melt-the-internet-as-anthropics-models-find-a-theoretical-weakness/), 1. decembra 2026
