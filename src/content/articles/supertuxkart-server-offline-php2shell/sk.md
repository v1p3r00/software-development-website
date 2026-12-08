---
title: "SuperTuxKart vypol online server pre chybu php2shell"
description: "Pokusy o útok sa objavili od 17. októbra, a tak tím server preventívne vypol."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Obrazovka notebooku s terminálom, v ktorom beží aktualizácia Linuxu"
coverCredit: "Foto: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-správy, linux, bezpečnosť, hry]
date: 2026-10-25 07:15
---

Pretekárska hra s otvoreným zdrojovým kódom SuperTuxKart vypla po zverejnení zraniteľností PHP2Shell viaceré online služby. Tím radšej odstavil server, na ktorom bežala stránka s doplnkami a účty, než by riskoval útok. Krok oznámil na svojom blogu 24. októbra 2026 a OMG! Ubuntu o ňom informoval na druhý deň.

## Prečo server zhasol

PHP2Shell je názov dvoch zraniteľností, CVE-2026-109618 a CVE-2026-109619, cez ktoré môžu útočníci spúšťať kód na serveroch prostredníctvom PHP. Pokusy o ich zneužitie boli zaznamenané od 17. októbra, štyri dni pred zverejnením. Systémy na spevnenie odstavili aj Wikimedia, DeviantArt a viaceré vládne stránky.

Starý server SuperTuxKart bežal na zastaranej verzii PHP a jeho aktualizácia by znamenala meniť kód starý viac ako desať rokov. Podľa tímu museli stránku s doplnkami vypnúť pre bezpečnostné riziká. Externá bezpečnostná skupina preverila časti kódu a odporučila nevracať ho online bez prepísania.

## Čo stále funguje

Samotná hra zasiahnutá nie je. Hra na rozdelenej obrazovke a v lokálnej sieti funguje ako predtým, rovnako aj sťahovanie doplnkov v hre. Online hra funguje pre už registrovaných hráčov. Obnovenie hesla, rebríčky a nahrávanie nových doplnkov nie sú dostupné a nové účty sa zatiaľ nedajú vytvoriť.

Tím podľa vlastných slov nezistil žiadny prienik. Jeho rada je napriek tomu jasná: kto používa heslo k SuperTuxKart Online aj inde, mal by ho tam hneď zmeniť. Po návrate služby si všetci budú musieť nastaviť nové heslo.

## Prepis v Pythone

Podľa tímu prepis servera v Pythone podľa moderných bezpečnostných štandardov už prebiehal a čiastočne funguje. Nový server už zvláda online hru a sťahovanie doplnkov. Chýba ešte vytváranie účtov a pred presunom existujúcich účtov je potrebný bezpečnostný audit. Tím očakáva, že úplná funkčnosť si vyžiada mnoho týždňov.

Projekt nedovolí, aby nový kód písala AI. Tá môže pomáhať hľadať chyby, no kód musia testovať, čítať a schvaľovať ľudia, v súlade s pravidlami projektu pre AI.

## Zbierka

SuperTuxKart spustil zbierku s cieľom 4 000 dolárov, ktorá potrvá do konca novembra. Združenie pre kybernetickú bezpečnosť dary doplní rovnakou hodnotou inžinierskej práce. Prípad ukazuje, ako môže rozšírená chyba na strane servera zasiahnuť malé dobrovoľnícke projekty, aj keď ich vlastné systémy nikdy napadnuté neboli.

Zdroj: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/10/supertuxkart-goes-offline-php2shell), 25. októbra 2026
