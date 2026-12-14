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
    const shadowHosts = allElements.filter((el) => el.shadowRoot !== null);

    for (const host of shadowHosts) {
      const root = host.shadowRoot;
      if (!root) continue;

      // Detect if the chat panel is already open so we never toggle it closed
      const activeInput = root.querySelector<HTMLElement>(
        'textarea, input[type="text"], [role="dialog"], [data-state="open"]'
      );
      if (activeInput) {
        const style = window.getComputedStyle(activeInput);
        const isVisible =
          style.display !== 'none' &&
          style.visibility !== 'hidden' &&
          style.opacity !== '0' &&
          activeInput.getBoundingClientRect().height > 0;
        if (isVisible) {
          return;
        }
      }

      // Find the launcher button inside the shadow root
      const launcher =
        root.querySelector<HTMLButtonElement>(
          'button[aria-label*="chat" i], button[aria-label*="open" i], button[aria-label*="concierge" i], button[data-launcher], button'
        );

      if (launcher) {
        launcher.click();
        return;
      }
    }

    // 3. Light DOM fallback selector check
    const lightLauncher = document.querySelector<HTMLButtonElement>(
      '[data-ai-lead-launcher], #ai-lead-widget-launcher'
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
