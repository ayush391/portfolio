/** The page's colour at night, for the browser's own bars. The same as --page in globals.css. */
const NIGHT_PAGE = "#0e1b2a";

/**
 * Day and night. The page follows the device until the visitor picks the other mode
 * with the toggle. Picking the device's own mode goes back to following it.
 *
 * This runs in the <head>, before anything is painted, so it is sent as text: it
 * can't use anything from outside itself. It listens for clicks on the toggle too,
 * which then works before React has loaded. Without JavaScript, `color-scheme` in
 * globals.css follows the device.
 */
function runMode(nightPage: string) {
  type Mode = "day" | "night";
  const KEY = "mode";
  const root = document.documentElement;
  const device = window.matchMedia("(prefers-color-scheme: dark)");
  const deviceMode = (): Mode => (device.matches ? "night" : "day");

  const read = (): Mode | null => {
    try {
      const saved = localStorage.getItem(KEY);
      return saved === "day" || saved === "night" ? saved : null;
    } catch {
      return null;
    }
  };
  let choice = read();
  const wanted = () => choice ?? deviceMode();

  // After the <head>, so that a project page's own colour comes first and wins.
  const bars = document.createElement("meta");
  bars.name = "theme-color";

  const paint = () => {
    const mode = wanted();
    root.dataset.mode = mode;
    bars.content = mode === "night" ? nightPage : "#ffffff";
    if (mode === "day" && deviceMode() === "day") bars.remove();
    else root.append(bars);
  };

  let falling: ViewTransition | undefined;
  /** Night falls down the screen, and lifts off it again. Styled in globals.css. */
  const change = () => {
    const mode = wanted();
    if (mode === root.dataset.mode) {
      paint();
      return;
    }
    // Turns off the colour fades elements have of their own.
    root.dataset.changing = mode;
    const { activeViewTransition: active } = document as {
      activeViewTransition?: ViewTransition | null;
    };
    if (
      !document.startViewTransition ||
      document.hidden ||
      // A project is opening or closing: leave that to finish.
      (active && active !== falling) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      paint();
      document.body.getBoundingClientRect();
      if (!falling) delete root.dataset.changing;
      return;
    }
    const transition = document.startViewTransition(paint);
    falling = transition;
    const done = () => {
      if (falling !== transition) return;
      falling = undefined;
      delete root.dataset.changing;
    };
    // `ready` rejects when another transition takes over.
    transition.ready.catch(() => {});
    transition.finished.then(done, done);
  };

  paint();
  device.addEventListener("change", change);
  document.addEventListener("click", (event) => {
    if (!(event.target as Element).closest("[data-mode-toggle]")) return;
    const picked: Mode = wanted() === "night" ? "day" : "night";
    choice = picked === deviceMode() ? null : picked;
    try {
      if (choice) localStorage.setItem(KEY, choice);
      else localStorage.removeItem(KEY);
    } catch {
      // Storage is blocked: the choice lasts until the page is reloaded.
    }
    change();
  });
  // Another tab changed it.
  window.addEventListener("storage", ({ key }) => {
    if (key !== KEY && key !== null) return;
    choice = read();
    change();
  });
  // The browser brought back a page it had frozen.
  window.addEventListener("pageshow", ({ persisted }) => {
    if (!persisted) return;
    choice = read();
    paint();
  });
}

export const MODE_SCRIPT = `(${runMode.toString()})(${JSON.stringify(NIGHT_PAGE)})`;
