---
title: "Kártékony másolás-beillesztést blokkol a böngészőben a Push Security"
description: "A funkció a ClickFix típusú támadások ellen szól."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Térfigyelő kamera egy oszlopon"
coverCredit: "Fotó: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-hírek, biztonság, adathalászat, böngészők]
date: 2025-12-18 11:15
---

A Push Security olyan funkciót indított, amely a böngészőben észleli és blokkolja a kártékony másolás-beillesztést, a ClickFix típusú támadások ellen. A Help Net Security 2025. december 18-án számolt be a bejelentésről.

## Mi az a ClickFix?

A ClickFix, más néven hamis CAPTCHA támadás arra veszi rá az áldozatot, hogy egy kamu webes feladványból, például CAPTCHA-ból vagy "oldalhiba" üzenetből kártékony kódot másoljon ki, és futtasson a saját gépén. Hasonlóan működnek az olyan változatok is, mint a FileFix. A kód lefutása után a támadók kártevőt telepíthetnek, jelszavakat és munkamenet-sütiket lophatnak, és gyakran zsarolóvírust is bevetnek.

A bejelentésben idézett jelentések szerint a ClickFix támadások száma egy év alatt 400%-kal nőtt, egy másik tanulmány hat hónap alatt 517%-os növekedést mért. Az Interlock zsarolóvírus-csoport gyakran alkalmazza a módszert pénzügyi, egészségügyi, kereskedelmi és önkormányzati áldozatok ellen.

## Hogyan működik az észlelés?

A Push figyeli a böngészőben a másolási eseményeket, és megkülönbözteti a legitim kódot, például a GitHubról származót, a kártékony szkriptektől. Kártékony szkript esetén megakadályozza a másolást, így az el sem jut a parancssorig. A cég szerint kevés a téves riasztás, és a normál munkát nem zavarja.

## ConsentFix

A Push bejelentette a ConsentFixet is, egy ClickFix-szerű technikát, amelyet kutatói egy héttel korábban találtak. Másolás-beillesztéssel vesz át fiókokat, és ha a felhasználó már be van jelentkezve, sem jelszó, sem többfaktoros hitelesítés nem kell hozzá, így a passkey-k is megkerülhetők.

Jacques Louw, a Push Security termékigazgatója szerint a ClickFix ma a támadók egyik leghatékonyabb eszköze, az új funkció pedig ott állítja meg őket, ahol kezdődnek: a böngészőben.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2025/12/18/push-security-malicious-copy-and-paste-detection/), 2025. december 18.
