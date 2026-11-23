import React from 'react';
import { Text, useText } from './text';

export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'outline' | 'ai';

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-[#0a4b8f] hover:bg-[#07386d] text-white shadow-sm',
  secondary: 'bg-[#ede5d3] hover:bg-[#e2d7bf] text-[#0a4b8f]',
  success: 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm',
  danger: 'bg-red-600 hover:bg-red-700 text-white shadow-sm',
  outline: 'bg-white hover:bg-[#f6efe1] text-slate-700 border border-[#ded5bf]',
  ai: 'bg-[#eef3ff] hover:bg-[#dde7fe] text-[#0a4b8f] border border-[#b8c6fa]',
};

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: 'sm' | 'md';
  block?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit';
  onClick?: () => void;
  text?: Text;
  children?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  block = false,
  disabled = false,
  type = 'button',
  onClick,
  text,
  children,
}) => {
  const tx = useText();
  const sizing =
    size === 'sm' ? 'px-2.5 py-1 text-[12.5px] rounded-lg' : 'px-4 py-2 text-[13px] rounded-xl';
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-1.5 font-extrabold whitespace-nowrap transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizing} ${VARIANT[variant]} ${block ? 'w-full' : ''}`}
    >
      {text != null ? tx(text) : children}
    </button>
  );
};
