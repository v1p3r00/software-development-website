---
title: "LightDM má prvé vydanie po štyroch rokoch"
description: "Verzia 1.33.0 od nových správcov pridáva podporu Qt 6 a Qt 5 naďalej funguje."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Stolný počítač so systémom Ubuntu Linux"
coverCredit: "Foto: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-správy, linux, desktop, open source]
date: 2026-08-12 19:45
---

LightDM, jedna z najpoužívanejších prihlasovacích obrazoviek na Linuxe, má prvé nové vydanie za štyri roky. Verzia 1.33.0 vyšla v auguste 2026 pod novým vedením a OMG! Ubuntu o nej informoval 12. augusta. Projekt teraz spravuje komunita, nie Canonical.

## Návrat po dlhej prestávke

LightDM je správca displeja, teda program, ktorý zobrazuje grafickú prihlasovaciu obrazovku a spúšťa reláciu desktopu. Vznikol v Canonicale a v ére Unity slúžil ako správca prihlásenia v Ubuntu, kým Ubuntu neprešlo na GDM. Mnohé iné systémy si ho však ponechali. Linux Mint ho používa od roku 2017 spolu s vlastným slick-greeterom a používajú ho aj viaceré varianty Fedory a rôzne odnože Ubuntu.

Posledné vydanie vyšlo v roku 2022. Podľa Roberta Ancella (pôvodná správa projektu) bol projekt v podstate neudržiavaný. Opravy sa hromadili a distribúcie si museli udržiavať vlastné úpravy.

## Nová správa, nové pravidlá

O LightDM sa teraz starajú Joshua Peisach a Neal Gompa, dlhoročná posila projektu Fedora. Zmenou sa projekt stal komunitným a prispievatelia už nemusia podpisovať licenčnú zmluvu Canonicalu pre prispievateľov. Táto požiadavka predtým odrádzala časť externých vývojárov od posielania opráv.

## Čo prináša 1.33.0

OMG! Ubuntu nazýva 1.33.0 vydaním, ktoré dobieha zameškané. Hlavnou novinkou je podpora Qt 6, ktorá je dôležitá pre desktopy a prihlasovacie rozhrania postavené na súčasnej verzii knižnice Qt, napríklad pre systémy založené na KDE. Podpora Qt 5 zostáva. Zvyšok vydania odstraňuje nahromadené opravy chýb z posledných rokov. Správa projektu neočakáva nekompatibilné zmeny, takže distribúcie by mali aktualizovať bez prerábania konfigurácie.

## Prečo na tom záleží

Správca prihlásenia je malá, no kritická časť desktopového systému. Neudržiavaný sa stáva rizikom, keď knižnice idú ďalej a objavujú sa bezpečnostné chyby. S aktívnou správou a podporou Qt 6 môže LightDM zostať praktickou voľbou pre distribúcie ako Linux Mint, ktoré nechcú prejsť na GDM ani SDDM. Balíky sa už objavujú v distribúciách a Arch Linux napríklad pridal novú knižnicu pre Qt 6.

Písali o tom aj [Ubuntu Discourse](https://discourse.ubuntu.com/t/lightdm-1-33-0-released/85962).

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/08/lightdm-new-release-new-maintainers), 12. augusta 2026
