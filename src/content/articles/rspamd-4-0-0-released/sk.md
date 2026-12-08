---
title: "Rspamd 4.0 pridáva nový protokol a vyžaduje migráciu"
description: "Filter spamu tiež šetrí pamäť."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, open source, e-mail]
date: 2026-03-31 13:15
---

Vyšiel Rspamd 4.0.0, nová hlavná verzia open-source systému na filtrovanie spamu. Prináša nový protokol na kontrolu správ, vstavaný engine Fasttext, ktorý šetrí pamäť, bohatšie fuzzy hashe a natívne HTTPS, ale aj niekoľko nekompatibilných zmien, ktoré musia správcovia pred aktualizáciou vyriešiť. Help Net Security o vydaní informoval 31. marca 2026.

## Nový protokol na kontrolu

Nový endpoint `/checkv3` nahrádza HTTP hlavičky starého protokolu štruktúrovanými metadátami vo formáte JSON alebo msgpack. Požiadavky používajú `multipart/form-data` a odpovede `multipart/mixed`. Protokol podporuje kompresiu zstd pre jednotlivé časti, voliteľnú časť tela pre prepísané správy a výstup bez kopírovania. Zapína sa cez `rspamc --protocol-v3` alebo `rspamc --msgpack`. Starý protokol zostáva dostupný.

## Menej pamäte pre Fasttext

Rspamd už nezávisí od externej knižnice libfasttext. Vstavaná vrstva založená na mmap načíta jazykový model do zdieľanej pamäte, ktorú používajú všetky pracovné procesy. Projekt odhaduje úsporu 500 MB až 7 GB RAM pri nasadeniach s mnohými procesmi, podľa veľkosti modelu. Existujúce modely `.bin` a `.ftz` fungujú ďalej.

## Lepšie odhaľovanie phishingu

Jeden fuzzy hash teraz môže niesť až osem príznakov. Nový symbol `HTML_FUZZY_PHISHING` sa spustí, keď sa HTML šablóna zhoduje so známou phishingovou šablónou, ale domény v nej sa líšia. Ide o častý trik phishingových kampaní. Fuzzy protokol prechádza na epochu 12 a zostáva spätne kompatibilný.

## Ďalšie novinky

- Pracovné procesy môžu poskytovať HTTPS priamo, bez reverzného proxy. SSL sa rozpozná z nastavení bind socketu.
- Konfiguračné súbory môžu používať šablóny v štýle Jinja2, ktoré pred spracovaním preloží engine Lupa. Premenné prostredia s predponou `RSPAMD_` sú dostupné v tabuľke `env` a validátory pri neplatnom vstupe zastavia spustenie.
- Každá úloha kontroly dostane UUID v7 prepojený s hlavičkou `Log-Tag` a stĺpcami v ClickHouse.
- Bayesovský klasifikátor podporuje učenie s viacerými triedami a webové rozhranie bolo podľa toho upravené.

## Nekompatibilné zmeny

- Rozdelený (sharded) Bayes na Redise teraz používa Ring Hash namiesto Jump Hash. Bez migrácie sa údaje jednotlivých používateľov dostanú na nesprávne shardy, preto treba pred aktualizáciou spustiť `rspamadm statistics_dump migrate`. Nasadení s jedným serverom sa to netýka.
- Voľba `ssl = true` pre pracovné procesy bola odstránená. Namiesto nej sa na riadok bind pridáva prípona `ssl`.
- Proxy upstreamy predvolene používajú vyvažovanie záťaže token bucket namiesto round-robin.
- SenderScore RBL sú predvolene vypnuté, pretože teraz vyžadujú účet MyValidity.
- Tvorcovia balíkov musia vypustiť voľbu zostavenia `ENABLE_FASTTEXT` a závislosť libfasttext.

## Bezpečnostné opravy

Vydanie opravuje spôsoby obchádzania pri spracovaní PDF, zosúlaďuje spracovanie poškodených kľúčov DKIM s RFC, odstraňuje únik pamäte pri podpisovaní RSA a obídenie politiky SHA-1 na RHEL a CentOS 10 a opravuje chyby use-after-free a nekonečnú slučku zaťažujúcu CPU vo fuzzy komponentoch.

Rspamd je zadarmo dostupný na [GitHube](https://github.com/rspamd/rspamd).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/03/31/rspamd-4-0-0-released/), 31. marca 2026
