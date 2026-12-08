---
title: "Fejlesztik a WireGuard v2-t az AI-alapú kódtörés ellen"
description: "Jason Donenfeld vezető fejlesztő megerősítette a munkát, mert tartani kell attól, hogy az AI feltöri a mai titkosítást."
cover: "/images/library/lib-linux-conference/cover.webp"
coverAlt: "Önkéntes számítógépet javít egy Linux-napi rendezvényen"
coverCredit: "Fotó: EnricoCastelli / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Hacker_repairs_a_computer_-_Linux_Day_in_Torino_2022.jpg"
tags: [it-hírek, linux, biztonság, nyílt forráskód]
date: 2026-12-04 18:15
---

Jason A. Donenfeld, a WireGuard VPN-protokoll megalkotója megkezdte a protokoll második változatán a munkát, arra hivatkozva, hogy az AI-támogatott matematika friss eredményei gyengíthetik a mai kriptográfiát. Donenfeld 2026. december 2-án a WireGuard levelezőlistáján jelentette be a munkát, a Phoronix december 4-én írt róla.

## Miért most

A Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries, and so forth című bejegyzés arra a nyilvános vitára reagál, amely az AI-eszközök által elért új matematikai eredményekről és azok kriptográfiai hatásairól szól. Donenfeld szerint a WireGuard-projekt tud erről, és aktívan keresi a továbblépés útját. A bejegyzés az NSA posztkvantum-kriptográfiára való átállásról szóló közleményére is hivatkozik.

Donenfeld azt írta, hogy már elkezdte vizsgálni a protokoll frissítését egy WireGuard v2-höz, de világossá tette, hogy a levelezőlista nem a közös tervezés helye.

## Változásra tervezve

A WireGuardot verziózott kriptográfiával tervezték. Ahelyett, hogy a felek sok algoritmus közül egyeznének meg, ami régebbi protokolloknál gondokat okozott, a WireGuard minden verziója egyetlen rögzített primitívkészletet használ. Ha ezeket feltörik, nő a verziószám, és új szoftver érkezik. Donenfeld szerint amikor valami eltörik, vagy remélhetőleg még előtte, új szoftvert adnak ki.

A nehézség az, hogy meg kell tartani a WireGuard erősségeit, a kis kódbázist, a sebességet és az egyszerű beállítást, miközben lecserélik a ma használt elliptikus görbés kriptográfiát. A posztkvantum algoritmusok kulcsai és üzenetei általában jóval nagyobbak. Donenfeld szavaival az elliptikus görbés kriptográfia egy kényelmi optimumban volt, amelytől most tovább kell lépni.

## Már ma elérhető védelem

Akit már most aggaszt a kérdés, annak nem kell várnia. A WireGuard ma is támogat egy opcionális, 256 bites előre megosztott kulcsot. Ha ezt biztonságos offline csatornán cserélik ki, az alagút biztonsága a szimmetrikus ChaCha20-kulcson múlik, nem az elliptikus görbéken, amelyeket a kvantumszámítógépek fenyegetnek. Ahol az offline csere nem megoldható, egy meglévő alagúton belül egy vagy több posztkvantum kulcscsere futtatható, és az eredmény az előre megosztott kulcs helyére tölthető. Donenfeld szerint egyes VPN-szolgáltatók már így tesznek.

## Még nincs menetrend

A bejegyzés nem ad kiadási menetrendet, nem nevez meg algoritmusokat, és specifikáció sincs még. A WireGuard a Linux-kernel része, és sok kereskedelmi VPN-szolgáltatás használja, így egy v2-t gondosan kell majd bevezetni az operációs rendszereken és a szolgáltatóknál.

A teljes üzenet a [WireGuard levelezőlistáján](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html) olvasható.

Forrás: [Phoronix](https://www.phoronix.com/news/WireGuard-v2-Development), 2026. december 4.
