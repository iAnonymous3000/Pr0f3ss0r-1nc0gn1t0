---
title: "Trace"
description: "First-pass checks for known spyware indicators in an iPhone diagnostic archive."
date: 2026-12-23
recordType: "software"
codeRepository: "https://github.com/iAnonymous3000/tracescan"
showToc: false
searchTerms: ["TraceScan","iPhone sysdiagnose","iOS spyware"]
---

I built [Trace](https://tracescan.pages.dev/) to help someone examine an iPhone sysdiagnose archive locally. A Rust module compiled to WebAssembly reads the archive, checks for known indicators and prepares a report in the browser tab.

Optional checks for updated public indicator sets can make network requests while the page is online. Those requests do not carry the archive or report. Processing locally still requires trusting the code served to your browser.

## What Trace builds on

Trace uses public indicators from [Amnesty International’s Security Lab](https://github.com/AmnestyTech/investigations) and the [MVT indicator collection](https://github.com/mvt-project/mvt-indicators). It also draws on the Mobile Verification Toolkit, Citizen Lab, Kaspersky’s iShutdown research and Mandiant’s unified-log parser. See the [project credits](https://github.com/iAnonymous3000/tracescan#acknowledgements-and-license) for the original work.

## Reading the result

A completed check with no match and a check that could not run mean different things. Trace reports incomplete coverage separately. Missing records and previously unseen indicators can both leave a gap.

A scan cannot establish that a device is free of compromise or replace expert mobile forensics. Treat the archive and any resulting report as sensitive.

[Source, handling model and limitations](https://github.com/iAnonymous3000/tracescan) · [An example of missing log coverage in MVT]({{< relref "/investigations/iphone-shutdown-logs.md" >}})
