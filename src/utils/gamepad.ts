/* Gamepad support (browser Gamepad API, no library).
   D-pad / left stick = move · A = select · B = back. Standard mapping (Xbox / PlayStation layouts). */

const A = 0, B = 1, UP = 12, DOWN = 13, LEFT = 14, RIGHT = 15;
const FIRST_REPEAT = 400, REPEAT = 140; // ms, held direction auto-repeat

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function sendKey(key: string) {
  const target = document.activeElement ?? document.body;
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
}

/** Subpages: move focus through the page (or the open dialog), like Tab / Shift+Tab. */
function moveFocus(step: 1 | -1) {
  const scope: ParentNode = document.querySelector('dialog[open]') ?? document;
  const items = [...scope.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null);
  if (!items.length) return;
  const i = items.indexOf(document.activeElement as HTMLElement);
  const next = items[i === -1 ? (step > 0 ? 0 : items.length - 1) : (i + step + items.length) % items.length];
  next.focus();
  next.scrollIntoView({ block: 'nearest' });
}

function move(step: 1 | -1) {
  if (document.querySelector('.menu') && !document.querySelector('dialog[open]')) {
    sendKey(step > 0 ? 'ArrowDown' : 'ArrowUp'); // home: the GameMenu handles arrows
  } else {
    moveFocus(step);
  }
}

function select() {
  const el = document.activeElement as HTMLElement | null;
  if (el && (el.tagName === 'A' || el.tagName === 'BUTTON')) el.click();
  else sendKey('Enter');
}

function back() {
  const open = document.querySelector<HTMLDialogElement>('dialog[open]');
  if (open) open.close();
  else sendKey('Escape'); // HudLayout: Esc returns to the main menu
}

export function initGamepad() {
  if (!('getGamepads' in navigator)) return;
  const held: Record<string, number> = {}; // input → next time it may fire (0 = released)
  let raf = 0;

  const press = (id: string, down: boolean, now: number, action: () => void, repeat = false) => {
    if (!down) { held[id] = 0; return; }
    if (!held[id]) { action(); held[id] = now + FIRST_REPEAT; }
    else if (repeat && now >= held[id]) { action(); held[id] = now + REPEAT; }
  };

  const tick = (now: number) => {
    const pad = [...navigator.getGamepads()].find((p) => p?.connected);
    if (!pad) { raf = 0; return; }
    const b = (i: number) => !!pad.buttons[i]?.pressed;
    const y = pad.axes[1] ?? 0;
    press('up', b(UP) || b(LEFT) || y < -0.5, now, () => move(-1), true);
    press('down', b(DOWN) || b(RIGHT) || y > 0.5, now, () => move(1), true);
    press('a', b(A), now, select);
    press('b', b(B), now, back);
    raf = requestAnimationFrame(tick);
  };

  const start = () => {
    document.documentElement.dataset.pad = 'on';
    if (!raf) raf = requestAnimationFrame(tick);
  };
  window.addEventListener('gamepadconnected', start);
  window.addEventListener('gamepaddisconnected', () => {
    if (![...navigator.getGamepads()].some((p) => p?.connected)) delete document.documentElement.dataset.pad;
  });
  if ([...navigator.getGamepads()].some((p) => p?.connected)) start();
}
