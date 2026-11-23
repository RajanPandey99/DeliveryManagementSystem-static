import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { getKnowledgeBase } from '../../hooks/useKnowledgeBase';
import { answerQuestion } from '../../utils/knowledgeBase';
import { cancelSpeech, isSpeaking, speak, speechSupported } from '../../utils/speech';
import type { SpeechLang } from '../../utils/speech';
import { CHIPS, FALLBACK, GREETING, VOICE_MESSAGES, matchTopic } from './udyanikiMitraData';
import type { VoiceMessage } from './udyanikiMitraData';

/**
 * Udyaniki Mitra — the bilingual AI assistant, built to match the live screen set
 * (mpfsts.tserver.co.in): same layout, answers and chips, answers read aloud in Hindi or English,
 * and hands-free voice questions through the browser's speech recognition.
 *
 * Answer order, as on the live site: documents and Q&A published on /admin#chatbot_kb first,
 * then the built-in topics, then the fallback.
 */

/* The Web Speech recognition API is not in TypeScript's DOM library. */
interface RecognitionResultEvent {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean } & ArrayLike<{ transcript: string }>>;
}
interface Recognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onstart: (() => void) | null;
  onresult: ((event: RecognitionResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}
type RecognitionConstructor = new () => Recognition;

const getRecognition = (): RecognitionConstructor | undefined => {
  const w = window as Window & {
    SpeechRecognition?: RecognitionConstructor;
    webkitSpeechRecognition?: RecognitionConstructor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

interface ChatMessage {
  id: number;
  who: 'bot' | 'me';
  text: string;
  source?: string;
}

const READ_ALOUD_KEY = 'mpfsts.tts.widget';
const SPEECH_RATE = 0.97;
const TYPING_MS = 620;

const readAloudSaved = () => {
  try {
    return localStorage.getItem(READ_ALOUD_KEY) === '1';
  } catch {
    return false;
  }
};

// Live-site palette
const SHADOW_1 = 'shadow-[0_1px_2px_rgba(58,44,20,0.05),0_1px_3px_rgba(58,44,20,0.06)]';
const SHADOW_3 =
  'shadow-[0_8px_18px_-6px_rgba(58,44,20,0.12),0_24px_44px_-12px_rgba(58,44,20,0.18)]';

export const UdyanikiMitraAI: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [readAloud, setReadAloud] = useState(readAloudSaved);
  const [talkingId, setTalkingId] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const [handsFree, setHandsFree] = useState(false);

  // The voice loop runs inside browser callbacks that outlive a render, so everything those
  // callbacks read lives in refs rather than in render-time closures.
  const langRef = useRef<SpeechLang>(language);
  langRef.current = language;
  const readAloudRef = useRef(readAloud);
  const handsFreeRef = useRef(false);
  const listeningRef = useRef(false);
  const voiceTurnRef = useRef(false); // this question arrived by voice — answer it aloud
  const heardRef = useRef('');
  const heardNothingOnceRef = useRef(false);
  const startRetriedRef = useRef(false);
  const recognitionRef = useRef<Recognition | null>(null);
  const speechTokenRef = useRef(0); // ignores the end of speech that was stopped or superseded
  const nextIdRef = useRef(1);
  const timersRef = useRef(new Set<ReturnType<typeof setTimeout>>());
  const prevLangRef = useRef(language);
  const logRef = useRef<HTMLDivElement>(null);

  const schedule = (fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      timersRef.current.delete(id);
      fn();
    }, ms);
    timersRef.current.add(id);
  };

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current.clear();
  };

  /* ---------------------------------------------------------------- speech out */

  const stopSpeaking = () => {
    speechTokenRef.current++;
    cancelSpeech();
    setTalkingId(null);
  };

  const sayMessage = (message: ChatMessage, done?: () => void) => {
    stopSpeaking();
    const token = speechTokenRef.current;
    setTalkingId(message.id);
    speak(message.text, {
      lang: langRef.current,
      rate: SPEECH_RATE,
      onEnd: () => {
        if (token !== speechTokenRef.current) return;
        setTalkingId(null);
        done?.();
      },
    });
  };

  /* ---------------------------------------------------------------- chat */

  /** `narrate` reads this message aloud even when read-aloud is switched off. */
  const push = (who: ChatMessage['who'], text: string, source?: string, narrate = false) => {
    const message: ChatMessage = { id: nextIdRef.current++, who, text, source };
    setMessages((prev) => [...prev, message]);
    if (who !== 'bot') return;

    const fromVoice = voiceTurnRef.current;
    voiceTurnRef.current = false;
    if (readAloudRef.current || fromVoice || narrate) {
      sayMessage(message, () => {
        // Hands-free: once the answer has been read out, listen for the next question
        if (fromVoice && handsFreeRef.current) schedule(startListening, 450);
      });
    }
  };

  const ask = (question: string) => {
    push('me', question);
    setTyping(true);
    schedule(() => {
      setTyping(false);
      const lang = langRef.current;
      // Documents published from the admin screen are the authority; the built-in topics follow
      const { pairs, documents } = getKnowledgeBase();
      const published = answerQuestion(question, 'all', pairs, documents);
      if (published.kind !== 'none') return push('bot', published.text, published.source);
      const topic = matchTopic(question);
      if (topic) return push('bot', topic.answer[lang], topic.source[lang]);
      push('bot', FALLBACK[lang]);
    }, TYPING_MS);
  };

  const reset = (narrateGreeting = false) => {
    clearTimers();
    setTyping(false);
    setMessages([]);
    push('bot', GREETING[langRef.current], undefined, narrateGreeting);
  };

  const send = () => {
    const question = input.trim();
    if (!question) return;
    ask(question);
    setInput('');
  };

  /* ---------------------------------------------------------------- speech in */

  const voiceText = (key: VoiceMessage, code = '') =>
    VOICE_MESSAGES[langRef.current][key].replace('%1', code);

  /** stop() still delivers what was heard as a question; abort() throws it away. */
  const micOff = (discard: boolean) => {
    listeningRef.current = false;
    setListening(false);
    const recognition = recognitionRef.current;
    recognitionRef.current = null;
    if (recognition) {
      try {
        if (discard) recognition.abort();
        else recognition.stop();
      } catch {
        /* already stopped */
      }
    }
  };

  /** Leave voice mode: stop listening, stop talking, stop the loop. */
  const voiceStop = (discard = false) => {
    handsFreeRef.current = false;
    setHandsFree(false);
    voiceTurnRef.current = false;
    stopSpeaking();
    micOff(discard);
  };

  const startListening = () => {
    const Recognition = getRecognition();
    if (!Recognition) {
      voiceStop();
      return push('bot', voiceText('none'));
    }
    if (window.location.protocol === 'file:') {
      voiceStop();
      return push('bot', voiceText('file'));
    }
    if (!window.isSecureContext) {
      voiceStop();
      return push('bot', voiceText('insecure'));
    }

    const recognition = new Recognition();
    recognitionRef.current = recognition;
    recognition.lang = langRef.current === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.interimResults = true;
    recognition.continuous = false;
    let finalText = '';
    let errored = false;

    recognition.onstart = () => {
      startRetriedRef.current = false;
      stopSpeaking();
      listeningRef.current = true;
      setListening(true);
      heardRef.current = '';
      setInput('');
    };
    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) finalText += result[0].transcript;
        else interim += result[0].transcript;
      }
      heardRef.current = (finalText + interim).trim();
      setInput(heardRef.current);
    };
    recognition.onerror = (event) => {
      errored = true;
      if (event.error === 'aborted') return; // our own stop
      voiceStop();
      const code = event.error;
      const key: VoiceMessage =
        code === 'not-allowed' || code === 'service-not-allowed'
          ? window.location.protocol === 'file:'
            ? 'file'
            : 'denied'
          : code === 'no-speech'
            ? 'quiet'
            : code === 'network'
              ? 'network'
              : code === 'audio-capture'
                ? 'nomic'
                : 'err';
      push('bot', voiceText(key, code));
    };
    recognition.onend = () => {
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      listeningRef.current = false;
      setListening(false);
      if (errored) return;
      const question = heardRef.current.trim();
      heardRef.current = '';
      if (question) {
        voiceTurnRef.current = true; // answer this one out loud
        ask(question);
        setInput('');
      } else if (handsFreeRef.current && !heardNothingOnceRef.current) {
        heardNothingOnceRef.current = true; // one more chance before giving up
        schedule(startListening, 400);
      } else {
        voiceStop();
        push('bot', voiceText('quiet'));
      }
    };

    try {
      recognition.start();
    } catch (error) {
      // InvalidStateError — the previous session has not released yet. One retry is enough.
      if (handsFreeRef.current && !startRetriedRef.current) {
        startRetriedRef.current = true;
        schedule(startListening, 500);
      } else {
        voiceStop();
        push('bot', voiceText('err', error instanceof Error ? error.name : ''));
      }
    }
  };

  /* ---------------------------------------------------------------- controls */

  const openAssistant = () => {
    setOpen(true);
    // Every time the assistant is opened it reads its greeting aloud, in the site's current
    // language (Hindi by default). The click that opens it lets the browser start speech.
    if (messages.length === 0) reset(true);
    else sayMessage(messages[0]); // the greeting always opens the conversation
  };

  const toggleOpen = () => {
    if (open) {
      voiceStop(true);
      setOpen(false);
      return;
    }
    openAssistant();
  };

  // The header's "Important links → FAQ / help" entry opens the assistant from any page.
  const openAssistantRef = useRef(openAssistant);
  openAssistantRef.current = openAssistant;
  useEffect(() => {
    const onOpen = () => openAssistantRef.current();
    window.addEventListener('mpfsts:open-assistant', onOpen);
    return () => window.removeEventListener('mpfsts:open-assistant', onOpen);
  }, []);

  const close = () => {
    voiceStop(true);
    setOpen(false);
  };

  const toggleReadAloud = () => {
    if (isSpeaking()) return stopSpeaking();
    const next = !readAloudRef.current;
    readAloudRef.current = next;
    setReadAloud(next);
    try {
      localStorage.setItem(READ_ALOUD_KEY, next ? '1' : '0');
    } catch {
      /* the preference just won't survive a reload */
    }
    const hi = langRef.current === 'hi';
    push(
      'bot',
      next
        ? hi
          ? 'उत्तर अब सुनाए जाएँगे।'
          : 'Answers will be read aloud.'
        : hi
          ? 'ध्वनि बंद कर दी गई।'
          : 'Read-aloud turned off.'
    );
  };

  const toggleMic = () => {
    if (listeningRef.current || handsFreeRef.current || isSpeaking()) return voiceStop();
    handsFreeRef.current = true;
    setHandsFree(true);
    heardNothingOnceRef.current = false;
    startListening();
  };

  /* ---------------------------------------------------------------- effects */

  // A language switch — from the widget or anywhere on the site — restarts the chat in that language
  useEffect(() => {
    if (prevLangRef.current === language) return;
    prevLangRef.current = language;
    voiceStop(true);
    if (messages.length > 0) reset();
    // Only a language change should restart the conversation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach(clearTimeout);
      timers.clear();
      speechTokenRef.current++;
      cancelSpeech();
      recognitionRef.current?.abort();
    };
  }, []);

  /* ---------------------------------------------------------------- view */

  const hi = language === 'hi';

  return (
    <>
      {/* Above Leaflet's map panes and controls (z-index 400–1000) on the field-planner screen */}
      <button
        type="button"
        onClick={toggleOpen}
        aria-label="Udyaniki Mitra AI assistant"
        aria-expanded={open}
        className={`print:hidden fixed right-6 bottom-6 max-[820px]:right-4 max-[820px]:bottom-4 z-[1100] w-[60px] h-[60px] rounded-full bg-[#0B3D7B] hover:bg-[#072A56] hover:scale-[1.06] text-white text-[1.359rem] grid place-items-center border-0 cursor-pointer transition-[transform,background-color] duration-[260ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] ${SHADOW_3}`}
      >
        <span aria-hidden="true">💬</span>
        <span
          aria-hidden="true"
          className="absolute top-[3px] right-[3px] w-[13px] h-[13px] rounded-full bg-[#0E8C9E] border-[2.5px] border-[#F9F2E4]"
        />
      </button>

      <div
        role="dialog"
        aria-label={t('उद्यानिकी मित्र', 'Udyaniki Mitra')}
        className={`mitra-root print:hidden fixed right-6 bottom-24 z-[1101] w-[378px] max-w-[calc(100vw-32px)] h-[540px] max-h-[calc(100vh-130px)] flex-col overflow-hidden bg-[#F9F2E4] text-[#0D1B2E] border border-[#DFD4BE] rounded-[20px] max-[820px]:inset-x-0 max-[820px]:bottom-0 max-[820px]:w-full max-[820px]:max-w-none max-[820px]:h-[78vh] max-[820px]:rounded-b-none ${SHADOW_3} ${
          open ? 'flex mitra-in' : 'hidden'
        }`}
      >
        {/* Header */}
        <div className="bg-[#0B3D7B] text-white px-4 py-3.5 flex items-center gap-[11px]">
          <div
            aria-hidden="true"
            className="w-[38px] h-[38px] shrink-0 rounded-[11px] bg-white/[0.16] grid place-items-center text-[1.1em]"
          >
            🌾
          </div>
          <div className="min-w-0">
            <b className="block text-[0.93em] leading-[1.2] font-bold">
              {t('उद्यानिकी मित्र', 'Udyaniki Mitra')}
            </b>
            <small className="text-[0.71em] opacity-[0.88] flex items-center gap-1.5">
              <span className="w-[7px] h-[7px] rounded-full bg-[#7CFFA6] shrink-0" />
              <span>{t('AI सहायक · ऑनलाइन', 'AI Assistant · Online')}</span>
            </small>
          </div>
          <button
            type="button"
            onClick={toggleReadAloud}
            aria-label="Read answers aloud"
            aria-pressed={readAloud}
            title={t('उत्तर सुनाएँ', 'Read answers aloud')}
            className={`ml-auto shrink-0 w-7 h-7 rounded-lg grid place-items-center text-[0.85em] leading-none border cursor-pointer ${
              readAloud
                ? 'bg-white text-[#0B3D7B] border-white'
                : 'bg-white/[0.12] hover:bg-white/[0.24] text-white border-white/[0.28]'
            }`}
          >
            {readAloud ? '🔊' : '🔈'}
          </button>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="ml-auto shrink-0 bg-transparent hover:bg-white/[0.14] border-0 text-white text-[1.2em] cursor-pointer px-[7px] py-[3px] rounded-md"
          >
            ✕
          </button>
        </div>

        {/* Language */}
        <div className="flex gap-1.5 px-[14px] py-[9px] border-b border-[#EDE4D3] bg-[#F3EADA]">
          {(['hi', 'en'] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLanguage(code)}
              aria-pressed={language === code}
              className={`rounded-full px-3 py-1 text-[0.735em] font-bold border cursor-pointer ${
                language === code
                  ? 'bg-[#0B3D7B] text-white border-[#0B3D7B]'
                  : 'bg-[#F9F2E4] text-[#46586F] border-[#DFD4BE]'
              }`}
            >
              {code === 'hi' ? 'हिन्दी' : 'English'}
            </button>
          ))}
          <span className="ml-auto self-center text-[0.68em] text-[#5F6E87]">
            {t('MPFSTS AI द्वारा संचालित', 'Powered by MPFSTS AI')}
          </span>
        </div>

        {/* Conversation */}
        <div
          ref={logRef}
          aria-live="polite"
          className="flex-1 overflow-y-auto p-4 flex flex-col gap-[11px] bg-[#DDE3ED]"
        >
          {messages.map((message) =>
            message.who === 'me' ? (
              <div
                key={message.id}
                className="max-w-[85%] self-end px-[14px] py-[11px] rounded-[14px] rounded-br-[4px] bg-[#0B3D7B] text-white text-[0.845em] leading-[1.6] whitespace-pre-line break-words"
              >
                {message.text}
              </div>
            ) : (
              <div
                key={message.id}
                className={`max-w-[85%] self-start px-[14px] py-[11px] rounded-[14px] rounded-bl-[4px] bg-[#F9F2E4] border border-[#DFD4BE] text-[0.845em] leading-[1.6] whitespace-pre-line break-words ${SHADOW_1}`}
              >
                {message.text}
                {message.source && (
                  <span className="block mt-2 pt-1.5 text-[0.817em] text-[#5F6E87] border-t border-dashed border-[#DFD4BE]">
                    {message.source}
                  </span>
                )}
                {speechSupported && (
                  <button
                    type="button"
                    onClick={() =>
                      talkingId === message.id ? stopSpeaking() : sayMessage(message)
                    }
                    title={hi ? 'सुनें' : 'Listen'}
                    aria-label={hi ? 'सुनें' : 'Listen'}
                    className={`ml-1.5 align-middle px-[3px] py-[2px] text-[0.852em] leading-none bg-transparent border-0 cursor-pointer ${
                      talkingId === message.id
                        ? 'text-[#C0362B]'
                        : 'text-[#0A6C7A] hover:text-[#0B3D7B]'
                    }`}
                  >
                    {talkingId === message.id ? '⏹' : '🔈'}
                  </button>
                )}
              </div>
            )
          )}
          {typing && (
            <div
              aria-hidden="true"
              className={`self-start flex gap-1 px-4 py-[13px] rounded-[14px] rounded-bl-[4px] bg-[#F9F2E4] border border-[#DFD4BE] ${SHADOW_1}`}
            >
              {[0, 0.2, 0.4].map((delay) => (
                <i
                  key={delay}
                  className="mitra-dot block w-[7px] h-[7px] rounded-full bg-[#5F6E87]"
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Suggested questions */}
        <div className="flex flex-wrap gap-[7px] px-[14px] py-[11px] border-t border-[#EDE4D3] bg-[#F9F2E4]">
          {CHIPS[language].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => ask(chip)}
              className="rounded-full px-3 py-1.5 text-[0.755em] font-bold border border-[#D6E4F8] bg-[#EAF1FC] text-[#0B3D7B] hover:bg-[#0B3D7B] hover:text-white cursor-pointer transition-colors duration-[260ms]"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="flex gap-2 px-[14px] py-3 border-t border-[#EDE4D3] bg-[#F9F2E4]">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) send();
            }}
            placeholder={
              listening
                ? VOICE_MESSAGES[language].listen
                : t('अपना प्रश्न लिखें…', 'Type your question…')
            }
            aria-label={t('अपना प्रश्न लिखें', 'Type your question')}
            className="flex-1 min-w-0 rounded-full px-4 py-2.5 text-[0.845em] bg-[#F9F2E4] text-[#0D1B2E] border border-[#DFD4BE] outline-none focus:border-[#1D63D1] focus:shadow-[0_0_0_4px_#D6E4F8]"
          />
          <button
            type="button"
            onClick={toggleMic}
            title="Voice"
            aria-label={t('बोलकर पूछें', 'Ask by voice')}
            aria-pressed={handsFree}
            className={`shrink-0 w-10 h-10 rounded-full border-0 text-white text-[1em] cursor-pointer ${
              listening ? 'bg-[#C0362B]' : 'bg-[#0E8C9E]'
            } ${
              handsFree
                ? listening
                  ? 'shadow-[0_0_0_3px_rgba(192,54,43,0.28)]'
                  : 'shadow-[0_0_0_3px_rgba(14,140,158,0.28)]'
                : ''
            }`}
          >
            🎤
          </button>
          <button
            type="button"
            onClick={send}
            aria-label={t('भेजें', 'Send')}
            className="shrink-0 w-10 h-10 rounded-full border-0 bg-[#0B3D7B] text-white text-[1em] cursor-pointer"
          >
            ➤
          </button>
        </div>
      </div>
    </>
  );
};
