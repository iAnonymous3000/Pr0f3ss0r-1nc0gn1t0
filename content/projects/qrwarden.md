---
title: "QRWarden"
description: "A pre-release tool for inspecting the contents of a QR code before opening a link."
date: 2026-12-23
recordType: "software"
codeRepository: "https://github.com/iAnonymous3000/qrwarden"
showToc: false
searchTerms: ["QR Warden","QR code inspector"]
---

I built QRWarden to answer a question that comes up when a camera offers to open a link. What does the code actually contain?

QRWarden decodes the content and shows observable properties of a URL in the browser. It does this without visiting the destination. That is useful when the act of opening a link could reveal information to the site.

## Release status

This is a pre-release project. It cannot certify a link as safe, predict what a server will return or tell you where a redirect will eventually lead. It is not supported for production use.

[Read the source and release notes on GitHub](https://github.com/iAnonymous3000/qrwarden)
