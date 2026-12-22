---
title: "Critical Keycloak flaw rated 9.6 is suspected in account hijacking attacks, fix is version 26.8.3"
description: "CVE-2026-127227 lets a user with a brokered login enter another account, even an administrator's. Exploitation is suspected but not officially confirmed."
cover: "/images/library/lib-security-padlock/cover.webp"
coverAlt: "Padlock and chain on an old door"
coverCredit: "Photo: Ian Cunliffe / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Padlock_and_chain_on_an_old_shed_-_geograph.org.uk_-_3367486.jpg"
tags: [it-news, security, keycloak, open-source]
date: 2026-12-22 07:43
image: /articles/keycloak-flaw-account-hijack/share.jpg
---

Incident responders are investigating attacks in which a critical flaw in Keycloak, a widely used open-source login server, may have given intruders their way in. BleepingComputer reported this on December 20, according to a summary by the security company Rescana. The flaw, CVE-2026-127227, has a severity score of 9.6 out of 10 and was fixed on December 15 in Keycloak 26.8.3.

## How the flaw works

Keycloak can let people sign in with an account from another provider, for example a partner company's login system. This is called identity brokering. After such a login, Keycloak can run extra steps, and the vulnerable versions record that those steps were completed without recording which user completed them.

As a result, an attacker with a valid account at the connected provider can end up logged in as another local user. That includes administrators, and neither the victim's password nor the second authentication factor is needed. Red Hat, which develops a commercial build of Keycloak, says: "The issue affects deployments where external identity brokering is configured."

## Is it really being exploited: what is known

The evidence is incomplete. Keycloak's limited logging makes it hard to prove that this flaw was the entry point. A Hacker News post on December 17 claimed active exploitation without evidence, and its title was later changed.

Red Hat, the Keycloak project, the Dutch cyber security center NCSC-NL and the US agency CISA have not confirmed attacks, Rescana writes in an article updated on December 21. NCSC-NL does say that a public proof of concept is available, which makes attacks easier to prepare.

## Which versions are fixed

- **Keycloak:** 26.8.3. Version 26.8.2 is confirmed as affected and earlier ones are presumed to be.
- **Red Hat build of Keycloak 26.4:** 26.4.19
- **Red Hat build of Keycloak 26.6:** 26.6.10
- **Red Hat Single Sign-On 7.6:** 7.6.15

Red Hat has not published a workaround, so upgrading is the fix. The same Keycloak release closes 37 security issues in total, 14 of them through updated dependencies. One is CVE-2026-114461, rated 8.1, which lets an attacker switch to a victim's identity during a passwordless login. The passkey cryptography itself was not broken, the error was in the server's logic.

The main flaw was reported to Red Hat on November 12. Eldar Zeynalli of GMO Flatt Security and Gokulnath Rajendran are credited with the discovery.

## Why it matters for your business

A login server opens the door to every application connected to it, so one hijacked administrator account can expose them all. Ask your developer or hosting provider whether any of your systems use Keycloak, because it is often built into other products and customer portals.

If you run it, upgrade now and then end all existing sessions, since the update does not close those that are already open. Review administrator logins since November, particularly those that came through an external provider. If you cannot upgrade immediately, Rescana suggests switching off external providers you do not need and limiting access to Keycloak from untrusted networks. Turn on event logging as well, so that you can trace what happened if something looks wrong later.

Source: [Rescana](https://www.rescana.com/post/keycloak-cve-2026-127227-identity-brokering-account-takeover-upgrade-now), [Security Boulevard](https://securityboulevard.com/2026/12/keycloak-flaws-let-a-brokered-login-become-a-realm-admin/)
