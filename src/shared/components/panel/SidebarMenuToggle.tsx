import React from 'react';
import { bi, useText } from './text';

/**
 * Below the lg breakpoint a panel's sidebar stacks above the page, and its full menu would push
 * the page out of view. The menu starts collapsed there behind this button (placed in the profile
 * card); the screen strip above still reaches every screen. At lg and up the button is hidden and
 * the menu is always shown.
 */
export const SidebarMenuToggle: React.FC<{ open: boolean; onToggle: () => void }> = ({
  open,
  onToggle,
}) => {
  const tx = useText();
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="lg:hidden ml-auto shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#ded5bf] bg-[#fcfaf4] hover:bg-[#ede5d3] text-[#0c3866] text-xs font-bold cursor-pointer transition"
    >
      <span aria-hidden="true" className="text-sm leading-none">
        {open ? '✕' : '☰'}
      </span>
      {tx(open ? bi('मेनू बंद करें', 'Close menu') : bi('मेनू', 'Menu'))}
    </button>
  );
};

/** Classes for the sidebar menu card: collapsible below lg, always visible from lg up. */
export const sidebarMenuClass = (open: boolean) => (open ? 'block' : 'hidden lg:block');
