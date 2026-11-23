/**
 * Content of the Udyaniki Mitra assistant, copied word for word from the live screen set
 * (mpfsts.tserver.co.in/assets/js/core.js, section 4 "AI chat assistant"). Answers are grounded on
 * the MPFSTS process documented in the department DFDs and user manuals.
 */
import type { SpeechLang } from '../../utils/speech';

export type Bilingual = Record<SpeechLang, string>;

export interface MitraTopic {
  keywords: string[];
  answer: Bilingual;
  source: Bilingual;
}

const lines = (...rows: string[]) => rows.join('\n');

export const TOPICS: MitraTopic[] = [
  {
    keywords: ['status', 'स्थिति', 'application status', 'आवेदन', 'track', 'ट्रैक'],
    answer: {
      hi: lines(
        'आपके आवेदन MPH/2026/4/778213 (ड्रिप सिंचाई — PDMC) की वर्तमान स्थिति:',
        '',
        '✅ पंजीयन एवं eKYC — पूर्ण',
        '✅ दस्तावेज़ सत्यापन (SHDO) — 12 जुलाई को पूर्ण',
        '🟠 दस्तावेज़ अनुमोदन (सहायक संचालक) — प्रक्रियाधीन',
        '⬜ कार्यादेश जारी',
        '⬜ भौतिक सत्यापन',
        '⬜ अनुदान भुगतान',
        '',
        'नियमानुसार अनुमोदन सत्यापन से 7 दिवस के भीतर होना आवश्यक है। आपके प्रकरण में 3 दिवस शेष हैं।'
      ),
      en: lines(
        'Current status of your application MPH/2026/4/778213 (Drip Irrigation — PDMC):',
        '',
        '✅ Registration & eKYC — Done',
        '✅ Document verification (SHDO) — Done on 12 July',
        '🟠 Document approval (Assistant Director) — In progress',
        '⬜ Work order issue',
        '⬜ Physical verification',
        '⬜ Subsidy payment',
        '',
        'As per rules, approval must happen within 7 days of verification. 3 days remain on your case.'
      ),
    },
    source: {
      hi: 'स्रोत: DFD — दस्तावेज़ अनुमोदन चरण',
      en: 'Source: DFD — Document approval stage',
    },
  },
  {
    keywords: ['document', 'दस्तावेज', 'कागज', 'papers', 'required', 'आवश्यक'],
    answer: {
      hi: lines(
        'पंजीयन एवं आवेदन हेतु आवश्यक दस्तावेज़:',
        '',
        '1. आधार कार्ड (eKYC हेतु — बायोमैट्रिक अथवा OTP)',
        '2. भू-अभिलेख / खसरा-खतौनी की प्रति',
        '3. बैंक पासबुक का प्रथम पृष्ठ (NEFT/RTGS हेतु)',
        '4. जाति प्रमाण-पत्र (यदि अजा/अजजा वर्ग)',
        '5. पासपोर्ट साइज़ फोटो',
        '6. संरक्षित खेती हेतु — कृषक अंश भुगतान की पावती',
        '',
        '💡 AI सुझाव: दस्तावेज़ अपलोड करते ही हमारा OCR इंजन धुंधलापन, कटा-फटा कोना एवं नाम-मिलान की जाँच कर लेगा, जिससे SHDO स्तर पर अस्वीकृति नहीं होगी।'
      ),
      en: lines(
        'Documents required for registration & application:',
        '',
        '1. Aadhaar (for eKYC — biometric or OTP)',
        '2. Land record / Khasra-Khatauni copy',
        '3. Bank passbook first page (for NEFT/RTGS)',
        '4. Caste certificate (if SC/ST)',
        '5. Passport size photograph',
        '6. For protected cultivation — farmer-share payment receipt',
        '',
        '💡 AI tip: The moment you upload, our OCR engine checks blur, cropped corners and name match — so you are not rejected at SHDO stage.'
      ),
    },
    source: {
      hi: 'स्रोत: पंजीयन यूज़र मैन्युअल',
      en: 'Source: Registration User Manual',
    },
  },
  {
    keywords: ['eligib', 'पात्र', 'योग्य', '7 year', 'सात वर्ष', 'seven'],
    answer: {
      hi: lines(
        'पात्रता का मुख्य नियम — "सात वर्ष का प्रतिबंध":',
        '',
        'यदि किसी कृषक ने विगत 7 वर्षों में उसी योजना-सामग्री में निर्धारित सीमा (PDMC हेतु 5 हेक्टेयर तक) का लाभ ले लिया है, तो वह पुनः आवेदन 7 वर्ष पश्चात् ही कर सकेगा।',
        '',
        'संरक्षित खेती (पॉली हाउस / शेडनेट) में एक बार लाभ लेने पर पुनः लाभ देय नहीं है।',
        '',
        '🤖 AI जाँच: आपके आधार से जुड़े अभिलेखों की जाँच में विगत 7 वर्ष में कोई लाभ दर्ज नहीं है — आप पात्र हैं।'
      ),
      en: lines(
        'The main eligibility rule — "seven-year bar":',
        '',
        'If a farmer has already availed benefit up to the prescribed limit (5 hectare for PDMC) on the same scheme item in the last 7 years, a fresh application is possible only after 7 years.',
        '',
        'For protected cultivation (poly house / shade net), benefit is once only — not repeatable.',
        '',
        '🤖 AI check: No benefit is recorded against your Aadhaar-linked records in the last 7 years — you are eligible.'
      ),
    },
    source: {
      hi: 'स्रोत: DFD — पात्रता निर्णय बिंदु',
      en: 'Source: DFD — eligibility decision node',
    },
  },
  {
    keywords: ['payment', 'भुगतान', 'पैसा', 'subsidy', 'अनुदान', 'money', 'neft', 'rtgs'],
    answer: {
      hi: lines(
        'अनुदान भुगतान प्रक्रिया:',
        '',
        '1. भौतिक सत्यापन (SHDO) — कार्य समाप्ति से 15 दिवस के भीतर',
        '2. देयक (बिल) जारी — उप/सहायक संचालक द्वारा कोषालय के पक्ष में',
        '3. भुगतान — कोषालय स्तर से NEFT/RTGS द्वारा सीधे आपके बैंक खाते में',
        '',
        'आपके प्रकरण की अनुदान राशि ₹68,400 है (कुल लागत ₹1,14,000 का 60%)। कृषक अंश ₹45,600।',
        '',
        '💡 भुगतान उसी खाते में होगा जो आधार से लिंक है — कृपया खाता सक्रिय रखें।'
      ),
      en: lines(
        'Subsidy payment process:',
        '',
        '1. Physical verification (SHDO) — within 15 days of work completion',
        '2. Bill issued — by Dy./Asst. Director in favour of Treasury',
        '3. Payment — from Treasury via NEFT/RTGS directly to your bank account',
        '',
        'Your sanctioned subsidy is ₹68,400 (60% of total cost ₹1,14,000). Farmer share ₹45,600.',
        '',
        '💡 Payment goes to the Aadhaar-linked account — please keep it active.'
      ),
    },
    source: {
      hi: 'स्रोत: DFD — देयक जारी एवं भुगतान',
      en: 'Source: DFD — bill issue & payment',
    },
  },
  {
    keywords: ['scheme', 'योजना', 'PDMC', 'midh', 'rkvy', 'poly', 'पॉली', 'शेडनेट', 'shade'],
    answer: {
      hi: lines(
        'MPFSTS पर उपलब्ध प्रमुख योजनाएँ:',
        '',
        '🌱 PDMC — प्रधानमंत्री कृषि सिंचाई योजना (ड्रिप / स्प्रिंकलर)',
        '🏠 संरक्षित खेती — पॉली हाउस एवं शेडनेट हाउस',
        '🍊 MIDH — एकीकृत बागवानी विकास मिशन',
        '🌾 RKVY — राष्ट्रीय कृषि विकास योजना',
        '🌳 MIDH — फल क्षेत्र विस्तार',
        '🌶️ राज्य योजना — मसाला क्षेत्र विस्तार',
        '📦 पोस्ट हार्वेस्ट मैनेजमेंट',
        '',
        'अपनी भूमि एवं फसल के आधार पर सर्वोत्तम योजना जानने हेतु "AI फसल सलाहकार" का उपयोग करें।'
      ),
      en: lines(
        'Main schemes available on MPFSTS:',
        '',
        '🌱 PDMC — Pradhan Mantri Krishi Sinchayee Yojana (drip/sprinkler)',
        '🏠 Protected Cultivation — Poly house & shade net house',
        '🍊 MIDH — Mission for Integrated Development of Horticulture',
        '🌾 RKVY — Rashtriya Krishi Vikas Yojana',
        '🌳 Namami Devi Narmade — fruit area expansion',
        '🌶️ State scheme — spice area expansion',
        '📦 Post-harvest management',
        '',
        'Use the "AI Crop Advisor" to find the best scheme for your land and crop.'
      ),
    },
    source: {
      hi: 'स्रोत: MPFSTS योजना मास्टर',
      en: 'Source: MPFSTS scheme master',
    },
  },
  {
    keywords: ['geo', 'जियो', 'टैग', 'tagging', 'photo', 'फोटो'],
    answer: {
      hi: lines(
        'जियो-टैगिंग के बारे में:',
        '',
        '• PDMC एवं संरक्षित खेती में जियो-टैगिंग वेंडर/कंपनी द्वारा "MP किसान" मोबाइल एप से की जाती है।',
        '• तीन निर्धारित कोणों से फोटो लिए जाते हैं — फोटो के साथ GPS निर्देशांक स्वतः दर्ज होते हैं।',
        '• नेटवर्क न होने पर डाटा ऑफलाइन सुरक्षित होता है एवं बाद में अपलोड किया जा सकता है।',
        '• केवल जियो-टैग हो चुके प्रकरण ही विकासखंड स्तर पर भौतिक सत्यापन हेतु दिखाई देते हैं।',
        '',
        '🤖 AI: प्रत्येक फोटो EXIF, समय-मुहर एवं स्थान-मिलान से प्रमाणित की जाती है।'
      ),
      en: lines(
        'About geo-tagging:',
        '',
        '• For PDMC and protected cultivation, geo-tagging is done by the vendor/company through the "MP Kisan" mobile app.',
        '• Photos are captured from three prescribed angles — GPS coordinates are stamped automatically.',
        '• With no network, data is saved offline and uploaded later.',
        '• Only geo-tagged cases appear at block level for physical verification.',
        '',
        '🤖 AI: Every photo is authenticated via EXIF, timestamp and location match.'
      ),
    },
    source: {
      hi: 'स्रोत: MP किसान एप — जियो टैगिंग मैन्युअल',
      en: 'Source: MP Kisan app — geo-tagging manual',
    },
  },
  {
    keywords: ['reject', 'निरस्त', 'अस्वीकृत', 'why', 'क्यों'],
    answer: {
      hi: lines(
        'दस्तावेज़ अस्वीकृति के सामान्य कारण:',
        '',
        '• दस्तावेज़ धुंधला / अपठनीय',
        '• खसरा-खतौनी में नाम आधार से मेल नहीं',
        '• बैंक पासबुक का IFSC स्पष्ट नहीं',
        '• रकबा भू-अभिलेख से अधिक दर्ज',
        '',
        'SHDO कारण सहित अस्वीकृत करते हैं। आप सुधार कर पुनः जमा कर सकते हैं — आवेदन निरस्त नहीं होता।',
        '',
        '🤖 AI: अपलोड के समय ही 92% ऐसी त्रुटियाँ पकड़ ली जाती हैं।'
      ),
      en: lines(
        'Common reasons for document rejection:',
        '',
        '• Document blurred / unreadable',
        '• Name in land record does not match Aadhaar',
        '• IFSC on bank passbook unclear',
        '• Area entered exceeds the land record',
        '',
        'SHDO rejects with reason. You can correct and resubmit — the application is not cancelled.',
        '',
        '🤖 AI: 92% of such errors are caught at upload time itself.'
      ),
    },
    source: {
      hi: 'स्रोत: SHDO यूज़र मैन्युअल',
      en: 'Source: SHDO User Manual',
    },
  },
  {
    keywords: ['help', 'सहायता', 'contact', 'संपर्क', 'helpline', 'हेल्पलाइन', 'phone'],
    answer: {
      hi: lines(
        'सहायता एवं संपर्क:',
        '',
        '☎️ हेल्पडेस्क: 0755-4059242',
        '✉️ ई-मेल: mpfsts.helpdesk@mp.gov.in',
        '🏢 संचालनालय उद्यानिकी एवं खाद्य प्रसंस्करण, भोपाल',
        '🕐 समय: सोमवार–शुक्रवार, प्रातः 10:30 से सायं 5:30',
        '',
        'अपने विकासखंड के वरिष्ठ उद्यानिकी विकास अधिकारी (SHDO) से भी संपर्क कर सकते हैं — "मेरे अधिकारी" मेनू में उनका नंबर उपलब्ध है।'
      ),
      en: lines(
        'Help & contact:',
        '',
        '☎️ Helpdesk: 0755-4059242',
        '✉️ Email: mpfsts.helpdesk@mp.gov.in',
        '🏢 Directorate of Horticulture & Food Processing, Bhopal',
        '🕐 Hours: Mon–Fri, 10:30 AM to 5:30 PM',
        '',
        'You may also contact your block Senior Horticulture Development Officer (SHDO) — the number is under "My Officer".'
      ),
    },
    source: {
      hi: 'स्रोत: MPFSTS पोर्टल',
      en: 'Source: MPFSTS portal',
    },
  },
  {
    keywords: ['register', 'पंजीयन', 'रजिस्ट्रेशन', 'new', 'नया', 'ekyc', 'आधार'],
    answer: {
      hi: lines(
        'नवीन पंजीयन कैसे करें:',
        '',
        '1️⃣ मोबाइल नंबर दर्ज कर OTP से सत्यापित करें',
        '2️⃣ आधार eKYC करें — OTP अथवा बायोमैट्रिक (Morpho/Mantra डिवाइस)',
        '3️⃣ व्यक्तिगत विवरण एवं भूमि/प्रक्षेत्र की जानकारी भरें',
        '4️⃣ दस्तावेज़ अपलोड करें',
        '5️⃣ सुरक्षित करें — पंजीयन क्रमांक एवं पावती प्राप्त होगी',
        '',
        'पंजीयन पूर्णतः निःशुल्क है। किसी बिचौलिये को पैसा न दें।'
      ),
      en: lines(
        'How to register:',
        '',
        '1️⃣ Enter mobile number and verify with OTP',
        '2️⃣ Complete Aadhaar eKYC — OTP or biometric (Morpho/Mantra device)',
        '3️⃣ Fill personal details and land/field information',
        '4️⃣ Upload documents',
        '5️⃣ Save — you get a registration number and acknowledgement',
        '',
        'Registration is completely free. Do not pay any middleman.'
      ),
    },
    source: {
      hi: 'स्रोत: पंजीयन प्रक्रिया मैन्युअल',
      en: 'Source: Registration process manual',
    },
  },
];

