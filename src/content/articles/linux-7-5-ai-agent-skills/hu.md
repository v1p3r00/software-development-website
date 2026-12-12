---
title: "AI-ügynököknek szóló kernelfejlesztési skilleket nyújtottak be a Linux 7.5-be"
description: "Sasha Levin egy új agents/ könyvtár beolvasztását kérte Linus Torvaldstól öt skillel, amelyek a Fixes címkékben, stabil backportokban és KUnit tesztekben segítik az AI-asszisztenseket."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, linux-kernel, ai]
date: 2026-12-12 07:37
image: /articles/linux-7-5-ai-agent-skills/share-hu.jpg
---

Sasha Levin, az NVIDIA mérnöke és régóta aktív kernelfejlesztő pull requestet küldött Linus Torvaldsnak, amellyel AI-ügynököknek szóló skillek kerülnének a Linux kernel forrásfájába a 7.5-ös verzióban. A december 11-én, pénteken beküldött kérés egy új, legfelső szintű `agents/` könyvtárat javasol öt skillel, amelyek a gyakori kernelfejlesztési feladatokban adnak útmutatást az AI kódolóasszisztenseknek. A beküldésről beszámoló Phoronix szerint a döntés Torvaldsé lesz, amikor a hónap végén megnyílik a Linux 7.5 merge window. Torvalds az ünnepek miatt arra kérte a karbantartókat, hogy ebben a ciklusban korán küldjék be a pull requestjeiket.

A pull request egy mondatban így foglalja össze a célját: „Az agents/ könyvtár hozzáadása a kódolóasszisztenseknek szóló skillek otthonaként” (Add agents/ as a home for skills for coding assistants).

## Mit csinál az öt skill

A skillek az Agent Skills formátumot követik: minden skill külön könyvtárban van, a belépési pont egy `SKILL.md` fájl. Mindegyik a kernel meglévő folyamatdokumentációjára mutat, és csak azt teszi hozzá, amit az asszisztensek jellemzően elrontanak. A Phoronix szerint a készlet ez:

- **find-fixes**: meghatározza egy hibajavítás `Fixes:` címkéjét. Ha a hiba eredete nem állapítható meg, nem ad vissza címkét.
- **stable-tag**: eldönti, hogy egy javításnak a stabil kernelekbe kell-e kerülnie, és melyik kiadásokba.
- **find-siblings**: megkeresi ugyanazt a hibát a forrásfa más pontjain, ha elérhető, a Coccinelle segítségével, és jelenti a találatokat.
- **commit-message**: commit üzeneteket, cover lettereket és pull request szövegeket ír vagy ellenőriz, és röviden tartja őket.
- **writing-kunit-tests**: ezt Ted Ts'o, az ext4 karbantartója írta, és KUnit tesztek tervezésében, megírásában, ellenőrzésében és átnézésében segít.

Az első négy a kernel `coding-assistants.rst` dokumentumában leírt hibajavítási folyamatba illeszkedik. Szándékosan csak olvasnak: a pull request szerint „nem módosítanak fájlokat, nem hoznak létre commitokat vagy címkéket, és nem küldenek levelet” (do not change files, create commits or tags, or send mail).

## Honnan jött az ötlet

A javaslatról ősz óta folyik a vita. Az It's FOSS októberben írta meg, hogy Levin, aki a stabil és hosszú távon támogatott kernelfák egyik karbantartója, kétrészes patchsorozatot küldött a workflows és a ksummit levelezőlistára. Az első változat az `agents/` könyvtárat, egy MAINTAINERS bejegyzést és csak a find-fixes skillt tartalmazta.

A kiváltó ok gyakorlati probléma volt a stabil kernelek körüli munkában. Az It's FOSS szerint Ted Ts'o Hannes Reineckével folytatott beszélgetése után hozta fel a hibás `Fixes:` címkék kérdését, Reinecke ugyanis úgy becsülte, hogy ezek 15-20 százaléka téves. A rossz címkék azért számítanak, mert a stabil csapat ezek alapján dönti el, mely javításokat portolja vissza a régebbi kernelekre. Egy asszisztens, amely a címke javaslata előtt átnézi a Git-történetet, és bizonyíték hiányában nem találgat, közvetlenül erre ad választ.

## Vita a könyvtárról

Nem mindenkinek tetszik a felépítés. Több kernelfejlesztő ellenzi az új, legfelső szintű könyvtárat, szerintük a fájlok helye a `Documentation/` alatt van. Levin elismerte ezt, és megjegyezte, hogy a skillek Markdownban készültek, a szokásos kerneldokumentációtól eltérő szerkezettel. Greg Kroah-Hartman októberben egy külön kérdést is felvetett arról, hogy egyes eszközök azért hagyják figyelmen kívül a kernel útmutatását, mert hiányzik egy `AGENTS.md` fájl, Levin szerint ezt egy másik patch rendezi.

A Phoronixos Michael Larabel arra számít, hogy a skilleket beolvasztják, tekintve Torvalds érdeklődését az AI-eszközök iránt, de ez jóslat, nem döntés.

## Mit jelent ez a vállalkozásodnak

Ha a céged hozzájárul a kernelhez vagy saját kernelforkot tart karban, ez jelzés arra, hogy az AI-val segített patchkészítés egyéni szokásból a projekt által elfogadott folyamattá válik. Ha a skillek bekerülnek, a mérnökeid asszisztensei hivatalos referenciát kapnak arról, hogyan kezelje a kernel a Fixes és stable címkéket meg a commit üzeneteket, ami csökkentheti a review körök számát. A csak olvasó kialakítás belső használatra is jó minta: az ügynök vizsgálódjon és javasoljon, a commit és az e-mail maradjon emberi kézben. Ha saját kódbázisodhoz írsz agent skilleket, a kernel készlete a 7.5 merge window lezárulta után konkrét, alaposan átvilágított sablon lehet.

Forrás: [Phoronix](https://www.phoronix.com/news/AI-Agent-Skills-For-Linux-7.5), [It's FOSS](https://itsfoss.com/news/linux-ai-agent-skills-directory-proposal/)
