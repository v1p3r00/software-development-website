---
title: "New image signature survives cropping"
description: "University of Pisa researchers aim to stop deepfakes from borrowing trust."
cover: "/images/library/lib-security-network/cover.webp"
coverAlt: "Network switches with patch cables"
coverCredit: "Photo: ShakataGaNai / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Network_switches.jpg"
tags: [it-news, security, research, ai]
date: 2025-12-09 08:15
---

Researchers at the University of Pisa have designed a digital signature for photos that stays valid when an image is cropped but breaks after other edits, including deepfake manipulation. Help Net Security reported on the work on 9 December 2025. The paper, "JPEGs Just Got Snipped: Croppable Signatures Against Deepfake Images," was posted on arXiv on 1 December by Pericle Perazzo, Massimiliano Mattei, Giuseppe Anastasi, Marco Avvenuti, Gianluca Dini, Giuseppe Lettieri and Carlo Vallati.

## The problem with cropping

Most image authentication tools fail once a photo is changed in any way, and even trimming the edges breaks verification. The researchers say common signature schemes are impractical for this reason, because publishers routinely crop or resize images before they go online.

## How the scheme works

The system has three roles. The signer is the camera or newsroom tool that creates the original image and holds the private key. The cropper is a publisher or server that trims the image. The verifier is the tool or browser that checks the signature on the cropped picture.

The signature, built on BLS signatures, is split into pieces, and each piece is tied to a block of the original photo. When an image is cropped, the verifier checks only the blocks that remain inside the crop. If content inside those blocks is changed, or blocks from another image are swapped in, verification fails. The cropper does not need the signer's key and cannot sign new content. It can only pass on a cropped signature derived from the original data. The signature stays the same size whatever the size of the crop.

Block size is a tradeoff. Smaller blocks allow more precise crops, while larger blocks reduce overhead.

## Fitting into JPEG

Signatures are stored in the comment section of the JPEG file, which ordinary viewers ignore, so the image displays as usual. Because JPEG compression creates dependencies between blocks, the scheme signs the block data from before compression.

The authors note the limit of the approach. It does not stop anyone from making a deepfake. It only stops a manipulated image from carrying a valid signature for the cropped area.
Also reported by: [arXiv](https://arxiv.org/abs/2512.01845v1)

Source: [Help Net Security](https://www.helpnetsecurity.com/2025/12/09/cropped-photo-deepfake-authentication/), 9 December 2025
