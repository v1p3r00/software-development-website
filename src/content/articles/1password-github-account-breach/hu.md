---
title: "Egy eltérített munkatársi GitHub-fiókon át törték fel az 1Passwordot"
description: "A támadó egyes ügyfelek nevét és e-mail-címét, valamint privát forráskódot másolt le."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, adatszivárgás]
date: 2026-11-26 10:45
---

Az 1Password jelszókezelő fejlesztője biztonsági incidenst jelentett be: egy támadó egy munkatárs céges GitHub-fiókján keresztül rosszindulatú kódot juttatott a háttérszolgáltatásokba, és ügyfélfiók-adatokat töltött le. A cég szerint a jelszószéfeket nem érték el. A bejelentésről Sinisa Markovic írt a Help Net Securityn 2026. november 26-án.

## Mi történt

Az 1Password szerint a támadó hozzáfért a munkatárs GitHub-fiókjához, elérte a cég forráskódját, és rosszindulatú kódot telepített a háttérszolgáltatásokba. Ez a kód adminisztratív ügyféladatokat töltött le. A cég szerint 2026. november 19-én kezdte el a vizsgálatot. A bejelentés nem írja le, hogyan került a fiók a támadó kezébe.

## Mi szivárgott ki

A felhasználók egy részénél a támadó megszerezte a fiókadatokat: nevet, e-mail-címet, fiók- és felhasználóazonosítót, a fiók létrehozásának dátumát és az utolsó bejelentkezés idejét. Az 1Password nem közölte, hány embert érint. A támadóhoz nyilvános kulcsok és az SRP bejelentkezési protokoll paraméterei is eljutottak. A cég szerint a kulcsok eleve nyilvánosak, az SRP paraméterekkel pedig nem lehet belépni a fiókba. Egy kisebb csoportnál meghívó-, fiókbeállító és helyreállító e-mailek tokenjei is kiszivárogtak, ezek csak SSO-bejelentkezéssel vagy hatjegyű kóddal együtt működnek. Privát tárolók forráskódja is a támadóhoz került, ez az 1Password szerint nem tartalmaz felhasználói titkokat.

A legfontosabb állítás a széfekről szól: a cég szerint a támadó egyetlen pillanatban sem fért hozzá az ügyfelek széfjeinek tartalmához. A széfkulcsokat és a fiók-helyreállító kulcsokat sem érte el.

## A válasz

Az 1Password letiltotta a feltört fiókot, visszavonta az ellopott tokent, és megszüntette a támadó hozzáférését. Lecserélte vagy visszavonta az esetleg kiszivárgott hitelesítő adatokat, köztük a CI/CD építési folyamat titkait. A helyreállító kódokat hat számjegyről tíz alfanumerikus karakterre hosszabbították. A cég értesítette az érintetteket, szigorította a GitHub, a CI/CD és a munkatársi eszközök védelmét, és külső szakértőket bízott meg a helyreállítás ellenőrzésével. Közlése szerint nem talált jelet arra, hogy a kiszivárgott tokenekkel fiókot vettek volna át.

## Mit tegyenek a felhasználók

Az 1Password szerint a fiókokon nem kell változtatni. Mivel nevek és e-mail-címek szivárogtak ki, érdemes óvatosnak lenni a váratlan, magukat 1Password-nek mondó e-mailekkel, SMS-ekkel és hívásokkal, főleg ha meghívásról vagy fiók-helyreállításról szólnak. Az eset azt mutatja, hogy a fejlesztői fiókok és az építési folyamatok ma már fő célpontok, még biztonsági cégeknél is.

Erről írt még az [1Password](https://1password.com/blog/update-on-nov-2026-security-incident).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/11/26/1password-breach-github-customer-records/), 2026. november 26.
