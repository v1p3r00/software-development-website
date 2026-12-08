---
title: "Bots used a leaked AWS key from a Docker image in under 8 seconds"
description: "Stony Brook researchers planted 300 decoy images on public registries to measure it."
cover: "/images/library/lib-security-network-2/cover.webp"
coverAlt: "Network cables plugged into a switch"
coverCredit: "Photo: ProjectManhattan / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_cables_and_switch.jpg"
tags: [it-news, security, devops]
date: 2026-11-25 13:45
---

Bots began using an AWS access key leaked in a public Docker image just 7.86 seconds after the image was published, according to a study by researchers at Stony Brook University. Sinisa Markovic summarised the paper for Help Net Security on 25 November 2026.

## The experiment

Billy Tsouvalas and Nick Nikiforakis spent four months publishing 300 copies of the official nginx image on eight container registries, including Docker Hub, Amazon ECR and Red Hat Quay. Each copy contained decoy keys for AWS, OpenAI and Anthropic. The images were never advertised. A second round used 200 images with varied names, some bland and some hinting at sensitive infrastructure.

## How fast the keys were used

The AWS keys received more than 140,000 API calls from over 5,000 IP addresses. In the first round on Docker Hub, more than half of the AWS keys were used within a minute, 93 percent within five minutes and all within 15 minutes. The median time to the first call was 51 seconds. "In effect, publication and compromise are, for practical purposes, the same event," the researchers write.

Hidden callbacks showed that almost nobody actually ran the images. The researchers believe bots query a Docker Hub catalogue endpoint for new images, download only the layers likely to contain credentials and search them for key-like strings, all within seconds. Docker Hub's own pull counter lags real downloads by five to six minutes, so an owner watching it would react too late.

## Validate, wait, exploit

Almost every bot first checked the AWS key with a "who am I" call, and about half stopped there. The OpenAI and Claude keys followed a different pattern: a few test calls, then weeks of silence. About a month after the last push, one OpenAI key received 143 requests in under 24 hours, using over 18 million input tokens and emptying the account. The researchers suspect "validated keys being resold and held idle until a buyer eventually uses them." Keys with restricted permissions were left alone: "Not a single Restricted key received any token-consuming call."

## What should change

The researchers propose scanning images for known key formats at upload time and warning the uploader, which "would not solve the problem, but it would close the overwhelmingly common case of accidental disclosure." They also question whether a public, unauthenticated list of the newest images is needed. Docker acknowledged the report and was reviewing it. For developers, the lesson is simple: never build secrets into images, and use keys with the narrowest possible permissions.

Also reported by [the research paper (ACM)](https://dl.acm.org/doi/epdf/10.1145/3830454.3846791).

Source: [Help Net Security](https://www.helpnetsecurity.com/2026/11/25/docker-aws-key-exposure-bots/), 25 November 2026
