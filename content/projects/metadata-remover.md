---
title: "Metadata Remover"
description: "Inspect and remove supported metadata from files in the browser."
date: 2026-12-23
recordType: "software"
codeRepository: "https://github.com/iAnonymous3000/metadata-remover"
showToc: false
searchTerms: ["metadata-remover","SecureInChat","EXIF","OSINTech","Indicator","Metadata Remover coverage"]
role: "Built · Reused by others"
homeSummary: "I built a tool to clean files locally. SecureInChat incorporated the engine into its own file cleaner and recorded the exact version it used."
---

A photograph can contain location data. A document can name its author. I built [Metadata Remover](https://ianonymous3000.github.io/metadata-remover/) to show people what supported files carry before they share them.

I use WebAssembly in a browser worker to inspect and clean supported images, documents, audio and video locally. The tool checks the cleaned output again before download. The file itself stays in the browser during processing.

## What stays in the file

The tool handles supported structural metadata. Visible faces, text, location clues and spoken details can still identify someone. Review the result and the [format-specific limitations](https://github.com/iAnonymous3000/metadata-remover) before sharing it.

## Where the code was used

In October 2026, [SecureInChat incorporated the engine into its browser file cleaner](https://github.com/Paul30028/secureinchat/commit/c6e9ec8c557312f16927040b5087b44f09cfc2e6). Its [source record](https://github.com/Paul30028/secureinchat/blob/6e30ea67a8d641cabcb29e8265f77f69ddcb9619/public/tools/assets/mr/SOURCE.txt#L1) identifies the exact [upstream revision](https://github.com/iAnonymous3000/metadata-remover/commit/2524864b3135d6a77fdbb635c571d6948f8b2b3d). That record documents reuse of the engine. It provides no count of users.

## Independent coverage

[Indicator](https://indicator.media/p/metas-ai-support-nightmare-google-pinpoint-llm-deunking) described why I built a local file cleaner. [OSINTech’s Timeline, issue 166](https://osintech.substack.com/p/osintechs-timeline-166-11062026), linked to the project repository.
