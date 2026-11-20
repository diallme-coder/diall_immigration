# Immigration hearing prep

A private, static study aid for organizing a person's own history and practicing recall and general hearing questions.

The app asks about language first. If French is selected, the **Use reviewed English version** button translates text in the browser with the French-to-English Marian model and fills the English text box. The translation is editable and should be checked by a qualified interpreter before it is used for hearing preparation.

## Run

Open `index.html` in a modern browser or serve this directory over HTTP. No application server or build step is required.

## Privacy and limitations

Text is processed in the browser and is not uploaded or saved. The first translation downloads the runtime from jsDelivr and model weights from Hugging Face; those requests do not include the user's text. PDF text extraction loads PDF.js from cdnjs. Scanned PDFs require OCR or pasted text. Machine translations may be inaccurate; this tool provides general practice prompts only and is not legal advice, legal representation, a certified translation, or a prediction of questions at a hearing.
