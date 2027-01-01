---
title: "Alibaba launches Qwen-Image-3.5, an image model built for more than 100 edits in a row"
description: "It combines up to 10 reference images and saves transparent graphics. Images cost from $0.012 through the API, but the model cannot be downloaded."
cover: "/images/library/lib-creative-drawing-tablet-2/cover.webp"
coverAlt: "Graphics tablet with its pen"
coverCredit: "Photo: Joe Ravi / Wikimedia Commons, CC BY-SA 3.0"
coverSource: "https://commons.wikimedia.org/wiki/File:Wacom_Intuos4_Pen_Tablet.jpg"
tags: [it-news, ai, creative-tools]
date: 2027-01-01 07:27
image: /articles/qwen-image-3-5/share.jpg
---

Alibaba's Qwen team introduced Qwen-Image-3.5 on December 30, 2026. The model creates images from text, edits existing ones and continues editing over many rounds. The main promise is consistency. According to the team, the parts of a picture that should not change stay the same even after more than 100 edits.

That figure is the company's own claim. The details below come from Alibaba's announcement and a report on Yahoo News Taiwan.

## Why repeated editing is difficult

Many image generators redraw the whole picture for every request. A change to the background can then alter a face, move a logo or blur a line of text. Alibaba says that earlier tools could show such damage after three to five edits.

Qwen-Image-3.5 is said to limit each change to the requested area. Users can mark that area with a selection, a mask or a brush. The company names online shops, brand advertising and film storyboards as typical uses.

## What else it can do

- **Up to 10 reference images:** people, products, props and places from different pictures can be combined in one scene. The model adjusts size, perspective and light.
- **Transparent background:** it can produce PNG files with transparency directly, and keep the transparency when it edits an existing graphic.
- **Text in images:** it handles dozens of languages, among them English, German, French, Spanish, Arabic, Chinese and Japanese. The report does not say whether Hungarian and Slovak are included.
- **Help with the request:** it can expand a short description into a longer one and search the web for context.

## What it costs

Prices depend on the size of the result and the number of reference images:

- $0.012 for an image in 1K resolution
- $0.024 for an image in 2K resolution
- $0.008 for each reference image

A 1K picture made from ten reference images therefore costs about $0.092. With one reference image the price is $0.020. Each further editing round is a new request, so a long series of changes adds up.

The model is available through the interfaces of QwenCloud and Alibaba Cloud Model Studio, and there is a web page for trying it out. The limit is 60 requests per minute and 10 at the same time.

## This time without open weights

The earlier Qwen-Image was released with open weights under the Apache 2.0 license, so anyone could download it, run it on their own computer and use it commercially. Version 3.5 runs only in the cloud. It is not on Hugging Face, and Alibaba has not published its weights.

For users, this means that every picture they edit is sent to Alibaba's servers. It also means that the company decides on prices and on how long the version stays available.

## How good it is

On the Arena ranking for editing a single image, the model is reported to have scored 1481 points. This would be second place in the world and first among Chinese models. In Arena, people compare two results without knowing which model made them. Yahoo News Taiwan notes that the figure comes from media reports and not from a primary source. Such rankings also change whenever a new model arrives.

## Why it matters for your business

- **Test the promise on your own product.** Take one product photo, make 20 changes in a row and compare the last picture with the first. Look at the logo, the label and the colors.
- **Calculate per finished picture.** One usable image may need several attempts and many reference images. Count all of them, not only the cheapest price.
- **Be careful with personal data.** Photos of customers or employees are personal data. Before you send them to a cloud service, check the contract, the location of the servers and the legal basis under the GDPR.
- **If you need local use,** the older Qwen-Image with open weights remains an option.
- **Do not mislead buyers.** A product picture has to match what the customer receives, even if a model improved the background.

Source: [Qwen](https://qwen.ai/blog?id=qwen-image-3.5), [Yahoo News Taiwan](https://tw.news.yahoo.com/%E9%98%BF%E9%87%8C%E5%B7%B4%E5%B7%B4%E7%99%BC%E8%A1%A8-qwen-image-3-5-223847494.html)
