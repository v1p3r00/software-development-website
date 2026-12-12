---
title: "Neopravené chyby umožňujúce spustenie kódu v Python knižnici orjson s 238 miliónmi stiahnutí mesačne, výskumníci radia prejsť inam"
description: "Trail of Bits a OpenAI zverejnili neopravené chyby v orjson, keď správca prestal reagovať. Odporúčajú modul json, pydantic_core alebo dočasný fork."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasická mechanická klávesnica IBM Model M"
coverCredit: "Foto: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-správy, programovanie, python, orjson]
date: 2026-12-12 07:27
image: /articles/orjson-unpatched-code-execution/share-sk.jpg
---

Bezpečnostná firma Trail of Bits a spoločnosť OpenAI zverejnili niekoľko neopravených zraniteľností v orjson, rýchlej JSON knižnici pre Python, ktorá mala za posledný mesiac približne 238 miliónov stiahnutí. Chyby môžu zhodiť aplikácie, vyzradiť dáta z predchádzajúcich požiadaviek a pri vhodnom rozložení haldy umožniť aj spustenie kódu. Trail of Bits zverejnila podrobnosti vo štvrtok 10. decembra po mesiacoch neúspešných pokusov skontaktovať správcu projektu. Opravená verzia neexistuje, a tak výskumníci vývojárom odporúčajú prejsť na iné knižnice.

„Neexistuje žiadne opravené upstream vydanie orjson“ (There is no patched upstream release of orjson), píše Trail of Bits vo svojom zverejnení. Firma dodáva: „Tieto zraniteľnosti považujeme za vážne riziko“ (We consider these vulnerabilities to be a severe risk).

## Čo výskumníci našli

Chyby sa týkajú orjson až po verziu 3.13.0 vrátane, ktorá je aktuálnym vydaním od 7. októbra. Podľa The Hacker News ich možno rozdeliť do dvoch skupín.

Prvou je chyba pri parsovaní s označením CVE-2026-111182, ktorá sa týka verzií 2.0.10 až 3.13.0. Knižnica používa vyrovnávaciu pamäť kľúčov založenú na slabom hashi, ktorá pretrváva medzi operáciami. Upravená požiadavka môže prepísať kľúče v tejto pamäti, takže neskoršiu požiadavku, aj od iného používateľa, knižnica prečíta nesprávne. V jednej ukážke orjson vyhodnotil platne podpísaný JSON Web Token ako administrátorský, zatiaľ čo vstavaný modul json v Pythone ho prečítal ako neadministrátorský.

Druhú skupinu tvoria chyby bezpečnosti pamäte v serializéri. Patrí sem pretečenie haldy pri serializácii vnorených polí, pretečenie haldy pri serializácii NumPy, pretečenie pri zmiešaných poliach (CVE-2026-111186) vo verziách 3.12.0 a 3.13.0 a čítanie po uvoľnení pamäte (use-after-free) pri objektoch memoryview (CVE-2026-111189) vo verziách 3.5.0 až 3.13.0. Americké koordinačné centrum CERT vydalo k pretečeniu vnorených polí a NumPy upozornenie VU#691395 a uvádza, že autor hlásenia „preukázal aj možnosť vzdialeného spustenia kódu“ (has also demonstrated the potential for remote code execution).

Podľa Trail of Bits od orjson priamo závisí asi 3 000 balíkov a nepriamo približne 17 000. Číslo 238 miliónov pochádza zo štatistík sťahovania PyPI, ktoré počítajú udalosti stiahnutia, nie jedinečné inštalácie.

## Správca, ktorý prestal odpovedať

Časová os vysvetľuje, prečo chyby stále nie sú opravené. Trail of Bits našla prvý problém 25. júla a 6. augusta napísala správcovi. OpenAI nezávisle našla chyby 19. augusta a do koordinácie prizvala Setha Larsona z Python Software Foundation. Správca odpovedal raz, 26. augusta, problémy však nepotvrdil.

Verzie 3.12.0 a 3.13.0 vyšli v auguste a októbri bez opráv. CERT/CC sa 19. októbra pokúsilo správcu kontaktovať, bez odpovede. Termín na zverejnenie 17. novembra uplynul v tichosti. Projekt neprijíma verejné hlásenia chýb ani pull requesty, takže externí vývojári nemali ako opravu poslať.

Trail of Bits išla s informáciami na verejnosť, „pretože naše pokusy o spoluprácu so správcom neboli úspešné“ (because our attempts to collaborate with the maintainer were unsuccessful). Výskumníci ani CERT/CC nehlásia žiadne útoky, ktoré by chyby zneužívali.

## Dočasné riešenie meteorjson

Aby mali používatelia počas prechodu na čo sa oprieť, Trail of Bits vydala meteorjson, dočasný fork, ktorý zachováva API orjson 3.13 a mení len to, čo je potrebné na opravu nahlásených chýb. Firma sľubuje bezpečnostné opravy do 31. mája 2027, ďalšiu podporu ani odovzdanie novým správcom však nezaručuje.

Výskumníci tiež upozorňujú, že návrat k staršej verzii orjson riešením nie je, pretože aj staršie vydania môžu byť zasiahnuté.

## Čo to znamená pre vašu firmu

Knižnica orjson je obľúbená vo webových backendoch a API službách, pretože je oveľa rýchlejšia ako štandardná knižnica, a mnohé tímy ju používajú bez toho, aby o tom vedeli, cez frameworky a ďalšie závislosti. Ohrozená je každá služba, ktorá s ňou parsuje alebo serializuje nedôveryhodné JSON dáta.

Začnite tým, že zistíte, kde sa orjson nachádza vo vašom strome závislostí. Trail of Bits na to odporúča napríklad príkazy `uv tree --frozen --invert --package orjson` alebo `pip show orjson`. Kde sa dá, presuňte spracovanie nedôveryhodného JSON na vstavaný modul json alebo na pydantic_core. Ak nemôžete prejsť rýchlo, meteorjson je priama dočasná náhrada. CERT/CC navyše odporúča prísnu validáciu dát odovzdávaných do orjson.dumps(), hĺbku vnorenia pod 200 úrovní, kontrolu polí NumPy pred serializáciou a beh s minimálnymi oprávneniami. Tieto kroky však chránia len pred chybami serializéra. Proti chybe pri parsovaní je podľa zdrojov jedinou obranou výmena knižnice.

Zdroj: [Trail of Bits](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/), [The Hacker News](https://thehackernews.com/2026/12/python-library-with-238-million-monthly.html), [CERT/CC VU#691395](https://kb.cert.org/vuls/id/691395)
