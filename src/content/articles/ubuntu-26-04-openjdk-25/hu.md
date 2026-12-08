---
title: "Az OpenJDK 25 lesz az alapértelmezett Java az Ubuntu 26.04 LTS-ben"
description: "Az OpenJDK 21-et váltja, amely a 24.04 óta volt az alap."
cover: "/images/library/lib-linux-laptop-2/cover.webp"
coverAlt: "Vékony laptop Linux Mint asztallal"
coverCredit: "Fotó: Vee Satayamas / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_720s_with_Linux_Mint.jpg"
tags: [it-hírek, linux, disztribúciók, Java]
date: 2026-02-23 02:15
---

Az Ubuntu 26.04 LTS, Resolute Raccoon kódnéven, az OpenJDK 25-öt használja majd alapértelmezett Java-verzióként. Az OMG! Ubuntu 2026. február 22-én számolt be a változásról a Phoronixra és a tesztelést követő Launchpad-hibajegyre hivatkozva.

## Mi változik

Az OpenJDK 25 a Java hosszú távú támogatású kiadása. Az Ubuntuban az OpenJDK 21-et váltja, amely az Ubuntu 24.04 LTS óta egészen az Ubuntu 25.10-ig az alapértelmezett volt. A Java alapból nincs telepítve az Ubuntun. A default-jdk és default-jre metacsomagok arra az OpenJDK-verzióra mutatnak, amelyet a Canonical alapértelmezettnek jelöl ki, így aki ezekkel telepít Javát a 26.04-en, a 25-ös verziót kapja.

Az OMG! Ubuntu szerint az OpenJDK 25 jobb memóriahatékonyságot, fejlettebb szemétgyűjtést és előzetes (ahead-of-time) profilozást hoz, amely gyorsítja a programok indulását. Néhány régóta fejlesztett nyelvi funkció is stabil vagy közel stabil állapotba kerül.

## Tesztelés

Az Ubuntu mérnökei a Javára épülő csomagokkal tesztelik az OpenJDK 25-öt. Néhány csomag fordítása hibára futott, ezeket folyamatosan javítják. Az új csomagok a proposed tárolóba kerülnek, ahol a frissítéseket tesztelik, mielőtt mindenkihez eljutnak.

Az OMG! Ubuntu szerint ha minden jól megy, az OpenJDK 25 az Ubuntu 26.04 LTS 2026. április 23-i megjelenésével minden felhasználó számára elérhető lesz.

## A régebbi verziók megmaradnak

A változás nem távolítja el a régebbi kiadásokat. Az OpenJDK 21 a tárolókban marad, így a fejlesztők és a szerverek, amelyeknek erre van szükségük, továbbra is használhatják. Az OpenJDK 27 egy előzetes változata is telepíthető a resolute archívumból azoknak, akik a következő verziót szeretnék kipróbálni.

A szerverüzemeltetőknek az időzítés azért fontos, mert az LTS-kiadások évekig kapnak támogatást. Ha a legújabb Java LTS az alapértelmezett, az Ubuntu 26.04 felhasználói olyan Java-verziót kapnak, amely maga is hosszú távú frissítéseket kap a kiadás élettartama alatt.

Forrás: [OMG! Ubuntu](https://www.omgubuntu.co.uk/2026/02/ubuntu-2604-openjdk-25-default), 2026. február 23.
