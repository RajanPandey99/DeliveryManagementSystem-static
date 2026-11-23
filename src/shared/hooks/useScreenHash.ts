import { useCallback, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Keeps a panel's open screen and the URL hash in step, so every screen has its own address:
 * `#/farmer#profile_edit` can be copied, bookmarked, opened in a second tab, and walked with the
 * browser's back / forward buttons.
 *
 * The panel keeps owning its state — `apply` is the panel's existing `switchView`. This hook only
 * adds the two directions that were missing: URL → screen when the page loads, and screen → URL
 * whenever a screen button is pressed.
 */
export interface ScreenHashOptions {
  /**
   * Every id the returned `go` may be called with. An id from the URL that is not in this set is
   * ignored in favour of `defaultId`, so a mistyped link lands on the panel's first screen instead
   * of an empty workspace.
   */
  screenIds: ReadonlySet<string>;
  /** Screen shown when the URL carries no hash, or one this panel does not recognise. */
  defaultId: string;
  /**
   * Panel-local aliases for ids published elsewhere, e.g. the screen-set catalogue links to
   * `/officer#grievance` while the panel's own screen is `grievance_submit`.
   */
  aliases?: Readonly<Record<string, string>>;
  /** The panel's own state update for opening a screen. */
  apply: (id: string) => void;
}

export const useScreenHash = ({
  screenIds,
  defaultId,
  aliases,
  apply,
}: ScreenHashOptions): ((id: string) => void) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Held in refs so the URL → screen effect depends on the hash alone. Re-running it on every
  // render would keep resetting sub-screen state the user has since changed (a chosen sub-tab,
  // an expanded sidebar group).
  const applyRef = useRef(apply);
  applyRef.current = apply;
  const screenIdsRef = useRef(screenIds);
  screenIdsRef.current = screenIds;
  const defaultIdRef = useRef(defaultId);
  defaultIdRef.current = defaultId;
  const aliasesRef = useRef(aliases);
  aliasesRef.current = aliases;

  const hashId = location.hash.replace(/^#/, '');

  // URL → screen: first paint, a pasted or bookmarked link, a new tab, and back / forward.
  useEffect(() => {
    const resolved = aliasesRef.current?.[hashId] ?? hashId;
    applyRef.current(screenIdsRef.current.has(resolved) ? resolved : defaultIdRef.current);
  }, [hashId]);

  // Screen → URL: every screen button and in-page jump goes through this.
  return useCallback(
    (id: string) => {
      applyRef.current(id);
      if (import.meta.env.DEV && !screenIdsRef.current.has(id)) {
        // Not fatal — the screen still opens — but the URL it writes would not survive a reload.
        console.warn(`[useScreenHash] "${id}" is missing from screenIds; deep linking will fail.`);
      }
      if (id !== hashId) {
        navigate(`${location.pathname}${location.search}#${id}`);
      }
    },
    [hashId, location.pathname, location.search, navigate]
  );
};
