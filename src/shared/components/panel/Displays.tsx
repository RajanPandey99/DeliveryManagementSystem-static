import React from 'react';
import { Text, useText } from './text';

/* ---------------------------------------------------------------------------------------------
   Pipeline — horizontal numbered stages (e.g. work-order pipeline, application funnel)
   --------------------------------------------------------------------------------------------- */
export interface PipelineStep {
  value: React.ReactNode;
  label: Text;
  state?: 'done' | 'now' | 'todo';
}

const STEP_STATE: Record<NonNullable<PipelineStep['state']>, string> = {
  done: 'bg-emerald-50 border-emerald-300 text-emerald-800',
  now: 'bg-[#0a4b8f] border-[#0a4b8f] text-white',
  todo: 'bg-white border-[#ded5bf] text-slate-700',
};

export const Pipeline: React.FC<{ steps: PipelineStep[] }> = ({ steps }) => {
  const tx = useText();
  return (
    <div className="flex flex-nowrap items-stretch gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
      {steps.map((step, index) => {
        const state = step.state ?? 'todo';
        return (
          <React.Fragment key={index}>
            {index > 0 && <span className="self-center text-slate-400 font-black shrink-0">›</span>}
            <div
              className={`flex-1 min-w-[76px] rounded-xl border px-2 py-2 text-center ${STEP_STATE[state]}`}
            >
              <div className="text-lg font-black leading-tight">{step.value}</div>
              <div
                className={`text-[11.5px] font-bold leading-tight mt-0.5 ${state === 'now' ? 'text-white/85' : 'text-slate-500'}`}
              >
                {tx(step.label)}
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/* ---------------------------------------------------------------------------------------------
   Timeline — vertical list of stages with done / pending markers
   --------------------------------------------------------------------------------------------- */
export interface TimelineItem {
  title: Text;
  detail?: Text;
  done?: boolean;
}

export const Timeline: React.FC<{ items: TimelineItem[] }> = ({ items }) => {
  const tx = useText();
  return (
    <ol className="space-y-0">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <div className="flex flex-col items-center">
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-[12.5px] font-black shrink-0 ${
                item.done
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white border-2 border-[#ded5bf] text-slate-500'
              }`}
            >
              {item.done ? '✓' : index + 1}
            </span>
            {index < items.length - 1 && (
              <span className="w-0.5 flex-1 min-h-[18px] bg-[#e6decb]" />
            )}
          </div>
          <div className="pb-3.5 min-w-0">
            <div
              className={`text-[13px] font-black ${item.done ? 'text-slate-900' : 'text-slate-700'}`}
            >
              {tx(item.title)}
            </div>
            {item.detail && (
              <div className="text-[12.5px] text-slate-500 font-semibold mt-0.5">
                {tx(item.detail)}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
};

/* ---------------------------------------------------------------------------------------------
   Key/value list — label on the left, value on the right
   --------------------------------------------------------------------------------------------- */
export interface KeyValue {
  label: Text;
  value: React.ReactNode;
}

export const KeyValueList: React.FC<{ items: KeyValue[] }> = ({ items }) => {
  const tx = useText();
  return (
    <dl className="divide-y divide-[#eee6d5]">
      {items.map((item, index) => (
        <div key={index} className="flex items-center justify-between gap-3 py-2 text-[13px]">
          <dt className="font-semibold text-slate-500">{tx(item.label)}</dt>
          <dd className="font-black text-slate-900 text-right">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
};

/* ---------------------------------------------------------------------------------------------
   Progress bar
   --------------------------------------------------------------------------------------------- */
export type BarTone = 'blue' | 'green' | 'amber' | 'red' | 'teal' | 'purple';

const BAR: Record<BarTone, string> = {
  blue: 'bg-[#0a4b8f]',
  green: 'bg-emerald-600',
  amber: 'bg-amber-500',
  red: 'bg-red-500',
  teal: 'bg-teal-600',
  purple: 'bg-violet-600',
};

export const ProgressBar: React.FC<{ percent: number; tone?: BarTone; showLabel?: boolean }> = ({
  percent,
  tone = 'teal',
  showLabel = false,
}) => {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div className="flex items-center gap-2 min-w-[90px]">
      <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
        <div className={`h-full rounded-full ${BAR[tone]}`} style={{ width: `${clamped}%` }} />
      </div>
      {showLabel && (
        <span className="text-[12.5px] font-black text-slate-700 w-9 text-right">{clamped}%</span>
      )}
    </div>
  );
};

/** Colour for a percentage against the usual 80 / 60 thresholds. */
export const toneForPercent = (percent: number): BarTone =>
  percent >= 80 ? 'green' : percent >= 60 ? 'amber' : 'red';

/* ---------------------------------------------------------------------------------------------
   Stat chip — small icon + title + status (compliance documents, masters, report tiles)
   --------------------------------------------------------------------------------------------- */
export interface StatChipProps {
  icon: string;
  title: Text;
  detail?: Text;
  onClick?: () => void;
  right?: React.ReactNode;
}

export const StatChip: React.FC<StatChipProps> = ({ icon, title, detail, onClick, right }) => {
  const tx = useText();
  const interactive = !!onClick;
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 bg-white rounded-xl border border-[#e6decb] px-3.5 py-3 ${
        interactive ? 'cursor-pointer hover:border-[#0a4b8f]/40 hover:shadow-md transition' : ''
      }`}
    >
      <span className="w-9 h-9 rounded-lg bg-[#f3ecdc] flex items-center justify-center text-lg shrink-0">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-black text-slate-900">{tx(title)}</div>
        {detail && (
          <div className="text-[12.5px] font-semibold text-slate-500 mt-0.5">{tx(detail)}</div>
        )}
      </div>
      {right}
    </div>
  );
};
