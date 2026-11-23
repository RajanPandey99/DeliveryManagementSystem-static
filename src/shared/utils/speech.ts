/**
 * Text-to-speech for the whole prototype — a TypeScript port of the live screen set's `MPSpeak`
 * (mpfsts.tserver.co.in/assets/js/core.js). The Udyaniki Mitra assistant speaks through it, and
 * any other screen that reads text aloud should too.
 *
 * Browser faults it absorbs:
 *  - Chrome silently drops an utterance queued in the same tick as cancel(), and stalls on
 *    speech longer than ~15 s — so text is spoken in short pieces with a watchdog.
 *  - A queue another component left paused silences everything afterwards — so every piece
 *    resumes the queue first.
 *  - speak() before the page has been clicked fails with "not-allowed" — so the first click
 *    primes the engine with a silent utterance.
 *  - On a machine with no Hindi voice, Devanagari handed to an English voice produces silence —
 *    so the text is romanised and read by the English voice, which a Hindi speaker can follow.
 */

export type SpeechLang = 'hi' | 'en';

export interface SpeakOptions {
  lang?: SpeechLang;
  rate?: number;
  onStart?: () => void;
  /** Runs exactly once — whether the voice finished, failed or never began. */
  onEnd?: () => void;
}

const TTS: SpeechSynthesis | null =
  typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;

export const speechSupported = TTS !== null;

/* ------------------------------------------------------------------ text preparation */

/** Devanagari → Latin, enough for spoken sentences. */
const DEVA: Record<string, string> = {
  अ: 'a',
  आ: 'aa',
  इ: 'i',
  ई: 'ee',
  उ: 'u',
  ऊ: 'oo',
  ए: 'e',
  ऐ: 'ai',
  ओ: 'o',
  औ: 'au',
  ऋ: 'ri',
  क: 'k',
  ख: 'kh',
  ग: 'g',
  घ: 'gh',
  ङ: 'n',
  च: 'ch',
  छ: 'chh',
  ज: 'j',
  झ: 'jh',
  ञ: 'n',
  ट: 't',
  ठ: 'th',
  ड: 'd',
  ढ: 'dh',
  ण: 'n',
  त: 't',
  थ: 'th',
  द: 'd',
  ध: 'dh',
  न: 'n',
  प: 'p',
  फ: 'ph',
  ब: 'b',
  भ: 'bh',
  म: 'm',
  य: 'y',
  र: 'r',
  ल: 'l',
  व: 'v',
  श: 'sh',
  ष: 'sh',
  स: 's',
  ह: 'h',
  ळ: 'l',
  क़: 'k',
  ख़: 'kh',
  ग़: 'g',
  ज़: 'z',
  ड़: 'r',
  ढ़: 'rh',
  फ़: 'f',
  य़: 'y',
  // the same letters in their precomposed code points (U+0958–U+095F)
  क़: 'k',
  ख़: 'kh',
  ग़: 'g',
  ज़: 'z',
  ड़: 'r',
  ढ़: 'rh',
  फ़: 'f',
  य़: 'y',
  'ा': 'aa',
  'ि': 'i',
  'ी': 'ee',
  'ु': 'u',
  'ू': 'oo',
  'ृ': 'ri',
  'ॅ': 'e',
  'े': 'e',
  'ै': 'ai',
  'ॉ': 'o',
  'ो': 'o',
  'ौ': 'au',
  'ं': 'n',
  'ँ': 'n',
  'ः': 'h',
  '्': '',
  '़': '',
  ऽ: '',
  '।': '.',
  '०': '0',
  '१': '1',
  '२': '2',
  '३': '3',
  '४': '4',
  '५': '5',
  '६': '6',
  '७': '7',
  '८': '8',
  '९': '9',
};
const NUKTA = '़';
const VIRAMA = '्';
const CONSONANT = /[क-हक़-य़]/;
const VOWEL_SIGN = /[ा-़्]/; // matras, virama, nukta — they replace the inherent vowel
const LETTER = /[ऀ-ॣ०-ॿ]/; // Devanagari, less the danda marks
const SOUNDED_CLUSTER_END = /[रयव]/; // र य व keep the vowel after a conjunct

