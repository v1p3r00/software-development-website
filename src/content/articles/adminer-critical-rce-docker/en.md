---
title: "Adminer 6.3.4 fixes a critical flaw that lets attackers run code without logging in"
description: "All versions up to 6.3.3 are affected, and the official Docker image lagged behind on release day. Update, or restrict access to the login page."
cover: "/images/library/lib-hw-server/cover.webp"
coverAlt: "Blade servers in a rack"
coverCredit: "Photo: devopstom / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Viglen_blade_servers.jpg"
tags: [it-news, security, databases]
date: 2026-12-26 07:26
image: /articles/adminer-critical-rce-docker/share.jpg
---

Adminer, a popular tool for managing databases in a web browser, has a critical security hole that can be used without logging in. The developer published version 6.3.4 with a fix on December 25 and rated the flaw 9.8 out of 10. All versions up to and including 6.3.3 are affected.

An attacker who reaches the login page can run their own code on the server under certain conditions. The code runs with the rights of the web server, not as root. No attacks on real websites had been reported when The Hacker News wrote about the flaw. The security notice does include a working demonstration, however, so attempts are likely to follow.

## Who is at risk

According to the notice, several conditions must be met together:

- the PostgreSQL driver for PHP, pdo_pgsql, is installed
- the server can open connections to outside addresses
- programs can be run from the temporary folder
- the system uses OpenSSL 3 with engine support

You can be affected even if you use Adminer only with MySQL, because the PostgreSQL driver may be installed anyway. Both official Docker builds of the 6.x line contain it. The developer confirmed the attack on Docker images of versions 6.3.3, 6.3.2, 5.4.2 and 5.0.6, and on Debian 13 with the Apache and nginx web servers.

There was no corrected release for the older 5.x line at the time of publication.

## The Docker image was late

On the afternoon of December 25, the "latest" tag of the official Docker image still pointed to version 6.3.2, which is vulnerable. Anyone who downloaded the image again at that point did not get the fix. The image has been downloaded more than 100 million times, although that number says nothing about how many copies are running.

The researcher who reported the flaw is credited as "thecasual". The notice has the identifier GHSA-ppcf-545x-q33p, and no CVE number had been assigned yet.

Version 6.3.4 also closes a second hole. On MySQL and MariaDB, importing a prepared database backup could run commands with administrator rights.

## What to do

- Replace the Adminer file with version 6.3.4 or later. Delete old copies saved under other names too.
- With Docker, recreate the container after downloading the new image, then check the version shown inside the running Adminer. Downloading the image alone changes nothing in a running container.
- If you cannot update today, limit access to the login page at the network or web server level, for example to your VPN. The login-ip plugin does not stop this attack, the notice says.
- If the page was open to the internet, look through the web server logs, compare the files on the server with clean copies and change the database passwords used there.

This is not the first such problem this year. A flaw in the Microsoft SQL Server driver was disclosed in July, followed by two more in September, all of them usable without logging in.

## Why it matters for your business

Adminer often ends up on a server during development or a migration and is then forgotten. A single PHP file is easy to upload and easy to overlook. Ask whoever runs your website whether Adminer is on the server, which version it is and who can open it.

A database tool has no reason to be reachable from the whole internet. If it is needed only occasionally, remove it after use.

Source: [The Hacker News](https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html)
