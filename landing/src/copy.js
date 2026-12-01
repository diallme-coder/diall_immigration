// All page text, English and French. Only claims the app really supports.
// The sample sentences stay in English in both languages: the real app analyses
// English text only, and its French switch never translates a person's own passages.

export const SAMPLE = [
  "I was born in a small town near the coast.",
  "In March 2019 I left my job at the port.",
  "My sister met me at the airport when I arrived on May 12, 2019.",
  "I found a room near her apartment.",
];
export const SAMPLE_DATE_INDEX = 2;

export const copy = {
  en: {
    htmlLang: "en",
    skip: "Skip to main content",
    brand: "Grounded Prep",
    nav: { how: "How it works", privacy: "Privacy", faq: "Questions" },
    langLabel: "Language",
    openApp: "Open the app",
    hero: {
      title: "Know your own story before your hearing.",
      lead:
        "Add the English history you have already reviewed with your lawyer. Get recall cards, practice questions and a voice that reads it back to you, all inside your browser.",
      status: "Available now. No account. Nothing uploaded or saved.",
      secondary: "See how it works",
      caution:
        "A study aid, not legal advice. Your lawyer decides what is right for your case.",
    },
    demo: {
      title: "Try it with sample text",
      note: "Sample text, not a real case. In the app, these are your own words.",
      modeLabel: "Preview mode",
      listen: "Listen",
      recall: "Recall",
      previous: "Previous sentence",
      play: "Play",
      pause: "Pause",
      next: "Next sentence",
      position: (n, m) => `Sentence ${n} of ${m}`,
      noSound: "Preview only. There is no sound here.",
      sentencesLabel: "Sample statement. Select a sentence to move there.",
      recallLabel: "Memory card",
      question: (date) => `What do you remember about ${date}?`,
      date: "May 12, 2019",
      reveal: "Show my words",
      hide: "Hide my words",
      fromText: "From your text",
    },
    features: {
      title: "What the app does for you",
      items: [
        {
          h: "Recall cards from your own words",
          p: "The app finds dates and key passages in the text you add and turns them into questions. Try to remember first, then check the passage.",
        },
        {
          h: "Practice questions, never scripts",
          p: "Browse general topics a judge or your lawyer may raise. When your text has a close match, you see your own passage as possible context. The app never writes answers for you.",
        },
        {
          h: "Your history, read aloud",
          p: "Play, pause, skip by sentence, change the speed. The current sentence stays highlighted. Read your English history, or upload a French document and hear it in French.",
        },
        {
          h: "English and French",
          p: "Headings, instructions and practice questions switch to French. Your own passages stay in English, exactly as you wrote them.",
        },
      ],
    },
    how: {
      title: "How it works",
      steps: [
        {
          h: "Add your history",
          p: "Paste English text or upload a text file or PDF. If your records are in French, ask a qualified interpreter for an English version first.",
        },
        {
          h: "Review your recall cards",
          p: "See the key moments the app found, then test your memory one card at a time.",
        },
        {
          h: "Practice and listen",
          p: "Work through general judge and lawyer questions at your own pace, and listen to your history whenever you want.",
        },
      ],
      cta: "Start with your own words",
    },
    privacy: {
      title: "Your words stay on your device.",
      lead: "Your history is sensitive. The app is built so you do not have to trust a server with it.",
      points: [
        "Your text is read in your browser. It is not uploaded or saved.",
        "Refreshing or closing the page clears it.",
        "Voices on your device are used first. An online voice is off unless you turn it on, and the app tells you when your text could leave your device.",
      ],
      honest:
        "One thing to know: reading a PDF loads a PDF reader from a public code library (cdnjs). Your file itself stays in your browser.",
    },
    limits: {
      title: "What it does not do",
      items: [
        "It does not give legal advice or predict your hearing.",
        "It does not write or improve your testimony.",
        "It does not check whether anything in your text is true.",
        "Its questions are general practice prompts, not the questions you will be asked.",
      ],
      note: "Review everything with a qualified immigration lawyer.",
    },
    faq: {
      title: "Questions",
      items: [
        {
          q: "Is this legal advice?",
          a: "No. Grounded Prep is a private study aid. It is not a law firm and does not replace advice from a qualified immigration lawyer.",
        },
        {
          q: "Is my story sent anywhere?",
          a: "No. Your text is processed in your browser and is not uploaded or saved. Reading a PDF loads a PDF reader from a public code library, but your file stays in your browser. An online voice is off unless you turn it on.",
        },
        {
          q: "Does it work in French?",
          a: "The study guide switches between English and French. The analysis itself needs English text, so ask a qualified interpreter to prepare an English version of French records. Separately, you can upload a French document and hear it read aloud in French.",
        },
        {
          q: "Which files can I use?",
          a: "TXT, MD, CSV, JSON, RTF or text-based PDF, up to 5 MB. A scanned PDF needs OCR first, or paste the text instead.",
        },
        {
          q: "Will it tell me what the judge will ask?",
          a: "No. The practice questions are general topics, not a prediction. Your real questions depend on your case, your evidence and your hearing.",
        },
      ],
    },
    final: {
      title: "Start with your own words.",
      lead: "Open the app, add your history and see your first recall card in a minute.",
    },
    footer:
      "Grounded Prep is a private study aid, not a law firm or a substitute for advice from a qualified immigration lawyer.",
  },

  fr: {
    htmlLang: "fr",
    skip: "Aller au contenu principal",
    brand: "Grounded Prep",
    nav: { how: "Comment ça marche", privacy: "Confidentialité", faq: "Questions" },
    langLabel: "Langue",
    openApp: "Ouvrir l'application",
    hero: {
      title: "Connaissez votre histoire avant votre audience.",
      lead:
        "Ajoutez l'historique en anglais que vous avez déjà relu avec votre avocat. Obtenez des cartes de rappel, des questions d'entraînement et une voix qui vous le relit, le tout dans votre navigateur.",
      status: "Disponible maintenant. Sans compte. Rien n'est envoyé ni enregistré.",
      secondary: "Voir comment ça marche",
      caution:
        "Un outil d'étude, pas un conseil juridique. Votre avocat décide de ce qui convient à votre dossier.",
    },
    demo: {
      title: "Essayez avec un texte d'exemple",
      note: "Texte d'exemple, pas un vrai dossier. Dans l'application, ce sont vos propres mots.",
      modeLabel: "Mode de l'aperçu",
      listen: "Écouter",
      recall: "Rappel",
      previous: "Phrase précédente",
      play: "Lecture",
      pause: "Pause",
      next: "Phrase suivante",
      position: (n, m) => `Phrase ${n} sur ${m}`,
      noSound: "Aperçu seulement. Il n'y a pas de son ici.",
      sentencesLabel: "Déclaration d'exemple. Choisissez une phrase pour vous y rendre.",
      recallLabel: "Carte de mémoire",
      question: (date) => `Que vous rappelez-vous du ${date} ?`,
      date: "12 mai 2019",
      reveal: "Afficher mes mots",
      hide: "Masquer mes mots",
      fromText: "Extrait de votre texte",
    },
    features: {
      title: "Ce que l'application fait pour vous",
      items: [
        {
          h: "Des cartes de rappel tirées de vos mots",
          p: "L'application repère les dates et les passages importants du texte que vous ajoutez et les transforme en questions. Essayez d'abord de vous souvenir, puis vérifiez le passage.",
        },
        {
          h: "Des questions d'entraînement, jamais des scripts",
          p: "Parcourez des sujets généraux qu'un juge ou votre avocat pourrait aborder. Quand votre texte contient un passage proche, vous le voyez comme contexte possible. L'application n'écrit jamais de réponses à votre place.",
        },
        {
          h: "Votre historique, lu à voix haute",
          p: "Lecture, pause, saut de phrase en phrase, vitesse réglable. La phrase en cours reste surlignée. Écoutez votre historique en anglais, ou chargez un document en français pour l'entendre en français.",
        },
        {
          h: "En anglais et en français",
          p: "Les titres, les consignes et les questions d'entraînement passent en français. Vos propres passages restent en anglais, exactement comme vous les avez écrits.",
        },
      ],
    },
    how: {
      title: "Comment ça marche",
      steps: [
        {
          h: "Ajoutez votre historique",
          p: "Collez un texte en anglais ou chargez un fichier texte ou un PDF. Si vos documents sont en français, demandez d'abord une version anglaise à un interprète qualifié.",
        },
        {
          h: "Passez en revue vos cartes de rappel",
          p: "Découvrez les moments clés repérés par l'application, puis testez votre mémoire carte après carte.",
        },
        {
          h: "Entraînez-vous et écoutez",
          p: "Travaillez les questions générales d'un juge et d'un avocat à votre rythme, et écoutez votre historique quand vous le voulez.",
        },
      ],
      cta: "Commencez par vos propres mots",
    },
    privacy: {
      title: "Vos mots restent sur votre appareil.",
      lead: "Votre histoire est sensible. L'application est conçue pour que vous n'ayez pas à la confier à un serveur.",
      points: [
        "Votre texte est lu dans votre navigateur. Il n'est ni envoyé ni enregistré.",
        "Actualiser ou fermer la page l'efface.",
        "Les voix de votre appareil sont utilisées en premier. Une voix en ligne reste désactivée tant que vous ne l'activez pas, et l'application vous prévient quand votre texte pourrait quitter votre appareil.",
      ],
      honest:
        "À savoir : pour lire un PDF, un lecteur PDF est chargé depuis une bibliothèque de code publique (cdnjs). Votre fichier, lui, reste dans votre navigateur.",
    },
    limits: {
      title: "Ce que l'application ne fait pas",
      items: [
        "Elle ne donne pas de conseil juridique et ne prédit pas votre audience.",
        "Elle n'écrit ni n'améliore votre témoignage.",
        "Elle ne vérifie pas que ce que dit votre texte est vrai.",
        "Ses questions sont des sujets d'entraînement généraux, pas les questions qui vous seront posées.",
      ],
      note: "Relisez tout avec un avocat en droit de l'immigration qualifié.",
    },
    faq: {
      title: "Questions",
      items: [
        {
          q: "Est-ce un conseil juridique ?",
          a: "Non. Grounded Prep est un outil d'étude privé. Ce n'est pas un cabinet d'avocats et il ne remplace pas l'avis d'un avocat en droit de l'immigration qualifié.",
        },
        {
          q: "Mon histoire est-elle envoyée quelque part ?",
          a: "Non. Votre texte est traité dans votre navigateur, sans être envoyé ni enregistré. Pour lire un PDF, un lecteur PDF est chargé depuis une bibliothèque de code publique, mais votre fichier reste dans votre navigateur. Une voix en ligne reste désactivée tant que vous ne l'activez pas.",
        },
        {
          q: "Est-ce que ça marche en français ?",
          a: "Le guide d'étude passe de l'anglais au français. L'analyse elle-même demande un texte en anglais : demandez donc à un interprète qualifié de préparer une version anglaise de vos documents en français. Séparément, vous pouvez charger un document en français et l'écouter en français.",
        },
        {
          q: "Quels fichiers puis-je utiliser ?",
          a: "TXT, MD, CSV, JSON, RTF ou PDF avec du texte, jusqu'à 5 Mo. Un PDF numérisé demande d'abord une reconnaissance de texte (OCR), ou collez simplement le texte.",
        },
        {
          q: "Va-t-elle me dire ce que le juge demandera ?",
          a: "Non. Les questions d'entraînement sont des sujets généraux, pas une prédiction. Vos vraies questions dépendent de votre dossier, de vos preuves et de votre audience.",
        },
      ],
    },
    final: {
      title: "Commencez par vos propres mots.",
      lead: "Ouvrez l'application, ajoutez votre historique et découvrez votre première carte de rappel en une minute.",
    },
    footer:
      "Grounded Prep est un outil d'étude privé, pas un cabinet d'avocats ni un substitut à l'avis d'un avocat en droit de l'immigration qualifié.",
  },
};
