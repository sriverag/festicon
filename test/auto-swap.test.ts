// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BASE_ICON_NAMES, configure, detectIconName, startAutoSwap, stop } from '../src/index.js';

const el = (cls: string, attrs: Record<string, string> = {}, text = '') => ({
  getAttribute: (n: string) => (n === 'class' ? cls : attrs[n] ?? null),
  textContent: text,
});
const tick = () => new Promise((r) => setTimeout(r, 0));

describe('detectIconName', () => {
  it.each([
    ['lucide lucide-house', 'home'],
    ['lucide lucide-shopping-cart', 'cart'],
    ['icon icon-tabler icon-tabler-photo', 'image'],
    ['tabler-icon tabler-icon-message', 'chat'],
    ['ti ti-settings', 'settings'],
    ['feather feather-trash-2', 'trash'],
    ['fa-solid fa-house', 'home'],
    ['fa-regular fa-envelope fa-lg', 'mail'],
    ['fa fa-bell-o', 'bell'],
    ['fas fa-trash-alt', 'trash'],
    ['svg-inline--fa fa-magnifying-glass', 'search'],
    ['fa-solid fa-cart-shopping', 'cart'],
    ['bi bi-person', 'user'],
    ['bi bi-heart-fill', 'heart'],
    ['ph ph-gear', 'settings'],
    ['ph-bold ph-envelope-simple', 'mail'],
    ['ri-home-line', 'home'],
    ['mdi mdi-calendar-outline', 'calendar'],
    ['lucide lucide-x', 'close'],
    ['lucide lucide-map-pin', 'location'],
    ['lucide lucide-share-2', 'share'],
    ['fa-solid fa-xmark fa-2x', 'close'],
    ['fa-solid fa-bars', 'menu'],
    ['fa-solid fa-share-alt', 'share'],
    ['fa-solid fa-location-dot', 'location'],
    ['bi bi-plus-lg', 'plus'],
    ['bi bi-geo-alt-fill', 'location'],
    ['ti ti-arrow-right', 'arrow'],
    ['ri-time-line', 'clock'],
    ['ri-add-line', 'plus'],
    ['mdi mdi-map-marker-outline', 'location'],
    ['ph ph-map-pin-simple', 'location'],
    ['ph-bold ph-download-simple', 'download'],
  ])('%s → %s', (cls, name) => {
    expect(detectIconName(el(cls))).toBe(name);
  });

  it.each(['fa-solid fa-lock-open', 'fa-solid fa-spin fa-fw', 'bi bi-clock-history', 'lucide lucide-arrow-left', 'fa-solid fa-check-circle', 'ti ti-pin'])('%s is left alone', (cls) => {
    expect(detectIconName(el(cls))).toBeUndefined();
  });

  // What each library calls our 24 icons, in the order of BASE_ICON_NAMES.
  it.each([
    ['lucide lucide-', 'house search user settings bell heart star shopping-cart mail calendar message-circle trash-2 folder image menu x check plus arrow-right download share-2 lock clock map-pin'],
    ['ti ti-', 'home search user settings bell heart star shopping-cart mail calendar message trash folder photo menu-2 x check plus arrow-right download share lock clock map-pin'],
    ['feather feather-', 'home search user settings bell heart star shopping-cart mail calendar message-square trash-2 folder image menu x check plus arrow-right download share-2 lock clock map-pin'],
    ['fa-solid fa-', 'house magnifying-glass circle-user gear bell heart star basket-shopping envelope calendar-days comment trash-can folder image bars xmark check plus arrow-right download share-nodes lock clock location-dot'],
    ['fas fa-', 'home search user-alt cog bell heart star shopping-cart envelope calendar-alt comment-alt trash-alt folder image bars times check plus long-arrow-alt-right download share-alt lock clock map-marker-alt'],
    ['bi bi-', 'house search person-fill gear-wide-connected bell heart star cart4 envelope calendar3 chat trash3 folder2-open image list x-lg check2 plus-lg arrow-right download share-fill lock-fill clock geo-alt'],
    ['ph ph-', 'house magnifying-glass user gear-six bell heart-straight star shopping-cart-simple envelope-simple calendar-blank chat-circle trash folder-simple image list x check-fat plus arrow-right download-simple share-network lock-key clock map-pin'],
    ['ri-', 'home-5-line search-2-line user-3-line settings-3-line notification-3-line heart-3-fill star-s-line shopping-cart-2-line mail-line calendar-event-line chat-3-line delete-bin-6-line folder-2-line image-line menu-5-line close-line check-line add-line arrow-right-line download-2-line share-line lock-2-line time-line map-pin-2-line'],
    ['mdi mdi-', 'home-variant-outline magnify account-circle cog-outline bell-outline cards-heart-outline star-outline cart-outline email-outline calendar-month message-outline trash-can-outline folder-outline image-outline menu close-thick check-bold plus-thick arrow-right-thick download-outline share-variant lock-outline clock-outline map-marker-outline'],
  ])('%s… : all 24 icons are recognised', (prefix, names) => {
    expect(names.split(' ').map((n) => detectIconName(el(prefix + n)))).toEqual(BASE_ICON_NAMES);
  });
  it('Material: all 24 icons are recognised', () => {
    const names = 'home search person settings notifications favorite star shopping_cart mail calendar_month chat_bubble delete folder image menu close check add arrow_forward download share lock schedule location_on';
    expect(names.split(' ').map((n) => detectIconName(el('material-symbols-rounded', {}, n)))).toEqual(BASE_ICON_NAMES);
  });

  it('knows where a name is a different picture', () => {
    // Lucide and Feather draw the backspace key; Material and MDI a bin.
    expect(detectIconName(el('lucide lucide-delete'))).toBeUndefined();
    expect(detectIconName(el('feather feather-delete'))).toBeUndefined();
    expect(detectIconName(el('mdi mdi-delete'))).toBe('trash');
    // Three plain lines in Bootstrap and Phosphor; a bulleted list elsewhere.
    expect(detectIconName(el('bi bi-list'))).toBe('menu');
    expect(detectIconName(el('fa-solid fa-list'))).toBeUndefined();
    expect(detectIconName(el('lucide lucide-list'))).toBeUndefined();
    // An arrow that turns, a compass needle, crosshairs and 24-hour time.
    for (const cls of ['ti ti-arrow-forward', 'icon icon-tabler icon-tabler-location', 'fa-solid fa-location', 'ti ti-clock-24']) expect(detectIconName(el(cls)), cls).toBeUndefined();
    // Material's `arrow_right` is the small triangle that opens a branch of a tree.
    expect(detectIconName(el('material-icons', {}, 'arrow_right'))).toBeUndefined();
    expect(detectIconName(el('MuiSvgIcon-root', { 'data-testid': 'ArrowRightIcon' }))).toBeUndefined();
    expect(detectIconName(el('material-icons', {}, 'arrow_right_alt'))).toBe('arrow');
  });

  it('reads Material ligatures and MUI test ids', () => {
    expect(detectIconName(el('material-icons', {}, 'arrow_forward'))).toBe('arrow');
    expect(detectIconName(el('material-symbols-outlined', {}, 'location_on'))).toBe('location');
    expect(detectIconName(el('MuiSvgIcon-root', { 'data-testid': 'LockOutlinedIcon' }))).toBe('lock');
    expect(detectIconName(el('MuiSvgIcon-root', { 'data-testid': 'AccessTimeIcon' }))).toBe('clock');
    expect(detectIconName(el('material-icons', {}, 'shopping_cart'))).toBe('cart');
    expect(detectIconName(el('material-symbols-outlined', {}, ' notifications '))).toBe('bell');
    expect(detectIconName(el('MuiSvgIcon-root', { 'data-testid': 'FavoriteBorderIcon' }))).toBe('heart');
    expect(detectIconName(el('MuiSvgIcon-root', { 'data-testid': 'ShoppingCartOutlinedIcon' }))).toBe('cart');
    expect(detectIconName(el('MuiSvgIcon-root', { 'data-testid': 'DeleteTwoToneIcon' }))).toBe('trash');
    expect(detectIconName(el('MuiSvgIcon-root', { 'data-testid': 'Person2RoundedIcon' }))).toBe('user');
  });

  it('honours an explicit data-festive-icon', () => {
    expect(detectIconName(el('whatever', { 'data-festive-icon': 'envelope' }))).toBe('mail');
  });

  it('leaves icons it has no drawing for, and non-icons, alone', () => {
    expect(detectIconName(el('lucide lucide-rocket'))).toBeUndefined();
    expect(detectIconName(el('fa-solid fa-spin'))).toBeUndefined();
    expect(detectIconName(el('multi-home card'))).toBeUndefined();
    expect(detectIconName(el('material-icons', {}, 'rocket_launch'))).toBeUndefined();
  });
});

