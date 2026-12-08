---
title: "Eltérített Snap Store appok terjesztenek kriptolopó kártevőt Linuxon"
description: "A támadók lejárt kiadói domainekkel veszik át a fiókokat."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, biztonság, kártevők]
date: 2026-01-21 12:15
---

Támadók lejárt domaineket vásároltak meg, és így vették át megbízható kiadók fiókjait a Canonical Snap Store-jában, majd kriptotárca-adatokat lopó programokat juttattak el ezeken keresztül Linux-felhasználókhoz. A Help Net Security 2026. január 21-én számolt be a kampányról Alan Pope figyelmeztetése alapján. Pope az Ubuntu közösség régi tagja, korábban a Canonicalnál dolgozott.

## Hogyan működik a fiókátvétel

A támadók nem hoznak létre új fiókokat, hanem olyan snapeket keresnek, amelyek kiadójának lejárt a domainregisztrációja. Regisztrálják a lejárt domaint, így az övék lesz a Snap Store-fiókhoz tartozó e-mail-cím is. Pope szerint legalább két friss esetben valódi kiadók domainjeit vették át, a storewise.tech és a vagueentertainment.com címet, és szinte biztosan vannak még ilyenek.

Az e-mail birtokában a támadók jelszó-visszaállítást kérnek, átveszik a régóta működő fiókot, és egy korábban ártalmatlan snap új, kártékony változatát töltik fel. Akiknél az alkalmazás már telepítve van, az automatikus frissítéssel kapják meg a kártevőt.

## Mit csinál a kártevő

A kártékony snapek kriptotárca-alkalmazásnak adják ki magukat, például Exodusnak, Ledger Live-nak vagy Trust Walletnek. Pope szerint normálisnak tűntek, de a tárca helyreállítási kifejezését kérték el a felhasználóktól, és a támadók szervereire küldték.

## Korábbi trükkök

A kampány idővel változott. Eleinte új fiókokról tettek közzé hamis tárcaalkalmazásokat. Később más ábécék hasonló kinézetű karaktereivel csempészték át a neveket a szövegszűrőkön. Egy másik módszer a csali és csere volt: közzétettek egy ártalmatlan snapet, gyakran állítólagos játékot, megvárták a jóváhagyást, majd egy második változatban feltöltötték a tárcalopót.

## Válasz és tanácsok

A Canonical eltávolította a kártékony snapeket. Pope szerint többre van szükség, például a kiadói domainek lejáratának figyelésére, az inaktív fiókok további ellenőrzésére és kötelező kétlépcsős azonosításra. A felhasználók a kriptotárcákat a projektek hivatalos oldaláról töltsék le, a kiadók pedig tartsák érvényben a domainjeiket, és kapcsolják be a kétlépcsős azonosítást az e-mail- és a Snapcraft-fiókjukon.
Erről írt még: https://blog.popey.com/2026/01/malware-purveyors-taking-over-published-snap-email-domains/

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/01/21/linux-malware-snap-store/), 2026. január 21.
