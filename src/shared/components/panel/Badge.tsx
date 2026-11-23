import React from 'react';
import { Text, useText } from './text';

export type Tone = 'ok' | 'warn' | 'danger' | 'info' | 'neutral' | 'ai';

const BADGE_TONE: Record<Tone, string> = {
  ok: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  warn: 'bg-amber-100 text-amber-800 border-amber-300',
  danger: 'bg-red-100 text-red-800 border-red-300',
  info: 'bg-sky-100 text-sky-800 border-sky-300',
  neutral: 'bg-slate-100 text-slate-700 border-slate-300',
  ai: 'bg-[#eef3ff] text-[#0a4b8f] border-[#b8c6fa]',
};

export interface BadgeProps {
  tone?: Tone;
  children?: React.ReactNode;
  text?: Text;
}

export const Badge: React.FC<BadgeProps> = ({ tone = 'neutral', children, text }) => {
  const tx = useText();
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[12.5px] font-black border whitespace-nowrap ${BADGE_TONE[tone]}`}
    >
      {text != null ? tx(text) : children}
    </span>
  );
};