const romanise = (text: string): string => {
  if (!/[ऀ-ॿ]/.test(text)) return text;
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const start = i;
    let ch = text.charAt(i);
    // A consonant written as base + nukta (ज़) maps as one letter
    if (text.charAt(i + 1) === NUKTA && DEVA[ch + NUKTA] !== undefined) {
      ch += NUKTA;
      i++;
    }
    const mapped = DEVA[ch];
    if (mapped === undefined) {
      out += ch;
      continue;
    }
    out += mapped;
    if (!CONSONANT.test(ch.charAt(0))) continue;
    // Inherent vowel: sounded inside a word (and before ं ँ ः — एवं → evan), dropped at its end as
    // spoken Hindi does (पोर्टल → portal, संपर्क → sanpark), kept after र/य/व clusters (मित्र → mitra)
    const next = text.charAt(i + 1);
    if (next && VOWEL_SIGN.test(next)) continue;
    const wordEnds = !next || !LETTER.test(next);
    const soundedCluster =
      text.charAt(start - 1) === VIRAMA && SOUNDED_CLUSTER_END.test(ch.charAt(0));
    if (!wordEnds || soundedCluster) out += 'a';
  }
  return out.replace(/\s+/g, ' ').trim();
};

/** "₹45,600" → "45,600 रुपये" — the amount must sit before the word. */
const money = (text: string, lang: SpeechLang) =>
  text.replace(
    /₹\s*([\d,]+(?:\.\d+)?)(\s*(?:लाख|करोड़|करोड़|hazaar|lakh|crore))?/g,
    (_m, amount: string, suffix?: string) =>
      `${amount}${suffix ?? ''}${lang === 'en' ? ' rupees' : ' रुपये'}`
  );

/**
 * Read the words, not the decoration. Emoji, ticks, arrows, bullets, rule-off dashes and markdown
 * marks mean something on screen and are nonsense aloud (some voices spell them out). Symbols that
 * carry meaning are spoken as words instead of being dropped.
 */
