import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useScreenHash } from '../../hooks/useScreenHash';
import { Text, bi, useText } from './text';
import { SidebarMenuToggle, sidebarMenuClass } from './SidebarMenuToggle';

export interface ScreenTab {
  id: string;
  label: Text;
}

export interface SidebarItem {
  /** Tab to open. Ignored when `to` is set. */
  id?: string;
  icon: string;
  label: Text;
  badge?: number | string;
  /** Other tab ids that should also highlight this item (e.g. a detail screen). */
  alsoActiveFor?: string[];
  /** Route to navigate to instead of switching tab (e.g. '/reports'). */
  to?: string;
  disabled?: boolean;
}

export interface SidebarGroup {
  title: Text;
  items: SidebarItem[];
  /** Renders the group as a dropdown the user can fold away. Plain heading when left out. */
  collapsible?: boolean;
  /** Shown beside the title when the group is a dropdown. */
  icon?: string;
  /** Whether a collapsible group starts open. Defaults to open. */
  defaultOpen?: boolean;
}

export interface SidebarConfig {
  profile: { initials: string; name: Text; subtitle: Text };
  groups: SidebarGroup[];
}

export interface DashboardShellProps {
  tabs: ScreenTab[];
  sidebar?: SidebarConfig;
  /** Renders the active screen. `go` switches to another tab. */
  renderTab: (id: string, go: (id: string) => void) => React.ReactNode;
  initialTab?: string;
}

/**
 * Layout shared by every login panel built from the live screen set: a numbered screen strip,
 * an optional grouped sidebar, and a scrolling workspace. `#<tab id>` in the URL opens that tab,
 * which is how the screen-set catalogue links straight to a screen.
 */
