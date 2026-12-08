---
title: "Jelszó nélkül szerez Microsoft 365-hozzáférést a MadApe adathalász készlet"
description: "A Group-IB szerint az eszközkódos bejelentkezéssel szerez hozzáférési és frissítési tokeneket."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, kártevők]
date: 2026-11-30 12:15
---

A MadApe nevű adathalász készlet úgy veszi át a Microsoft 365 fiókokat, hogy soha nem kér jelszót. Ehelyett ráveszi az áldozatokat, hogy a Microsoft saját device code folyamatán keresztül hagyjanak jóvá egy bejelentkezést. A készletet a Group-IB kutatói, Mansour Alhmoud és Faraz Ali dokumentálták, eredményeikről Sinisa Markovic írt a Help Net Securityn 2026. november 30-án.

## Hogyan működik a támadás

A támadás egy adathalász e-maillel kezdődik, amelyhez SharePoint fájlmegosztási értesítésnek álcázott PDF tartozik, gyakran a célpont saját arculatával vagy e-mail-aláírásaival. A PDF egy köztes oldalra visz, amely vagy SharePoint stílusú hozzáférési oldal, vagy emberi ellenőrzés. Az ellenőrzés véletlenszerűen egyedi CAPTCHA, szövegbevitel, képválasztás vagy nyomva tartandó gomb, ami segít kijátszani az automatikus biztonsági szkennereket.

Az áldozat ezután egy device code-ot lát, amelyet a készlet a Microsofttól kért. Rákattintva a kód a vágólapra kerül, egy Open File gomb pedig a microsoft.com/devicelogin oldalra viszi az áldozatot, ahol beilleszti és bejelentkezik. A háttérben a készlet folyamatosan lekérdezi a Microsoft token végpontját. Amint az áldozat bejelentkezik, megszerzi a hozzáférési tokent, és ahol lehet, a hozzáférést életben tartó frissítő tokent is.

Az adathalász oldalak soha nem kérnek jelszót. Mivel a bejelentkezés valódi Microsoft domainen történik, a kutatók szerint megbízhatóbbnak tűnik, mint a klasszikus jelszólopás, és a sikeres bejelentkezés a többfaktoros hitelesítést is teljesítheti.

## Csalik és nyelvek

A sablonok a SharePointot, a OneDrive-ot, a Microsoft Teamst, az Adobe Acrobatot, a DocuSignt és a Microsoft bejelentkezési oldalait utánozzák. Egy német Teams csali hangposta-értesítést használ. A csalik legalább kilenc nyelven léteznek, köztük angolul, franciául, héberül, finnül és izlandiul, és többnyire kifizetésekről, számlákról, szerződésekről és számlakivonatokról szólnak. A héber e-mailek izraeli címzetteket céloztak. A Group-IB szerint a sablonok ugyanannak az adathalász keretrendszernek a különböző felületei.

## Infrastruktúra

Az üzemeltetői panel, amelynek bejelentkezési oldaláról a készlet a nevét kapta, legalább öt domainen jelent meg, a legkorábban 2026. augusztus 19-én egy németországi szerveren. A Group-IB 155 gyökérdomaint térképezett fel, és ezek közül 97-en találta meg a készletet. A legtöbbet 2026 június közepe és augusztus vége között regisztrálták, 86,4 százalékukat a Dynadotnál. Kilenc legitim weboldalt, amely átirányító oldalakat tárolt, valószínűleg feltörtek. A Group-IB a kampányt nem kötötte ismert csoporthoz.

## Védekezés

Azok a szervezetek, amelyeknek nincs szükségük a device code folyamatra, blokkolják azt a Microsoft Entra ID feltételes hozzáférési szabályaival. A felhasználók gyanakodjanak minden váratlan kérésre, amely device code beírását kéri. A Group-IB YARA szabályokat és kompromittálódási jeleket tett közzé [jelentésében](https://www.group-ib.com/blog/madape-microsoft-device-code-phishing-kit/).

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/11/30/madape-phishing-kit-microsoft-365-device-code/), 2026. november 30.
