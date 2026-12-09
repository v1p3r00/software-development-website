---
title: "Az Ethereum Foundation szerint már nem biztonságos a BN254 görbe, kivonulásra kéri a Tornado Cash felhasználóit"
description: "A Tornado Cash és más SNARK-alapú rendszerek alatt dolgozó görbét klasszikus támadókkal szemben is gyengének kell tekinteni, mondják a kutatók."
cover: "/images/library/lib-crypto/cover.webp"
coverAlt: "Bitcoin érme egy laptop billentyűzetén"
coverCredit: "Fotó: Satheesh Sankaran / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Bitcoin_on_Laptop_Keyboard.jpg"
tags: [it-hírek, biztonság, kriptográfia, kriptovaluta]
date: 2026-12-09 07:36
---

Az Ethereum Foundation arra kéri a Tornado Cash nevű kriptokeverő szolgáltatás felhasználóit, hogy vegyék ki a pénzüket. A szervezet kutatói ugyanis arra jutottak, hogy a BN254, a nullaismeretű bizonyítások sok rendszerében használt elliptikus görbe már nem megbízható. A december 6-án, vasárnap megjelent blogbejegyzésben Justin Drake és Antonio Sanso azt írta: „a BN254-et mostantól nem biztonságosnak kell tekinteni, a klasszikus, nem kvantumos támadókkal szemben is”.

A figyelmeztetés azért súlyos, mert a BN254 nem egy szűk körben használt eszköz. A bejegyzés szerint erre épít „a Tornado Cash és más SNARK-alapú rendszerek az Ethereumon és más hálózatokon”.

## Mit mond az alapítvány

Az alapítvány hangsúlyozta, hogy az Ethereum alaphálózata biztonságban van. A Decrypt szerint a bejegyzés így fogalmaz: „Az Ethereum L1 nincs veszélyben. A hagyományos tárcákban tartott ETH és tokenek nem érintettek, nincs teendő.”

A Tornado Cash felhasználóinak viszont azt javasolják, hogy „az elkövetkező hetekben nyugodtan vegyék ki a pénzüket”. A kutatók hozzátették: „Ne essenek pánikba és ne siessenek: betétenként egy tranzakcióval lehet kivenni.” Azt tanácsolják, hogy a pénzt saját kezelésű tárcába vegyék ki, minden kivételhez új címet használjanak, és soha ne adják ki a betéthez tartozó jegyzetet, amelyet „a betét kulcsának” neveztek. Arra is figyelmeztettek, hogy hamis weboldalak és álságos „visszaszerző” szolgáltatások jelenhetnek meg.

A BN254-re épülő más adatvédelmi eszközöket is érinti a probléma, köztük a Railgunt és a Privacy Poolst. A BN254-bizonyításokat használó rollupoknak, hidaknak és alkalmazásoknak azt javasolták, hogy vizsgálják felül többrétegű védelmüket, bár a bejegyzés szerint „a legtöbb Ethereum-alkalmazás nem érintett”.

A bejegyzés nem magyarázta el a gyengeség technikai részleteit, és azt sem, hogyan fedezték fel.

## Mozgalmas hét a kriptográfiában

A figyelmeztetés egy feszült hét végén érkezett. Szerdán az amerikai Nemzetbiztonsági Ügynökség (NSA) a kvantumbiztos kriptográfiára való gyorsabb átállást sürgette, MI-cégek által bizalmasan jelzett felfedezésekre hivatkozva. Szombaton az Anthropic és az OpenAI közölte, hogy modelljeik gyengeségeket találtak „az internetet védő kriptográfia egy részében”, de az érintett rendszereket nem nevezték meg, és szerintük nincs „azonnali fenyegetés”. Az Ethereum Foundation nem kötötte össze a BN254-ről szóló megállapítását ezekkel a bejelentésekkel.

Vitalik Buterin szerint „az adatvédelem az egyik olyan terület, amelyet tovább tart kvantumbiztossá tenni”. Azt javasolta, hogy egyelőre kevesebb pénzt tartsanak kvantumtámadásra érzékeny adatvédelmi protokollokban, és sürgette az EIP-8288 javaslat elfogadását.

## Megindult a pénz

A felhasználók már lépnek. A Crypto Briefing szerint a figyelmeztetés után nagyjából 28 900 ETH áramlott ki a Tornado Cashből, más oldalak pedig a következő napokban több tízmillió dollár értékű kivételről írtak.

A Tornado Cash múltja vitatott. Az amerikai pénzügyminisztérium 2022-ben szankciókat vetett ki rá, mondván, hogy 2019 óta több mint 7 milliárd dollárt mosott tisztára, köztük az észak-koreai Lazarus csoport által lopott pénzeket. A szankciókat 2025 márciusában feloldották. A fejlesztő Roman Stormot 2025 augusztusában elítélték engedély nélküli pénzátutalási üzlet működtetésére irányuló összeesküvés miatt, a többi vádpont újratárgyalását 2027 áprilisára tűzték ki.

## Mit jelent ez neked

Akinek Tornado Cash-, Railgun- vagy Privacy Pools-betétje van, kövesse az alapítvány tanácsát, és nyugodtan, betétenként vegye ki a pénzét, kizárólag a hivatalos felületen vagy megbízható eszközökkel. Az átlagos ETH- és tokentulajdonosoknak nincs teendőjük. A BN254-re építő fejlesztőknek érdemes már most tervezni az átállást más görbékre.

Forrás: [Decrypt](https://decrypt.co/384656/tornado-cash-users-told-to-calmly-withdraw-as-ethereum-foundation-flags-bn254-flaw), [The Block](https://theblock.co/news/ecosystems/2026-12-06-ethereum-foundation-says-widely-used-cryptography-is-weak-urges-tornado-cash-users-to-withdraw-funds-450811), [Crypto Briefing](https://cryptobriefing.com/tornado-cash-28900-eth-outflows-bn254/)