export const DashboardShell: React.FC<DashboardShellProps> = ({
  tabs,
  sidebar,
  renderTab,
  initialTab,
}) => {
  const tx = useText();
  const navigate = useNavigate();
  const validIds = useMemo(() => new Set(tabs.map((tab) => tab.id)), [tabs]);
  const defaultId = initialTab ?? tabs[0]?.id ?? '';
  const [active, setActive] = useState<string>(defaultId);
  const contentRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [closedGroups, setClosedGroups] = useState<Record<number, boolean>>({});

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    window.scrollTo({ top: 0 });
  }, [active]);

  // Each screen gets its own address (`#/reports#builder`), so it can be opened in a new tab.
  const go = useScreenHash({
    screenIds: validIds,
    defaultId,
    apply: (id) => {
      if (validIds.has(id)) setActive(id);
      setMenuOpen(false);
    },
  });

  const onSidebarClick = (item: SidebarItem) => {
    if (item.to) navigate(item.to);
    else if (item.id) go(item.id);
  };

  const isItemActive = (item: SidebarItem) =>
    !item.to && (item.id === active || (item.alsoActiveFor ?? []).includes(active));

  /**
   * A collapsible group follows the user's own last choice. Until they make one it uses
   * `defaultOpen`, and opens anyway when it holds the screen that is currently showing — so
   * arriving on `#village` from a link does not leave its item hidden.
   */
  const isGroupOpen = (group: SidebarGroup, groupIndex: number) => {
    if (!group.collapsible) return true;
    const closedByUser = closedGroups[groupIndex];
    if (closedByUser !== undefined) return !closedByUser;
    return group.defaultOpen !== false || group.items.some(isItemActive);
  };

  const toggleGroup = (group: SidebarGroup, groupIndex: number) =>
    setClosedGroups((prev) => ({ ...prev, [groupIndex]: isGroupOpen(group, groupIndex) }));

  return (
    <div className="flex-1 lg:min-h-0 lg:h-full flex flex-col bg-[#e8eef6] text-slate-800 font-sans selection:bg-emerald-600 selection:text-white lg:overflow-hidden print:!h-auto print:!overflow-visible print:bg-white">
      {/* Screen selector strip */}
      <div className="print:hidden shrink-0 bg-[#fbf6ec] border-t-2 border-[#093c6e] border-b border-[#ebdcc7] px-4 sm:px-8 py-2 flex items-center gap-1.5 flex-wrap">
        <span className="text-[10.5px] font-bold uppercase tracking-widest text-[#78889b] shrink-0 mr-1">
          {tx(bi('स्क्रीन', 'SCREENS'))}
        </span>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            onClick={() => go(tab.id)}
            className={`px-3 py-1 rounded-full text-[11.5px] whitespace-nowrap transition-all cursor-pointer ${
              active === tab.id
                ? 'bg-[#0c3866] text-white font-bold shadow-sm'
                : 'bg-[#fcfaf4] hover:bg-[#ede5d3] text-[#334155] border border-[#ded5bf] font-medium'
            }`}
          >
            {index + 1} · {tx(tab.label)}
          </button>
        ))}
      </div>

      <div className="flex-1 lg:min-h-0 w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:overflow-hidden print:!overflow-visible print:!p-0">
        <div className="lg:h-full flex flex-col lg:flex-row gap-5 items-stretch print:!h-auto print:!block">
          {sidebar && (
            <aside className="print:hidden w-full lg:w-[250px] xl:w-[265px] shrink-0 lg:h-full lg:overflow-y-auto no-scrollbar space-y-3.5 pr-1">
              <div className="bg-[#fcf9f2] p-3.5 rounded-2xl border border-[#e6decb] shadow-sm flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#092749] text-white font-black text-sm flex items-center justify-center shrink-0 border border-[#ecdcc4]">
                  {sidebar.profile.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="font-extrabold text-sm text-slate-900 truncate leading-tight">
                    {tx(sidebar.profile.name)}
                  </h3>
                  <p className="text-xs text-slate-500 font-bold truncate leading-tight mt-0.5">
                    {tx(sidebar.profile.subtitle)}
                  </p>
                </div>
                <SidebarMenuToggle open={menuOpen} onToggle={() => setMenuOpen((open) => !open)} />
              </div>

              <nav
                className={`${sidebarMenuClass(menuOpen)} bg-[#fcf9f2] p-3 rounded-2xl border border-[#ded5bf] shadow-sm space-y-3`}
              >
                {sidebar.groups.map((group, groupIndex) => {
                  const groupOpen = isGroupOpen(group, groupIndex);
                  return (
                    <div
                      key={groupIndex}
                      className={`space-y-1 ${groupIndex > 0 ? 'pt-1.5 border-t border-[#ede5d3]' : ''}`}
                    >
                      {group.collapsible ? (
                        <button
                          type="button"
                          onClick={() => toggleGroup(group, groupIndex)}
                          aria-expanded={groupOpen}
                          className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-slate-800 hover:bg-[#efe8d8] font-bold transition-all text-left cursor-pointer select-none"
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            {group.icon && (
                              <span className="text-base leading-none">{group.icon}</span>
                            )}
                            <span className="text-[14.5px] font-bold text-slate-900">
                              {tx(group.title)}
                            </span>
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-600 shrink-0 transition-transform duration-200 ease-in-out ${
                              groupOpen ? 'rotate-180' : 'rotate-0'
                            }`}
                          />
                        </button>
                      ) : (
                        <div className="text-[12.5px] font-bold uppercase tracking-wider text-slate-500 px-2.5 py-0.5">
                          {tx(group.title)}
                        </div>
                      )}
                      <div
                        className={`space-y-0.5 ${group.collapsible ? 'pl-2' : ''} ${
                          groupOpen ? '' : 'hidden'
                        }`}
                      >
                        {group.items.map((item, itemIndex) => {
                          const on = isItemActive(item);
                          const isClickable = Boolean(!item.disabled && (item.to || item.id));
                          return (
                            <button
                              key={itemIndex}
                              type="button"
                              disabled={!isClickable}
                              title={
                                !isClickable
                                  ? tx(bi('प्रक्रियाधीन (शीघ्र उपलब्ध)', 'Under development'))
                                  : undefined
                              }
                              onClick={() => onSidebarClick(item)}
                              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl transition text-left ${
                                isClickable
                                  ? 'cursor-pointer'
                                  : 'cursor-not-allowed select-none opacity-80'
                              } ${
                                on
                                  ? 'bg-[#0a4b8f] text-white shadow-sm font-bold'
                                  : isClickable
                                    ? 'text-slate-800 hover:bg-[#efe8d8] font-medium'
                                    : 'text-slate-400 font-medium'
                              }`}
                            >
                              <span className="flex items-center gap-2.5 min-w-0">
                                <span
                                  className={`text-base leading-none ${!isClickable ? 'opacity-60' : ''}`}
                                >
                                  {item.icon}
                                </span>
                                <span className="text-[14.5px]">{tx(item.label)}</span>
                              </span>
                              {item.badge != null && (
                                <span className="bg-[#b91c1c] text-white text-xs font-bold px-2 py-0.5 rounded-full leading-none shrink-0">
                                  {item.badge}
                                </span>
                              )}
                              {item.to && <span className="text-xs opacity-60 shrink-0">↗</span>}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </nav>
            </aside>
          )}

          <div
            ref={contentRef}
            className="flex-1 min-w-0 lg:h-full lg:overflow-y-auto no-scrollbar print:!h-auto print:!overflow-visible"
          >
            {renderTab(active, go)}
          </div>
        </div>
      </div>
    </div>
  );
};
