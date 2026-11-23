import React from 'react';
import { Text, useText } from './text';

const CONTROL =
  'w-full bg-white border border-[#ded5bf] rounded-xl px-3 py-2 text-[13px] font-semibold text-slate-800 ' +
  'placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0a4b8f]/25 focus:border-[#0a4b8f] transition';

export interface FieldProps {
  label: Text;
  required?: boolean;
  hint?: Text;
  className?: string;
  children: React.ReactNode;
}

export const Field: React.FC<FieldProps> = ({
  label,
  required = false,
  hint,
  className = '',
  children,
}) => {
  const tx = useText();
  return (
    <label className={`block space-y-1 ${className}`}>
      <span className="block text-[12.5px] font-bold text-slate-600">
        {tx(label)}
        {required && <span className="text-red-600 ml-0.5">*</span>}
      </span>
      {children}
      {hint && <span className="block text-[11.5px] text-slate-500 font-medium">{tx(hint)}</span>}
    </label>
  );
};

export interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'number' | 'date' | 'password' | 'email' | 'tel';
  placeholder?: Text;
  readOnly?: boolean;
}

export const TextInput: React.FC<TextInputProps> = ({
  value,
  onChange,
  type = 'text',
  placeholder,
  readOnly,
}) => {
  const tx = useText();
  return (
    <input
      type={type}
      value={value}
      readOnly={readOnly}
      placeholder={tx(placeholder)}
      onChange={(event) => onChange(event.target.value)}
      className={CONTROL}
    />
  );
};

export interface SelectOption {
  value: string;
  label: Text;
}

export interface SelectInputProps {
  value: string;
  onChange: (value: string) => void;
  options: (SelectOption | string)[];
}

export const SelectInput: React.FC<SelectInputProps> = ({ value, onChange, options }) => {
  const tx = useText();
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={`${CONTROL} cursor-pointer`}
    >
      {options.map((option) => {
        const opt = typeof option === 'string' ? { value: option, label: option } : option;
        return (
          <option key={opt.value} value={opt.value}>
            {tx(opt.label)}
          </option>
        );
      })}
    </select>
  );
};

export interface TextAreaProps {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: Text;
}

export const TextArea: React.FC<TextAreaProps> = ({ value, onChange, rows = 3, placeholder }) => {
  const tx = useText();
  return (
    <textarea
      value={value}
      rows={rows}
      placeholder={tx(placeholder)}
      onChange={(event) => onChange(event.target.value)}
      className={`${CONTROL} resize-y leading-relaxed`}
    />
  );
};

export interface FileInputProps {
  /** Receives the chosen files (empty array when cleared). */
  onFiles?: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
}

export const FileInput: React.FC<FileInputProps> = ({ onFiles, accept, multiple = false }) => (
  <input
    type="file"
    accept={accept}
    multiple={multiple}
    onChange={(event) => onFiles?.(Array.from(event.target.files ?? []))}
    className="w-full text-[13px] font-semibold text-slate-600 file:mr-3 file:px-3 file:py-1.5 file:rounded-lg file:border-0 file:bg-[#ede5d3] file:text-[#0a4b8f] file:font-extrabold file:cursor-pointer bg-white border border-[#ded5bf] rounded-xl px-2 py-1.5"
  />
);

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: Text;
}

export const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange, label }) => {
  const tx = useText();
  return (
    <label className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-700 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="w-4 h-4 rounded accent-[#0a4b8f] cursor-pointer"
      />
      {label && <span>{tx(label)}</span>}
    </label>
  );
};

const FORM_COLS: Record<1 | 2 | 3 | 4, string> = {
  1: 'grid grid-cols-1 gap-3',
  2: 'grid grid-cols-1 sm:grid-cols-2 gap-3',
  3: 'grid grid-cols-1 sm:grid-cols-3 gap-3',
  4: 'grid grid-cols-2 lg:grid-cols-4 gap-3',
};

export const FormGrid: React.FC<{ cols?: 1 | 2 | 3 | 4; children: React.ReactNode }> = ({
  cols = 2,
  children,
}) => <div className={FORM_COLS[cols]}>{children}</div>;

/** A row of filter controls with a trailing action (usually Search). */
export const FilterBar: React.FC<{ children: React.ReactNode; action?: React.ReactNode }> = ({
  children,
  action,
}) => (
  <div className="bg-[#fcf9f2] rounded-2xl border border-[#e6decb] shadow-sm p-4 flex flex-wrap items-end gap-3">
    <div className="flex-1 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 min-w-0">
      {children}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);
