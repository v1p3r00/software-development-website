---
title: "Chyba v aplikácii Govee mohla sprístupniť ovládanie 37 miliónov zariadení inteligentnej domácnosti"
description: "Výskumník, ktorý sa nazýva náhodným hackerom, sa mohol pridať do účtu ktoréhokoľvek zákazníka Govee, zapnúť kanvicu a vidieť polohu domova. Govee opravila jadro chyby za tri dni."
cover: "/images/library/lib-network-router/cover.webp"
coverAlt: "Wi-Fi router s externými anténami"
coverCredit: "Foto: Dinkun Chen / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:ASUS_Wi-Fi_ROUTER_TUF_6500.jpg"
tags: [it-správy, bezpečnosť, gadgety, inteligentná-domácnosť]
date: 2026-12-18 07:24
image: /articles/govee-flaw-37-million-devices/share-sk.jpg
---

Bezpečnostná chyba v aplikácii inteligentnej domácnosti Govee umožňovala prevziať kontrolu nad zariadeniami iných zákazníkov. Výskumník, ktorý ju našiel, tvrdí, že mohol ovládať všetkých 37 miliónov zariadení Govee na svete. Sammy Azdoufal, ktorý sa označuje za "náhodného hackera" a etického výskumníka, chybu nahlásil firme Govee. Tá odstránila jej príčinu do troch dní, informoval 17. decembra 2026 server 9to5Mac s odvolaním na zistenia The Verge.

## Ako to fungovalo

Podľa Azdoufala bolo pridať sa do účtu Govee ktoréhokoľvek zákazníka "trivially easy", teda úplne jednoduché. Hovorí, že by to zvládlo aj 14-ročné dieťa. Po pridaní mohol ovládať zariadenia zákazníka a mohol používateľov aj zablokovať v ich vlastných účtoch.

Chyba odhaľovala aj polohu. Govee zbiera zemepisnú šírku a dĺžku používateľov, aby vypočítala čas východu a západu slnka pre plány osvetlenia. Azdoufal zistil, že tieto súradnice dokáže zistiť cez cloud Govee, čo prezrádza, kde zákazník býva.

Zverejnené články ďalšie technické detaily neuvádzajú.

## Ukážky

Na ukážku dosahu spolupracoval Azdoufal s kolegyňou z The Verge, ktorá používa výrobky Govee. U nej doma:

- napísal jej vonkajšími svetlami Govee nápis "I See You",
- vypol jej vonkajšie osvetlenie,
- zapol prázdnu elektrickú kanvicu Govee,
- spustil záhradnú hadicu cez Govee Smart Water Timer,
- z cloudových dát zistil, kde býva.

Príklad s kanvicou ukazuje, že chyby v inteligentnej domácnosti nie sú len o súkromí. Prázdna zapnutá kanvica alebo otvorený ventil môžu spôsobiť aj fyzickú škodu.

## Nie prvý prípad

Azdoufal je známy už z predchádzajúceho prípadu. Keď chcel ovládať svoj robotický vysávač ovládačom od PS5, získal prístup k približne 7 000 cudzím robotickým vysávačom.

## Reakcia Govee

Govee uvádza, že príčinu chyby odstránila do troch dní a väčšinu problémov do deviatich. Podľa firmy nič nenasvedčuje tomu, že by chybu zneužil niekto iný. Zároveň priznáva, že všetky zostávajúce problémy opraví až do konca prvého štvrťroka budúceho roka. O odmene za nahlásenie chyby články nepíšu.

## Čo to znamená pre vašu firmu

- **Spotrebiteľský IoT je firemné riziko.** Inteligentné svetlá, zásuvky či kanvice v kanceláriách, obchodoch a prenajímaných bytoch často bežia na spotrebiteľských účtoch bez dohľadu. Prevzatie účtu môže zasiahnuť aj fyzické zariadenia.
- **Poloha je citlivý údaj.** Súradnice uložené kvôli pohodliu, napríklad pre plány podľa východu slnka, môžu prezradiť adresu, ak ich cloudové API vyzradí.
- **Pýtajte sa na čas opráv.** Govee potrebuje na úplnú nápravu čas do konca budúceho štvrťroka. Kto nasadzuje takéto zariadenia, mal by vedieť, ako rýchlo výrobca opravuje chyby.
- **Oddeľte a kontrolujte.** Inteligentné zariadenia patria do samostatnej siete a prístupy k nim treba pravidelne kontrolovať.

## Čo to znamená pre vás

Podľa Govee je príčina chyby odstránená. Pre majiteľov je to dobrá chvíľa skontrolovať, kto má prístup k vášmu účtu Govee, a odstrániť zariadenia, ktoré už nepoužívate.

Zdroj: [9to5Mac](https://9to5mac.com/2026/12/17/accidental-hacker-took-over-govee-devices-could-have-controlled-37m-of-them/)
