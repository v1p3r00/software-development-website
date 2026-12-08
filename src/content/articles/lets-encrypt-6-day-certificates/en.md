---
title: "Let's Encrypt launches 6-day and IP address certificates"
description: "The short-lived certificates are an opt-in profile."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, tls, open-source]
date: 2026-01-20 12:45
---

Let's Encrypt has made its six-day TLS certificates and IP address certificates generally available. The certificate authority announced the change on 15 January 2026, and Help Net Security covered it on 20 January.

## Six days, or 160 hours

The short-lived certificates are "valid for 160 hours, just over six days", according to the announcement by Matthew McPherrin, a site reliability engineer at the Internet Security Research Group, the non-profit behind Let's Encrypt. To get one, a site operator selects the "shortlived" profile in an ACME client that supports certificate profiles.

The option is opt-in. "Short-lived certificates are opt-in and we have no plan to make them the default at this time," McPherrin wrote.

## Why shorter lifetimes

The main reason is revocation, which Let's Encrypt describes as unreliable. If a certificate's private key is stolen, browsers may keep trusting it until it expires, which can take up to 90 days with standard certificates. A six-day lifetime shrinks that window. The trade-off is more frequent validation and renewal, which works only when renewal is fully automated.

## Certificates for IP addresses

The same update made IP address certificates generally available. They authenticate a service by its IPv4 or IPv6 address instead of a domain name. These certificates must use the short-lived profile, because IP addresses change hands more often than domain names.

## The wider trend

Let's Encrypt also plans to cut the default lifetime of its regular certificates from 90 days to 45 days over the next few years. Other authorities offer short lifetimes too. Google Trust Services supports custom validity periods requested through ACME, such as 6, 12 or 33 days.

Security researcher Scott Helme said he had used six-day certificates for weeks, alternating between Let's Encrypt and Google Trust Services. Once renewal is automated, Helme argued, "the validity period really isn't relevant any more."
Also reported by: https://letsencrypt.org/2026/01/15/6day-and-ip-general-availability

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/01/20/lets-encrypt-6-day-tls-certificates/), 20 January 2026
