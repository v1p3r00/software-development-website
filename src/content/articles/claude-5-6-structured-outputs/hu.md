---
title: "A Claude 5.6 ritkán eltérhet a JSON-sémától, és a hibás válaszért is fizethetsz"
description: "Az Anthropic dokumentációja szerint a Claude 5.5 utáni modelleknél külön jelzés mutatja a sémahibát. A fejlesztőknek ezt feldolgozás előtt kell nézniük."
cover: "/images/library/lib-keyboard-programmer/cover.webp"
coverAlt: "Klasszikus IBM Model M mechanikus billentyűzet"
coverCredit: "Fotó: Wilfredo Rodríguez (Wilfredor) / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:IBM_Model_M_Spanish_layout_Keyboard.jpg"
tags: [it-hírek, ai, programming]
date: 2026-12-24 07:16
image: /articles/claude-5-6-structured-outputs/share-hu.jpg
---

Ha a Claude 5.6-tal készíttetsz JSON-t, minden válasznál eggyel több dolgot kell ellenőrizned. Az Anthropic Structured Outputs funkcióról szóló dokumentációja szerint ritkán előfordulhat, hogy a válasz nem felel meg a kért sémának. A változásról december 22-én a Notebookcheck írt, és a garantált JSON végeként mutatta be.

A Structured Outputs az API azon funkciója, amellyel a modell kötött formátumban válaszol, így egy program külön munka nélkül be tudja olvasni az eredményt.

## Mit ír a dokumentáció

A funkció megmaradt, és a célja sem változott. Az oldal szerint a Claude a sémát követő JSON-t ad vissza. Ezután jön a kivétel: ritka esetben a válasz eltérhet a sémától, a Claude 5.5 utáni modelleknél pedig egy stop reason jelezheti, hogy ez történt.

A stop reason az API-válasz egyik mezője, amely megmutatja, miért hagyta abba a modell az írást. Az Anthropic azt tanácsolja, hogy a kimenet feldolgozása előtt nézd meg. A választ egy elutasítás vagy a tokenkorlát is idő előtt lezárhatja.

A költségről röviden ír az oldal: ha a Claude nem tudja követni a sémát, a választ ettől még kiszámlázhatják. Azt nem közli, milyen gyakori ez.

## Mit tesz hozzá a Notebookcheck

A Notebookcheck részletesebb. Az alábbi pontokat a fő dokumentációs oldalon nem találtuk meg, ezért a lap értelmezéseként kezeld őket:

- a közvetlen API sikeresnek jelzi az ilyen kérést, és a `schema_enforcement_failed` jelölést teszi rá
- az alkalmazás üres vagy hiányos JSON-t kaphat, vagy elmaradhat egy eszközhívás
- a hivatalos SDK-k nem próbálkoznak újra maguktól
- az Amazon Bedrock ugyanilyen helyzetben hibát ad vissza
- kötegelt feldolgozásnál a hibás elem is sikeresként szerepelhet, és fizetni kell érte
- a Claude 5.5-öt és a korábbi modelleket ez nem érinti

A lap kedvező változásokat is említ. Az újabb modelleknél megszűnik a Claude 5.5 néhány sémakorlátozása, a szigorú eszközök felső határa pedig kérésenként 20-ról 256-ra nő.

## További korlátok, amelyekről jó tudni

A hivatalos oldalon más olyan részletek is vannak, amelyek elronthatnak egy integrációt. Streamelés közben a hosszú szünetekben az API `ping` eseményeket küld, ezek között akár 30 másodperc is eltelhet. A webes keresés működik JSON-kimenettel, de a JSON-ban nem lesznek forráshivatkozások. A szövegek hosszát az API nem kényszeríti ki, ezt a saját kódodnak kell ellenőriznie.

A régebbi `output_format` mező elavult. A séma helye most az `output_config.format`, amelyhez nem kell béta fejléc.

## Mit jelent ez a vállalkozásodnak

Ha a szoftvered a Claude segítségével olvas be számlákat, válogat e-maileket vagy tölt ki űrlapokat, az 5.6-os verzióra váltás előtt ezeket nézesd meg a fejlesztőddel:

- A kód ellenőrizze a stop reason mezőt, mielőtt felhasználja a JSON-t.
- A tartalmat nálatok is vizsgálja valami, a kötelező mezőkkel és a hosszokkal együtt.
- Legyen újrapróbálkozás, de felső korláttal, hogy az ismétlődő hiba ne növelje a számlát.
- A streamelés időkorlátja legyen hosszabb 30 másodpercnél.
- A hibás esetek jussanak el egy emberhez, ne tűnjenek el.

Ezek az ellenőrzések bármelyik AI-szolgáltatónál hasznosak. Egy válasz tökéletesen megfelelhet a sémának úgy is, hogy rossz összeg vagy név van benne, ezért a fontos adatokat külön is ellenőrizni kell.

Források: [Notebookcheck](https://www.notebookcheck.net/Anthropic-announces-Claude-5-6-kills-guaranteed-JSON-outputs-and-bills-you-when-it-fails.1485918.0.html), [Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
