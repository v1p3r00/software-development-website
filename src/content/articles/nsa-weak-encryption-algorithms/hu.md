---
title: "Megnevezték a legveszélyeztetettebb titkosítási eljárásokat az AI-laborok felfedezései után"
description: "A DSA, a régi Diffie-Hellman-csoportok és a párosításalapú kriptográfia sürgős. A P-256 és az Ed25519 kivezetését is előrehozta a NIST."
cover: "/images/library/lib-us-capitol/cover.webp"
coverAlt: "Az amerikai Capitolium Washingtonban, alkonyatkor"
coverCredit: "Fotó: Martin Falbisoner / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Capitol_at_Dusk.JPG"
tags: [it-hírek, security]
date: 2027-01-01 07:48
image: /articles/nsa-weak-encryption-algorithms/share-hu.jpg
---

Öt amerikai hivatal 2026. december 30-án közzétette, mely titkosítási eljárásokat veszélyeztetik leginkább az amerikai AI-laborok friss matematikai felfedezései. A közös nyilatkozatot az NSA, a CISA, a NIST, a nemzeti hírszerzés igazgatójának hivatala és a nemzeti kiberigazgató hivatala adta ki. Ugyanaznap a NIST szigorította több elterjedt algoritmus kivezetésének ütemtervét.

A hivatalok nem hozták nyilvánosságra a felfedezéseket, és gyakorlati támadást sem írtak le. Egy december 2-i közös nyilatkozat szerint a felfedezések nem jelentenek azonnali és széles körű veszélyt. A The Hacker News szerint ez az értékelés nem változott.

## Három csoport, amellyel kezdeni kell

A nyilatkozat szerint ezeket azonnal le kell cserélni jóváhagyott megoldásra:

- **DSA,** egy régi digitális aláíró algoritmus, amelyet a NIST már korábban is tiltott
- **elavult Diffie-Hellman-csoportok,** például a 22-es, 23-as és 24-es IKE-csoport, amelyek régebbi VPN-beállításokban fordulnak elő
- **párosításalapú elliptikus görbés kriptográfia,** amelyet egyes különleges aláíró és azonosító rendszerek használnak

## Az elterjedt görbéknél is gyorsítani kell

A második csoport jóval elterjedtebb. Ide a prímtest feletti elliptikus görbékre épülő eljárások tartoznak, a P-384 és a P-521 kivételével. Ilyen a sok webes tanúsítványban használt P-256 és az SSH-kulcsoknál népszerű Ed25519.

A nyilatkozat itt is gyors átállást kér, de ezeket a görbéket nem sorolja a legsürgősebb csoportba. Ez fontos különbség, mert a címek alapján úgy tűnhet, hogy minden elliptikus görbés titkosítást feltörtek.

## A NIST új ütemterve

A NIST december 30-án frissítette az átállásról szóló oldalát. A legfontosabb időpontok:

- **Most:** a 384 bitnél kisebb görbék, köztük a P-256 és az Ed25519, elavultnak számítanak, a NIST a lecserélésüket javasolja. A régebbi típusú paraméterekkel használt klasszikus Diffie-Hellman már nem megengedett.
- **2027. december 31. után:** a kisebb görbék tiltottak lesznek. A meglévő aláírások ellenőrzése és a már védett adatok megnyitása továbbra is megengedett.
- **2028. december 31. után:** az RSA és a nagyobb görbék, például a P-384 is elavultnak számítanak.
- **2032. december 31. után:** a terv szerint általánosan tiltják a kvantumszámítógéppel feltörhető nyilvános kulcsú algoritmusokat.

Ezek a szabályok az amerikai szövetségi rendszerekre kötelezőek. Máshol is sok cég és szoftvergyártó igazodik a NIST-hez, ezért az időpontok az Európában árult termékekre is hatással lesznek.

## Mire kell átállni

A NIST a saját posztkvantum szabványait ajánlja. A kulcsok egyeztetésére az ML-KEM, a digitális aláírásra az ML-DSA vagy az SLH-DSA való. Az intézet továbbra is bízik ezeknek a szabványoknak a biztonságában.

A NIST oldala a nyilvános kulcsú algoritmusokkal foglalkozik. Nem ír a szimmetrikus titkosításról, például az AES-ről, amely a tárolt fájlokat és a kulcsegyeztetés után a kapcsolat tartalmát védi.

A brit kiberbiztonsági központ, az NCSC is kiadott egy nyilatkozatot. Vezetője, Richard Horne szerint az amerikai frissítés nem változtat a posztkvantum átállás megítélésén. A nagy értékű és kritikus brit rendszereknek 2031. január 1-ig kell végrehajtaniuk a legfontosabb lépéseket.

## Mit jelent ez a vállalkozásodnak

A legtöbb kis cég nem maga választ algoritmust. Ezt a böngésző, a tárhelyszolgáltató, a VPN és a felhőszolgáltatás dönti el. A te feladatod megtalálni, hol maradtak régi beállítások.

- **Kezdd a VPN-nel.** Kérdezd meg az üzemeltetőt, be van-e kapcsolva a 22-es, 23-as vagy 24-es IKE-csoport, és kapcsoltasd ki.
- **Keresd meg a DSA-kulcsokat.** Régi SSH-szerverek, hálózati eszközök és aláíró programok még elfogadhatják őket.
- **Írd össze a tanúsítványokat és kulcsokat.** Jegyezd fel, hol használtok P-256-ot, Ed25519-et és RSA-t, ki adta ki, és mikor jár le.
- **Kérj időpontot a szállítóktól.** A tárhely-, fizetési és mentési szolgáltatónak meg kell tudnia mondani, mikortól támogatja az ML-KEM-et és az ML-DSA-t.
- **Ne cserélj le mindent kapkodva.** A P-256-nak és az Ed25519-nek van átmeneti ideje. Élő webshopon vagy belépési rendszeren csak teszt után módosíts, mert a régebbi eszközök nem biztos, hogy tudnak majd csatlakozni.

Tartsd frissen a szoftvereket is. Az új algoritmusok támogatása többnyire a böngészők, operációs rendszerek és szerverek szokásos frissítéseivel érkezik. Saját titkosító kódot ne írj erre a célra.

Forrás: [NSA joint statement](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/), [NIST](https://csrc.nist.gov/projects/crypto-transitions), [The Hacker News](https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html)
