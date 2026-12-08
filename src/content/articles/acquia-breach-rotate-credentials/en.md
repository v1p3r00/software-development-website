---
title: "Acquia breach puts customer credentials at risk"
description: "The Drupal hosting company tells customers to rotate credentials stored in their environments and pipelines."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, data-breach]
date: 2026-12-04 18:45
---

Acquia, the company behind a widely used cloud platform for Drupal websites, has disclosed a breach in which attackers may have stolen configuration data, including credentials, from customer environments. Ionut Arghire of SecurityWeek reported the incident on 4 December 2026, based on Acquia's incident updates.

## Timeline

According to Acquia, malicious activity likely began on 19 November, and the breach was discovered on 21 November. The next day, Acquia began taking services offline temporarily to clean up, though live customer websites stayed up. From 23 November, tools such as the Cloud UI, Acquia AI, Acquia Source, Code Studio, Content Hub and Web Governance started coming back.

On 27 November, Acquia spotted renewed suspicious activity and paused the restoration to contain it. Work resumed on 28 November, and major services were back on 30 November. Some functions were still unavailable as of 2 December.

## What was at risk

The attackers focused on harvesting credentials from files, configurations and databases. Among the targets were secrets.settings.php files and a "nobackup" directory, places where Drupal sites often keep passwords and API keys. Configuration data from customer environments, including environment variables, may have been stolen. The activity came from multiple IP addresses.

In response, Acquia updated login information across its services and revoked user-owned secret keys and API keys in Code Studio. SAML private keys and certificates, used for single sign-on, may also have been affected. Acquia did not say how many customers were hit.

## What customers must do

Acquia has published a long list of actions. Customers should revoke and reissue any credentials stored in their environments, reactivate pipelines and recreate Cloud IDEs and Cloud CD environments. Users of the Acquia DAM Drupal module need version 1.1.21. Customers should block the IP addresses Acquia listed, reset credentials for third-party services connected to Acquia at each provider, and review access logs from 19 November and network logs from 16 November.

For single sign-on, Acquia's instruction is explicit: "Generate a new private key and certificate (do not reuse the old key)." The new certificate must then be registered, sign-in tested and the old key deleted.

## Why it matters

Platforms like Acquia host websites for large companies, universities and government bodies. A breach at the hosting layer can expose secrets for many customers at once, and stolen API keys can give attackers access to connected services such as payment providers, email systems or cloud storage. Rotating every secret is tedious, but it is the only safe response when configuration data may have been copied.

The full list of steps is in Acquia's [customer action guide](https://docs.acquia.com/resources/help/102016-customer-actions-november-2026-security-incident).

Source: [SecurityWeek](https://www.securityweek.com/acquia-data-breach-puts-customer-credentials-at-risk/), 4 December 2026