const clean = (text: string, lang: SpeechLang): string => {
  const hi = lang !== 'en';
  let t = ` ${text} `;
  t = t.replace(/₹\s*/g, ' ');
  t = t.replace(/(\d[\d,.]*)\s*(?=%)/g, '$1 ');
  t = t.replace(/%/g, hi ? ' प्रतिशत ' : ' percent ');
  t = t.replace(/&/g, hi ? ' और ' : ' and ');
  t = t.replace(/\+/g, hi ? ' और ' : ' plus ');
  t = t.replace(/@/g, hi ? ' एट ' : ' at ');
  t = t.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, ' '); // emoji and other astral glyphs
  t = t.replace(/[︎️‍⃣]/g, ''); // variation selectors, ZWJ, keycap
  t = t.replace(/[←-⇿⌀-⏿─-➿⬀-⯿■-◿]/g, ' '); // arrows, ticks, shapes
  t = t.replace(/[•·‣◦⁃]/g, ' '); // bullets
  t = t.replace(/[*_`~#|<>\\^{}[\]]/g, ' '); // markdown / code marks
  t = t.replace(/[–—―]/g, ', '); // en/em dash reads as a pause
  t = t.replace(/(\s)-+(\s)/g, '$1, ');
  t = t.replace(/-{2,}/g, ' ');
  t = t.replace(/\//g, ' ');
  t = t.replace(/[‘’‚‛]/g, "'").replace(/[“”„‟]/g, '');
  t = t.replace(/…/g, ', ');
  t = t.replace(/\s*[.,]\s*(?=[.,])/g, ' '); // ", ," left by the above
  t = t.replace(/\s{2,}/g, ' ');
  return t.trim();
};

/** Chrome gives up on long utterances, so speak one short piece at a time. */
const MAX_CHUNK = 170;
const chunk = (text: string): string[] => {
  let rest = text.trim();
  const parts: string[] = [];
  while (rest.length > MAX_CHUNK) {
    const slice = rest.slice(0, MAX_CHUNK);
    let cut = Math.max(
      slice.lastIndexOf('।'),
      slice.lastIndexOf('. '),
      slice.lastIndexOf('? '),
      slice.lastIndexOf('! '),
      slice.lastIndexOf('; '),
      slice.lastIndexOf(', ')
    );
    if (cut < 60) cut = slice.lastIndexOf(' '); // no punctuation — break on a word
    if (cut < 40) cut = MAX_CHUNK - 1; // nor a space — break anywhere
    parts.push(rest.slice(0, cut + 1).trim());
    rest = rest.slice(cut + 1).trim();
  }
  if (rest) parts.push(rest);
  return parts;
};

/* ------------------------------------------------------------------ voices */

const voices = (): SpeechSynthesisVoice[] => TTS?.getVoices() ?? [];

/** A voice installed on the machine beats a networked one — field laptops are not always online. */
const pickVoice = (lang: SpeechLang): SpeechSynthesisVoice | null => {
  const all = voices().filter((v) => v.lang);
  const exact = (v: SpeechSynthesisVoice) =>
    v.lang.toLowerCase().replace('_', '-') === `${lang}-in`;
  const near = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().startsWith(lang);
  return (
    all.find((v) => exact(v) && v.localService) ??
    all.find((v) => near(v) && v.localService) ??
    all.find(exact) ??
    all.find(near) ??
    null
  );
};

export const hasHindiVoice = () => pickVoice('hi') !== null;

export const isSpeaking = () => !!TTS && (TTS.speaking || TTS.pending);

/* ------------------------------------------------------------------ speaking */

let run = 0; // bumping it strands any sequence still queueing pieces

export const cancelSpeech = () => {
  run++;
  if (TTS) {
    try {
      TTS.cancel();
    } catch {
      /* nothing to cancel */
    }
  }
};

/* Browsers refuse to speak until the page has been interacted with; a zero-volume utterance on
   the first real click or key press lifts that. */
let primed = false;
const prime = () => {
  if (primed || !TTS) return;
  primed = true;
  try {
    TTS.resume();
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0;
    TTS.speak(u);
  } catch {
    /* priming is best-effort */
  }
};
if (TTS && typeof document !== 'undefined') {
  document.addEventListener('pointerdown', prime, true);
  document.addEventListener('keydown', prime, true);
}

export const speak = (text: string, options: SpeakOptions = {}) => {
  const done = options.onEnd ?? (() => {});
  if (!TTS || !text) {
    setTimeout(done, 250);
    return;
  }
  cancelSpeech();
  const mine = ++run;

  const want: SpeechLang = options.lang === 'en' ? 'en' : 'hi';
  const spoken = clean(money(text, want), want);
  if (!spoken) {
    setTimeout(done, 120);
    return;
  }

  const rate = options.rate ?? 0.96;
  let native = want === 'en' || hasHindiVoice();
  let romanFallback = !native;
  let lang = `${native ? want : 'en'}-IN`;
  let parts = chunk(native ? spoken : romanise(spoken));
  let finished = false;
  let announced = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    done();
  };

  const say = (n: number) => {
    if (finished) return;
    if (mine !== run) return finish(); // cancelled or superseded — still report the end once
    if (n >= parts.length) return finish();

    const piece = parts[n];
    let utterance: SpeechSynthesisUtterance;
    try {
      utterance = new SpeechSynthesisUtterance(piece);
    } catch {
      return finish();
    }
    utterance.lang = lang;
    utterance.rate = rate;
    const voice = pickVoice(romanFallback ? 'en' : want);
    try {
      if (voice) utterance.voice = voice;
    } catch {
      /* a voice the engine rejects must not stop us */
    }

    let moved = false;
    let retried = false;
    let guard: ReturnType<typeof setTimeout> | null = null;

    const advance = () => {
      if (moved || finished) return;
      moved = true;
      if (guard) clearTimeout(guard);
      say(n + 1);
    };

    utterance.onstart = () => {
      if (!announced) {
        announced = true;
        options.onStart?.();
      }
    };
    utterance.onend = advance;
    utterance.onerror = (event) => {
      const error = event.error;
      if (error === 'interrupted' || error === 'canceled' || error === 'not-allowed') {
        if (guard) clearTimeout(guard);
        return finish();
      }
      // A networked voice that could not be fetched: say the rest romanised, on a local voice
      if (!retried && !romanFallback) {
        retried = true;
        moved = true;
        if (guard) clearTimeout(guard);
        romanFallback = true;
        parts = chunk(romanise(spoken)).slice(n);
        lang = 'en-IN';
        setTimeout(() => say(0), 120);
        return;
      }
      advance(); // skip the piece, keep the answer going
    };

    try {
      TTS.resume(); // a paused queue is silent for ever
    } catch {
      /* ignore */
    }
    try {
      TTS.speak(utterance);
    } catch {
      return finish();
    }

    // A piece that neither ends nor errors is the classic Chrome stall — move on rather than
    // leaving the rest of the answer unsaid, but never cut off a piece that is still talking.
    const watch = () => {
      if (moved || finished) return;
      if (TTS.speaking || TTS.pending) {
        guard = setTimeout(watch, 4000);
        return;
      }
      advance();
    };
    guard = setTimeout(watch, 1800 + piece.length * 95);
  };

  if (voices().length === 0) {
    // Voices load asynchronously on a cold page — decide native vs romanised once they arrive
    setTimeout(() => {
      native = want === 'en' || hasHindiVoice();
      romanFallback = !native;
      lang = `${native ? want : 'en'}-IN`;
      parts = chunk(native ? spoken : romanise(spoken));
      say(0);
    }, 250);
  } else {
    setTimeout(() => say(0), 60); // never in the same tick as cancel()
  }
};
