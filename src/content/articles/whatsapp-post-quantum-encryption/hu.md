---
title: "Kvantumbiztos titkosítást kap a WhatsApp, a kétszemélyes csevegésekkel kezdik"
description: "A Meta kvantumszámítógépnek is ellenálló védelemmel egészíti ki a végpontok közötti titkosítást mobilon és weben. 2027 első felében jön a folytatás."
cover: "/images/library/lib-mobile-smartphones/cover.webp"
coverAlt: "Öt okostelefon egymás mellett"
coverCredit: "Fotó: Kskhh / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:5_different_Smartphones.jpg"
tags: [it-hírek, security, messaging]
date: 2026-12-24 07:48
image: /articles/whatsapp-post-quantum-encryption/share-hu.jpg
---

A WhatsApp megkezdte a végpontok közötti titkosítás kiegészítését kvantumbiztos védelemmel. Elsőként a kétszemélyes üzenetváltások kapják meg mobilon és weben, jelentette be december 21-én az anyacég, a Meta. Az alkalmazás további részei és más platformok 2027 első felében következnek. Neked nem kell semmit tenned.

## Mi változik az alkalmazásban

Az új védelem hibrid. A WhatsApp mostani titkosítására épül rá egy olyan módszer, amely a kvantumszámítógépeknek is ellenáll, így ha a kettő közül az egyik meggyengül, az üzenet attól még nem válik olvashatóvá. Az alkalmazás és a szerverek közötti kapcsolat már korábban is hibrid védelmet kapott. Most a beszélgetőpartnerek közötti titkosítás következik.

A cél egy ismert támadási mód kivédése. A támadó ma elmenti a titkosított forgalmat, majd megvárja, amíg lesz olyan erős számítógép, amely fel tudja törni.

Néhány gyakorlati részlet hiányzik. A The Hacker News megjegyzi, hogy a Meta nem közölte, hány csevegés kapta már meg a frissítést, melyik appverzió kell hozzá, és hogyan ellenőrizheted egy adott beszélgetésnél. A WABetaInfo december 9-én egy kvantumbiztos ikont talált egy androidos bétában, de a funkciót a tesztelők akkor még nem érték el.

A Meta azt sem részletezi, milyen algoritmusokat használ a WhatsApp. Cégszinten a kulcsok egyeztetéséhez az ML-KEM, a digitális aláírásokhoz az ML-DSA mellett döntött. Mindkettő a NIST, az amerikai szabványügyi intézet szabványa.

## Miért siet a Meta

A Meta 2027 végéig szeretné befejezni a tervezett kvantumbiztos átállást az egész cégnél, a kritikus rendszerekkel kezdve. Az indoklás szerint a mesterséges intelligenciával segített friss kódfejtési kutatások csökkentették a használatban lévő szabványok becsült biztonsági tartalékát. A cég hangsúlyozza, hogy ettől a mai titkosítás még nem törhető fel.

Az amerikai hatóságok hasonlóan látják. A Fehér Ház kiberbiztonsági igazgatósága, az NSA és a CISA december 2-án azt közölte, hogy az új eredmények nem jelentenek azonnali és széles körű veszélyt, de gyors frissítést sürgettek. Az OpenAI és az Anthropic december 6-án azt írta, hogy a figyelmeztetés mögötti gyengeségeket az ő kutatóik találták meg, az új kvantumbiztos szabványokat pedig ez nem érinti.

A Microsoft a múlt héten szintén előrehozta a határidejét, 2029-ről 2027 végére, írja a The Hacker News.

## Az aláírások és a tanúsítványok következnek

A Meta azért kezdte a titkosítással, mert az elmentett üzeneteket később is meg lehet támadni. Most az aláírások és a tanúsítványok cseréjét is gyorsítaná. Egy kapcsolat ugyanis lehet kvantumbiztosan titkosított úgy is, hogy a másik fél azonosítása még régi típusú tanúsítványon múlik.

A cégen belül egy eszköz naponta átnézi a kódot, megkeresi a régi titkosítás új használatait, és feladatot ad a felelős csapatnak. Ahol még nem lehet váltani, ott erősebb hagyományos kulcsra térnek át, de ezt a Meta csak átmeneti megoldásnak tekinti.

## Nem a WhatsApp az első

A Signal 2023 szeptemberében, az Apple iMessage 2024 februárjában kapott hasonló védelmet. A különbség a méret. A WhatsAppot havonta több mint 3 milliárdan használják, és 2016 áprilisa óta alapból végpontok között titkosítja a csevegéseket.

## Mit jelent ez neked

Tartsd frissen a WhatsAppot a telefonodon, a weben pedig a legújabb verziót használd. Bekapcsolni nem kell semmit, ezért légy gyanakvó, ha egy üzenet linken keresztül kérné a kvantumvédelem aktiválását.

A bejelentés először a kétszemélyes üzenetekre vonatkozik, ezért ne vedd biztosra, hogy a csoportjaid is ugyanezt a védelmet kapják. Az sem segít, ha valaki a feloldott telefonodhoz fér hozzá. A képernyőzár, a kétlépcsős azonosítás és a társított eszközök rendszeres átnézése továbbra is a leghasznosabb lépés.

Források: [Meta Engineering](https://engineering.fb.com/2026/12/21/security/accelerating-metas-migration-to-post-quantum-cryptography/), [The Hacker News](https://thehackernews.com/2026/12/whatsapp-begins-rolling-out-hybrid-post.html)
