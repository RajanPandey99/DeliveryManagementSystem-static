import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Text, useText } from './text';

/**
 * Transient confirmation used by panel screens to simulate saves in this static prototype.
 * Matches the toast already used across the SHDO and District tabs.
 */
export const useToast = (durationMs = 2600) => {
  const [message, setMessage] = useState<Text | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const notify = useCallback(
    (text: Text) => {
      window.clearTimeout(timer.current);
      setMessage(text);
      timer.current = window.setTimeout(() => setMessage(null), durationMs);
    },
    [durationMs]
  );

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return { message, notify };
};

export const Toast: React.FC<{ message: Text | null }> = ({ message }) => {
  const tx = useText();
  if (!message) return null;
  return (
    <div className="print:hidden fixed top-20 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-3 max-w-sm">
      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
      <span className="text-[13px] font-bold">{tx(message)}</span>
    </div>
  );
};
