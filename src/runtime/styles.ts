const sheets = new WeakMap<Document, Map<string, CSSStyleSheet>>();

/**
 * Puts rules in a page or a shadow root, once. A constructed sheet is not inline
 * style, so a strict Content-Security-Policy lets it through. It works in one
 * document only: what moves to another window has to be given one there.
 */
export function addStyle(home: Document | ShadowRoot, css: string): void {
  const doc = home.ownerDocument ?? (home as Document);
  try {
    if (!sheets.has(doc)) sheets.set(doc, new Map());
    const made = sheets.get(doc)!;
    let sheet = made.get(css);
    if (!sheet) {
      sheet = new doc.defaultView!.CSSStyleSheet();
      sheet.replaceSync(css);
      made.set(css, sheet);
    }
    if (!home.adoptedStyleSheets.includes(sheet)) home.adoptedStyleSheets = [...home.adoptedStyleSheets, sheet];
  } catch {
    // An older browser: a <style> element, which such a policy may block.
    const parent = home === doc ? (doc.head ?? doc.documentElement) : home;
    if (Array.from(parent.children).some((el) => el.localName === 'style' && el.textContent === css)) return;
    const style = doc.createElement('style');
    style.textContent = css;
    parent.appendChild(style);
  }
}
