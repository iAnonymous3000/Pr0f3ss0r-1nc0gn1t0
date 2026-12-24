---
title: "Site Behavior Lab"
description: "A record of what a public website sends and stores during one controlled browser visit."
date: 2026-12-23
recordType: "software"
codeRepository: "https://github.com/iAnonymous3000/site-behavior-lab"
builtByAuthor: true
showToc: false
searchTerms: ["sitebehavior.org","SBL","website privacy scanner","PriEco"]
---

I built [Site Behavior Lab](https://sitebehavior.org/) so a reader can follow a claim about a website back to the requests, cookies, storage and browser activity that led to it.

**Disclosure.** I work at Brave. The lab runs Chromium. Its optional blocking comparison uses Brave filter lists to simulate blocking in that environment. It cannot reproduce the full behavior of a Brave browser installation.

## Reading a finding

Start with [the CDC privacy notice case]({{< relref "/investigations/cdc-privacy-notice.md" >}}). The report recorded network requests. I had to follow a link in the notice to understand how the site described them.

Each visit has a particular browser, location, time and consent state. A failed load leaves a gap in the evidence. Even a successful visit cannot establish what every user sees or what a server keeps. The hosted scanner receives the target and scan options, so use public URLs only.

In December 2026, I [narrowed what Site Behavior Lab says](https://github.com/iAnonymous3000/site-behavior-lab/commit/0e4560da797b164db4b3cdd7aa79ad635615ae5c) when a Brave filter-list comparison finds no change. The statement now covers only the metrics it compared.

## Outside use

[PriEco](https://prieco.net/) links from its search-engine comparison to five prefilled Site Behavior Lab scans. Those links demonstrate how the tool can be used. They do not establish that anyone reproduced a particular measurement.

[Source and methodology](https://github.com/iAnonymous3000/site-behavior-lab) · [Coverage and privacy notes]({{< relref "/tools/security-checks/site-behavior-lab.md" >}})
