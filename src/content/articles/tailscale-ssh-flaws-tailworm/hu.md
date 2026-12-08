---
title: "Hálózaton belüli továbblépést lehetővé tevő SSH-hibákat javított a Tailscale"
description: "Egy eszköz megszerzése után a támadó a hálózat más gépein is nagyobb jogosultságot szerezhetett volna."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Switchbe dugott hálózati kábelek"
coverCredit: "Fotó: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-hírek, biztonság, sérülékenységek, hálózat]
date: 2026-10-28 15:15
---

A Tailscale kijavított négy sebezhetőséget az SSH-funkciójában. Ezekkel egy támadó, aki már ellenőrzi a magánhálózat egyik eszközét, root jogot szerezhetett volna a hálózat más gépein. A javítás a 2026. október végén kiadott Tailscale v1.104.4-ben van. A Help Net Security október 28-án számolt be róla.

## A Tailworm jelentés

Erica Windisch, a Cyberdione Labs biztonsági kutatója 2026. október 23-án Tailworm néven tette közzé az eredményeket. A Tailscale WireGuardra épülő magánhálózatokat, úgynevezett tailneteket hoz létre. Az SSH-funkcióval a felhasználók a Tailscale-azonosítójukkal léphetnek be a tailnet gépeire, külön SSH-kulcsok nélkül.

A jelentés szerint egy támadó, aki feltört egy jóváhagyott eszközt, más szervereken root jogot szerezhet, de csak azokon, amelyeket a tailnet szabályzata engedélyez az adott eszköznek. A támadó regisztrációs kulcsokat is ellophat, és ezekkel valódinak látszó, idegen gépet adhat a hálózathoz. A kutató szerint laborteszteken a hozzáférés magától terjedhetett eszközről eszközre, innen a féreg elnevezés.

## A Tailscale vitatja a féreg elnevezést

Mike Shaver, a Tailscale mérnöki alelnöke ezt elutasította. Szerinte a hiba a tailnet szabályzatfájljában engedélyezett kapcsolatokra korlátozott oldalirányú mozgás. A Tailscale saját vizsgálata alapján a támadó csak azokat a gépeket érhette el, amelyekre a szabályzat már eleve engedett SSH-kapcsolatot.

A cég négy biztonsági közleményt adott ki TS-2026-014-től TS-2026-017-ig, és blogbejegyzésben magyarázta el az eredményeket.

## További hibák

A jelentés kitért a Conn25 egyik hibájára is. Ez egy új generációs alkalmazás-összekötő funkció, amely még nincs éles használatban, és a Tailscale szerint a kiadás előtt javítják. Egy másik rész szolgáltatásmegtagadásos hibákat írt le, amelyekkel bárki az interneten leállíthatta volna a saját üzemeltetésű Tailscale vezérlőszervereket, vagy megakadályozhatta volna új eszközök csatlakozását. A Help Net Security cikke nem írja, hogy ezeket javították-e.

## Mit tegyenek a rendszergazdák

- frissítsenek minden gépet legalább Tailscale v1.104.4-re
- nézzék át a Tailscale SSH-szabályokat, hogy csak azok a felhasználók és eszközök férjenek hozzá, akiknek kell
- érzékeny rendszereken kapcsolják be a Check módot, amely az SSH-munkamenet előtt további hitelesítést kér

Az eset a hálós hálózatok gyakori kockázatát mutatja: egy feltört laptop a kiindulópont, és a szabályzatfájl dönti el, mennyire juthat tovább a támadó.

Erről írt még: [The Hacker News](https://thehackernews.com/2026/10/tailscale-patches-ssh-flaws-that-could.html)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/10/28/tailscale-fixes-tailworm-ssh-flaws/), 2026. október 28.
