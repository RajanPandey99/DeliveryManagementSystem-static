import { useSyncExternalStore } from 'react';
import type { KbDocument, QaPair } from '../utils/knowledgeBase';

/**
 * The Udyaniki Mitra knowledge base, shared between the admin screen that fills it
 * (/admin#chatbot_kb) and the assistant that answers from it. Saved to localStorage so documents
 * published by the admin survive a reload and reach the assistant in other tabs, as on the live
 * screen set. If the browser refuses to store it (quota, private mode), it lives in memory only.
 */

const STORAGE_KEY = 'mpfsts.kb';

interface KnowledgeBaseState {
  documents: KbDocument[];
  pairs: QaPair[];
}

type Update<T> = T[] | ((prev: T[]) => T[]);

const isDocument = (value: unknown): value is KbDocument =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as KbDocument).name === 'string' &&
  typeof (value as KbDocument).scheme === 'string' &&
  Array.isArray((value as KbDocument).passages);

const isPair = (value: unknown): value is QaPair =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as QaPair).question === 'string' &&
  typeof (value as QaPair).answer === 'string' &&
  typeof (value as QaPair).scheme === 'string';

const load = (): KnowledgeBaseState => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (typeof parsed !== 'object' || parsed === null) return { documents: [], pairs: [] };
    const { documents, pairs } = parsed as Partial<Record<keyof KnowledgeBaseState, unknown>>;
    return {
      documents: Array.isArray(documents) ? documents.filter(isDocument) : [],
      pairs: Array.isArray(pairs) ? pairs.filter(isPair) : [],
    };
  } catch {
    return { documents: [], pairs: [] };
  }
};

let state = load();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

const commit = (next: KnowledgeBaseState) => {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage full or blocked — keep the knowledge base in memory for this session */
  }
  emit();
};

const setDocuments = (update: Update<KbDocument>) =>
  commit({ ...state, documents: typeof update === 'function' ? update(state.documents) : update });

const setPairs = (update: Update<QaPair>) =>
  commit({ ...state, pairs: typeof update === 'function' ? update(state.pairs) : update });

// Another tab published or cleared documents
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    state = load();
    emit();
  });
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const getSnapshot = () => state;

/** Current contents without subscribing — for reading at answer time. */
export const getKnowledgeBase = (): Readonly<KnowledgeBaseState> => state;

export const useKnowledgeBase = () => {
  const { documents, pairs } = useSyncExternalStore(subscribe, getSnapshot);
  return { documents, pairs, setDocuments, setPairs };
};
