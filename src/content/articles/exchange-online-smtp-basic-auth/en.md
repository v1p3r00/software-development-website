---
title: "Exchange Online starts blocking SMTP AUTH Basic Authentication in late January 2027"
description: "Microsoft will switch off username-and-password SMTP AUTH in Exchange Online from late January. Admins can exempt up to 50 mailboxes until 31 March 2027."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, cloud, email-security]
date: 2026-12-18 07:19
image: /articles/exchange-online-smtp-basic-auth/share.jpg
---

Microsoft will begin disabling Basic Authentication for SMTP AUTH in Exchange Online toward the end of January 2027, the company's Exchange team said in a reminder post published on 16 December 2026. Applications and devices that still send mail by logging in with a username and password will stop working once the change reaches their tenant. A new self-service tool lets administrators exempt up to 50 mailboxes, but only until 31 March 2027.

## A long goodbye to passwords on the wire

Microsoft started its campaign to remove Basic Authentication from Exchange Online in 2019. The plan was delayed and reshaped several times, and an update in September 2022 dealt with the shifting deprecation timelines. When Basic Authentication was retired for other protocols, SMTP AUTH client submission was left out, because many printers, scanners, line-of-business applications and scripts depend on it to send mail.

Earlier in 2026 Microsoft revised the plan again. Under that version, Basic Authentication for SMTP AUTH would be disabled by default for existing tenants from the end of December 2026, administrators could still turn it back on if needed, and a final removal date would be announced in the second half of 2027. The latest change pushes the start of enforcement from December to the end of January 2027, as The Register reports.

Basic Authentication sends a username and password rather than a token. SMTP client submission connections are protected with TLS in transit, but the method itself does not protect credentials, and a stolen password is enough to send mail as the account.

## How the rollout and exemptions work

According to the Exchange team, the rollout will be gradual and will not hit every tenant and all traffic at once. Exemptions now go through a self-service diagnostic in the Microsoft 365 admin center, which requires the Global Admin or Exchange Admin role. Previously, administrators had to contact Microsoft Support.

The diagnostic accepts up to 10 mailbox addresses per run and up to 50 mailboxes in total. Exempted mailboxes can keep using Basic Authentication until 31 March 2027. Microsoft also warns that ordinary service settings do not count as an exemption. Setting SmtpClientAuthenticationDisabled to false will not keep a mailbox working.

To find out what will break, administrators can open the SMTP AUTH Clients Submission report in the Exchange Admin Center. It lists the accounts still using Basic Authentication for SMTP client submission.

Microsoft recommends moving applications and devices to OAuth-based modern authentication wherever possible. The company has not given the final removal date in the new post. Replying to a commenter, it said it "will share further updates before March 31, 2027."

## No emergency help for blocked mail

Microsoft has been blunt about support. In comments quoted by The Register, the company said: "This rollout is a planned service change that we have given customers ample warning of." Customers whose mail flow suddenly stops, including business-critical messages, will not be able to raise an urgent escalation, because the blocking is by design.

The Register's own take is that the deadlines have moved but the direction has not, and that temporary exemptions buy time but are no long-term option.

## Why it matters for your business

- Check the SMTP AUTH Clients Submission report now. Multifunction printers, scanners, monitoring tools, ERP systems and old scripts are typical users of SMTP AUTH.
- Move what you can to OAuth. For devices that cannot do OAuth, plan a replacement or a different sending method before March.
- Use the 50-mailbox exemption only as a bridge. It ends on 31 March 2027.
- Do not wait for users to report missing invoices or alerts. Microsoft has said it will not treat these failures as urgent support cases.
- Tell the people who own affected devices and applications. Often the mailbox owner and the person who configured the scanner are not the same.

## What comes next

Enforcement starts toward the end of January and rolls out in stages. Exemptions expire on 31 March 2027, and Microsoft says it will publish further updates, including the final removal timeline, before that date.

Source: [The Register](https://www.theregister.com/saas/2026/12/17/happy-new-year-exchange-online-to-start-blocking-smtp-basic-auth-in-january/5317272), [Microsoft Exchange Team Blog](https://techcommunity.microsoft.com/blog/exchange/reminder-smtp-auth-basic-authentication-will-be-disabled-by-default-soon/4583078)
