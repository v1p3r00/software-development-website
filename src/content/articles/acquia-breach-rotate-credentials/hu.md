---
title: "Veszélybe kerültek az ügyfelek hozzáférései az Acquia incidense után"
description: "A Drupal-tárhelycég azt kéri, hogy az ügyfelek cseréljék le a környezeteikben és pipeline-jaikban tárolt hitelesítő adatokat."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Lakat és lánc egy régi ajtón"
coverCredit: "Fotó: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-hírek, biztonság, adatszivárgás]
date: 2026-12-04 18:45
---

Az Acquia, a Drupal-weboldalak egyik széles körben használt felhőplatformjának üzemeltetője, olyan betörést jelentett be, amelyben a támadók konfigurációs adatokat, köztük hitelesítő adatokat lophattak el az ügyfélkörnyezetekből. A SecurityWeek munkatársa, Ionut Arghire 2026. december 4-én írt az esetről az Acquia incidensfrissítései alapján.

## Idővonal

Az Acquia szerint a rosszindulatú tevékenység valószínűleg november 19-én kezdődött, a betörést november 21-én fedezték fel. Másnap az Acquia ideiglenesen leállította szolgáltatásait a helyreállításhoz, az ügyfelek élő weboldalai azonban működtek. November 23-tól olyan eszközök tértek vissza, mint a Cloud UI, az Acquia AI, az Acquia Source, a Code Studio, a Content Hub és a Web Governance.

November 27-én az Acquia ismét gyanús tevékenységet észlelt, és a megfékezés érdekében leállította a helyreállítást. A munka november 28-án folytatódott, a fő szolgáltatások november 30-ra álltak helyre. December 2-án egyes funkciók még nem voltak elérhetők.

## Mi volt veszélyben

A támadók fájlokból, konfigurációkból és adatbázisokból akartak hitelesítő adatokat gyűjteni. Célpontjaik között voltak a secrets.settings.php fájlok és egy nobackup mappa, ahol a Drupal-oldalak gyakran jelszavakat és API-kulcsokat tárolnak. Az ügyfélkörnyezetek konfigurációs adatai, köztük a környezeti változók is eltűnhettek. A tevékenység több IP-címről érkezett.

Válaszul az Acquia frissítette a bejelentkezési adatokat szolgáltatásaiban, és visszavonta a Code Studióban a felhasználók saját titkos és API-kulcsait. Az egyszeri bejelentkezéshez használt SAML privát kulcsokat és tanúsítványokat is érinthette az eset. Az Acquia nem közölte, hány ügyfelet érint.

## Mit kell tenniük az ügyfeleknek

Az Acquia hosszú teendőlistát tett közzé. Az ügyfeleknek vissza kell vonniuk és újra ki kell adniuk a környezeteikben tárolt hitelesítő adatokat, újra kell aktiválniuk a pipeline-okat, és újra kell létrehozniuk a Cloud IDE- és Cloud CD-környezeteket. Az Acquia DAM Drupal-modul felhasználóinak az 1.1.21-es verzió kell. Le kell tiltani az Acquia által közölt IP-címeket, az Acquiához kapcsolt külső szolgáltatások hitelesítő adatait az adott szolgáltatónál kell lecserélni, és át kell nézni a november 19-től kezdődő hozzáférési naplókat és a november 16-tól kezdődő hálózati naplókat.

Az egyszeri bejelentkezésnél az Acquia utasítása egyértelmű: új privát kulcsot és tanúsítványt kell generálni, a régi kulcsot nem szabad újra felhasználni. Az új tanúsítványt ezután regisztrálni kell, ki kell próbálni a bejelentkezést, és törölni kell a régi kulcsot.

## Miért fontos

Az Acquiához hasonló platformok nagyvállalatok, egyetemek és kormányzati szervek weboldalait üzemeltetik. A tárhelyszolgáltatói rétegen történt betörés egyszerre sok ügyfél titkait teheti ki veszélynek, az ellopott API-kulcsokkal pedig a támadók kapcsolódó szolgáltatásokhoz, például fizetési szolgáltatókhoz, levelezőrendszerekhez vagy felhős tárhelyekhez is hozzáférhetnek. Minden titok lecserélése fáradságos, de ez az egyetlen biztonságos válasz, ha a konfigurációs adatokat lemásolhatták.

A lépések teljes listája az Acquia [ügyféltájékoztatójában](https://docs.acquia.com/resources/help/102016-customer-actions-november-2026-security-incident) olvasható.

Forrás: [SecurityWeek](https://www.securityweek.com/acquia-data-breach-puts-customer-credentials-at-risk/), 2026. december 4.
