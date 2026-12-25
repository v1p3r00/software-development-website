---
title: "Javítás nélküli SMB-hibára figyelmeztet a Microsoft a Windowsban"
description: "A CVE-2026-126983 hibával a forgalmat lehallgató támadó aláírt SMB-üzeneteket hamisíthat. Windowsra még nincs javítás, csak három átmeneti megoldás."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Hálózati switchek patchkábelekkel"
coverCredit: "Fotó: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-hírek, security, microsoft]
date: 2026-12-25 07:47
image: /articles/windows-smb-signing-flaw-unpatched/share-hu.jpg
---

A Microsoft olyan hibára figyelmeztet a Windows fájlmegosztásában, amely kijátssza az SMB-aláírás védelmét, és amelyre még nincs javítás. A CVE-2026-126983 azonosítójú, a CVSS-skálán 7,4 pontos sebezhetőség a Windows 11 23H2 és 26H2 közötti kiadásait, valamint a Windows Server 2022-t és 2025-öt érinti, írta a The Hacker News 2026. december 24-én. A Microsoft ADV260003 jelű közleménye három átmeneti megoldást ad.

## Mi a gond

Az SMB-aláírás azt hivatott garantálni, hogy a kliens és a szerver között senki ne módosíthassa a fájlokat és a parancsokat. A hiba az AES-GMAC algoritmussal készült aláírásokat érinti. Ennek minden üzenethez egyedi, egyszer használatos értékre, úgynevezett nonce-ra van szüksége.

A Windows ezt az értéket az SMB-üzenet azonosítójából képzi. Ha egy munkamenethez az SMB Multichannel révén újabb kapcsolat csatlakozik, az azonosítók elölről indulnak, az aláírókulcs viszont ugyanaz marad. Így ugyanaz a nonce kétszer szerepel ugyanazzal a kulccsal, és a lehallgató elég kulcsanyaghoz jut, hogy a munkamenet végéig aláírásokat hamisítson.

A támadónak el kell fognia a forgalmat, fiókra viszont nincs szüksége a szerveren. Olvashatja, módosíthatja vagy törölheti mindazt, amihez a bejelentkezett felhasználó hozzáfér. A Microsoft kevésbé valószínűnek tartja a kihasználást, és támadásról nincs hír, a hiba azonban már nyilvános.

## Három átmeneti megoldás

- **Kötelező SMB-titkosítás.** A kikényszerített titkosítás megvéd a hamisítástól. Mindkét oldalon legalább SMB 3.0 kell hozzá, így a régebbi kliensek elveszítik a hozzáférést a titkosított megosztásokhoz.
- **Az AES-GMAC eltávolítása az aláíró algoritmusok közül.** Ilyenkor a kapcsolatok AES-CMAC-ot használnak. Újraindítás kell hozzá, és lassítja a nagy fájlok átvitelét.
- **Az SMB Multichannel kikapcsolása.** Több hálózati kártyás gépeken rontja a teljesítményt.

Az RDMA feletti SMB-t használó rendszereknél különösen óvatosnak kell lenni, ott csak a titkosítás támogatott. Egy második, különálló hiba miatt ugyanis az ilyen gépeken az AES-GMAC-tól eltérő aláíró algoritmus 0x27-es kék halált okozhat. Erre külön javítás készül.

Ha egyik megoldás sem járható, a 445-ös TCP-portot megbízható hálózati szegmensekre kell korlátozni. Ez megnehezíti a lehallgatást, de a hibát nem szünteti meg.

## A Samba már javította

A gyenge pont magában az SMB 3.1.1 protokollban van, állítja a Samba projekt, amely a Linuxon és tárolóeszközökön futó nyílt forráskódú fájlszervert fejleszti. Szerintük más megvalósítások is érintettek, köztük a Windows. A Samba december 10-én hozta nyilvánosságra a hibát, és a 4.25.3-as, 4.24.10-es és 4.23.14-es verzióban az AES-GMAC eltávolításával orvosolta. A 4.15.0-tól ezekig minden kiadás sebezhető. A Samba frissítése a windowsos gépeket nem védi meg.

## Mi várható

A Microsoft közölte, hogy dolgozik a biztonsági frissítésen, dátumot viszont nem adott. A telepítés után érdemes átnézni, szükség van-e még az átmeneti beállításokra.

## Mit jelent ez a vállalkozásodnak

Kezdd leltárral, ahogy a Microsoft is javasolja: keresd meg az AES-GMAC aláírást használó rendszereket, majd külön az RDMA feletti SMB-t futtatókat. Ha a klienseid modernek, elsőként a kötelező titkosítást teszteld. Nézd meg a NAS-okat is, mert sok tárolóeszközön Samba fut, és ezekhez a gyártó adja a javítást.

Forrás: [The Hacker News](https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html)
