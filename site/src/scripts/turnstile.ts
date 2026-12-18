// Cloudflare Turnstile loader shared by the booking and voucher forms. The script loads only when a form is first used.
let loading: Promise<void> | undefined;
export function loadTurnstile(): Promise<void> {
  loading ??= new Promise((resolve) => {
    if ((window as any).turnstile) return resolve();
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true; s.onload = () => resolve(); document.head.appendChild(s);
  });
  return loading;
}
export async function mountTurnstile(selector: string, sitekey: string, lang: string, previous?: string): Promise<string> {
  await loadTurnstile();
  const ts = (window as any).turnstile;
  if (previous === undefined) return ts.render(selector, { sitekey, language: lang, theme: 'auto' });
  ts.reset(previous); return previous;
}
export const turnstileToken = (widget?: string): string => (window as any).turnstile?.getResponse(widget) ?? '';
export const resetTurnstile = (widget?: string) => (window as any).turnstile?.reset(widget);
