import React from 'react';
import { Sparkles } from 'lucide-react';
import { Text, useText } from './text';

/* ---------------------------------------------------------------------------------------------
   Page head — breadcrumb, title, subtitle and optional actions on the right
   --------------------------------------------------------------------------------------------- */
export interface PageHeadProps {
  crumbs: Text[];
  title: Text;
  subtitle?: Text;
  actions?: React.ReactNode;
}

export const PageHead: React.FC<PageHeadProps> = ({ crumbs, title, subtitle, actions }) => {
  const tx = useText();
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-1.5 text-[13px] font-bold text-slate-500 mb-1">
          {crumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {index > 0 && <span>&rsaquo;</span>}
              <span className={index === crumbs.length - 1 ? 'text-[#0a4b8f]' : ''}>
                {tx(crumb)}
              </span>
            </React.Fragment>
          ))}
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
          {tx(title)}
        </h2>
        {subtitle && (
          <p className="text-[13px] text-slate-600 font-semibold mt-1">{tx(subtitle)}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2 print:hidden">{actions}</div>}
    </div>
  );
};

/* ---------------------------------------------------------------------------------------------
   Card — cream panel with an optional header row
   --------------------------------------------------------------------------------------------- */
export interface CardProps {
  title?: Text;
  /** Extra content on the right of the header (buttons, counts). */
  headerRight?: React.ReactNode;
  /** Removes body padding so a table can run edge to edge. */
  flush?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  title,
  headerRight,
  flush = false,
  className = '',
  children,
}) => {
  const tx = useText();
  return (
    <div
      className={`bg-[#fcf9f2] rounded-2xl border border-[#e6decb] shadow-sm overflow-hidden ${className}`}
    >
      {(title || headerRight) && (
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#ede5d3] flex flex-wrap items-center justify-between gap-2">
          {title && (
            <h3 className="text-[15px] font-black text-slate-900 tracking-tight">{tx(title)}</h3>
          )}
          {headerRight && <div className="flex flex-wrap items-center gap-2">{headerRight}</div>}
        </div>
      )}
      <div className={flush ? '' : 'p-4 sm:p-5 space-y-3.5'}>{children}</div>
    </div>
  );
};

/* ---------------------------------------------------------------------------------------------
   KPI tiles
   --------------------------------------------------------------------------------------------- */
export type KpiTone = 'blue' | 'amber' | 'purple' | 'green' | 'red' | 'slate';

const KPI_VALUE: Record<KpiTone, string> = {
  blue: 'text-[#0a4b8f]',
  amber: 'text-amber-800',
  purple: 'text-violet-700',
  green: 'text-emerald-800',
  red: 'text-red-700',
  slate: 'text-slate-800',
};

const KPI_BAR: Record<KpiTone, string> = {
  blue: 'border-l-[#0a4b8f]',
  amber: 'border-l-amber-500',
  purple: 'border-l-violet-500',
  green: 'border-l-emerald-600',
  red: 'border-l-red-500',
  slate: 'border-l-slate-400',
};

export interface KpiProps {
  label: Text;
  value: React.ReactNode;
  note?: Text;
  tone?: KpiTone;
}

export const Kpi: React.FC<KpiProps> = ({ label, value, note, tone = 'blue' }) => {
  const tx = useText();
  return (
    <div
      className={`bg-[#fcf9f2] p-4 rounded-2xl border border-[#e6decb] border-l-4 ${KPI_BAR[tone]} shadow-sm space-y-1`}
    >
      <p className="text-[13px] font-bold text-slate-500">{tx(label)}</p>
      <div className={`text-2xl font-black leading-tight ${KPI_VALUE[tone]}`}>{value}</div>
      {note && <p className="text-[12.5px] font-bold text-slate-500">{tx(note)}</p>}
    </div>
  );
};

const GRID_COLS: Record<2 | 3 | 4 | 5, string> = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
};

export const KpiGrid: React.FC<{ cols: 2 | 3 | 4 | 5; children: React.ReactNode }> = ({
  cols,
  children,
}) => <div className={`grid gap-3 sm:gap-4 ${GRID_COLS[cols]}`}>{children}</div>;

/* ---------------------------------------------------------------------------------------------
   Alerts and AI insight boxes
   --------------------------------------------------------------------------------------------- */
export type AlertTone = 'danger' | 'warn' | 'info' | 'ok' | 'ai';

const ALERT_TONE: Record<AlertTone, string> = {
  danger: 'border-l-red-500 bg-[#fdf3f2] border-[#f4c7c3]',
  warn: 'border-l-amber-500 bg-[#fef8ea] border-[#f1db9f]',
  info: 'border-l-sky-600 bg-[#eff7fd] border-[#bcdcf2]',
  ok: 'border-l-emerald-600 bg-[#effaf3] border-[#b7e4c7]',
  ai: 'border-l-[#0a4b8f] bg-[#eef3ff] border-[#b8c6fa]',
};

export interface AlertProps {
  tone?: AlertTone;
  icon?: string;
  title?: Text;
  body?: Text;
  children?: React.ReactNode;
}

export const Alert: React.FC<AlertProps> = ({ tone = 'info', icon, title, body, children }) => {
  const tx = useText();
  return (
    <div
      className={`flex items-start gap-3 p-3.5 rounded-xl border border-l-4 text-[13px] ${ALERT_TONE[tone]}`}
    >
      {icon && <span className="text-base leading-none mt-0.5">{icon}</span>}
      <div className="min-w-0 space-y-1">
        {title && <div className="font-black text-slate-900">{tx(title)}</div>}
        {body && (
          <p className="text-[12.5px] text-slate-700 font-medium leading-relaxed">{tx(body)}</p>
        )}
        {children}
      </div>
    </div>
  );
};

export interface AIInsightProps {
  title: Text;
  body?: Text;
  children?: React.ReactNode;
}

export const AIInsight: React.FC<AIInsightProps> = ({ title, body, children }) => {
  const tx = useText();
  return (
    <div className="bg-[#eef3ff] rounded-2xl border border-[#b8c6fa] shadow-sm p-4 sm:p-5 space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="bg-[#0a4b8f] text-white text-[11px] font-black px-2 py-0.5 rounded-full">
          AI
        </span>
        <h3 className="text-[15px] font-black text-[#0a4b8f] tracking-tight">{tx(title)}</h3>
        <Sparkles className="w-3.5 h-3.5 text-[#0a4b8f] ml-auto" />
      </div>
      {body && <p className="text-[13px] text-slate-700 font-medium leading-relaxed">{tx(body)}</p>}
      {children}
    </div>
  );
};

/* ---------------------------------------------------------------------------------------------
   Grids used to lay out a screen
   --------------------------------------------------------------------------------------------- */
const SPLIT: Record<'2' | '2-1' | '1-2' | '3', string> = {
  '2': 'grid grid-cols-1 lg:grid-cols-2 gap-5 items-start',
  '2-1': 'grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-5 items-start',
  '1-2': 'grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-5 items-start',
  '3': 'grid grid-cols-1 md:grid-cols-3 gap-5 items-start',
};

export const Split: React.FC<{ layout: '2' | '2-1' | '1-2' | '3'; children: React.ReactNode }> = ({
  layout,
  children,
}) => <div className={SPLIT[layout]}>{children}</div>;

export const Stack: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="space-y-5 min-w-0">{children}</div>
);

/** Root wrapper every panel screen uses. */
export const Screen: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="space-y-5 pb-6">{children}</div>
);
