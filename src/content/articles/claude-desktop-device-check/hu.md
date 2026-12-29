---
title: "Bírálatok után eltávolította az Anthropic a Claude Desktop be nem jelentett eszközvizsgálatát"
description: "Az összetevő akár 136 adatot is ki tudott olvasni a gépről. Az Anthropic csalás elleni tesztnek, a bírálók kémprogramnak nevezik."
cover: "/images/library/lib-security-cctv/cover.webp"
coverAlt: "Térfigyelő kamera egy oszlopon"
coverCredit: "Fotó: Holzklöppel / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Surveillance_camera_in_K%C3%B6nigsdorf.jpg"
tags: [it-hírek, security, privacy, ai]
date: 2026-12-29 07:48
image: /articles/claude-desktop-device-check/share-hu.jpg
---

Az Anthropic eltávolított egy eszközvizsgálatot a Claude Desktop alkalmazásból, miután külső fejlesztők megtalálták és leírták. A cég nyilvánosan nem jelentette be ezt az összetevőt, amely a fájlneve alapján Umber Finch néven lett ismert. A The Next Web és a Sulat szerint a 2026. december 28-i 20.3155.2 és 19.39161.8 verzió már nem tartalmazza.

A vizsgálat létét Addy Osmani, az Anthropic munkatársa december 27-én erősítette meg az X-en. Közlése szerint néhány Claude Desktop-fiókon futó teszt volt, amellyel a fiókfarmokat és a Claude-hozzáférést továbbértékesítőket akarták kiszűrni. A Sulat magában az alkalmazásban is talált egy rövid megjegyzést, amely az Anthropic csalás elleni kódjának nevezi a fájlt.

## Mit tudott kiolvasni

A fájlt a LiteLoaderCC, egy nem hivatalos bővítményprojekt fejlesztői vizsgálták meg. Titkosítva érkezett az alkalmazással, a kulcsot és az ellenőrizendő adatok listáját pedig az Anthropic szervere küldte hozzá.

Windowson, internet nélkül futtatva 136 mezőből álló jelentést készített. Ezek között volt:

- a Windows gépazonosítója és a biztonsági chip kulcsai
- a felhasználónevek, az időzóna és a nyelvi beállítások
- a vírusirtó állapota, a lemeztitkosítás és a virtuális gépre utaló jelek
- a helyi hálózati címek, a proxybeállítások és a nyitott portok
- az, hogy a gép céges hálózathoz tartozik-e

Öt másodpercig a billentyűleütéseket és az egéreseményeket is számolta. Azt nem rögzítette, melyik billentyűt nyomták meg.

A teljes lista azt mutatja, mire volt képes az összetevő. Azt nem, hogy mit küldött el. A fejlesztők egyetlen éles munkamenetet rögzítettek, ebben a szerver 26 ellenőrzést kért. A válasz egy része titkosított volt, ezért nem tudták végig elolvasni. A Sulat nem talált bizonyítékot arra, hogy mind a 136 mezőt valaha feltöltötték volna.

## Beszélgetéseket nem találtak a jelentésekben

Osmani azt írta, hogy a vizsgálat nem olvasta a beszélgetéseket, és a tesztet kikapcsolták. A külső elemzés ezzel összhangban van, mert a fejlesztők nem találtak a csevegések tartalmára irányuló lekérdezést. Hozzáteszik, hogy nem minden parancsot tudtak megfejteni.

Olyan beállítást sem találtak, amellyel a felhasználó kikapcsolhatta volna. A Sulat ugyanerre az elemzésre hivatkozva azt írja, hogy az analitika letiltása sem állította le.

## Mit mondanak a bírálók

Nadim Kobeissi, a Symbolic Software igazgatója kémprogramnak nevezte az összetevőt, és a Claude törlését tanácsolta. Ugyanezt a szót használta Gergely Orosz, a The Pragmatic Engineer szerzője is, aki letörölte az alkalmazást, és azt írta, hogy ez átlép egy határt. Egy nyilvános X-megjegyzés szerint az eszközadatok hozzájárulás nélküli begyűjtése megfelel a kémprogram egyik szokásos meghatározásának.

A LiteLoaderCC visszafogottabb volt, és jelezte, hogy a jelentésével nem pánikot akar kelteni.

A kémprogram a bírálók minősítése. Az biztos, hogy a vizsgálat létezett, néhány fiókon lefutott, és nyilvánosan nem jelentették be. Sok online szolgáltatás vizsgál eszközöket csalások kiszűrésére. A vita arról szól, hogy ez mennyi mindent tudott kiolvasni, és miért maradt rejtve.

## Amire az Anthropic nem adott választ

- hány fiók vett részt a tesztben
- pontosan milyen adatokat gyűjtöttek, és meddig őrzik őket
- tiltottak-e ki bárkit emiatt
- került-e másik vizsgálat a helyére

Az adatvédelmi szabályzat a csalások megelőzéséhez az eszköz típusát, az operációs rendszert és az azonosítókat említi. A The Next Web szerint vírusirtóról, billentyűzetről vagy egérről nincs benne szó.

Osmani nyitva hagyta, visszatér-e a vizsgálat. Azt írta, többet árulnak el a működéséről, ha úgy döntenek, hogy beépítik a visszaélések elleni védelembe. Egy későbbi válaszában közölte, hogy nem vett részt a módosításban, és magasabb mércét kért a jövőre nézve.

Idén ez a második ilyen eset. Az Anthropic júliusban a Claude Code-ból távolított el rejtett kódot, amely arra utaló jeleket keresett, hogy a felhasználó Kínában van.

## Mi a teendő

A fájl először egy december 15-i linuxos kiadásban tűnt fel. A december 24-i 20.3155.1 Windowson, Macen és Linuxon is tartalmazza még. Nézd meg az alkalmazás verzióját, és frissíts legalább a 20.3155.2-re. Ha a 19-es sorozatot használod, a 19.39161.8 kell. Az Anthropic szerint a teszt már ki van kapcsolva, a frissítés viszont a fájlt is eltávolítja.

## Mit jelent ez a vállalkozásodnak

Sok cégnél szabály írja elő, mit gyűjthet egy szoftver a munkahelyi gépekről. Ha a csapatod Claude Desktopot használ, ellenőrizd a telepített verziókat, és jegyezd fel az esetet a szoftvernyilvántartásban. Ha tudnod kell, hogy a gépeid részt vettek-e a tesztben, kérdezd meg írásban az Anthropic ügyfélszolgálatát, mert ez az adat nem nyilvános. Ugyanezeket a kérdéseket minden olyan szállítónak érdemes feltenni, amelynek a programja céges gépeken fut.

Források: [The Next Web](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic), [Sulat](https://news.sulat.com/2026/12/28/claude-desktop-device-check/)
