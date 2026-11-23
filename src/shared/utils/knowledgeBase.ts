/**
 * In-browser knowledge base for Udyaniki Mitra — filled on the admin screen (/admin#chatbot_kb) and
 * answered from by the assistant. Shared state lives in shared/hooks/useKnowledgeBase.ts.
 *
 * Documents are split into passages and ranked with BM25; Q&A pairs are answered verbatim when a
 * question matches. Plain-text formats (TXT, MD, CSV, JSON) are read directly. PDF and DOCX need a
 * parser that this build does not ship — the live screen set uses a custom engine (rag.js) for that.
 */

export interface KbDocument {
  id: string;
  name: string;
  scheme: string;
  characters: number;
  bytes: number;
  passages: string[];
  supported: boolean;
}

export interface QaPair {
  question: string;
  answer: string;
  scheme: string;
  source: string;
}

export type KbAnswer =
  | { kind: 'qa'; text: string; source: string }
  | { kind: 'passage'; text: string; source: string; score: number }
  | { kind: 'none' };

const TEXT_TYPES = /\.(txt|md|csv|json)$/i;
const MAX_PASSAGE = 480;

/** Letters, combining marks (Devanagari matras) and digits form a token. */
export const tokenize = (text: string): string[] =>
  text
    .toLowerCase()
    .split(/[^\p{L}\p{M}\p{N}]+/u)
    .filter((token) => token.length > 1);

const normalise = (text: string) => tokenize(text).join(' ');

// Function words carry no meaning for retrieval; without this "is"/"the"/"है"/"की" match everything
const STOPWORDS = new Set([
  'what',
  'is',
  'the',
  'an',
  'of',
  'to',
  'in',
  'on',
  'for',
  'do',
  'does',
  'my',
  'me',
  'how',
  'many',
  'much',
  'can',
  'be',
  'will',
  'and',
  'or',
  'with',
  'within',
  'must',
  'if',
  'it',
  'this',
  'that',
  'are',
  'was',
  'which',
  'when',
  'where',
  'who',
  'why',
  'am',
  'you',
  'your',
  'we',
  'there',
  'any',
  'should',
  'get',
  'है',
  'हैं',
  'की',
  'का',
  'के',
  'में',
  'से',
  'को',
  'पर',
  'और',
  'क्या',
  'कैसे',
  'कितने',
  'कितनी',
  'कितना',
  'हेतु',
  'एवं',
  'तथा',
  'यह',
  'वह',
  'जो',
  'भी',
  'तो',
  'ही',
  'कर',
  'करना',
  'करें',
  'हो',
  'था',
  'थी',
  'मैं',
  'मेरा',
  'मेरी',
]);

const contentTerms = (text: string) => tokenize(text).filter((term) => !STOPWORDS.has(term));

/** Minimum share of the question's meaningful words a passage must contain to be offered as an answer. */
const MIN_COVERAGE = 0.4;

export const isReadable = (fileName: string) => TEXT_TYPES.test(fileName);

