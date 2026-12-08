---
title: "IPv6-támogatást kapott az AWS IAM Identity Center"
description: "A kettős végpontok a meglévő IPv4-esek mellett működnek."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Szerversorok egy egyetemi adatközpontban"
coverCredit: "Fotó: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-hírek, felhő]
date: 2026-01-27 15:15
---

Az AWS IAM Identity Center mostantól támogatja az IPv6-ot. A Help Net Security 2026. január 27-én arról írt, hogy az Amazon Web Services új, kettős protokollú (dual-stack) végpontokat adott a szolgáltatáshoz, így az azonosítási forgalom IPv6-on is futhat, miközben az IPv4 továbbra is működik. Az IAM Identity Center az az AWS-szolgáltatás, amellyel a cégek egyszeri bejelentkezést adnak dolgozóiknak az AWS-fiókokhoz és üzleti alkalmazásokhoz.

## Mi változik

Az új kettős protokollú végpontok a hozzáférési portálra, az IAM Identity Centerhez kapcsolt felügyelt alkalmazásokra és a szolgáltatás API-jaira terjednek ki. A kliensek az operációs rendszerüktől és a hálózati beállításoktól függően IPv4-en, IPv6-on vagy mindkettőn kapcsolódnak. Az új végpontok tartományneve api.aws-re végződik, és a rendszergazdák az AWS Management Console IAM Identity Center beállításaiban találják meg őket.

Azoknak a dolgozóknak, akiknek IPv6-on kell bejelentkezniük, az új, kettős protokollú hozzáférési portál címét kell használniuk. A rendszergazdák külön kettős protokollú szolgáltatásvégpontokon kezelik a felhasználókat, csoportokat és jogosultságokat. Azoknak a cégeknek, amelyek külső identitásszolgáltatót, például Microsoft Entra ID-t vagy Oktát kapcsolnak be, frissíteniük kell a szolgáltató beállításait, hogy a bejelentkezési és felhasználó-létrehozási kérések a kettős protokollú végpontokra érkezzenek.

## Nem kell sietni

Azonnal semmin sem kell változtatni. Suchintya Dandapat, az AWS vezető termékmenedzsere szerint a meglévő IPv4-végpontok továbbra is működnek, így mindenki a saját tempójában állhat át.

Az új végpontok használatához meglévő IAM Identity Center példány, IPv6-ot támogató kliensek és hálózatok, valamint IPv6-forgalmat engedő tűzfal- vagy átjárószabályok kellenek. Az IAM Identity Center az AWS CloudTrail naplóiban rögzíti a kettős protokollú végpontok használatát, így a rendszergazdák láthatják, mely kliensek álltak már át.

## Miért fontos

Az IPv4-címek évekkel ezelőtt elfogytak, és a beszerzésük drága lett. Maga az AWS is 2024-ben kezdett díjat kérni a nyilvános IPv4-címekért. Sok cég és közintézmény tér át csak IPv6-os hálózatokra, és egyes kormányok ezt elő is írják. Ezeknek a szervezeteknek akadályt jelentettek a csak IPv4-en válaszoló bejelentkezési szolgáltatások, és a kettős protokollú támogatás ezt az akadályt az IAM Identity Centernél megszünteti.

Erről írt még: [AWS Security Blog](https://aws.amazon.com/blogs/security/iam-identity-center-now-supports-ipv6/)

Forrás: [Help Net Security](https://www.helpnetsecurity.com/2026/01/27/aws-iam-identity-center-ipv6/), 2026. január 27.
