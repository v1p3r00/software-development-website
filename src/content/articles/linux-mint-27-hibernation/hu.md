---
title: "Visszahozza a hibernálást a laptopokra a Linux Mint 27"
description: "A Rendszeradminisztráció új Alvó módok oldalán lehet bekapcsolni."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, disztribúciók]
date: 2026-11-03 02:15
---

A decemberre várt Linux Mint 27-ben a laptopok felhasználói újra bekapcsolhatják a hibernálást. A Rendszeradminisztráció eszköz új Alvási módok oldala egyszerűvé teszi a bekapcsolást és a beállítást. A Linux Mint csapata bejelentésében azt írta, hogy visszahozzák a funkciót. A bejelentésről Joey Sneddon írt az OMG! Ubuntun 2026. november 3-án.

## Miért fontos a hibernálás

A Mint jelenlegi változatai felfüggesztik a gépet, amikor a laptop fedelét lecsukják. A felfüggesztés gyors, de a gép közben is fogyaszt valamennyi áramot, hogy a munkamenet a memóriában maradjon. Ha az akkumulátor felfüggesztett állapotban lemerül, a nyitott munkamenet elvész. A Mint csapata szerint ez rosszabb, mint egy normál leállítás, mert a mentetlen munka figyelmeztetés nélkül tűnik el.

A hibernálás másképp működik. A rendszer a teljes munkamenetet lemezre írja, majd kikapcsol. A gép következő indításakor a munkamenet pontosan úgy áll vissza, ahogy volt. Hibernált állapotban az akkumulátor sokkal lassabban merül, mint felfüggesztésben, bár a fogyasztás nem nulla.

## Az ára

A hibernálásnak ára van. Hosszabb ideig tart, mint a felfüggesztés, és a visszaállás is lassabb. Nagy cserehely (swap) is kell hozzá a lemezen, hogy a memória tartalma elférjen.

Ennek kiegyensúlyozására az új oldal kombinált módokat is kínál:

- **Hibrid alvás**: felfüggeszti a gépet, és közben lemezre is menti a munkamenetet. Ha az akkumulátor lemerül, a munkamenet a lemezről visszaállítható.
- **Felfüggesztés, majd hibernálás**: először felfüggeszt, majd hibernálásra vált, amikor az akkumulátor kritikusan alacsony szintre ér.

A sima felfüggesztés továbbra is elérhető annak, aki azt szereti.

## Miért tűnt el

A Mint az Ubuntura épül, és a Mint csapata szerint az Ubuntu kivette a hibernálást az elérhető alvási módok közül, így az a Mintből is eltűnt. Az OMG! Ubuntu hozzáteszi, hogy az Ubuntuban a hibernálás alapból ki van kapcsolva, és bekapcsolt Secure Boot mellett általában tiltott, mert a lemezre mentett memóriakép a gép kikapcsolt állapotában módosítható lenne. A Mint bejelentése nem írja le, hogyan kezeli az új oldal a Secure Bootot, ezért akinél be van kapcsolva, a kiadás után érdemes kipróbálnia, hogyan működik a funkció a saját gépén.

## Mit jelent

Sok laptopfelhasználónak, főleg azoknak, akik lecsukják a fedelet és napokra otthagyják a gépet, a hibernálás és a felfüggesztés utáni hibernálás gyakorlati védőháló az elveszett munka ellen. A Mint megoldása, amely a beállításokat egy átlátható oldalra teszi konfigurációs fájlok helyett, illik a disztribúció irányához, amely azoknak szól, akik a mindennapi feladatokhoz nem akarnak terminált használni.

Erről írt még a [Linux Mint blog](https://blog.linuxmint.com/?p=5093).

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/11/linux-mint-hibernation-sleep-mode), 2026. november 3.
