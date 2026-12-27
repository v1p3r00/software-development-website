---
title: "AWS now offers EBS volumes billed by stored data and volumes copied across two zones"
description: "The new gp3a and io2a volumes charge for the data you store, not the size you set. Multi-AZ volumes add a synchronous copy, but you cannot combine the two."
cover: "/images/library/lib-ai-datacenter-2/cover.webp"
coverAlt: "Rows of servers in a university data center"
coverCredit: "Photo: Christopher Bowns / Wikimedia Commons, CC BY-SA 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Virginia_Tech_-_data_center.jpg"
tags: [it-news, cloud, aws, storage]
date: 2026-12-27 07:16
image: /articles/aws-ebs-adaptive-multi-az-volumes/share.jpg
---

Amazon Web Services has added two options to Elastic Block Store (EBS), the service that provides virtual disks for cloud servers. Adaptive Volumes are billed by the amount of data actually stored on them. Multi-AZ volumes keep a second copy in another data center zone. AWS announced both at the end of November, and InfoQ summarized the details and early reactions on December 26.

## Paying for data instead of disk size

With a regular EBS volume you choose a size and pay for all of it, even when most of the disk is empty. Many teams pick a generous size to be safe, so they pay for space they do not use.

Adaptive Volumes come in two types, gp3a and io2a. They keep the performance of the existing gp3 and io2 types, but the storage charge follows the stored data. AWS promises these savings:

- up to 50% for gp3a compared with gp3, on volumes larger than 250 GB
- up to 25% for io2a compared with io2

A new CloudWatch metric, `VolumeConsumedBytes`, shows how much each volume is using.

## Deleted files need attention

Deleting a file does not automatically lower the bill. The operating system has to tell the storage that the space is free, using a command known as TRIM or discard. New volumes have TRIM turned on. Existing volumes must be detached and attached again once.

The operating system also has to do its part. On Linux that can mean running `fstrim` at regular intervals.

## A second copy in another zone

Multi-AZ volumes write data to two Availability Zones at the same time. If one zone fails, the other already has everything, so AWS says no data is lost in the switch.

This option works only with gp3 and io2. It cannot be combined with Adaptive Volumes, so for each volume you choose between lower storage cost and the second copy.

## Early reactions

The first comments were cautiously positive, according to InfoQ. One Reddit user calculated that the break-even point with gp3 is around 250 GB and that the new type becomes clearly competitive from 500 GB. That is an individual estimate, not an AWS figure.

Others criticized how AWS explains the costs. Commentators also noted that cost control now means watching growth. A log file that gets out of hand used to fill a disk of fixed price, while here it raises the bill.

## Why it matters for your business

Start by checking how full your volumes are. Large, mostly empty disks are the best candidates for gp3a. Small or nearly full ones may save little or nothing, so run the numbers with the prices for your region first.

Before moving anything, confirm that TRIM works on the server and set an alert on the new metric. For databases where downtime is expensive, Multi-AZ volumes are worth a test. They protect against the loss of a zone, but a synchronous copy also repeats accidental deletions, so you still need backups.

Source: [InfoQ](https://www.infoq.com/news/2026/12/aws-ebs-adaptive-volumes/)
