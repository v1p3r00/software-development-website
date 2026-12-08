---
title: "Támadás miatt leálltak az Ubuntu weboldalai, a Snap Store és a Launchpad"
description: "A kiesés április 30-án kezdődött, az APT-tárolók elérhetők maradtak."
cover: "/images/library/lib-linux-terminal/cover.webp"
coverAlt: "Laptop képernyője, terminálablakban Linux rendszerfrissítés fut"
coverCredit: "Fotó: Solijon Solayev / Wikimedia Commons, CC BY-SA 4.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Arch_Linux_system_update_via_pacman_on_an_Acer_laptop.jpg"
tags: [it-hírek, biztonság, linux, hálózat]
date: 2026-05-01 11:15
---

A Canonical számos weboldala és szolgáltatása 2026. április 30-án este leállt egy olyan támadás miatt, amelyet a cég tartósnak és országhatárokon átívelőnek nevezett. A kiesés érintette a Snap Store-t, a Launchpadot, az Ubuntu biztonsági oldalát és a Canonical saját weboldalát. Az OMG! Ubuntu 2026. május 1-jén számolt be az esetről.

## Mi állt le

A problémák április 30-án brit idő szerint este 6 óra körül kezdődtek. A beszámoló idején többek között ezek a szolgáltatások szerepeltek elérhetetlenként vagy akadozóként:

- az archive.ubuntu.com, a fő csomagarchívum
- a security.ubuntu.com, a lists.ubuntu.com, a login.ubuntu.com és az Ubuntu kulcsszervere
- a Livepatch API, a Landscape és a maas.io
- a launchpad.net, ahol sok PPA található
- a Snap Store és a Snapcraft weboldala
- a Canonical weboldala és néhány aldomainje, például a contracts.canonical.com és a portal.canonical.com

Az OMG! Ubuntu beszámolójának szerzője megjegyezte, hogy a megjelenés előtti estén a snap parancsok hibát adtak, a Snapcraft oldala pedig nem töltődött be.

## Mi működött továbbra is

Az Ubuntu APT-tárolóinak tükrei a világ sok pontján megtalálhatók, így a legtöbb felhasználó a helyi tükrökön keresztül továbbra is telepíthetett és frissíthetett csomagokat. Az ISO-letöltések, amelyeket szintén elosztott tükrök szolgálnak ki, elérhetők maradtak. Az OMG! Ubuntu hangsúlyozta, hogy maga az Ubuntu, vagyis a felhasználók gépein futó operációs rendszer nem sérült, és közvetlenül nem érintett.

## Mit mond a Canonical

A Canonical tartós, országhatárokon átívelő támadásként írta le az esetet, és közölte, hogy dolgozik a kezelésén, további részleteket később ígért. Az OMG! Ubuntu szerint a cég közleményében nem használta a DDoS kifejezést. Egy hacktivista csoport állítólag vállalta a támadást, ezt a Canonical nem erősítette meg. A frissítések a Canonical állapotoldalán jelennek meg.

## Miért fontos

A Canonical infrastruktúrája központi pont Ubuntu-rendszerek millióinak. Még ha az operációs rendszer biztonságban is van, a Snap Store, a Livepatch vagy a Launchpad kiesése megakaszthatja a szoftvertelepítéseket, a biztonsági javításokat és a cégek és fejlesztők buildjeit. Az eset megmutatja, mennyi múlik néhány szolgáltatáson, és miért fontosak a tükrök és a tartalékmegoldások a csomagterjesztésben.

Erről írt még: [PC Gamer](https://pcgamer.com/software/security/canonical-the-company-that-makes-ubuntu-linux-says-its-web-infrastructure-is-under-a-sustained-cross-border-attack)

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/05/ubuntu-websites-ddos-attack), 2026. május 1.
