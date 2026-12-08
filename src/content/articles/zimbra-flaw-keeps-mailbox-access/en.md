---
title: "Unpatched Zimbra flaw lets attackers keep mailbox access after password resets, Rapid7 warns"
description: "Rapid7 disclosed nine Zimbra flaws, five without a fix. One lets an attacker plant a hidden loginAs grant that survives password changes."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, security, email]
date: 2026-12-08 07:17
---

Security firm Rapid7 has disclosed nine vulnerabilities in the Zimbra Collaboration Suite email platform, five of which have no public fix. The most worrying one lets an attacker who has already broken into a mailbox keep access to it even after the victim's password is reset and all sessions are revoked. Rapid7 published the findings on December 2, and The Hacker News reported on them on December 4, 2026.

Zimbra 10.1.22, released the same day as the report, fixes only five flaws in the NGINX proxy component and does not address any of the nine new findings, according to both outlets.

## The persistence flaw

The flaw is tracked as CVE-2026-137843 and rated 8.1 on the CVSS scale. It concerns Zimbra's delegation feature, which lets one account act on behalf of another through a right called loginAs.

Zimbra had already blocked the main route for granting this right in version 10.1.20, released on July 20, as a fix for an earlier bug, CVE-2026-50054. Rapid7 found that an older, legacy request handler, GrantPermissionRequest, still accepts the loginAs right without the same check, according to Hive Security's summary of the report.

In practice, an attacker who already controls a mailbox, for example through a cross-site scripting bug, can run a script in the victim's webmail session that grants loginAs to an account the attacker controls on the same server. That account then signs in with its own credentials. Because the grant is stored in the directory and does not depend on the victim's password, resetting the password and revoking sessions does not remove it. In Rapid7's tests, the grant did not appear in the Classic web client's Delegates view.

"Password changes and session revocation alone do not end that access," the report says in its remediation guidance, as quoted by The Hacker News.

## The other eight flaws

Rapid7's batch also includes four stored cross-site scripting bugs in the Classic and Modern web clients, each rated 9.3. Three of them were fixed in Zimbra 10.1.21 on September 24. The fourth, CVE-2026-93648 in the Classic Scheduler, remains unpatched. It triggers when a recipient who has Group Calendar enabled selects Propose New Time, and affects versions 10.1.0 through 10.1.22.

Three calendar forgery flaws, CVE-2026-93627, CVE-2026-93628 and CVE-2026-93629, each rated 5.3, let an outsider send forged iCalendar messages that cancel or change meetings, fake RSVPs or insert phantom meetings. They need no account and no user interaction, and none has a fix.

## Timeline and context

Rapid7 says it has reported more than 80 vulnerabilities to Zimbra since April. Its first installment was published on October 14, and two more are scheduled for December 9 and December 16. Proof-of-concept code for all nine findings in this batch is public on the researchers' GitHub. No exploitation of these specific flaws has been reported so far, and CISA's October 28 assessment of the main calendar flaw recorded no known exploitation.

## Why it matters for your business

Standard incident response for a hijacked mailbox is to reset the password and kill sessions. On Zimbra, that is no longer enough.

- Update to the current Zimbra release, even though it does not fix these issues, to close the flaws that are already patched.
- Search for loginAs grants across all accounts. Hive Security lists a zmprov query, `zmprov -l sa '(zimbraACE=*loginAs)'`, run as the zimbra user, and recommends reviewing each hit and removing grants nobody assigned on purpose.
- Check mailbox logs for GrantRightsRequest and GrantPermissionRequest activity.
- Put webmail behind a VPN or allowlist, enforce MFA and consider turning off automatic calendar invite insertion.
- If a mailbox was compromised, treat the account's permissions as suspect, not only its password.

Source: [The Hacker News](https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html), [Hive Security](https://hivesecurity.gitlab.io/blog/zimbra-loginas-persistence-password-reset-2026/)
