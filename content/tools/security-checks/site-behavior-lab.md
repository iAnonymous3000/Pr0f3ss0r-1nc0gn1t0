---
title: "Site Behavior Lab"
seoTitle: "Site Behavior Lab in the tools directory"
description: "Public URLs only. Inspect website requests, cookies and browser activity. Anyone with a live report link can read it."
date: 2026-10-06T00:00:00-07:00
draft: false
builtByAuthor: true
image: "/images/tools/site-behavior-lab-logo.svg"
linkToTool: "https://sitebehavior.org/"
statusLabels:
  - "One visit per condition"
  - "No published detector accuracy"
---

Even a site name or path can identify someone. Keep private links out of the hosted scanner. [Live v3 reports expire after seven days](https://sitebehavior.org/privacy/). Anyone with the link can open a report until then. The published research collection has separate retention rules.

Site Behavior Lab visits a public website in controlled Chromium and connects its findings to recorded evidence. [My project notes]({{< relref "/projects/site-behavior-lab.md" >}}) explain its scope and show an example of a correction.

What it offers:

- Request logs, third-party service labels, cookie records, storage keys, and browser API signals, with scan conditions and missing coverage disclosed
- Checks for fingerprint-like behavior, session-replay signals, synthetic input transmission, CNAME-cloaked services, and privacy-policy statements that conflict with recorded observations
- Paired visits for Global Privacy Control, consent choices, or a Brave Shields filter-list simulation; the simulation uses Chromium rather than a live Brave browser
- Evidence exports as JSON, CSV bundles, and printable PDF, plus a public report library and correction history
- Free, open-source software under AGPL-3.0-or-later, with local and self-hosted options

Limits:

- Each report describes one automated visit per condition. Region, browser, login state, bot detection, consent, time, and incomplete capture can change the result. A failed load is not a clean result.
- Detectors have no published precision or recall for the current release. Findings require independent corroboration and do not establish a site's overall privacy or legal compliance.
- The hosted scanner receives the target address and options. Cloudflare processes your IP address for abuse checks. Use the separate investigation desk to open a saved file locally. Review what you share before sending evidence to an AI provider.

Sources:

- [Methodology and measurement limits](https://sitebehavior.org/methodology/)
- [Service catalog, detector validation, and calibration status](https://sitebehavior.org/catalog/)
- [Privacy and data handling](https://sitebehavior.org/privacy/)
- [Source and self-hosting instructions](https://github.com/iAnonymous3000/site-behavior-lab)

Logo: official [Site Behavior Lab app icon](https://github.com/iAnonymous3000/site-behavior-lab/blob/main/app/icon.svg), used without modification.
