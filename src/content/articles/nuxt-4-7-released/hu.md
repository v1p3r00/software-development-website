---
title: "Nuxt 4.7: három biztonsági javítás, 43%-kal kisebb szerverkód és eszközök AI-ügynököknek"
description: "A Vue-alapú webes keretrendszer kísérleti Nitro v3- és WebMCP-támogatást kapott. Ha felhasználói adatot gyorsítótárazol, frissítés után ürítsd a CDN-t."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-hírek, programming, web]
date: 2027-01-01 07:05
image: /articles/nuxt-4-7-released/share-hu.jpg
---

Három biztonsági hibát javít, és jóval kisebbre csomagolja az alkalmazások szerveroldali részét a Nuxt 4.7, a Vue-alapú weboldalak nyílt forráskódú keretrendszerének új verziója. Két kísérleti funkciót is hoz: a Nitro v3 szervermotor támogatását, és egy módszert, amellyel az oldal funkciói a böngészőben futó AI-ügynököknek is felkínálhatók. Az InfoQ 2026. december 31-én írt róla, és nagyjából 350 módosítást számolt a 4.6.4-es verzió óta.

## Először a biztonsági javítások

A három hibából kettő közepes besorolású.

- **Felhasználói adat a közös gyorsítótárban.** Akkor lehetsz érintett, ha helyettesítő karakteres gyorsítótár-szabályt (`cache`, `swr` vagy `isr`) használsz, és mellette egy oldalra pontosabb szabály is vonatkozik. Ilyenkor az egyik látogató `_payload.json` fájlja, amely az oldal adatait tartalmazza, másnak is kiszolgálható volt.
- **Megkerülhető útvonalszabályok.** A mindent elkapó oldalakon a szokatlan perjeleket tartalmazó cím kikerülhette például az `appMiddleware` szabályt. Ez egy korábbi, hiányos javítást egészít ki.
- **Fejlesztői szerver.** Egy alacsony besorolású hiba privát beállításokat fedhetett fel, ha a `nuxt dev` nem megbízható hálózatról is elérhető. Az éles oldalakat ez nem érinti.

A frissítés önmagában nem törli a már eltárolt fájlokat. Ha személyes adatot tartalmazó oldalon használsz ilyen szabályt, a Nuxt csapata azt tanácsolja, hogy ürítsd ki az összes CDN- és peremgyorsítótárat, amely `_payload.json` fájlt tárolhat.

## Kisebb és gyorsabb

A csapat mérése szerint egy kezdő projekt szerverkódja 2,17 MB-ról 1,23 MB-ra csökkent, ami 43%-os megtakarítás. A szerveroldali renderelés másodpercenként 245 helyett 292 kérést bírt. A látogatóknak elsőre letöltendő adat 80,4 kB-ról 66,3 kB-ra esett.

A Nitro az a motor, amely a szerveren futtatja a Nuxtot. Ha a projekthez hozzáadod a `nitro` csomagot, a 3-as verzióra vált, ha eltávolítod, visszaáll. Egy nagyjából 170 oldalas tesztalkalmazásban a kezdőlap 33%-kal több kérést szolgált ki, mint a Nitro v2-vel. A v3 még kiadásra jelölt változat, ezért külön ágon érdemes kipróbálni, élesben nem. Az útvonalminták is másként működnek, a `/blog/*` például a mélyebb címekre is illeszkedik.

## Eszközök AI-ügynököknek

A WebMCP egy javasolt módszer arra, hogy egy weboldal közölje a böngésző AI-ügynökével, milyen műveleteket kínál. A Nuxtban a fejlesztő egy `@tool` megjegyzéssel jelölheti meg a komponens függvényét. A sablonhoz kötött függvényekkel az ügynök csak azt teheti meg, amit egy látogató kattintással, a letiltott gombokat pedig nem használhatja.

A funkció alapból ki van kapcsolva. Egyelőre csak a Chrome korai előzetesében, külön kapcsolóval működik, más böngészőben semmi sem történik.

Újdonság a beállítások ellenőrzése is. A fejlesztők Zod, Valibot vagy ArkType segítségével írhatják le az értékeket. Ha egy kötelező érték hiányzik vagy hibás, a szerver nem indul el, és egyszerre felsorolja az összes gondot.

## Mit jelent ez a vállalkozásodnak

Ha az oldalad Nuxtra épül, három dolgot kérdezz meg a fejlesztődtől: melyik verzió fut, gyorsítótárba kerülnek-e az ügyféladatokat tartalmazó oldalak, és mikor lesz meg a frissítés.

A frissítő parancs az `npx nuxt upgrade --dedupe`. A Nuxt 4.7-hez legalább Vue 3.5.46 kell. A DevTools már nem települ magától, ezért aki használja, annak külön kell felvennie. Próbáld ki a frissítést tesztkörnyezetben, élesítsd, majd ürítsd a gyorsítótárat.

A Nitro v3 és a WebMCP ráér. Akkor érdemes velük kísérletezni, ha azt tervezed, hogy AI-ügynökök is foglalhassanak, kereshessenek vagy rendelhessenek az oldaladon.

Forrás: [Nuxt](https://nuxt.com/blog/v4-7), [InfoQ](https://www.infoq.com/news/2026/12/nuxt-4-7-mcp/)
