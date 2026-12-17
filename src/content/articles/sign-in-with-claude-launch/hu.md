---
title: "Elindult a Sign in with Claude: Claude-fiókkal lehet belépni bővítményekbe, appokba és weboldalakra"
description: "A Claude felhasználói mostantól 22 partnerbővítménybe regisztrálhatnak Claude-fiókjukkal. A fejlesztők a saját appjaikba és weboldalaikba is beépíthetik."
cover: "/images/library/lib-hw-laptop/cover.webp"
coverAlt: "Háttérvilágítású laptop-billentyűzet"
coverCredit: "Fotó: Gre123gr / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Backlit_Laptop_Keyboard.jpg"
tags: [it-hírek, mesterséges intelligencia, fejlesztői eszközök]
date: 2026-12-17 07:32
image: /articles/sign-in-with-claude-launch/share-hu.jpg
---

Az Anthropic elindította a Sign in with Claude funkciót, amellyel a felhasználók Claude-fiókjukkal regisztrálhatnak vagy léphetnek be külső szolgáltatásokba. A bejelentés szerdán, december 16-án jelent meg, a funkció béta változatban érhető el a Free, Pro, Max, Ultra és Team csomagokban. Induláskor 22 bővítménnyel működik, és a fejlesztők a saját alkalmazásaikba és weboldalaikba is beépíthetik.

## Hogyan működik

A bővítmények (pluginek) külső alkalmazásokhoz és eszközökhöz kapcsolják a Claude-ot. Eddig ha egy új felhasználó hozzá akart adni egy bővítményt, amelyet a Claude egy beszélgetésben ajánlott, előbb külön fiókot kellett nyitnia az adott szolgáltatásnál. A Sign in with Claude-dal a meglévő Claude-fiókjával regisztrálhat vagy léphet be. Akinek már van fiókja egy bővítménynél, összekapcsolhatja azt a Claude-fiókjával.

A 22 induló partner: Airtable, Apollo, Clerk, Consensus, Descript, Evernote, Harvest, HyperFrames, Lucid, monday.com, Netlify, Runway, Sentry, Supabase, Supermetrics, Vercel, vidIQ, Webflow, Wix, WordPress.com, Zapier és Zoho. A HubSpot és a Plaud „hamarosan” érkezik.

Az Anthropic súgóoldala egy korlátot egyértelművé tesz: a belépés csak a fióklétrehozásra és a bejelentkezésre szolgál. Nem ad Claude-krediteket, és a Claude-előfizetés keretét sem lehet vele a másik szolgáltatásban használni. Az oldal nem írja le, milyen profiladatokat kap meg a bővítmény a belépéskor.

## Mit kell tenniük a fejlesztőknek

A fejlesztők a bővítményük MCP-szerveréből adhatják hozzá a lehetőséget: a Claude Console-ban létre kell hozniuk egy alkalmazást, és követniük kell az Anthropic dokumentációját. Ugyanez a gomb bármely alkalmazás vagy weboldal bejelentkezési oldalára kitehető, nemcsak bővítményekre. Ha egy fejlesztő ügyfelei a Claude Platformot használják, a jogosult szervezetek a számlázást is összekapcsolhatják.

A funkció az automatikus csatlakoztatás mellett működik, amellyel a Team és Enterprise adminisztrátorok az egész szervezetük számára bekapcsolhatnak bővítményeket. Az Enterprise csomag nem szerepel a Sign in with Claude béta listáján.

Az indulás része az Anthropic idei decemberi fogyasztói újdonságainak. A 9to5Mac szerint a cég december 15-én bemutatta az Explore-t is, amellyel a Claude-dal készült munkák oszthatók meg, valamint a Claude-dal készített önálló Mac-alkalmazásokat és egyedi iPhone-widgeteket.

A nagy platformfiókkal való belépés megszokott a weben, ahol a Google, az Apple és a Microsoft gombjai uralkodnak. A Sign in with Claude szűkebb esetre szól: azokra a szolgáltatásokra, amelyeket az emberek egy MI-asszisztensen belülről érnek el.

## Mit jelent ez a vállalkozásodnak

- Ha Claude-bővítményt kínálsz, a Sign in with Claude-dal kiesik egy regisztrációs lépés azoknál az új felhasználóknál, akik egy beszélgetésből találnak rád.
- A normál bejelentkezési oldaladra is kiteheted. Előbb nézd meg, milyen fiókadatokat kapsz, mielőtt az ügyfélnyilvántartásodat erre építed.
- A belépés nem fizeti a használatot. Ha a szolgáltatásod a Claude-ot hívja, továbbra is saját API-számlázás vagy Claude Platform-összekapcsolás kell.
- A funkció béta. Tartsd meg a meglévő belépési módokat tartaléknak.

Forrás: [9to5Mac](https://9to5mac.com/2026/12/16/sign-in-with-claude-apps-websites-plugins/), [Claude](https://claude.com/resources/articles/connect-plugins-with-claude-account)
