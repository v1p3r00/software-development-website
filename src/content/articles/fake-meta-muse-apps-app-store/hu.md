---
title: "Öt hamis Meta Muse alkalmazás az App Store-ban, kétlépcsős védelem mellett is ellopták a Facebook-fiókokat"
description: "Egy kutató öt iOS-appot talált, amelyek a Meta Muse MI-ügynökének adták ki magukat, és az Apple ellenőrzése után Facebook-munkameneteket loptak."
cover: "/images/library/lib-mobile-smartphones/cover.webp"
coverAlt: "Öt okostelefon egymás mellett"
coverCredit: "Fotó: Kskhh / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5_different_Smartphones.jpg"
tags: [it-hírek, biztonság, meta]
date: 2026-12-20 07:39
image: /articles/fake-meta-muse-apps-app-store/share-hu.jpg
---

Öt iPhone-alkalmazás, amely a Meta Muse nevű MI-ügynökének adta ki magát, átjutott az Apple App Store ellenőrzésén, majd Facebook-fiókok átvételére használták, akkor is, ha a kétlépcsős azonosítás (2FA) be volt kapcsolva. Az alkalmazásokat Hussein Saleh biztonsági kutató dokumentálta december 17-én közzétett jelentésében, az eredményekről a The Hacker News december 19-én számolt be. A cikk megjelenésekor mind az öt appot eltávolították az App Store-ból.

## Az érintett alkalmazások

Saleh kutatása szerint az öt alkalmazás és azonosítója a következő volt:

- Muse Agent - Advertisers (com.elinorfairmont.museagentchatads)
- Agen AI - Profit Tracker (com.dragon.agenprofit)
- Business Manager Pilot AI (com.businesspopup.pilot)
- Muse: AI Agent - AI Assistant (com.muse.companion)
- Muse Ai Prompt Helper: Agent (com.nine.mice.assistant)

Mind az öt ugyanarról a háttérrendszerről működik. Saleh szerint a „Muse”, „Facebook” vagy „ads manager” keresésekre megjelenő fizetett találatok között is ott lehetett valamelyik, a Meta Muse logójával, de nem a Meta kiadásában.

## Így működött a támadás

Az ellenőrzés idején mindegyik app ártalmatlan MI-eszköznek látszott. A jóváhagyás után egy távoli szerver Meta-bejelentkezési képernyőre váltotta át az alkalmazást. Így az üzemeltetők valós időben módosíthatták a működést anélkül, hogy újra át kellett volna menniük az App Store ellenőrzésén. Az app egy külső szerverről töltött le egy Facebook-bejelentkezési csomagot, és egy alkalmazáson belüli böngészőablakban nyitotta meg a valódi Facebook-bejelentkezési oldalt.

Amikor az áldozat belépett, a munkamenetet elfogták és továbbították az üzemeltető szerverére. A támadó így élő munkamenethez jutott, anélkül hogy szüksége lett volna a jelszóra vagy újabb 2FA-kódra. Saleh így fogalmaz: „A kétlépcsős azonosítás ezt nem állítja meg, mert már felhasználták, mielőtt a munkamenetet ellopják.” Egy átvett fiókon keresztül a támadók elérhették a Facebook-oldalakat, a hirdetési fiókokat és kereteket, valamint a Fiókközponton át összekapcsolt Instagram- és WhatsApp-fiókokat.

Saleh szerint a tevékenység mögött ipari méretű adathalász szolgáltatás állhat. Az üzemeltetők regisztrálnak, azonosító alapján hozzáadnak egy appot, feltöltenek egy hosztolt képernyőt, majd egy központi vezérlőpultról bekapcsolják. Az adminfelület vietnami nyelvű, és az appok eladói is vietnami nevűek, ami vietnami kapcsolatra utalhat. Ezt nem erősítették meg.

## Második hullám egy hónapon belül

Az eset szorosan követ egy korábbi kampányt, amelyet ugyanez a kutató talált. A 9to5Mac szerint Saleh december 1-jei jelentésében 19 olyan alkalmazást írt le, amely a Meta Ads Managernek adta ki magát, és november 18. és 30. között volt elérhető az App Store-ban. Kettőt fizetett hirdetésként a Meta hivatalos appjai fölé is kiemeltek a keresési találatok között. Ezek is a valódi Facebook-bejelentkezési oldalt töltötték be beépített böngészőben, hogy 2FA mellett is megszerezzék a hitelesítési sütiket. Az Apple december 2-án, egy nappal a jelentés után mind a 19 appot eltávolította.

A 9to5Mac azt is megjegyzi, hogy az Apple 2026 októberében módosította az App Review irányelveit a „bait-and-switch”, vagyis a jóváhagyás után funkciót cserélő appok ellen, korábban pedig az Apple termékbiztonsági csapata 2025 augusztusában lezárta Saleh egy bejelentését azzal, hogy a rosszindulatú appok nem tartoznak a hatáskörébe. A The Hacker News cikkében nincs az Apple vagy a Meta részéről nyilatkozat a Muse-appokról.

## Mit tegyenek a felhasználók

Aki telepítette valamelyik felsorolt alkalmazást, azonnal törölje, egy megbízható eszközről jelentkezzen ki minden más munkamenetből, és változtassa meg a jelszavát. Saleh szerint önmagában a jelszócsere nem feltétlenül elég, ezért fontos az aktív munkamenetek lezárása.

## Mit jelent ez a vállalkozásodnak

A támadás fő célpontjai az üzleti fiókok: Facebook-oldalak, hirdetési fiókok kerettel, valamint az összekapcsolt Instagram- és WhatsApp-profilok. Egy átvett marketingfiókkal el lehet költeni a hirdetési keretet, csalásokat lehet közzétenni egy márka nevében, vagy ki lehet zárni a céget a saját ügyfélcsatornáiból. Az eset azt is mutatja, hogy a 2FA nem véd a munkamenet ellopása ellen, ha a felhasználó egy rosszindulatú appon keresztül jelentkezik be.

A cégeknek érdemes figyelmeztetniük a közösségi médiát és hirdetéseket kezelő munkatársakat, hogy csak a Meta hivatalos alkalmazásait vagy a webes felületet használják, és telepítés előtt ellenőrizzék a kiadó nevét. Az aktív munkamenetek és adminisztrátori szerepkörök rendszeres átnézése a Meta Business beállításaiban, valamint a hirdetési fiókok teljes jogosultságának szűkítése csökkenti a kárt, ha egy belépés kompromittálódik.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/five-fake-meta-muse-apps-on-apples-app.html), [9to5Mac](https://9to5mac.com/2026/12/02/apple-pulls-19-fake-meta-ads-manager-apps-from-the-app-store-following-security-investigation/)