export const GREETING: Bilingual = {
  hi: lines(
    'नमस्ते! 🙏 मैं "उद्यानिकी मित्र" हूँ — MPFSTS पोर्टल का AI सहायक।',
    '',
    'मैं आपकी सहायता कर सकता हूँ:',
    '• आवेदन की स्थिति बताने में',
    '• योजना एवं पात्रता समझाने में',
    '• आवश्यक दस्तावेज़ बताने में',
    '• अनुदान भुगतान की जानकारी देने में',
    '',
    'आप हिन्दी या English में पूछ सकते हैं, अथवा 🎤 दबाकर बोल भी सकते हैं।'
  ),
  en: lines(
    'Namaste! 🙏 I am "Udyaniki Mitra" — the AI assistant of the MPFSTS portal.',
    '',
    'I can help you with:',
    '• Your application status',
    '• Schemes and eligibility',
    '• Documents you need',
    '• Subsidy payment details',
    '',
    'Ask me in Hindi or English, or press 🎤 to speak.'
  ),
};

export const CHIPS: Record<SpeechLang, string[]> = {
  hi: [
    'मेरे आवेदन की स्थिति',
    'कौन-कौन से दस्तावेज़ चाहिए',
    'क्या मैं पात्र हूँ?',
    'अनुदान कब मिलेगा',
    'जियो-टैगिंग क्या है',
    'हेल्पलाइन नंबर',
  ],
  en: [
    'My application status',
    'Documents required',
    'Am I eligible?',
    'When will I get subsidy',
    'What is geo-tagging',
    'Helpline number',
  ],
};

