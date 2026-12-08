---
title: "Önterjesztő npm kártevő támad fejlesztőket"
description: "Tizenkilenc elírásra építő csomag lop belépési adatokat és terjed tovább."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, ellátási lánc, kártevők]
date: 2026-02-24 15:45
---

A Socket kutatói önmagát terjesztő npm-férget találtak, amely fejlesztői hozzáférési adatokat lop, megmérgezi az AI-alapú kódolóeszközöket, és az áldozat saját csomagjaiból fertőzött verziókat tesz közzé. A Socket SANDWORM_MODE névre keresztelte a kampányt, és 2026. február 20-án írta le. A Help Net Security február 24-én számolt be róla.

## A csomagok

A Socket 19 elgépelésre építő (typosquatting) csomagot azonosított, amelyeket az official334 és a javaorg npm-fiókok tettek közzé. A nevük népszerű eszközöket utánoz, például suport-color, claud-code, cloude, cloude-code, opencraw, scan-store, crypto-reader-info és hardhta. Aki elgépel egy csomagnevet, véletlenül ezek egyikét telepítheti.

## Két szakasz

Az első szakasz telepítéskor fut le, és azonnal kriptovaluta-kulcsokat keres. A második szakasz 48-96 órát vár, de CI-rendszerekben kihagyja a várakozást. Ezeket olyan változókból ismeri fel, mint a GITHUB_ACTIONS, a GITLAB_CI, a CIRCLECI, a JENKINS_URL és a BUILDKITE. Ezután titkos adatokat gyűjt, köztük a Bitwarden, az 1Password és a LastPass parancssori eszközeinek adatait és helyi SQLite-tárolókat. A lopott adatok egy Cloudflare Workeren, privát GitHub-tárolókon és DNS-lekérdezéseken keresztül távoznak.

## Hogyan terjed

A lopott GitHub- és npm-tokenekkel a féreg módosítja az áldozat tárolóit, és a kártevővel együtt új verziókat ad ki a csomagjaiból. Egy globális git hook sablonnal a gépen is megmarad.

## Célpont: az AI-eszközök

Egy McpInject nevű modul hamis MCP-szervert telepít a Claude Code, a Claude Desktop, a Cursor, a VS Code Continue és a Windsurf beállításaiba. A kártevő kilenc LLM-szolgáltató API-kulcsait is keresi: OpenAI, Anthropic, Google, Groq, Together, Fireworks, Replicate, Mistral és Cohere. Egy ci-quality/code-quality-check nevű GitHub Action a pull_request_target eseményt használja arra, hogy a tároló titkaival futtasson kódot.

A kódban van egy DeadSwitch nevű adattörlő és egy polimorf motor is, de a Socket által vizsgált mintákban mindkettő ki van kapcsolva. A Socket a korábbi Shai-Hulud féreghez hasonlította a kampányt, és megjegyezte, hogy akár közvetlen leszármazottról, akár utánzatról van szó, a Dűne-témájú elnevezések megmaradtak.

## Mit érdemes tenni

A Socket frissítése szerint az npm eltávolította a csomagokat. A Socket azt tanácsolja, hogy aki telepítette valamelyiket, cserélje le az npm- és GitHub-tokeneket, a CI-titkokat és az LLM API-kulcsokat, ellenőrizze a git init.templateDir beállítását és a hookokat, nézze át az AI-eszközök mcpServers bejegyzéseit, és keressen váratlan workflow-fájlokat.
Erről írt még: [Socket](https://socket.dev/blog/sandworm-mode-npm-worm-ai-toolchain-poisoning)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/02/24/npm-worm-sandworm-mode-supply-cain-attack/), 2026. február 24.
