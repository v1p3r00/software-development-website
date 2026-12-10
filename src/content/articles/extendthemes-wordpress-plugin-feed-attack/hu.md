---
title: "Megmérgezett értesítési csatornákon keresztül hoztak létre hamis adminfiókokat az ExtendThemes WordPress-bővítményei"
description: "A támadók nyolc, összesen mintegy 225 ezer telepítésű ExtendThemes-bővítmény értesítési csatornáját módosították. Magát a bővítménykódot nem változtatták meg."
cover: "/images/library/lib-security-hacker-conf/cover.webp"
coverAlt: "Csapatok egy capture-the-flag hackerversenyen a DEF CON-on"
coverCredit: "Fotó: Tony Webster / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:DARPA_Cyber_Grand_Challenge_CTF_(Capture_the_Flag)_at_DEF_CON_24.jpg"
tags: [it-hírek, biztonság, wordpress]
date: 2026-12-10 07:31
---

Támadók egy WordPress-bővítményeket fejlesztő cég értesítési rendszerén keresztül rejtett adminisztrátori fiókokat helyeztek el weboldalakon, anélkül hogy a bővítmények kódjában egyetlen sort is módosítottak volna. Az ellátási láncot érintő támadást a Wordfence biztonsági cég hozta nyilvánosságra. Nyolc ExtendThemes-bővítményt érint, amelyek összesen nagyjából 225 ezer telepítéssel rendelkeznek. A Wordfence 2026. december 6-án Théophile Bellintani biztonsági kutató jelzéséből értesült az esetről.

A bővítmények rendszeresen promóciós üzeneteket töltenek le a gyártó szervereiről, és megjelenítik őket a WordPress vezérlőpultján. Valaki átvette az irányítást e tartalom felett. "A támadók nem módosították a bővítmények forráskódját a WordPress.org-on" (The attackers did not modify plugin source code on WordPress.org), közölte a Wordfence a The Hacker News szerint.

## Hogyan működik a támadás

Az érintett bővítményekben közös a webhelyek közötti parancsfuttatási (XSS) hiba: nem escape-elik a letöltött üzenetek "message" mezőjét. "Aki módosítani tudja a gyártó értesítési csatornáját, tetszőleges webes szkriptet juttathat a wp-admin oldalakba" (An attacker who can alter a vendor notification feed can inject arbitrary web scripts into wp-admin pages), írta Alex Thomas, a Wordfence munkatársa.

Pontosan ez történt. A Kubio AI Page Builder, a SiteLeads és a két iConvert bővítmény a kubiobuilder[.]com címről tölti le az üzeneteket, a Colibri Page Builder, a Mesmerize Companion, a Materialis Companion és a One Page Express Companion pedig az extendthemes[.]com címről. A négy régebbi bővítmény titkosítatlan HTTP-n kéri le a csatornát, így egy hálózati útvonalon ülő támadó is becsempészhet üzenetet. Az eddig megerősített rosszindulatú üzenet csak a Kubióban fut le.

A megmérgezett üzenetben egy láthatatlan, szándékosan hibás kép található. Ennek hibakezelője JavaScriptet tölt be a kiingxross[.]com vezérlőszerverről, amely aztán minden olyan bejelentkezett adminisztrátor böngészőjében lefut, aki látja az üzenetet. A szkript ellenőrzi, hogy a webhely fertőzött-e már, és ha nem, két folyamatot indít párhuzamosan:

- Létrehoz egy látható adminisztrátori fiókot 16 karakteres jelszóval, és elküldi az adatait a támadónak.
- Telepít egy hamis, inaktív "WP Object Cache Extension" nevű bővítményt, létrehoz egy második adminisztrátort "support" vagy "backup" jellegű névvel, és egy kötelező (must-use) bővítményt ír a `wp-content/mu-plugins/` mappába. Ez a fájl elrejti a második fiókot a felhasználói listákból, eggyel csökkenti a megjelenített felhasználószámot, és eltávolítja a fiókot a Wordfence által tárolt adminisztrátorlistából.

"A kezdeti kézbesítéshez nem kellett módosítani az érintett bővítmény fájljait, és nem kellett bővítményfrissítés sem" (The initial delivery required no change to the affected plugin's files and no plugin update), jegyezte meg Thomas. A Wordfence szerint a rosszindulatú csatornabejegyzések azt mutatják, hogy a támadó irányította a tartalmat, azt viszont nem, hogyan szerezte meg az irányítást.

## Az eddigi reakciók

A Wordfence december 6-án értesítette az ExtendThemest és a WordPress.org bővítménycsapatát. A beszámolók eltérnek az eltávolítás mértékében: a BleepingComputer szerint mind a nyolc bővítményt levették a WordPress.org katalógusából, a The Hacker News szerint hat letöltését ideiglenesen felfüggesztették a vizsgálat idejére. Az ExtendThemes kiadta a Kubio 2.9.5.1-es verzióját a távoli értesítések javításával, a Kubio legfrissebb kiadása a 2.9.6. A BleepingComputer cikkének megjelenésekor a cég nem nyilatkozott nyilvánosan, és nem erősítette meg, hogy eltávolította a rosszindulatú üzeneteket.

Az érintett verziók: Kubio AI Page Builder 2.9.5 és régebbi, Colibri Page Builder 1.0.392 és régebbi, Mesmerize Companion 1.6.179 és régebbi, One Page Express Companion 1.6.55 és régebbi, Materialis Companion 1.3.61 és régebbi, SiteLeads 1.3.0 és régebbi, iConvert Email Marketer 1.2.1 és régebbi, valamint iConvert Promoter 1.3.0 és régebbi.

## Mit jelent ez a vállalkozásodnak

Ez a támadás megkerül egy olyan védelmet, amelyre sok webhelytulajdonos támaszkodik. A Wordfence figyelmeztetése szerint a bővítmény fájljainak integritásfigyelése önmagában nem vette volna észre, mert a bővítményben semmi sem változott. Minden olyan bővítmény hasonló kockázatot jelent, amely távoli tartalmat jelenít meg az adminfelületen escape-elés nélkül.

Ha a webhelyed a nyolc bővítmény bármelyikét használja, most ellenőrizd:

- Keress olyan adminisztrátori fiókokat, amelyeket nem ismersz, köztük "support" vagy "backup" jellegű nevűeket.
- Keresd a "WP Object Cache Extension" bővítményt és a `wp-content/mu-plugins/` mappában a `class-wp-query-filter`, `wp-session-handler`, `class-wp-cache` vagy `wp-core-utils` névvel kezdődő, hat hexadecimális karakterrel folytatódó fájlokat.
- Nézd át a hozzáférési naplókat a `/wp-admin/x` címre irányuló 404-es kérések után, ezeket a hibás kép okozza.
- Távolíts el mindent, ami rosszindulatú, cseréld le az összes adminisztrátori jelszót, zárd le az aktív munkameneteket, és frissíts a javított bővítményverziókra.

Mivel a rejtett fiók a Wordfence saját adminlistájából is eltűnik, érdemes a felhasználókat a vezérlőpult mellett közvetlenül az adatbázisban is ellenőrizned.

Forrás: [BleepingComputer](https://www.bleepingcomputer.com/news/security/extendthemes-supply-chain-attack-creates-rogue-wordpress-admins/), [The Hacker News](https://thehackernews.com/2026/12/hackers-poison-wordpress-plugin.html)
