---
title: "A Cloudflare 2027-re hozza előre a teljes poszt-kvantum védelmet"
description: "A Cloudflare két évvel korábban akarja elérni a teljes poszt-kvantum lefedettséget, mint eredetileg tervezte."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [ai-hírek, titkosítás]
date: 2026-12-14 06:00
---

A Cloudflare 2027-re teljes hálózatát kvantumbiztossá teszi, két évvel korábban, mint a korábbi 2029-es cél. A cég december 3-án a blogján jelentette be az új határidőt. A titkosítás nagy része már kész: a Cloudflare felé irányuló emberi kapcsolatok mintegy 73 százaléka kvantumbiztos kulcscserét használ. A hátralévő munka a hitelesítés.

## Miért hozták előre

A Cloudflare három okot nevez meg. A kvantumszámítógépek fejlődnek, a mesterséges intelligencia gyorsítja a kutatást ezen a területen, és az amerikai hatóságok hangneme is megváltozott. A cég az NSA, a CISA és a Fehér Ház nemzeti kiberbiztonsági igazgatói hivatalának közös közleményére hivatkozik. Eszerint a friss felfedezések érintik egyes jelenleg használt titkosítási eljárások biztonságát, de nem jelentenek azonnali és széles körű fenyegetést.

Egy elég nagy kvantumszámítógép feltörhetné az RSA és az elliptikus görbés kriptográfiát, amely ma az internetes forgalom nagy részét védi. A titkosított adatot már most rögzíthetik, és később visszafejthetik, ezért kapcsolta be a Cloudflare először a kvantumbiztos titkosítást. A hamisított aláírások későbbi veszélyt jelentenek, de a tanúsítványok cseréje az egész interneten évekig tart.

## Az ütemterv

A Cloudflare lépésről lépésre közzétette a tervet:

- 2026: a belső tanúsítványkiadója kvantumbiztos algoritmusokra vált
- 2027 első negyedéve: Merkle Tree Certificates, egy új, tömörebb tanúsítványformátum, ingyen az ügyfeleknek
- 2027 második negyedéve: kvantumbiztos hitelesítés a JSON Web Tokenekhez, a TLS-hez és az SSH-hoz
- 2027 végéig: minden lefedve, a Cloudflare-hez kapcsolódó beszállítóktól is elvárják a támogatást

## Mit kell tenniük az ügyfeleknek

A legtöbb ügyfélnek semmit. A látogatók felé a kvantumbiztos titkosítás 2022 óta alapból be van kapcsolva, és a cég szerint a frissítés nem jár többletköltséggel. A Cloudflare és az ügyfél saját szerverei közötti kapcsolatnál a Cloudflare Tunnel az egyik út a kvantumbiztos védelemhez a szerver szoftverének módosítása nélkül.

## Háttér

A Cloudflare 2016-ban kezdett foglalkozni a kvantumbiztos kriptográfiával, és az elsők között vezette be széles körben a nagy hálózatok közül. A Chrome és a Firefox böngésző támogatja azt a hibrid kulcscserét, amely a 73 százalékot lehetővé teszi. A hitelesítés nehezebb, mert a kvantumbiztos aláírások jóval nagyobbak a mostaniaknál. Ezért támogatja a Cloudflare a Merkle Tree Certificates formátumot, amely kicsiben tartja a kapcsolatfelvételt.

Forrás: [Cloudflare](https://blog.cloudflare.com/project-quantum-leap/), 2026. december 3.
