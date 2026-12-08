---
title: "AWS adds IPv6 to IAM Identity Center"
description: "Dual-stack endpoints sit next to the existing IPv4 ones."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rows of servers in a university data center"
coverCredit: "Photo: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-news, cloud]
date: 2026-01-27 15:15
---

AWS IAM Identity Center now supports IPv6. Help Net Security reported on 27 January 2026 that Amazon Web Services added new dual-stack endpoints to the service, so identity traffic can run over IPv6 while IPv4 keeps working. IAM Identity Center is the AWS service companies use to give their staff single sign-on access to AWS accounts and business applications.

## What changes

The new dual-stack endpoints cover the access portal, the managed applications connected to IAM Identity Center and the service APIs. Clients connect over IPv4, IPv6 or both, depending on their operating system and network setup. The domain names of the new endpoints end in api.aws, and administrators can find them in the IAM Identity Center settings in the AWS Management Console.

Employees who need to sign in over IPv6 must use the new dual-stack access portal URL. Administrators use separate dual-stack service endpoints to manage users, groups and permissions. Companies that connect an external identity provider, such as Microsoft Entra ID or Okta, need to update the provider's settings so that sign-in and user provisioning requests reach the dual-stack endpoints.

## No rush to switch

Nothing has to change right away. "Remember that existing IPv4 endpoints will continue to function, so you can transition at your own pace," said Suchintya Dandapat, principal product manager at AWS.

To use the new endpoints, organisations need an existing IAM Identity Center instance, clients and networks that support IPv6, and firewall or gateway rules that allow IPv6 traffic. IAM Identity Center records the use of dual-stack endpoints in AWS CloudTrail logs, so administrators can see which clients have moved over.

## Why it matters

IPv4 addresses ran out years ago, and buying them has become expensive. AWS itself started charging for public IPv4 addresses in 2024. Many companies and public bodies are moving towards IPv6-only networks, and some governments require it. For those organisations, sign-in services that only answer over IPv4 have been a barrier, and dual-stack support removes it for IAM Identity Center.

Also reported by: [AWS Security Blog](https://aws.amazon.com/blogs/security/iam-identity-center-now-supports-ipv6/)

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/01/27/aws-iam-identity-center-ipv6/), 27 January 2026
