import { useEffect, useLayoutEffect, useRef } from 'react';
import { isMac } from '@/components/bridge';
import { reportOptions } from '@/lib/report-bug';
import { cn } from '@/lib/utils';
import { AccountMenu } from './account-menu';
import { SystemNotifications } from './system-notifications';

const SPACE_VAR = '--corner-space';
/** Clear space kept between a page's own title bar buttons and the corner. */
const CORNER_GAP = 12;

/** The bug button of publik, in the app's own place for it. */
function BugButton() {
  const place = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    // jsdom (unit tests) has no matchMedia.
    if (typeof window.matchMedia !== 'function') return;
    return PublikReport.mount({ ...reportOptions, target: place.current });
  }, []);
  return <span ref={place} data-slot="report-bug" className="flex" />;
}

/**
 * The window's top-right corner, on every page: the account control (photo and
 * name, or Sign in) with the notifications bell to its right, and left of them the bug button.
 *
 * Windows/Linux draw their window buttons over the right 148px (titleBarOverlay),
 * so the corner sits just left of them; on macOS it sits at the edge. In a
 * right-to-left language the navigation and the title of the side panel are on
 * the right, so there the corner sits left of that title. While it
 * shows, `--corner-space` widens every page title bar's right padding
 * (globals.css), so it never covers a page's own buttons.
 */
export function AccountCorner({ notificationsEnabled }: { notificationsEnabled: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = document.documentElement;
    const node = host.current;
    const measure = () => {
      if (node && node.childElementCount > 0)
        root.style.setProperty(SPACE_VAR, `${Math.ceil(node.offsetWidth) + CORNER_GAP}px`);
      else root.style.removeProperty(SPACE_VAR);
    };
    measure();
    const resize =
      node && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (node && resize) resize.observe(node);
    const children =
      node && typeof MutationObserver !== 'undefined' ? new MutationObserver(measure) : null;
    if (node && children) children.observe(node, { childList: true, subtree: true });
    return () => {
      resize?.disconnect();
      children?.disconnect();
      root.style.removeProperty(SPACE_VAR);
    };
  }, []);
  return (
    <div
      ref={host}
      data-slot="account-corner"
      className={cn(
        // Spans the 52px title bar so the corner centres on the same line as every header control.
        'app-no-drag fixed top-0 z-50 flex h-[52px] items-center gap-1',
        isMac() ? 'right-3.5' : 'right-[148px]',
        'rtl:right-[172px]',
      )}
    >
      <BugButton />
      <AccountMenu />
      <SystemNotifications enabled={notificationsEnabled} titlebar />
    </div>
  );
}
