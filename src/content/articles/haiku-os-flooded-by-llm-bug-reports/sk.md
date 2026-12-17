---
title: "Haiku zakazuje kód z AI, no teraz ho zaplavujú hlásenia chýb nájdených pomocou AI"
description: "Novembrová správa Haiku uvádza, že tím nestíha opravovať chyby nájdené cez LLM, mnohé pochádzajú z forku RenkuOS. Generovaný text v hláseniach je zakázaný."
cover: "/images/library/lib-retro-computer/cover.webp"
coverAlt: "Zbierka 8-bitových domácich počítačov z 80. rokov"
coverCredit: "Foto: Simon Inns / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Acorn_8-bit_microcomputers.jpg"
tags: [it-správy, open source, umelá inteligencia]
date: 2026-12-17 07:21
image: /articles/haiku-os-flooded-by-llm-bug-reports/share-sk.jpg
---

Vývojári open source operačného systému Haiku, inšpirovaného systémom BeOS, priznávajú, že len ťažko stíhajú vlnu hlásení chýb nájdených pomocou veľkých jazykových modelov (LLM). [Novembrová správa o aktivite](https://www.haiku-os.org/blog/waddlesplash/2026-12-14-haiku_activity_contract_report_november_2026/), ktorú v pondelok 14. decembra zverejnil vývojár waddlesplash, uvádza, že tím je pri chybách objavených cez LLM „falling behind somewhat“, teda trochu pozadu. [Phoronix](https://www.phoronix.com/news/Haiku-OS-November-2026) o správe informoval v ten istý deň.

## Odkiaľ hlásenia prichádzajú

Haiku neprijíma do zdrojového kódu kód generovaný AI. Niektoré forky áno. Najznámejší je RenkuOS, ktorý príspevky s pomocou AI víta a podľa [Phoronixu](https://www.phoronix.com/news/RenkuOS-AI-Haiku-Vulkan) pracuje na podpore Vulkanu. Ľudia, ktorí skúmajú zmeny v týchto forkoch, nachádzajú problémy, ktoré existujú aj v Haiku, a hlásia ich pôvodnému projektu.

Mnohé chyby sú drobné, niektoré však vyžadujú dôkladnú analýzu a väčšie zmeny. Správa očakáva, že december prinesie ešte viac hlásení a aktivity v kóde spojených s LLM. Presný počet prijatých hlásení neuvádza.

## Nové pravidlá

Tím Haiku hlásenia neodmieta pre to, ako bola chyba nájdená. „A bug is a bug no matter how it's discovered“, chyba je chyba bez ohľadu na to, ako ju niekto objavil, píše sa v správe. Opravovať sa môžu aj chyby nájdené cez LLM. Hranicu projekt kreslí inde:

- Kód generovaný AI stále nesmie byť v zdrojovom strome.
- Testy vygenerované LLM sa môžu tolerovať, ak sú priložené k tiketu, no nesmú sa začleniť do kódu.
- Text generovaný LLM nie je povolený v hláseniach chýb ani na fóre. Autor hlásenia musí problém opísať vlastnými slovami.
- Kto nevie problém opísať vlastnými slovami a nemá dôkaz, že spôsobuje praktické ťažkosti, nemá tiket zakladať.

Správa sa na záplavu pozerá pokojne. Tvrdí, že prísun takýchto chýb sa časom vyčerpá a ich opravovanie je bežná údržba, vďaka ktorej sa ostatní môžu venovať zábavnejšej práci. Vysvetľuje aj postoj projektu ku kódu z AI: prenechať vývoj strojom pôsobí neosobne a poslaním Haiku je softvér od ľudí pre ľudí.

## Ďalší pokrok v novembri

Mesiac priniesol aj bežnú vývojársku prácu. Terminal lepšie spracúva udalosti myši. Pribudlo viacero opráv súborových systémov vrátane čítania atribútov na XFS. Opravili sa logické chyby a súbehy v ovládačoch zvuku HDA, PS/2 a USB. Výkon UDP sa zlepšil, pretože sa vo viacerých prípadoch nekopírujú buffre. Časť z mnohých opráv sa týkala problémov, ktoré našli LLM.

## Čo to znamená pre vašu firmu

- Počítajte s tým, že aj v open source komponentoch, na ktorých stavíte, pribudne hlásení chýb nájdených pomocou AI. Správcovia s obmedzeným časom môžu reagovať pomalšie, preto si naplánujte vlastné opravy alebo príspevky.
- Ak vaši vývojári hlásia chyby upstream projektom, mali by hlásenia písať sami a ukázať reálny dopad. Mnohé projekty generovaný text už odmietajú.
- Prístup Haiku je užitočnou strednou cestou aj pre interné projekty: nález prijmete, no vysvetliť ho a zodpovedať za opravu musí človek.

Zdroj: [Phoronix](https://www.phoronix.com/news/Haiku-OS-November-2026), [Haiku Project](https://www.haiku-os.org/blog/waddlesplash/2026-12-14-haiku_activity_contract_report_november_2026/)
