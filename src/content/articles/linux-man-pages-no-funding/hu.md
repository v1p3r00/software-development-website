---
title: "Pénzhiány miatt leáll a munkával a Linux man-pages karbantartója"
description: "Alejandro Colomar szünetelteti a munkát a Linux kézikönyvoldalain és a shadow projekten, miután öt támogatójából három maradt."
cover: "/images/library/lib-linux-stickers/cover.webp"
coverAlt: "Linuxos és szabad szoftveres matricák és kitűzők egy asztalon"
coverCredit: "Fotó: User:Kowalski7cc / Wikimedia Commons, CC0"
coverSource: "https://commons.wikimedia.org/wiki/File:Stickers_and_pins_related_to_Linux_and_Free_software_-_Linux_Day_2022_in_Milano.jpg"
tags: [it-hírek, linux, open-source, funding]
date: 2026-12-29 07:41
image: /articles/linux-man-pages-no-funding/share-hu.jpg
---

Alejandro Colomar, a Linux man-pages projekt karbantartója 2026. december 24-én bejelentette, hogy átmenetileg, de határozatlan időre abbahagyja a munkát. Az ok a pénz. A döntés a shadow projektre is vonatkozik, amely a Linux felhasználói fiókjait kezelő eszközöket adja.

Colomar a Linux-kernel levelezőlistáján azt írta, hogy anyagilag nem tudja tovább fenntartani ezt a munkát.

## Mire való a két projekt

A man-oldalak alkotják azt a kézikönyvet, amely akkor nyílik meg, ha a terminálba beírod a `man` parancsot és egy függvény nevét. A projekt a Linux-kernel és a GNU C könyvtár felületeit írja le. Az utóbbi az a réteg, amelyen keresztül a legtöbb program a rendszerrel beszél. A programozók innen tudják meg, mit csinál egy hívás, és milyen hibákat adhat vissza.

A shadow olyan parancsokat tartalmaz, mint a felhasználót létrehozó `useradd` vagy a jelszófájlokat ellenőrző `pwck`. Az ilyen eszközök hibái biztonsági gondot okozhatnak.

## Hogyan apadt el a támogatás

A munkát két évig több cég támogatta. Az összeg a Colomar által javasolt sáv alján indult, és később emelkednie kellett volna. Nem emelkedett, közben pedig az infláció csökkentette az értékét.

Ezután a támogatók száma ötről háromra esett, és így a teljes összeg jóval az elfogadható szint alá került. A megállapodás megújítása évente hónapokig tart, és sosem biztos az eredménye. Az általunk olvasott források nem írják meg, melyik két támogató távozott.

Egy másik bevétel is megszűnt. A Google a javításokat jutalmazó programjából fizetett a shadow biztonságosabbá tételéért, de a projektet már nem sorolja a program körébe. A Google nyílt forráskódú blogja 2026 júniusában még a man-pages munka támogatójaként nevezte meg a céget.

A levél szerint a Sovereign Tech Agency eddig nem válaszolt a támogatási kérésekre. A Linux Foundation sem volt támogató, bár segített a támogatókkal kötött megállapodás intézésében.

## Mi lesz a projektekkel

A bejelentés egyetlen ember munkájáról szól, egyik projektet sem zárták be. A RuntimeWire megjegyzi, hogy a shadow szerzői között még hárman szerepelnek: Serge E. Hallyn, Christian Brauner és Iker Pedrosa. A kernel.org továbbra is Michael Kerrisket nevezi meg a man-pages karbantartójaként, Colomar pedig 2020 óta társkarbantartó. Nem világos, ki végzi ezután a napi munkát.

A gépeden semmi sem változik. A telepített kézikönyvoldalak megmaradnak, a disztribúciók is szállítják őket tovább. A hatás lassan jelentkezne, ha az új kernelfunkciók leírása késik, vagy a szöveg hibái javítatlanok maradnak.

Colomar nyitva hagyta az ajtót: szívesen fogadja azoknak a cégeknek az ajánlatát, amelyek támogatnák a munkáját.

## Mit jelent ez a vállalkozásodnak

Szinte minden szerver és felhőszolgáltatás ilyen kis projektekre épül, és sokat közülük egy-két ember gondoz. Csak akkor veszed észre őket, amikor valami megáll.

Ha a céged Linuxra fejleszt, derítsd ki, melyik nyílt forráskódú elemek nélkül nem működne a terméked, és ki tartja karban őket. Egy szerény, de rendszeres összeg többet segít az egyszeri adománynál, mert a karbantartó tervezni tud vele. A fizetett munkaidő is számít. Ha egy fejlesztőd kijavítja azt a kézikönyvoldalt, amelyet épp használt, egy óra alatt vissza is adott valamit.

Ha saját rendszerképeidben a shadow is benne van, a következő hónapokban figyeld jobban a biztonsági közleményeit.

Források: [Linux-kernel levelezőlista](https://lkml.iu.edu/2612.3/01083.html), [RuntimeWire](https://runtimewire.com/article/linux-man-pages-maintainer-stops-work-as-sponsors-fall-from-five-to-three)