describe('startAutoSwap', () => {
  let off = () => {};
  afterEach(() => {
    vi.restoreAllMocks();
    off();
    stop();
    document.body.innerHTML = '';
  });
  const force = (theme: 'halloween' | 'diwali' | 'christmas' | null) => configure({ force: theme, allowUrlOverride: false });
  const LUCIDE = '<svg id="a" class="lucide lucide-house" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path id="own" d="M1 1"/></svg>';

  it('adds the festive drawing to an <svg> icon and keeps the original in place', () => {
    document.body.innerHTML = LUCIDE;
    force('halloween');
    off = startAutoSwap();
    const svg = document.getElementById('a')!;
    expect(svg.getAttribute('data-festive-on')).toBe('halloween:home');
    const layer = svg.querySelector('[data-festive-layer]')!;
    expect(layer.localName).toBe('g');
    expect(layer.getAttribute('stroke-width')).toBeNull(); // The app's own, 1.5, applies to it as well, and so does a later change.
    expect(layer.innerHTML).toContain('<path');
    expect(document.getElementById('own')).not.toBeNull();
  });

  it('scales into a library’s own viewBox', () => {
    document.body.innerHTML = '<svg id="a" class="svg-inline--fa fa-house" viewBox="0 0 576 512"></svg>';
    force('diwali');
    off = startAutoSwap();
    const t = document.querySelector('[data-festive-layer]')!.getAttribute('transform')!;
    expect(t).toBe(`translate(32 0) scale(${512 / 24})`);
  });

  it('draws at full height in a narrow viewBox, so Font Awesome’s lock is as big as its house', () => {
    document.body.innerHTML = '<svg class="svg-inline--fa fa-lock" viewBox="0 0 384 512"></svg>';
    force('diwali');
    off = startAutoSwap();
    const t = document.querySelector('[data-festive-layer]')!.getAttribute('transform')!;
    expect(t).toBe(`translate(-64 0) scale(${512 / 24})`);
  });

  it('overlays an <svg> on icon fonts, and leaves the element’s own name to speak for it', () => {
    document.body.innerHTML = '<i id="a" class="bi bi-bell" role="img" aria-label="Alerts"></i><span id="b" class="material-icons">delete</span>';
    force('halloween');
    off = startAutoSwap();
    const layer = document.querySelector('#a > [data-festive-layer]')!;
    expect(layer.localName).toBe('svg');
    expect(layer.getAttribute('aria-hidden')).toBe('true');
    expect(document.getElementById('a')!.getAttribute('aria-label')).toBe('Alerts');
    expect(document.getElementById('b')!.getAttribute('data-festive-on')).toBe('halloween:trash');
    expect(document.getElementById('b')!.textContent).toBe('delete');
  });

  it('hides the glyph of an icon font, never the element, which can be a button or a link', () => {
    document.body.innerHTML = '<button class="bi bi-search" aria-label="Search"></button>';
    force('christmas');
    off = startAutoSwap();
    const sheet = document.adoptedStyleSheets[0]!;
    const hiding = [...sheet.cssRules].map((r) => r.cssText).filter((r) => /visibility:\s*hidden|display:\s*none|opacity:\s*0/.test(r));
    expect(hiding.length).toBeGreaterThan(0);
    for (const rule of hiding) {
      for (const selector of rule.split('{')[0]!.split(',')) {
        // A pseudo-element, or something inside the icon.
        expect(selector.trim()).toMatch(/::(before|after)$|\]\s*(:not\(svg\))?\s*>\s*:not\(/);
      }
    }
  });

  // As a production build of MUI 7 or later renders them: nothing in the markup says which icon it is.
  const MUI = {
    Home: '<path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"></path>',
    DeleteTwoTone: '<path d="M8 9h8v10H8z" opacity=".3"></path><path d="m15.5 4-1-1h-5l-1 1H5v2h14V4zM6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM8 9h8v10H8z"></path>',
    ArrowRight: '<path d="m10 17 5-5-5-5z"></path>',
    LockOpen: '<path d="M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2m6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2m0 12H6V10h12z"></path>',
  };

  it('recognises MUI’s icons by their drawing in production builds', () => {
    document.body.innerHTML = Object.entries(MUI).map(([id, d]) => `<svg id="${id}" class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`).join('');
    force('diwali');
    off = startAutoSwap();
    const on = () => Object.keys(MUI).map((id) => document.getElementById(id)!.getAttribute('data-festive-on'));
    expect(on()).toEqual(['diwali:home', 'diwali:trash', null, null]);
    // Our own drawing is inside the icon now, and must not change the answer.
    force('halloween');
    expect(on()).toEqual(['halloween:home', 'halloween:trash', null, null]);
    expect(document.querySelectorAll('#Home > [data-festive-layer]')).toHaveLength(1);
  });

  it('leaves an icon-font element alone when it also shows a label', () => {
    document.body.innerHTML =
      '<a id="text" class="fa-solid fa-house" href="#"> Home</a><i id="badge" class="bi bi-bell"><b>3</b></i>' +
      '<button id="hidden" class="bi bi-search"><span>Search</span></button><i id="space" class="bi bi-star"> \n</i>';
    const size = (sel: string, px: number) => {
      document.querySelector(sel)!.getBoundingClientRect = () => new DOMRect(0, 0, px, px);
    };
    size('#badge b', 14);
    size('#hidden span', 1); // the usual screen-reader-only text
    force('christmas');
    off = startAutoSwap();
    const swapped = (id: string) => document.getElementById(id)!.hasAttribute('data-festive-on');
    expect(['text', 'badge', 'hidden', 'space'].map(swapped)).toEqual([false, false, true, true]);
  });

  it('keeps to the glyph when an icon has padding on one side', () => {
    document.body.innerHTML = '<i id="a" class="bi bi-house" style="padding:4px 8px 4px 40px"></i><i id="b" class="bi bi-house" style="padding:8px"></i>';
    force('christmas');
    off = startAutoSwap();
    const margin = (id: string) => document.querySelector<SVGElement>(`#${id} > [data-festive-layer]`)!.style.marginLeft;
    expect(margin('a')).toContain('16px');
    expect(margin('b')).toBe('');
  });

  it('follows the theme, and puts everything back when the festival ends or it is stopped', () => {
    document.body.innerHTML = LUCIDE;
    const before = document.body.innerHTML;
    force('halloween');
    off = startAutoSwap();
    force('diwali');
    expect(document.getElementById('a')!.getAttribute('data-festive-on')).toBe('diwali:home');
    expect(document.querySelectorAll('[data-festive-layer]')).toHaveLength(1);
    force(null);
    expect(document.querySelector('[data-festive-layer]')).toBeNull();
    expect(document.getElementById('a')!.hasAttribute('data-festive-on')).toBe(false);
    force('halloween');
    off();
    expect(document.querySelector('[data-festive-layer]')).toBeNull();
    expect(document.body.innerHTML).toBe(before);
  });

  it('picks up icons added, renamed or re-rendered later', async () => {
    force('halloween');
    off = startAutoSwap();
    document.body.insertAdjacentHTML('beforeend', '<nav><i id="a" class="fa-solid fa-house"></i><span id="m" class="material-icons">home</span></nav>');
    await tick();
    const a = document.getElementById('a')!;
    expect(a.getAttribute('data-festive-on')).toBe('halloween:home');
    a.setAttribute('class', 'fa-solid fa-envelope');
    await tick();
    expect(a.getAttribute('data-festive-on')).toBe('halloween:mail');
    a.setAttribute('class', 'fa-solid fa-rocket');
    await tick();
    expect(a.hasAttribute('data-festive-on')).toBe(false);
    // A framework replacing the text wipes our layer; it comes back.
    const m = document.getElementById('m')!;
    m.textContent = 'search';
    await tick();
    expect(m.getAttribute('data-festive-on')).toBe('halloween:search');
    expect(m.querySelector('[data-festive-layer]')).not.toBeNull();
  });

  const layerIn = (id: string) => document.querySelector(`#${id} > [data-festive-layer]`);
  const swapped = (id: string) => document.getElementById(id)!.getAttribute('data-festive-on');

  it('keeps the colour and the stroke width the app chose', async () => {
    document.body.innerHTML =
      '<svg id="red" class="lucide lucide-house" viewBox="0 0 24 24" fill="none" stroke="red" stroke-width="2"></svg>' + // <House color="red">
      '<svg id="shape" data-festive-icon="home" viewBox="0 0 576 512" fill="currentColor" stroke="currentColor" stroke-width="0"></svg>' + // react-icons
      '<svg id="big" data-festive-icon="home" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="8"></svg>';
    force('halloween');
    off = startAutoSwap();
    const read = (id: string, name: string) => layerIn(id)!.getAttribute(name);
    expect([read('red', 'color'), read('red', 'stroke')]).toEqual(['red', null]);
    expect([read('shape', 'stroke-width'), read('shape', 'stroke')]).toEqual(['2', 'currentColor']);
    expect(read('big', 'stroke-width')).toBe('1.92');
    document.getElementById('red')!.setAttribute('stroke', 'blue');
    document.getElementById('big')!.setAttribute('stroke-width', '4');
    await tick();
    expect(read('red', 'color')).toBe('blue');
    expect(read('big', 'stroke-width')).toBe('0.96');
  });

  it('lets a class that comes later place an icon', async () => {
    document.body.innerHTML = '<i id="a" class="bi bi-search"></i>';
    force('halloween');
    const real = window.getComputedStyle.bind(window);
    vi.spyOn(window, 'getComputedStyle').mockImplementation((el, pseudo) => {
      const own = el.classList.contains('corner') ? 'absolute' : 'static';
      return Object.create(real(el, pseudo), { position: { value: el.hasAttribute('data-festive-rel') ? 'relative' : own } }); // Our rule beats a class.
    });
    off = startAutoSwap();
    const rel = () => document.getElementById('a')!.getAttribute('data-festive-rel');
    expect(rel()).toBe('');
    document.getElementById('a')!.classList.add('corner');
    await tick();
    expect(rel()).toBeNull();
    document.getElementById('a')!.classList.remove('corner');
    await tick();
    expect(rel()).toBe('');
    document.getElementById('a')!.classList.add('large');
    await tick();
    expect(rel()).toBe('');
  });

  it('puts an icon back when it leaves, also in the moment before it is stopped', async () => {
    document.body.innerHTML = `<main>${LUCIDE}<i id="b" class="bi bi-bell"></i><i id="c" class="bi bi-gear"></i></main><footer></footer>`;
    force('halloween');
    off = startAutoSwap({ root: document.querySelector('main')! });
    const [a, b, c] = [document.getElementById('a')!, document.getElementById('b')!, document.getElementById('c')!];
    const plain = (icon: Element) => !icon.hasAttribute('data-festive-on') && !icon.querySelector('[data-festive-layer]');
    document.querySelector('footer')!.append(a); // Out of the root.
    document.implementation.createHTMLDocument().body.append(b); // To another window, where the styles are missing.
    await tick();
    expect([plain(a), plain(b), plain(c)]).toEqual([true, true, false]);
    document.querySelector('main')!.append(a);
    await tick();
    expect(plain(a)).toBe(false);
    a.remove();
    off();
    expect([plain(a), plain(c)]).toEqual([true, true]);
  });

  it('fills an <svg> that has no viewBox, whatever size CSS gives it', () => {
    document.body.innerHTML = '<svg id="a" data-festive-icon="home"><use href="#home"/></svg>';
    force('halloween');
    off = startAutoSwap();
    const layer = layerIn('a') as SVGElement;
    expect([layer.localName, layer.getAttribute('viewBox'), layer.style.width, layer.style.height]).toEqual(['svg', '0 0 24 24', '100%', '100%']);
  });

  it('leaves an <img> alone, which can’t hold a drawing, and fits one in a <span>', () => {
    document.body.innerHTML = '<img id="img" data-festive-icon="home" alt="Home"><span id="span" data-festive-icon="home" style="display:inline"><img alt="Home"></span>';
    force('halloween');
    off = startAutoSwap();
    expect([swapped('img'), swapped('span')]).toEqual([null, 'halloween:home']);
    expect(document.getElementById('span')!.getAttribute('data-festive-rel')).toBe('box');
  });

  // A rating of 3 out of 5 has to stay one, and so does a like.
  const STAR = 'M12 17.27 18.18 21l-1.64-7.03L22 9.24z';
  const RING = `${STAR}M12 15.4l-3.76 2.27 1-4.28z`;
  it.each([
    ['Lucide', '<svg class="lucide lucide-star" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"/>', undefined],
    ['Tabler', '<i class="ti ti-star"></i>', false],
    ['Tabler, filled', '<i class="ti ti-star-filled"></i>', true],
    ['Bootstrap', '<i class="bi bi-heart"></i>', false],
    ['Bootstrap, filled', '<i class="bi bi-heart-fill"></i>', true],
    ['Phosphor', '<i class="ph ph-star"></i>', false],
    ['Phosphor, filled', '<i class="ph-fill ph-star"></i>', true],
    ['Remix', '<i class="ri-star-line"></i>', false],
    ['Remix, filled', '<i class="ri-star-fill"></i>', true],
    ['Material Design Icons, filled', '<i class="mdi mdi-heart"></i>', true],
    ['Material Design Icons', '<i class="mdi mdi-heart-outline"></i>', false],
    ['Font Awesome, filled', '<i class="fa-solid fa-star"></i>', true],
    ['Font Awesome', '<i class="fa-regular fa-star"></i>', false],
    ['Font Awesome 5, filled', '<i class="fas fa-heart"></i>', true],
    ['Font Awesome 5', '<i class="far fa-heart"></i>', false],
    ['Font Awesome 4', '<i class="fa fa-star-o"></i>', false],
    ['Font Awesome on an outlined button', '<a class="btn btn-outline fas fa-heart"></a>', true],
    ['Material, filled', '<span class="material-icons">favorite</span>', true],
    ['Material', '<span class="material-icons">favorite_border</span>', false],
    ['Material Symbols', '<span class="material-symbols-outlined">star</span>', false],
    ['MUI, filled', `<svg class="MuiSvgIcon-root" viewBox="0 0 24 24" data-testid="StarIcon"><path d="${STAR}"/></svg>`, true],
    ['MUI', `<svg class="MuiSvgIcon-root" viewBox="0 0 24 24" data-testid="StarBorderIcon"><path d="${RING}"/></svg>`, false],
    ['react-icons, by hand', `<svg data-festive-icon="star" viewBox="0 0 24 24" fill="currentColor"><path d="${RING}"/></svg>`, false],
    ['react-icons with an invisible box, by hand', `<svg data-festive-icon="star" viewBox="0 0 24 24" fill="currentColor"><path fill="none" d="M0 0h24v24H0V0z"/><path d="${RING}"/></svg>`, false],
    ['a sprite, by hand', '<svg data-festive-icon="star-filled"><use href="#star"/></svg>', true],
    ['drawn in strokes, by hand', '<svg data-festive-icon="star-filled" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"/>', true],
  ])('draws a star or a heart filled where the app’s is: %s', (_, html, filled) => {
    document.body.innerHTML = html.replace(/^<\w+/, '$& id="a"');
    force('halloween');
    off = startAutoSwap();
    // undefined: it takes the fill from the app's own <svg>, `fill="none"` here.
    expect(layerIn('a')!.getAttribute('fill')).toBe(filled === undefined ? null : filled ? 'currentColor' : 'none');
    expect(swapped('a')).toMatch(filled ? /:filled$/ : /:(star|heart)$/);
  });

  it('follows a heart whose shape changes, as in Font Awesome’s React component', async () => {
    document.body.innerHTML = `<svg id="a" class="svg-inline--fa fa-heart" viewBox="0 0 512 512"><path fill="currentColor" d="${RING}"/></svg>`;
    force('halloween');
    off = startAutoSwap();
    const seen = [swapped('a')];
    for (const d of [STAR, RING]) {
      document.querySelector('#a > path')!.setAttribute('d', d);
      await tick();
      seen.push(swapped('a'));
    }
    expect(seen).toEqual(['halloween:heart', 'halloween:heart:filled', 'halloween:heart']);
  });

  it('follows a Material Symbol that is filled from outside, and keeps its own transition to itself', async () => {
    document.body.innerHTML = '<button><span id="a" class="material-symbols-outlined">favorite</span></button>';
    force('halloween');
    let fill = 0;
    const real = window.getComputedStyle.bind(window);
    vi.spyOn(window, 'getComputedStyle').mockImplementation((el, pseudo) => Object.create(real(el, pseudo), { fontVariationSettings: { value: `"FILL" ${fill}` } }));
    off = startAutoSwap();
    expect((layerIn('a') as SVGElement).style.transition).toContain('font-variation-settings');
    const heard = vi.fn();
    const button = document.querySelector('button')!;
    button.addEventListener('transitionend', heard);
    const end = (target: Element, propertyName = 'font-variation-settings') => target.dispatchEvent(Object.assign(new Event('transitionend', { bubbles: true }), { propertyName }));
    // A class on the button: at once. The drawing's own transition tells.
    fill = 1;
    end(layerIn('a')!, 'opacity');
    expect(swapped('a')).toBe('halloween:heart');
    end(layerIn('a')!);
    expect(swapped('a')).toBe('halloween:heart:filled');
    expect(heard).toHaveBeenCalledTimes(1); // The one about opacity isn't ours to stop.
    // Animated by the app: at the end of that.
    fill = 0;
    end(button);
    expect(swapped('a')).toBe('halloween:heart');
    expect(heard).toHaveBeenCalledTimes(2);
  });

  it('goes by the text where nothing is drawn yet, as in a closed menu', () => {
    document.body.innerHTML =
      '<ul style="display:none"><li><a id="label" class="fa fa-home"><span>Home</span></a></li>' +
      '<li><a id="reader" class="fa fa-home"><span style="position:absolute;width:1px;height:1px">Home</span></a></li><li><a id="gone" class="fa fa-home"><span style="display:none">Home</span></a></li></ul>';
    for (const el of document.querySelectorAll('ul *')) el.getClientRects = () => [] as unknown as DOMRectList;
    force('halloween');
    off = startAutoSwap();
    expect(['label', 'reader', 'gone'].map(swapped)).toEqual([null, 'halloween:home', 'halloween:home']);
  });

  it('leaves an Astro island alone until it has started', async () => {
    document.body.innerHTML = `<astro-island ssr client="visible">${LUCIDE}</astro-island><i id="b" class="bi bi-bell"></i>`;
    force('halloween');
    off = startAutoSwap();
    await tick();
    expect([swapped('a'), swapped('b')]).toEqual([null, 'halloween:bell']);
    document.querySelector('astro-island')!.removeAttribute('ssr');
    await tick();
    expect(swapped('a')).toBe('halloween:home');
  });

  it('follows data-festive-skip when it is put on or taken off', async () => {
    document.body.innerHTML = `<div data-festive-skip>${LUCIDE}</div>`;
    force('halloween');
    off = startAutoSwap();
    const part = document.querySelector('div')!;
    expect(swapped('a')).toBeNull();
    part.removeAttribute('data-festive-skip');
    await tick();
    expect(swapped('a')).toBe('halloween:home');
    part.setAttribute('data-festive-skip', 'true');
    await tick();
    expect([swapped('a'), layerIn('a')]).toEqual([null, null]);
    part.setAttribute('data-festive-skip', 'false'); // How React writes data-festive-skip={false}.
    await tick();
    expect(swapped('a')).toBe('halloween:home');
  });

  it('never assigns markup, which a page with Trusted Types would refuse', () => {
    document.body.innerHTML = LUCIDE + '<i id="b" class="bi bi-bell"></i>';
    const blocked = vi.spyOn(Element.prototype, 'innerHTML', 'set').mockImplementation(() => {
      throw new TypeError("This document requires 'TrustedHTML' assignment.");
    });
    force('halloween');
    off = startAutoSwap();
    expect([swapped('a'), swapped('b')]).toEqual(['halloween:home', 'halloween:bell']);
    blocked.mockRestore();
  });

  it('lets a later start on the same root take over, so an app can set options after a script tag', async () => {
    document.body.innerHTML = LUCIDE;
    force('halloween');
    const first = startAutoSwap();
    off = startAutoSwap({ mono: true });
    await tick();
    expect(swapped('a')).toBe('halloween:home:mono');
    first(); // It was replaced, so stopping it changes nothing.
    expect(swapped('a')).toBe('halloween:home:mono');
    expect(document.querySelectorAll('[data-festive-layer]')).toHaveLength(1);
    off();
    expect(document.querySelector('[data-festive-layer]')).toBeNull();
  });

  it('gives a part of the page to an auto-swap of its own, and takes it back afterwards', async () => {
    document.body.innerHTML = `${LUCIDE}<main><i id="b" class="bi bi-bell"></i></main>`;
    force('halloween');
    off = startAutoSwap();
    const inner = startAutoSwap({ root: document.querySelector('main')!, mono: true });
    await tick();
    expect([swapped('a'), swapped('b')]).toEqual(['halloween:home', 'halloween:bell:mono']);
    inner();
    await tick();
    expect([swapped('a'), swapped('b')]).toEqual(['halloween:home', 'halloween:bell']);
  });

  it('gets along with a second copy of the package, instead of undoing its work for ever', async () => {
    document.body.innerHTML = LUCIDE;
    force('halloween');
    off = startAutoSwap();
    vi.resetModules();
    const copy = await import('../src/index.js');
    expect(copy.configure).not.toBe(configure);
    copy.configure({ force: 'diwali', allowUrlOverride: false });
    let changes = 0;
    let stopCopy = () => {};
    const count = new MutationObserver((records) => {
      changes += records.length;
      if (changes > 50) [off, stopCopy].forEach((end) => end()); // Or this test would never end either.
    });
    count.observe(document.body, { subtree: true, childList: true });
    stopCopy = copy.startAutoSwap();
    for (let i = 0; i < 10; i++) await tick();
    count.disconnect();
    expect(changes).toBeLessThan(5);
    expect(swapped('a')).toBe('diwali:home');
    stopCopy();
    copy.stop();
  });

  it('skips opted-out regions and the library’s own elements', () => {
    document.body.innerHTML = '<div data-festive-skip><svg class="lucide lucide-house"></svg></div><festive-swap><svg class="lucide lucide-bell"></svg></festive-swap>';
    force('halloween');
    off = startAutoSwap();
    expect(document.querySelector('[data-festive-on]')).toBeNull();
  });

  // Whatever an app does to its page, in whatever order: it has to end up the way a fresh start would draw it, and stopping
  // has to leave no trace. The edits are random but the same every time; a failure names the ones that led to it.
  it.each([1, 2, 3, 4])('survives a page that keeps changing (%i)', async (seed) => {
    let state = seed;
    const random = (n: number) => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return Math.floor((state / 2 ** 32) * n);
    };
    const pick = <T>(list: T[]): T => list[random(list.length)]!;
    const NAMES = ['house', 'bell', 'star', 'heart', 'zebra'];
    const PATHS = ['M12 21 2 9z', 'M12 21 2 9zM12 18 5 9z'];
    const ICONS = [
      (n: string) => `<svg class="lucide lucide-${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 1"></path></svg>`,
      (n: string) => `<svg class="svg-inline--fa fa-${n}" viewBox="0 0 512 512"><path fill="currentColor" d="${pick(PATHS)}"></path></svg>`,
      (n: string) => `<svg data-festive-icon="${n}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1"><path d="M1 1"></path></svg>`,
      (n: string) => `<i class="bi bi-${n}"></i>`,
      (n: string) => `<span class="material-icons">${n}</span>`,
    ];
    document.body.innerHTML = '<main><div></div><div></div></main>';
    const main = document.querySelector('main')!;
    const boxes = () => [main, ...main.querySelectorAll('div')] as Element[];
    const icons = () => [...main.querySelectorAll('svg:not([data-festive-layer]),i,span')];
    const away: Element[] = [];
    const nested: { root: Element; end: () => void }[] = [];
    const take = (el?: Element) => el && (el.remove(), away.push(el));
    const edits: Record<string, () => unknown> = {
      add: () => pick(boxes()).insertAdjacentHTML('beforeend', pick(ICONS)(pick(NAMES))),
      take: () => take(pick(icons())),
      takeBox: () => take(pick(boxes().slice(1))),
      giveBack: () => away.length && pick(boxes()).append(away.splice(random(away.length), 1)[0]!),
      move: () => {
        const icon = pick(icons());
        if (icon) pick(boxes()).prepend(icon);
      },
      copy: () => {
        const icon = pick(icons());
        if (icon) pick(boxes()).append(icon.cloneNode(true));
      },
      rename: () => pick(icons())?.setAttribute('class', `bi bi-${pick(NAMES)}`),
      mark: () => pick(icons())?.setAttribute('data-festive-icon', pick(NAMES) + pick(['', '-filled'])),
      retype: () => {
        const icon = pick([...main.querySelectorAll('span')]);
        if (icon) icon.textContent = pick(NAMES);
      },
      redraw: () => pick([...main.querySelectorAll('svg:not([data-festive-layer]) > path')])?.setAttribute('d', pick(PATHS)),
      stroke: () => pick([...main.querySelectorAll('svg:not([data-festive-layer])')])?.setAttribute(pick(['stroke', 'stroke-width', 'fill']), pick(['1', '3', 'red', 'none'])),
      skip: () => pick([...boxes().slice(1), ...icons()])?.setAttribute('data-festive-skip', pick(['', 'false'])),
      box: () => pick(boxes()).append(document.createElement('div')),
      theme: () => force(pick(['halloween', 'diwali', 'christmas', null])),
      nest: () => {
        const box = pick(boxes().slice(1));
        if (box) nested.push({ root: box, end: startAutoSwap({ root: box, mono: !!random(2) }) });
      },
      unnest: () => nested.pop()?.end(),
      wait: tick,
    };
    // Attributes in order, since it doesn't matter which one was set first.
    const read = (node: Node): string => {
      if (node.nodeType !== 1) return node.nodeValue ?? '';
      const el = node as Element;
      return `<${[el.localName, ...[...el.attributes].map((a) => `${a.name}="${a.value}"`).sort()].join(' ')}>${[...el.childNodes].map(read).join('')}</>`;
    };
    const plain = () => {
      const copy = main.cloneNode(true) as Element;
      copy.querySelectorAll('[data-festive-layer]').forEach((layer) => layer.remove());
      copy.querySelectorAll('*').forEach((el) => ['data-festive-on', 'data-festive-rel'].forEach((name) => el.removeAttribute(name)));
      return read(copy);
    };
    force('halloween');
    for (let round = 0; round < 25; round++) {
      off = startAutoSwap();
      const done: string[] = [];
      for (let i = 0; i < 12; i++) {
        done.push(pick(Object.keys(edits)));
        await edits[done[i]!]!();
      }
      await tick();
      const [now, bare] = [read(main), plain()];
      const ours = away.filter((el) => !nested.some(({ root }) => el.contains(root) || root.contains(el))); // Those have an auto-swap of their own.
      expect(ours.every((el) => !/data-festive-(?:on|layer)/.test(el.outerHTML)), `left dressed up, after ${done}`).toBe(true);
      off = startAutoSwap();
      expect(now, `after ${done}`).toBe(read(main));
      off();
      nested.splice(0).forEach(({ end }) => end());
      expect(read(main), `after ${done} and stop()`).toBe(bare);
    }
  });
});
