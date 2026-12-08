---
title: "AI-robotoknak álcázzák jelszókereső pásztázásaikat a támadók"
description: "A GreyNoise szerint a forgalom az OpenAI, az Anthropic, a Google és a Perplexity robotjainak adja ki magát."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, web]
date: 2026-08-31 19:15
---

A támadók MI-webrobotok forgalmának álcázzák a nyilvánosan elérhető jelszavak és kulcsok keresését a GreyNoise fenyegetésfelderítő cég új kutatása szerint. A szkennerek az OpenAI, az Anthropic, a Google, a Perplexity és mások robotjainak nevét használják, miközben hozzáférési adatokat tartalmazó konfigurációs fájlokat keresnek. A Help Net Security 2026. augusztus 31-én számolt be az eredményekről.

## Mit talált a GreyNoise

2026. július 28. és augusztus 23. között a GreyNoise négy MI-cég hat robotnevét látta ugyanarról a HTTP-kliens ujjlenyomatról érkezni. Az előző 90 napban ugyanez az ujjlenyomat több mint 1500 különböző user agent szöveget használt. A hat MI-robotnév 824 IP-címről érkezett, és egyik sem esett az Anthropic, az OpenAI, a Google, a Perplexity vagy az Amazon által közzétett IP-tartományokba.

A forgalom 795 különálló /24-es hálózatból jött, így a hálózati tartomány szerinti tiltás nem gyakorlatias. Egyik kérés sem kérte le a /robots.txt fájlt, amelyből a valódi robotok megtudják, mely oldalakat látogathatják. Összehasonlításként az Anthropic valódi robotja forgalmának 12 százalékában használta a /robots.txt fájlt, és nem kért le hozzáférési adatokat tartalmazó fájlokat. Két Amazon-robotnév hamisított változata még gyakrabban jelent meg, olyan user agent szövegekkel, amelyeket az Amazon nem dokumentál.

## Mit keresnek a szkennerek

A kérések olyan fájlokat céloztak, amelyekben gyakran titkos adatok vannak: /.env, /.env.production, /.env.bak és /.aws/credentials, valamint privát kulcsokat és jelszótárakat. Ha egy webszerver tévedésből kiszolgál egy ilyen fájlt, kiszivároghatnak az adatbázis-jelszavak, az API-kulcsok vagy a felhőhozzáférés.

## Miért működik a trükk

Sok oldal ma külön kezeli az MI-robotokat, név alapján engedi vagy tiltja őket. A user agent azonban csak egy fejléc, amelyet a kliens maga választ. A kutatók szerint magában a kérésben semmi sem bizonyítja, hogy bármi igaz belőle. Azt is megjegyezték, hogy szinte minden munkamenet ugyanazt a webrobot címkét viseli, mint a valódi robotok forgalma, ami segít a szkenneléseknek elvegyülni a normál naplókban.

A GreyNoise nem tudja megmondani, hogy bármelyik kérés visszaadott-e fájlt, vagy kárt szenvedett-e bármely szervezet, és azt sem nevezi meg, ki áll a tevékenység mögött.

## Mit tehetnek az oldalak üzemeltetői

A GreyNoise közzétette a 824 IP-címet, a célzott útvonalakat és az MI-cégek hivatalos IP-listáit, hogy a rendszergazdák ellenőrizhessék saját naplóikat. A fő tanulság, hogy a robotokat a közzétett IP-tartományaik alapján kell ellenőrizni, nem a user agentben szereplő névre hagyatkozva. Ezen túl a konfigurációs fájlok, például a .env, soha ne legyenek elérhetők a webről, és minden valaha kiszivárgott titkos adatot le kell cserélni.

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/08/31/ai-crawlers-scan-exposed-credentials/), 2026. augusztus 31.
