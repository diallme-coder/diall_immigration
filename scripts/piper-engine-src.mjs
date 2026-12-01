// Source for piper/engine.mjs (built by scripts/setup-french-voice.sh).
// The page calls ready() once, then synth(text) for each sentence.
import * as tts from "@mintplex-labs/piper-tts-web";

// A French Piper voice. Other French options in Piper's catalog include
// fr_FR-upmc-medium, fr_FR-tom-medium and fr_FR-gilles-low.
const VOICE = "fr_FR-siwis-medium";

// Downloads the voice model once; the library keeps it in the browser's private storage.
export async function ready(onProgress) {
  await tts.download(VOICE, (p) => {
    if (onProgress && p && p.total) onProgress(p.loaded / p.total);
  });
}

// Returns a WAV Blob for one sentence. Text is processed in the browser only.
export function synth(text) {
  return tts.predict({ text, voiceId: VOICE });
}
