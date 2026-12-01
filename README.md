# Immigration hearing prep

A private, static study aid for organizing a person's own history, practicing recall and general hearing questions, and listening to source documents with browser voice playback.

Study analysis accepts English text only. If records are in French, have a qualified interpreter prepare an English version before uploading or pasting them. A separate French reader accepts a French text-based file and speaks its original words in French without translating it or using it for study analysis.

After organizing the history, the study guide displays the complete English document and offers an English/French language switch for its headings, instructions, memory prompts, and general judge/lawyer practice questions. Original passages from the uploaded history remain in English; the French switch does not translate case-specific source text.

The read-aloud player uses the browser's speech synthesis, with voice, speed, sleep-timer, previous/next sentence, and play, pause, and stop controls. By default it uses locally installed (offline) voices only, so sensitive text stays on the device. If no offline voice is installed for a language (common for French on desktop Chrome), the user can tick "Allow an online voice" to use the browser's online voice; the player then warns that the text may be sent to the browser's speech provider. Voice availability and quality depend on the user's browser and device.

Practice questions are general prompts, not actual questions from a hearing or a prediction of what a judge will ask. For each prompt, the app may show a possible passage from the uploaded text. A passage is an unverified excerpt, not an answer or established fact. If no close text match is found, the guide says so and notes that its search may miss relevant details; it advises discussing the topic with a lawyer and answering truthfully in the person's own words. The app does not generate testimony or fill in missing details.

## Question sources and limits

The practice topics are informed by USCIS's [overview of obtaining asylum](https://www.uscis.gov/humanitarian/refugees-and-asylum/asylum/obtaining-asylum-in-the-united-states) and [credible-fear screening Q&A](https://www.uscis.gov/humanitarian/refugees-and-asylum/asylum/questions-and-answers-credible-fear-screening). USCIS describes credible-fear screening as a process for certain expedited-removal cases; it is not the same proceeding as every defensive asylum case before an immigration judge. The [USCIS homepage](https://www.uscis.gov/) is a general agency portal, not authority for any particular hearing question.

The linked Second Circuit decision, [*Durant v. INS*](https://caselaw.findlaw.com/court/us-2nd-circuit/1059345.html) (2004), concerns appellate jurisdiction over removal and reopening orders after a controlled-substance conviction. It is not a guide to asylum-merits testimony or a source for predicting questions at an individual hearing.

Any personal answer displayed by the app must be an excerpt from the user's own uploaded history. The app's keyword matching can miss a relevant passage or surface an imperfect match; excerpts are labeled as possible context, not answers. A lawyer should review case-specific questions and procedural issues.

## Built-in French voice (optional, natural-sounding)

Many browsers have no offline French voice. For a natural French voice that runs inside the browser and keeps text on the device, run the one-time setup on a computer with internet access and Node.js 18 or newer:

```
bash scripts/setup-french-voice.sh
python3 -m http.server 8000
```

Then open `http://localhost:8000` (the page must be served over HTTP, not opened as a file). Setup builds `piper/engine.mjs` from the Piper TTS web library. When that file exists, "Built-in French voice" appears in the voice list for French documents. The first play downloads the voice model once (a large download); after that it works from the browser's stored copy. Your document text is never sent to a server.

Status: this feature was written without internet access and has been tested only with a stand-in engine that returns silence. The Piper library's download hosts and exact setup were not verified, so test it end to end before relying on it. If `piper/engine.mjs` is missing or fails to load, the page behaves exactly as before.

## Run

Open `index.html` in a modern browser or serve this directory over HTTP. No application server or build step is required.

## Privacy and limitations

Text is processed in the browser and is not uploaded or saved. PDF text extraction loads PDF.js from cdnjs; PDF content remains in the browser. Scanned PDFs require OCR or pasted text. Voice playback uses the browser/device speech engine; offline voices keep text on the device, while an online voice (only if the user allows it) may send text to the browser's speech provider. This tool is not legal advice or legal representation. Have a qualified immigration lawyer advise you about your case.
