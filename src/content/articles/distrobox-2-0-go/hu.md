---
title: "Go nyelven írták újra a Distroboxot, megjelent a 2.0-s verzió"
description: "Egyetlen Go program váltja a shell szkripteket abban az eszközben, amellyel bármelyik Linux-disztribúció elindítható a terminálban. A régi konténerek is futnak."
cover: "/images/library/lib-linux-desktop/cover.webp"
coverAlt: "Ubuntu Linuxot futtató asztali számítógép"
coverCredit: "Fotó: Luke Jones / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:PC_Lenovo_H535_running_Linux_Ubuntu.jpg"
tags: [it-hírek, linux, open-source]
date: 2026-12-26 07:23
image: /articles/distrobox-2-0-go/share-hu.jpg
---

December 25-én megjelent a Distrobox 2.0.0. A nyílt forráskódú eszközzel bármelyik Linux-disztribúciót használhatod a terminálodban, függetlenül attól, hogy a gépeden melyik rendszer fut. Az új verziót teljesen újraírták: a korábbi kiadások POSIX shell szkriptekből álltak, a 2.0 viszont egyetlen, Go nyelven írt program.

A projekt szerint az újraírt változat öt kiadásra jelölt verzión ment át, és hónapokig tesztelték a shelles változattal összevetve, mielőtt stabilnak nyilvánították.

## Mire való a Distrobox

A Distrobox egy vékony réteg az olyan konténerkezelők fölött, mint a Podman és a Docker. A laptopodon maradhat a megszokott disztribúció, és ha olyan csomagra vagy eszközre van szükséged, amely azon nem érhető el, megnyithatsz egy másik rendszert a terminálban.

Ez az alapfeladat nem változott. A program továbbra is egy meglévő konténerkezelőre épül, és magától felismeri, hogy a Podman, a Docker vagy a podman-launcher van-e telepítve.

## A régi szkripteknek is működniük kell

A kiadási jegyzet szerint a parancssori kapcsolók, a manifestfájlok és a beállítófájlok pontosan úgy működnek, mint eddig. Megmaradtak a régi, különálló parancsok is, például a `distrobox-create` és a `distrobox-enter`. Ezek mellett ugyanaz a program alparancsokkal is használható, ilyen a `distrobox create` és a `distrobox enter`.

Az 1-es verzióval készített konténerek szintén futnak tovább. Ha át szeretnéd állítani őket az új felépítésre, két parancs közül választhatsz:

- a `distrobox migrate <név>` egy konténert alakít át
- a `distrobox migrate --all` az összeset

## Újdonságok

- Jobban együttműködik az NVIDIA videokártyáival és az AMD ROCm számítási platformjával
- Új `stop` és `ephemeral` parancs
- Parancskiegészítés bash és zsh alatt
- Az Azure Linux 4.0 is használható vendégrendszerként
- Automatikus, teljes folyamatot lefedő tesztek több disztribúción és konténerkezelőn, köztük NVIDIA videokártyás futtatások virtuális gépekben

Apróbb változások is vannak a működésben. A `create` parancs a `--dry-run` kapcsolóval már nem tölt le lemezképet, a konténerek listája pedig ábécérendben jelenik meg. A `bazzite-arch` lemezkép új neve `steambox`.

A fejlesztők Go könyvtárként is felhasználhatják a Distrobox egyes részeit, mert a parancsok és a konténerkezelő réteg csomagként is elérhető.

## Kik készítették

Az évek során több mint 200-an járultak hozzá a Distroboxhoz, az újraírás alatt pedig 18 új közreműködő csatlakozott. A kiadási jegyzet három fejlesztőnek mond külön köszönetet a Go változatért, GitHub-nevükön: dottorblaster, fabriziosestito és balanza.

Sebességmérést sem a kiadási jegyzet, sem a Phoronix nem közöl, így nem tudni, hogy a Go változat gyorsabban indítja-e a konténereket, mint a szkriptek.

## Mit jelent ez a vállalkozásodnak

Az ilyen eszközökkel egy csapat minden fejlesztője ugyanabban a környezetben dolgozhat, akkor is, ha a gépeiken más rendszer fut. Egyetlen, automatikusan tesztelt programot könnyebb karbantartani, mint egy szkriptgyűjteményt, az ígért kompatibilitás pedig olcsóbbá teszi a frissítést.

Ettől még először egy gépen próbáld ki az új verziót. Futtasd le a meglévő manifestfájljaidat és szkriptjeidet, nézd meg, hogy működnek-e a videokártyát használó konténerek, és csak utána állítsd át a többit. Ha valamilyen adat csak egy konténeren belül létezik, az átalakítás előtt készíts róla mentést.

Források: [Distrobox 2.0.0 kiadási jegyzet](https://github.com/89luca89/distrobox/releases/tag/2.0.0), [Phoronix](https://www.phoronix.com/news/Distrobox-2.0-Released)
