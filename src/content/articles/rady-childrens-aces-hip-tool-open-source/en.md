---
title: "Children's hospital open-sources a hip analysis tool for STL models"
description: "Rady Children's Health released its ACES software on 30 November so other hospitals and researchers can use it."
cover: "/images/library/lib-3dp-farm-2/cover.webp"
coverAlt: "Several 3D printers running side by side"
coverCredit: "Photo: syvwlch / Wikimedia Commons, CC BY 2.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Bot_Farm!_(5820500487).jpg"
tags: [it-news, maker, 3d-printing, open-source]
date: 2026-12-06 08:45
---

Rady Children's Health in San Diego has released ACES, its Acetabular Coverage Evaluation Software, as open source. The tool measures the anatomy of the hip joint from 3D models of patients' pelvises, and it was announced on 30 November, 3D Printing Industry reported on 7 December.

## What ACES measures

ACES works with patient scans that have already been converted into 3D models, specifically pelvic models in STL format, the file type used for 3D printing. From these it measures the shape and orientation of the hip joint, the surface area and volume, and the acetabular coverage, which describes how much of the ball at the top of the thigh bone sits inside the hip socket. Poor coverage is a sign of hip dysplasia, one of the conditions the software is designed to help assess.

The tool compares the measured values with established reference datasets and creates visual reports that show where a patient's anatomy departs from the norm. It exports Excel spreadsheets, images and STL files. Physicians and researchers at Rady use it to analyse hip shape and study conditions that affect children, and it is intended for both paediatric and adult patients in research and treatment planning.

## Who built it

ACES was developed by Rady Children's Hospital San Diego's Orthopedics and Scoliosis Center together with the Helen and Will Webster Foundation 3D Innovations Lab. For the public release, the code was rebuilt in Python.

"Every patient's anatomy is unique, and understanding those differences is critical to making informed treatment decisions," said Vidyadhar Upasani, a paediatric orthopaedic surgeon and chief of the hospital's Orthopedics and Scoliosis Center. Justin Ryan, director of the 3D Innovations Lab, said that releasing the tools openly is meant to create "opportunities for others to contribute new ideas and improvements."

## Why open source matters here

Hospitals increasingly use 3D models and 3D printing to plan surgery, but the software to analyse those models is often expensive or locked into one vendor. An open tool lets other hospitals and researchers check the method, use the same measurements and compare results across studies. 3D Printing Industry did not report a licence or details of clinical validation.

The code is available on [GitHub](https://github.com/rchsd/ACES/), and more about the lab is on the [3D Innovations Lab page](https://www.rchsd.org/programs-services/3d-innovations-lab/).

Source: [3D Printing Industry](https://3dprintingindustry.com/news/pediatric-hospital-open-sources-hip-analysis-tool-that-works-on-stl-models-257744/), 7 December 2026
