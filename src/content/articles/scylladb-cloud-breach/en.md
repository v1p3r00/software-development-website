---
title: "ScyllaDB Cloud breach exposed data of 11 customers and the company's source code"
description: "The attacker got in through an unknown flaw in a build tool between December 16 and 19 and returned a day after being removed. Customers should change passwords."
cover: "/images/library/lib-ai-datacenter/cover.webp"
coverAlt: "Aisle between server racks in a data center"
coverCredit: "Photo: BalticServers.com / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg"
tags: [it-news, security, databases]
date: 2026-12-26 07:24
image: /articles/scylladb-cloud-breach/share.jpg
---

An attacker broke into the cloud service of the database company ScyllaDB and read the data of some of its customers. According to the company, eleven customers were affected. The attack took place between December 16 and 19, and the intruder also copied private source code, SecurityWeek reported on December 24.

ScyllaDB makes a database used by applications that handle large amounts of data. The breach concerns ScyllaDB Cloud, the version the company runs for its customers. ScyllaDB says that releases of the database software itself were not tampered with.

## How the attacker got in

The attacker first tried to sign in to outside services used by ScyllaDB, including its customer management and support systems, and failed. They then used a previously unknown flaw in an internal tool for monitoring software builds, which was reachable from the internet.

From there they obtained an administrator key for Jenkins, the system that automates the company's builds. Jenkins held stored passwords and keys for other systems, and the attacker took them all. Within 17 hours they reached the part of the cloud that controls customer databases, according to the security company NebuSec, which investigated the case.

Customer databases accept connections only from approved addresses. The attacker added their own servers to those lists and then read data on some of the databases.

## They came back

ScyllaDB discovered the intrusion on December 18, when it noticed unexpected firewall rules in a customer's cloud account. It blocked the attacker's addresses and disabled the stolen access data it knew about.

On December 19 the attacker returned. Some of the stolen Jenkins credentials had not been revoked and still worked. A second round of blocking followed, which also covered the company's GitHub repositories and access to customers' Amazon accounts.

On December 20 the company put a corrected version of the build tool into service, no longer reachable from the internet. NebuSec says it found no hidden access left behind on the Jenkins server. It also confirmed that an extra cloud user created by the attacker had been disabled.

## What was accessed

NebuSec lists source code, customer passwords and secrets, production keys, configuration files of the cloud infrastructure and customers' business data. ScyllaDB says data was copied out from a small number of databases and that it has no evidence of customer data being changed.

The article does not name the attacker, the affected customers or the exact amount of data taken.

## What customers should do

ScyllaDB recommends the following to users of its cloud:

- change the passwords and keys of all databases
- review how those credentials have been used since December 16
- remove unknown addresses from the lists of approved connections
- delete any users, roles or permissions you did not create

## Why it matters for your business

Two details are useful even if you have never used ScyllaDB. The first is that the way in was an internal helper tool. Monitoring pages, test servers and build systems often get less attention than the main website, although they hold keys to everything else. They should not be open to the internet.

The second is the attacker's return. After a breach, deleting a password from your own system is not enough. It has to be cancelled at the service that issued it. Keep a list of where your keys are stored and what each of them opens, so that you can cancel all of them in one go when you need to.

Source: [SecurityWeek](https://www.securityweek.com/scylladb-cloud-breach-exposes-customer-data-and-source-code/)
