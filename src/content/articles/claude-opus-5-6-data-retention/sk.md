---
title: "Claude Opus 5.6 predvolene vyžaduje uchovávanie dát 30 dní, bez neho môže hlásiť chybu"
description: "Firmy so zmluvou o neuchovávaní dát si majú overiť, či majú nárok na výnimku. Vývojári kritizujú aj obmedzenie výskumu predtrénovania modelov AI."
cover: "/images/library/lib-business-office/cover.webp"
coverAlt: "Otvorená kancelária s ľuďmi pri stoloch"
coverCredit: "Foto: VeronicaTherese / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:OpenPlanRedBalloon1.jpg"
tags: [it-správy, ai, privacy]
date: 2026-12-24 07:40
image: /articles/claude-opus-5-6-data-retention/share-sk.jpg
---

Model Claude Opus 5.6 predvolene vyžaduje uchovávanie dát, uvádza Anthropic v zozname zmien z 21. decembra. Požiadavky na model sa podľa dokumentácie ukladajú na 30 dní. Firmy, ktoré majú dohodu o nulovom uchovávaní dát (ZDR) a pri tomto modeli na ňu nemajú nárok, dostanú chybu, kým uchovávanie nezapnú.

## Koho sa to týka

Pravidlo platí pri používaní modelu priamo od Anthropicu aj cez poskytovateľa cloudu. Firma, ktorá používa Claude API so štandardným nastavením, podmienku už spĺňa a nemusí nič meniť.

Najviac sa zmena dotýka organizácií, ktoré sa s Anthropicom dohodli, že sa ich požiadavky nebudú ukladať. V odboroch s citlivými údajmi je to častá požiadavka. Prechod zo staršieho modelu na Opus 5.6 pre ne znamená viac než prepísanie názvu v kóde.

Dokumentácia zaraďuje Opus 5.6 medzi modely s osobitným pravidlom spolu s radmi Claude Fable a Claude Mythos. Sonnet 5.6, ktorý vyšiel v ten istý deň, v zozname nie je.

## Čo sa s dátami deje

Anthropic uvádza, že uchované dáta nikdy nepoužije na trénovanie modelov bez výslovného súhlasu zákazníka. V službách Amazon Bedrock a Agent Platform od Google Cloud zostávajú dáta v prostredí poskytovateľa cloudu.

Pre označený obsah platí osobitné pravidlo. Konverzácie alebo relácie, ktoré zachytia bezpečnostné systémy, sa môžu uchovávať až dva roky, a to aj u zákazníkov s nulovým uchovávaním.

## Tri cesty k modelu

- Zapnete 30-dňové uchovávanie pre jeden pracovný priestor. Bude v ňom platiť pre všetky modely, ostatné priestory zostanú bez ukladania.
- Požiadate Anthropic o potvrdenie, že Opus 5.6 môžete používať aj bez uchovávania. Ak ho zabudujete do produktu pre vlastných zákazníkov, musíte prijať aj osobitné podmienky.
- Ak nemáte prideleného obchodného zástupcu, podáte žiadosť cez Verification Portal. Schválenie nie je isté a výnimka platí až po ňom.

Bez správneho nastavenia vráti API chybu 400 so správou, že treba povoliť uchovávanie dát.

## Kritika obmedzenia výskumu

Hlasnejšiu kritiku vyvolalo iné obmedzenie. Prácu na predtrénovaní veľkých jazykových modelov odovzdáva Opus 5.6 staršiemu modelu Opus 5.5. Patria sem otázky o trénovacích dátach, architektúre modelov a škálovaní. Anthropic očakáva, že sa to dotkne menej než 0,1 percenta relácií, a doladenie modelov či tradičné strojové učenie by sa zachytávať nemali.

Šéf Hugging Face Clément Delangue hovorí o veľmi zlom rozhodnutí, ktoré robí svet oveľa menej bezpečným, píše SiliconANGLE. Mnohí vývojári považujú krok za obmedzovanie konkurencie a niektorí upozorňujú, že pre výskumníkov samotného Anthropicu neplatí.

Simon Willison na svojom blogu píše, že firma za sebou možno vyťahuje rebrík. Zároveň uvádza, že softvérová licencia, ktorá Anthropic vylučuje, sa objavila už asi v 11-tisíc repozitároch.

Anthropic kritiku berie na vedomie, obmedzenie však naďalej považuje za správne. Obáva sa metód, ktoré z rovnakého výpočtového výkonu vytvoria silnejší model. Poukazuje aj na to, že vlastné ďalšie veľké predtrénovanie odložil najmenej o šesť týždňov.

## Čo zatiaľ nie je jasné

Zoznam zmien nevysvetľuje, prečo tento model uchovávanie potrebuje, keď Sonnet 5.6 nie. Úplný zoznam podmienok na schválenie neuvádza ani dokumentácia, takže firmy sa musia opýtať.

## Čo to znamená pre vašu firmu

Pred prechodom na Opus 5.6 si zistite, aké nastavenie uchovávania má vaša organizácia. Nájdete ho v Claude Console na stránke o uchovávaní dát. Jednu požiadavku vyskúšajte v samostatnom pracovnom priestore, aby chyba nezastavila ostrú službu.

Ak spracúvate osobné údaje, overte si, či vo vašich zásadách ochrany súkromia alebo zmluvách nesľubujete, že dodávateľ AI nič neukladá. Ak áno, zostaňte pri modeli, ktorý funguje bez uchovávania, alebo najprv upravte dokumenty. Ak používate produkt postavený na Claude, opýtajte sa jeho tvorcu, ktorý model v ňom beží a ako dlho sa požiadavky uchovávajú.

Zdroje: [Claude changelog](https://claude.com/changelog/claude-opus-5-6-data-retention), [Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/zero-data-retention), [SiliconANGLE](https://siliconangle.com/2026/12/21/anthropic-ships-claude-opus-5-6-and-sonnet-5-6-amid-backlash-over-its-pretraining-block/), [Simon Willison](https://simonwillison.net/2026/Dec/21/claude-5-6/)