export const FALLBACK: Bilingual = {
  hi: lines(
    'क्षमा करें, मैं इसे पूरी तरह समझ नहीं पाया। 🤔',
    '',
    'आप इनमें से कोई विषय चुन सकते हैं — आवेदन की स्थिति, दस्तावेज़, पात्रता, अनुदान भुगतान, जियो-टैगिंग, अथवा हेल्पलाइन।',
    '',
    'जटिल प्रश्न हेतु मैं आपको विकासखंड के SHDO से जोड़ सकता हूँ।'
  ),
  en: lines(
    'Sorry, I did not fully understand that. 🤔',
    '',
    'You can pick a topic — application status, documents, eligibility, subsidy payment, geo-tagging, or helpline.',
    '',
    'For a complex question I can connect you to your block SHDO.'
  ),
};

export type VoiceMessage =
  'listen' | 'none' | 'file' | 'denied' | 'quiet' | 'err' | 'insecure' | 'network' | 'nomic';

/** Microphone status and error messages. `%1` is replaced with the browser's error code. */
export const VOICE_MESSAGES: Record<SpeechLang, Record<VoiceMessage, string>> = {
  hi: {
    listen: 'सुन रहा हूँ… बोलिए',
    none: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया प्रश्न लिखकर पूछें।',
    file: 'माइक्रोफ़ोन की अनुमति file:// पते पर नहीं मिलती। पोर्टल को http://localhost से खोलें, अथवा प्रश्न लिखकर पूछें।',
    denied: 'माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र सेटिंग में अनुमति देकर पुनः प्रयास करें।',
    quiet: 'कुछ सुनाई नहीं दिया। कृपया माइक बटन दबाकर पुनः बोलें।',
    err: 'वॉइस इनपुट अभी काम नहीं कर पाया (%1)। कृपया प्रश्न लिखकर पूछें।',
    insecure:
      'वॉइस इनपुट हेतु पृष्ठ https:// अथवा localhost पर खुला होना आवश्यक है। वर्तमान पते पर ब्राउज़र माइक्रोफ़ोन नहीं देता।',
    network:
      'वॉइस पहचान सेवा तक नहीं पहुँचा जा सका। इंटरनेट संपर्क जाँचें अथवा प्रश्न लिखकर पूछें।',
    nomic: 'माइक्रोफ़ोन नहीं मिला। कृपया माइक्रोफ़ोन जोड़कर पुनः प्रयास करें।',
  },
  en: {
    listen: 'Listening… speak now',
    none: 'Voice input is not available in this browser. Please type your question.',
    file: 'Chrome refuses the microphone on a file:// address. Open the portal from http://localhost, or type your question.',
    denied: 'Microphone permission was refused. Allow it in the browser settings and try again.',
    quiet: 'I did not catch that. Tap the mic and speak again.',
    err: 'Voice input did not work just now (%1). Please type your question.',
    insecure:
      'Voice input needs the page served over https:// or localhost — the browser will not grant a microphone on this address.',
    network:
      'Could not reach the speech recognition service. Check the connection, or type your question.',
    nomic: 'No microphone was found. Connect one and try again.',
  },
};

/** The topic whose matched keywords cover the most characters of the question, if any. */
export const matchTopic = (question: string): MitraTopic | null => {
  const asked = question.toLowerCase();
  let best: MitraTopic | null = null;
  let bestScore = 0;
  for (const topic of TOPICS) {
    const score = topic.keywords.reduce(
      (sum, keyword) => (asked.includes(keyword.toLowerCase()) ? sum + keyword.length : sum),
      0
    );
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }
  return best;
};
