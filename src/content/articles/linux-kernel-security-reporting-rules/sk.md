---
title: "Jadro Linuxu prepísalo pravidlá hlásenia bezpečnostných chýb"
description: "Linus Torvalds zlúčil úpravu Willyho Tarreaua, ktorá rieši aj verejné spracovanie opráv chýb nájdených AI."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Dobrovoľník opravuje počítač na podujatí Linux Day"
coverCredit: "Foto: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-správy, linux, bezpečnosť, jadro]
date: 2026-11-30 13:15
---

Jadro Linuxu prepísalo návod na hlásenie bezpečnostných chýb a pridalo nové pravidlá pre chyby nájdené nástrojmi AI. Aktualizáciu pripravil Willy Tarreau a Linus Torvalds ju začlenil pred vydaním Linux 7.4-rc5. O zmenách informoval 30. novembra 2026 Help Net Security v článku s podpisom Anamarija Pogorelec.

## Prečo prepis

Podľa Tarreaua staršie úpravy spôsobili, že niektoré témy boli na rôznych miestach dokumentu opísané trochu nekonzistentne. Prepracovaný security-bugs.rst teraz na jednom mieste zhŕňa, kam posielať hlásenia, kedy sa pripomenúť a ako sa zaobchádza s chybami nájdenými pomocou AI.

## Čo je bezpečnostná chyba

Súkromný bezpečnostný zoznam je určený pre naliehavé, ľahko zneužiteľné chyby, ktoré útočníkom na správne nastavenom produkčnom systéme dávajú nezamýšľané schopnosti a ohrozujú veľa používateľov. Hraničné prípady možno stále hlásiť súkromne, lebo tím radšej preverí hraničné hlásenie, než by prehliadol skutočnú zraniteľnosť. Chyby v súboroch, ktoré viac ako rok nikto nemenil a ktoré spravuje jediný správca, súkromné hlásenie nepotrebujú.

## Chyby nájdené pomocou AI

Najväčšia zmena sa týka chýb nájdených nástrojmi AI. Návod uvádza, že takéto chyby sa systematicky objavujú naraz u viacerých výskumníkov, často v ten istý deň. Ich utajenie by nikoho neochránilo, preto opravy a popisy idú bežným verejným procesom záplat bez detailov o zneužití v popise commitu. Hlásenie a postup na reprodukciu idú súkromne správcom s odkazom na verejnú záplatu. Kto tento postup dodrží, toho za to podľa návodu nikdy nikto neobviní.

Hlásenia vytvorené s pomocou AI sa preverujú prísnejšie. Ak sa nedá vytvoriť funkčná reprodukcia, platnosť hlásenia treba podľa návodu vážne spochybniť.

## Čo musí hlásenie obsahovať

Hlásenie musí uviesť dotknuté verzie presným číslom verzie alebo ID commitu a obsahovať postup na reprodukciu a spúšťač chyby. Samotné označenie najnovší mainline nestačí. Hlásenia idú zodpovedným správcom. Bezpečnostný tím dostáva kópiu pri prvom hlásení, pri upravených verziách alebo ak hlásenie dostanú najviac dvaja správcovia, nikdy však nie vo verejných e-mailových konferenciách.

Hlásenia musia byť obyčajný textový e-mail. Archívy, binárne súbory a PDF sa neprijímajú. Kto hlási prvýkrát, má poslať jedno hlásenie a počkať na potvrdenie formátu. Nezodpovedané hlásenie možno po týždni poslať znova s kópiou bezpečnostnému tímu a žiadosti bez odpovede sedem dní budú pravdepodobne zahodené. Po potvrdení chyby možno požiadať tím pre CVE jadra o identifikátor CVE, ktorý je však nepovinný.

Zmeny odrážajú, ako veľmi nástroje AI zvýšili počet hlásení chýb v jadre a ako sa správcovia snažia tento prúd zvládnuť.

Písali o tom aj [kernel.org](https://git.kernel.org/pub/scm/linux/kernel/git/torvalds/linux.git/tree/Documentation/process/security-bugs.rst?id=a30be8b2de97d6430a91246d7d72e36a3696c2fd).

Zdroj: [Help Net Security](https://www.helpnetsecurity.com/2026/11/30/linux-kernels-security-bug-reporting-guide/), 30. novembra 2026
