---
title: "HashiCorp says HCP Terraform breach hit a small subset of customers as service stays offline"
description: "HashiCorp has notified a small subset of HCP Terraform customers after unauthorized access. The hosted service has been suspended since Wednesday."
cover: "/images/library/lib-hw-server-2/cover.webp"
coverAlt: "Cables at the back of a server"
coverCredit: "Photo: Jemimus / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Server_cabling_-_IMG_3460.jpg"
tags: [it-news, security, cloud, devops]
date: 2026-12-13 07:46
image: /articles/hcp-terraform-breach-customers/share.jpg
---

HashiCorp, the IBM-owned infrastructure software company, has confirmed that unauthorized access to HCP Terraform affected a "small subset" of customers and that it has notified those customers directly. The hosted service, formerly known as Terraform Cloud, has been offline since Wednesday, 9 December, when the company first reported the intrusion and suspended it to contain the activity. As of the latest reports on Saturday, the incident page still listed a full outage with no date for restoration, and HCP Waypoint was listed as part of the same outage.

## What HashiCorp has and has not said

The update came in HashiCorp's security bulletin HCSEC-2026-64, last updated on 11 December. According to The Hacker News, the bulletin does not say how or when the access began, and it does not say whether any customer data was accessed. That matters because HCP Terraform can hold Terraform state files, variables, provider credentials, and user, team and organization tokens.

The company says self-managed and on-premises versions of Vault, Terraform, Packer, Boundary, Consul and Nomad are not affected. Its checks verified the authenticity of published releases of those six products and the integrity of the Terraform providers and Vault plugins it maintains. Security firm Aikido notes that this covers HashiCorp-maintained providers such as AWS, Azure and GCP, while third-party and community providers are outside that scope.

HashiCorp says it is hardening security before bringing HCP Terraform back online.

## A separate attack on the CI systems

The cloud incident followed an attack on HashiCorp's build pipeline. According to Aikido's timeline, the first malicious branch was pushed to the hashicorp/vault repository on 5 December. Two HashiCorp automation accounts were used to push secret-stealing GitHub Actions workflows to 12 repositories. Aikido found none of that code on a default branch or in a release.

Aikido reports that stolen secrets may have included release keys, a signing-service credential, an Artifactory token and a Terraform Registry sync token. HashiCorp later said it found no evidence that its signing key was compromised, and that its review of release-signing records from 4 to 8 December showed no successful unauthorized signing. Credential rotation is still ongoing.

HashiCorp reports both incidents in the same bulletin, but it has not said whether they are connected.

## Indicators and recommended steps

The bulletin lists indicators of compromise, which Aikido reproduces: the IP addresses 154.192.25[.]245, 32.197.127[.]15 and 84.75.40[.]249, and the domains euploading[.]com and app.lhr[.]life.

HashiCorp advises customers to check whether they received a direct notice, review activity logs for suspicious activity and the listed indicators, pin Terraform dependencies with lock files, obtain providers only from official channels such as the Terraform Registry, and pause automated upgrades of Terraform, providers and other HashiCorp software for now.

## Why it matters for your business

If your teams run infrastructure through HCP Terraform, treat this as a credential exposure risk until HashiCorp says otherwise. Practical steps, based on HashiCorp's and Aikido's guidance:

- Check your inbox and your HCP organization contacts for a direct notice from HashiCorp.
- List every credential stored in workspace variables and variable sets, and note who owns each one and how to rotate it.
- Search your Terraform state for secrets. Many teams find passwords and keys there that nobody remembers adding.
- Record which user, team, organization and agent tokens are in use, and which repositories your VCS connection can reach.
- Review the roles and trust policies behind dynamic provider credentials.
- Compare cloud audit logs (CloudTrail, Azure Activity Log, Google Cloud Audit Logs) against your own Terraform runs and look for actions you cannot match.
- If secrets are confirmed stolen, Aikido suggests rotating cloud credentials first, then tokens and state secrets, and watching for any further use of old credentials.

Even if you only use the open source Terraform CLI, commit your `.terraform.lock.hcl` file, hold automatic upgrades, and plan for how deployments will run while the hosted service is down.

Source: [The Hacker News](https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html), [Aikido](https://www.aikido.dev/blog/hcp-terraform-unauthorized-access)