export const splitPassages = (text: string): string[] => {
  const blocks = text
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map((block) => block.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  const passages: string[] = [];
  blocks.forEach((block) => {
    if (block.length <= MAX_PASSAGE) {
      passages.push(block);
      return;
    }
    // Break long blocks on sentence ends (English full stop or Hindi danda)
    let current = '';
    block.split(/(?<=[.!?।])\s+/).forEach((sentence) => {
      if ((current + ' ' + sentence).trim().length > MAX_PASSAGE && current) {
        passages.push(current.trim());
        current = sentence;
      } else {
        current = `${current} ${sentence}`;
      }
    });
    if (current.trim()) passages.push(current.trim());
  });
  return passages;
};

export const readDocument = async (file: File, scheme: string): Promise<KbDocument> => {
  const supported = isReadable(file.name);
  const text = supported ? await file.text() : '';
  return {
    id: `${file.name}-${file.size}-${file.lastModified}`,
    name: file.name,
    scheme,
    characters: text.length,
    bytes: file.size,
    passages: supported ? splitPassages(text) : [],
    supported,
  };
};

export const countTerms = (documents: KbDocument[]) =>
  new Set(documents.flatMap((doc) => doc.passages.flatMap(tokenize))).size;

/**
 * Parses pairs typed as "प्रश्न:/उत्तर:", "Q:/A:", "question | answer", or a question line followed
 * by its answer line. A blank line separates entries.
 */
export const parseQaPairs = (input: string, scheme: string, source: string): QaPair[] => {
  const pairs: QaPair[] = [];
  input
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .forEach((entry) => {
      const lines = entry
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      if (lines.length === 1 && lines[0].includes('|')) {
        const [question, ...rest] = lines[0].split('|');
        if (question.trim() && rest.join('|').trim())
          pairs.push({ question: question.trim(), answer: rest.join('|').trim(), scheme, source });
        return;
      }
      if (lines.length < 2) return;
      const strip = (line: string) =>
        line.replace(/^(प्रश्न|उत्तर|q|a|question|answer)\s*[:：.-]\s*/i, '').trim();
      pairs.push({
        question: strip(lines[0]),
        answer: strip(lines.slice(1).join(' ')),
        scheme,
        source,
      });
    });
  return pairs;
};

const bm25 = (query: string[], passages: { text: string; source: string }[]) => {
  const docs = passages.map((p) => tokenize(p.text));
  const avgLength = docs.reduce((sum, d) => sum + d.length, 0) / Math.max(docs.length, 1);
  const k1 = 1.2;
  const b = 0.75;
  const df = new Map<string, number>();
  query.forEach((term) => df.set(term, docs.filter((d) => d.includes(term)).length));

  return passages
    .map((passage, index) => {
      const tokens = docs[index];
      const score = query.reduce((sum, term) => {
        const n = df.get(term) ?? 0;
        if (n === 0) return sum;
        const tf = tokens.filter((t) => t === term).length;
        const idf = Math.log(1 + (docs.length - n + 0.5) / (n + 0.5));
        return sum + (idf * tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * tokens.length) / avgLength));
      }, 0);
      return { ...passage, score };
    })
    .sort((a, b2) => b2.score - a.score);
};

export const answerQuestion = (
  question: string,
  scheme: string,
  pairs: QaPair[],
  documents: KbDocument[]
): KbAnswer => {
  const inScope = (itemScheme: string) =>
    scheme === 'all' || itemScheme === scheme || itemScheme === 'general';
  const asked = normalise(question);
  if (!asked) return { kind: 'none' };

  const exact = pairs.find((pair) => inScope(pair.scheme) && normalise(pair.question) === asked);
  if (exact) return { kind: 'qa', text: exact.answer, source: exact.source };

  const askedTerms = contentTerms(question);
  if (askedTerms.length === 0) return { kind: 'none' };

  // Near match: most of the question's meaningful words appear in a stored question
  const near = pairs
    .filter((pair) => inScope(pair.scheme))
    .map((pair) => {
      const terms = new Set(contentTerms(pair.question));
      return {
        pair,
        overlap: askedTerms.filter((term) => terms.has(term)).length / askedTerms.length,
      };
    })
    .sort((a, b) => b.overlap - a.overlap)[0];
  if (near && near.overlap >= 0.75)
    return { kind: 'qa', text: near.pair.answer, source: near.pair.source };

  const passages = documents
    .filter((doc) => inScope(doc.scheme))
    .flatMap((doc) => doc.passages.map((text) => ({ text, source: doc.name })));
  const best = bm25(askedTerms, passages)[0];
  if (best && best.score > 0) {
    const passageTerms = new Set(tokenize(best.text));
    const coverage = askedTerms.filter((term) => passageTerms.has(term)).length / askedTerms.length;
    if (coverage >= MIN_COVERAGE)
      return { kind: 'passage', text: best.text, source: best.source, score: best.score };
  }

  return { kind: 'none' };
};
