---
title: "Linux 7.3 je tohtoročným jadrom s dlhodobou podporou, opravy dostane najmenej do októbra 2028"
description: "Voľbu oficiálne potvrdila zmena na webe jadra kernel.org. Staršie vetvy 6.12 a 6.18 majú momentálne uvedenú o niečo dlhšiu podporu."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Nálepky a odznaky o Linuxe a slobodnom softvéri na stole"
coverCredit: "Foto: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-správy, linux, open-source]
date: 2026-12-24 07:20
image: /articles/linux-7-3-lts/share-sk.jpg
---

Linux 7.3 je oficiálne jadrom s dlhodobou podporou (LTS) za rok 2026. Greg Kroah-Hartman, ktorý spravuje stabilné jadrá, to potvrdzuje zmenou na webe kernel.org, informoval 22. decembra portál Phoronix. Vetva bude udržiavaná najmenej do októbra 2028.

## Prečo nie novšia verzia

Linux 7.4 už vyšiel, takže 7.3 nie je najnovším jadrom. O verzii 7.3 sa už skôr hovorilo ako o pravdepodobnej voľbe a záznam na webe to teraz potvrdzuje.

Linux 7.3 vyšiel 18. októbra 2026. Starajú sa oň Greg Kroah-Hartman a Sasha Levin, rovnako ako o ostatné vetvy s dlhodobou podporou.

## Čo znamená dlhodobá podpora

Bežnú verziu jadra čoskoro nahradí ďalšia. Vetva s dlhodobou podporou naďalej dostáva dôležité opravy, ktoré do nej vývojári prenášajú z novších verzií. Nové funkcie do nej nepribúdajú. Vyhovuje to serverom, vstavaným zariadeniam a distribúciám, ktoré potrebujú stabilný základ na roky.

Nové vetvy LTS začínajú s plánovanou podporou približne na dva roky. Termín sa môže posunúť, ak je zo strany firiem, ktoré vetvu používajú, dostatočný záujem. Stránka kernel.org zdôrazňuje, že dátumy nie sú pevné.

## Aktuálny zoznam

Podľa kernel.org majú dlhodobú podporu tieto vetvy:

- 7.3: do októbra 2028
- 6.18: do decembra 2028
- 6.12: do decembra 2028
- 6.6: do decembra 2027
- 6.1: do decembra 2027

Jeden detail prekvapí. Najnovšia vetva má momentálne skorší koniec podpory než 6.18 a 6.12, hoci vyšla neskôr. Dôvodom je úvodné dvojročné obdobie, ktoré sa ešte môže predĺžiť.

## Jadro vo vašej distribúcii môže byť iné

Mnohé distribúcie udržiavajú vlastné jadrá s dlhodobou podporou. Kernel.org uvádza, že ich neposkytuje a že jeho vývojári ich nepodporujú. Z dátumu na tejto stránke sa preto nedozviete, dokedy bude dostávať opravy jadro vašej distribúcie. Nájdete to v kalendári podpory samotnej distribúcie.

## Čo to znamená pre vašu firmu

Ak vaše servery používajú jadro z distribúcie, nemusíte robiť nič. Ďalej inštalujte jej aktualizácie a jadro nevymieňajte len pre toto oznámenie.

Voľba je dôležitá vtedy, keď si jadro vyberáte sami, napríklad pre vstavaný výrobok, sieťové zariadenie alebo vlastný obraz servera:

- **Nové projekty:** 7.3 je rozumný kandidát, najmä ak potrebujete podporu nového hardvéru. Koniec podpory porovnajte s plánovanou životnosťou výrobku, pretože do októbra 2028 zostávajú menej než dva roky.
- **Systémy s jadrom 6.12 alebo 6.18:** podpora je uvedená do decembra 2028, takže s prechodom sa netreba ponáhľať.
- **Systémy s jadrom 6.1 alebo 6.6:** podpora sa končí v decembri 2027. Prechod zaraďte do plánu na budúci rok a nechajte si čas na testovanie ovládačov a vlastných modulov.
- **Systémy s jadrom 5.10 alebo 5.15:** tieto vetvy už v zozname nie sú. Ak pre ne nedodáva opravy vaša distribúcia, naplánujte prechod hneď.

Pri každej vetve platí, že dlhodobá podpora pomôže len vtedy, keď jej aktualizácie pravidelne inštalujete.

Zdroje: [Phoronix](https://www.phoronix.com/news/Linux-7.3-LTS-Confirmed), [kernel.org](https://www.kernel.org/category/releases.html)
