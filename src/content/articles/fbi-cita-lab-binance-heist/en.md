---
title: "FBI names fake company CITA Lab, used by North Korean hackers to lure crypto engineers with job interviews"
description: "The TraderTraitor group sent DevOps engineers a coding test that carried malware. Bloomberg links the fake firm to the $6.3 billion Binance theft."
cover: "/images/library/lib-crypto-2/cover.webp"
coverAlt: "Bitcoin medallion being put into a wallet"
coverCredit: "Photo: CryptoWallet.com Images / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Bitcoin_Medallion_in_Wallet.jpg"
tags: [it-news, security, crypto, north-korea]
date: 2026-12-22 07:27
image: /articles/fbi-cita-lab-binance-heist/share.jpg
---

The FBI has warned that North Korean hackers ran an invented company called CITA Lab to trick engineers at cryptocurrency firms into installing malware. The Hacker News reported on the alert on December 21. According to Bloomberg, the same fake company lured a Binance software engineer into a sham interview, which paved the way for the theft of $6.3 billion from the exchange in October 2026. North Korea has denied involvement.

## How the fake company worked

"TraderTraitor actors operated a fictitious company, 'CITA Lab,' to lure targets into fraudulent employment interviews," the FBI said. TraderTraitor is a hacking group linked to North Korea, also known as Jade Sleet, Slow Pisces and UNC4899. Its targets were DevOps staff at crypto and blockchain companies, the people who manage servers and software releases.

CITA Lab had reportedly been active since late July 2026. On Medium it claimed to have been founded in Singapore in April, and in October it published a guide to security testing for Web3 projects. Its job ads appeared on LinkedIn, X, Facebook and several job boards, while fake recruiters wrote to candidates on LinkedIn and MaiMai. The company was even present at the TOKEN2049 conference in Singapore a few weeks before the Binance theft.

## The trap was in the test task

Candidates were asked to download a code repository from CITA Lab's own Git server for a skills test or a code review. The repository delivered malware that collected login details, gained higher privileges and opened the way to stealing cryptocurrency.

The FBI alert lists the domains citalab[.]com and citalab[.]net and their git subdomains. The infrastructure was offline as of October 2026. Security Alliance, a group that tracks crypto attacks, says TraderTraitor picks its targets carefully and focuses on backend, cloud and DevOps engineers, especially users of HashiCorp Terraform. It saw two other fake firms this year, bitfit[.]io and oddium[.]io.

## A related trick hides in Git itself

The article also describes a separate campaign known as Contagious Interview. Its fake take-home tasks come with a prepared .git folder, in which a setting called a clean filter starts a script when Git reads the files. Even a harmless-looking command such as git status can trigger it, Security Alliance says.

The script then installs OtterCandy, a program that steals data and gives the attacker remote access. NTT Security says this abuse of Git filters dates back to September 2026. The link to the campaign is made with moderate confidence.

## Why it matters for your business

The technique does not depend on cryptocurrency. Anyone with access to servers, cloud accounts or customer data can receive a convincing job offer, and the test task may be opened on a work laptop. Tell your developers plainly that code from a recruiter must never run on a company machine. A separate virtual machine without saved passwords is the safer place for it.

Limit what a single laptop can reach as well. Use short-lived cloud credentials, require a second person's approval for sensitive changes, and make it easy for colleagues to report a suspicious interview without fear of trouble for having looked for another job.

Source: [The Hacker News](https://thehackernews.com/2026/12/fbi-exposes-north-korea-linked-fake.html)
