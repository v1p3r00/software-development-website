---
title: "Claude 5.6 sa v zriedkavých prípadoch odchýli od schémy JSON a chybná odpoveď môže byť spoplatnená"
description: "Dokumentácia Anthropic opisuje pri modeloch novších ako Claude 5.5 osobitný signál chyby schémy. Vývojári ho majú skontrolovať pred spracovaním."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, ai, programming]
date: 2026-12-24 07:16
image: /articles/claude-5-6-structured-outputs/share-sk.jpg
---

Ak používate Claude 5.6 na tvorbu JSON, pri každej odpovedi treba skontrolovať o jednu vec viac. Dokumentácia Anthropic k funkcii Structured Outputs uvádza, že odpoveď v zriedkavých prípadoch nemusí zodpovedať požadovanej schéme. Na zmenu 22. decembra upozornil web Notebookcheck a opísal ju ako koniec garantovaného JSON.

Structured Outputs je funkcia API, vďaka ktorej model odpovedá v pevnom formáte, takže program vie odpoveď načítať bez ďalších úprav.

## Čo hovorí dokumentácia

Funkcia zostáva a jej účel sa nemení. Podľa stránky Claude vracia JSON, ktorý sa riadi schémou. Potom nasleduje výnimka: odpoveď sa môže v zriedkavých prípadoch od schémy odchýliť a pri modeloch novších ako Claude 5.5 na to môže upozorniť stop reason.

Stop reason je pole v odpovedi API, ktoré ukazuje, prečo model prestal písať. Anthropic radí skontrolovať ho pred spracovaním výstupu. Odpoveď môže predčasne ukončiť aj odmietnutie alebo limit tokenov.

O nákladoch píše stránka stručne. Ak Claude nedokáže schému dodržať, odpoveď vám napriek tomu môžu účtovať. Ako často sa to stáva, neuvádza.

## Čo dopĺňa Notebookcheck

Notebookcheck je podrobnejší. Nasledujúce body sme na hlavnej stránke dokumentácie nenašli, berte ich preto ako výklad tohto webu:

- priame API označí takúto požiadavku za úspešnú a pridá príznak `schema_enforcement_failed`
- aplikácia môže dostať prázdny alebo neúplný JSON, prípadne chýba volanie nástroja
- oficiálne SDK požiadavku samy neopakujú
- Amazon Bedrock v rovnakej situácii vráti chybu
- pri dávkovom spracovaní môže byť chybná položka označená ako úspešná a aj tak sa účtuje
- Claude 5.5 a staršie modely sa to netýka

Web spomína aj zmeny k lepšiemu. Novšie modely rušia niektoré obmedzenia schém z Claude 5.5 a limit prísnych nástrojov stúpa z 20 na 256 na jednu požiadavku.

## Ďalšie obmedzenia, o ktorých je dobré vedieť

Oficiálna stránka uvádza aj ďalšie podrobnosti, ktoré môžu narušiť integráciu. Pri dlhej prestávke v streamovaní posiela API udalosti `ping`, medzi ktorými môže uplynúť až 30 sekúnd. Webové vyhľadávanie s výstupom JSON funguje, v JSON však nebudú citácie zdrojov. Dĺžku textov API nevynucuje, musí ju kontrolovať váš kód.

Staršie pole `output_format` je zastarané. Schéma teraz patrí do `output_config.format`, ktoré nevyžaduje hlavičku beta.

## Čo to znamená pre vašu firmu

Ak váš softvér pomocou Claude číta faktúry, triedi e-maily alebo vypĺňa formuláre, dajte si pred prechodom na verziu 5.6 overiť tieto veci:

- Kód má skontrolovať stop reason skôr, než JSON použije.
- Obsah treba overovať aj na vašej strane vrátane povinných polí a dĺžok.
- Opakovanie požiadavky má mať horný limit, aby opakované chyby nezvyšovali účet.
- Časový limit nečinnosti pri streamovaní má byť dlhší ako 30 sekúnd.
- Chybné prípady sa majú dostať k človeku a nesmú sa stratiť.

Tieto kontroly sú užitočné pri každom poskytovateľovi AI. Odpoveď môže schéme presne zodpovedať a predsa obsahovať nesprávnu sumu alebo meno, preto dôležité údaje potrebujú vlastnú kontrolu.

Zdroje: [Notebookcheck](https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html), [Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
