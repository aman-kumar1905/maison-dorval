/**
 * Safely opens the embedded AI Lead Engine chat widget without toggling it closed
 * if it is already open. Falls back to the provided callback (e.g. VIP modal)
 * when the widget script is still loading or unavailable.
 */
export function openLeadWidget(fallback?: () => void): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    fallback?.();
    return;
  }

  try {
    // 1. Check any custom global trigger if exposed by the widget
    const win = window as unknown as {
      AILeadEngine?: { open?: () => void };
    };
    if (typeof win.AILeadEngine?.open === 'function') {
      win.AILeadEngine.open();
      return;
    }

    // 2. Locate open Shadow DOM host(s) mounted by widget.js
    const allElements = Array.from(document.body.querySelectorAll<HTMLElement>('*'));
    const shadowHosts = allElements.filter(
      (el) => el.shadowRoot !== null && el.tagName !== 'NEXT-ROUTE-ANNOUNCER'
    );

    for (const host of shadowHosts) {
      const root = host.shadowRoot;
      if (!root) continue;

      // Detect if the chat panel is already open so we never toggle it closed
      const openDialog = root.querySelector<HTMLElement>(
        '.aiw-window:not([hidden]), [role="dialog"]:not([hidden]), [data-state="open"]'
      );
      const expandedLauncher = root.querySelector<HTMLButtonElement>(
        'button.aiw-launcher[aria-expanded="true"], button[aria-label="Open chat"][aria-expanded="true"]'
      );

      if (openDialog || expandedLauncher) {
        return;
      }

      // Explicitly target the launcher button (never match .aiw-icon-btn / "Close chat")
      const launcher = root.querySelector<HTMLButtonElement>(
        'button.aiw-launcher, button[aria-label="Open chat"], button[aria-expanded="false"], button[data-launcher]'
      );

      if (launcher) {
        launcher.click();
        return;
      }
    }

    // 3. Light DOM fallback selector check
    const lightLauncher = document.querySelector<HTMLButtonElement>(
      'button.aiw-launcher, [data-ai-lead-launcher], #ai-lead-widget-launcher'
    );
    if (lightLauncher) {
      lightLauncher.click();
      return;
    }

    // 4. Widget still loading or not mounted yet
    fallback?.();
  } catch {
    fallback?.();
  }
}
