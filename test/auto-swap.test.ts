// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import { configure, detectIconName, startAutoSwap, stop } from '../src/index.js';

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

  it('reads Material ligatures and MUI test ids', () => {
    expect(detectIconName(el('material-icons', {}, 'arrow_forward'))).toBe('arrow');
    expect(detectIconName(el('material-symbols-outlined', {}, 'location_on'))).toBe('location');
    expect(detectIconName(el('MuiSvgIcon-root', { 'data-testid': 'LockOutlinedIcon' }))).toBe('lock');
    expect(detectIconName(el('MuiSvgIcon-root', { 'data-testid': 'AccessTimeIcon' }))).toBe('clock');
    expect(detectIconName(el('material-icons', {}, 'shopping_cart'))).toBe('cart');
    expect(detectIconName(el('material-symbols-outlined', {}, ' notifications '))).toBe('bell');
    expect(detectIconName(el('MuiSvgIcon-root', { 'data-testid': 'FavoriteBorderIcon' }))).toBe('heart');
    expect(detectIconName(el('MuiSvgIcon-root', { 'data-testid': 'ShoppingCartOutlinedIcon' }))).toBe('cart');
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
    off();
    stop();
    document.body.innerHTML = '';
  });
  const force = (theme: 'halloween' | 'diwali' | null) => configure({ force: theme, allowUrlOverride: false });
  const LUCIDE = '<svg id="a" class="lucide lucide-house" viewBox="0 0 24 24" stroke-width="1.5"><path id="own" d="M1 1"/></svg>';

  it('adds the festive drawing to an <svg> icon and keeps the original in place', () => {
    document.body.innerHTML = LUCIDE;
    force('halloween');
    off = startAutoSwap();
    const svg = document.getElementById('a')!;
    expect(svg.getAttribute('data-festive-on')).toBe('halloween:home');
    const layer = svg.querySelector('[data-festive-layer]')!;
    expect(layer.localName).toBe('g');
    expect(layer.getAttribute('stroke-width')).toBe('1.5');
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

  it('overlays an <svg> on icon fonts and carries the label across', () => {
    document.body.innerHTML = '<i id="a" class="bi bi-bell" aria-label="Alerts"></i><span id="b" class="material-icons">delete</span>';
    force('halloween');
    off = startAutoSwap();
    const layer = document.querySelector('#a > [data-festive-layer]')!;
    expect(layer.localName).toBe('svg');
    expect(layer.getAttribute('aria-label')).toBe('Alerts');
    expect(document.getElementById('b')!.getAttribute('data-festive-on')).toBe('halloween:trash');
    expect(document.getElementById('b')!.textContent).toBe('delete');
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

  it('skips opted-out regions and the library’s own elements', () => {
    document.body.innerHTML = '<div data-festive-skip><svg class="lucide lucide-house"></svg></div><festive-swap><svg class="lucide lucide-bell"></svg></festive-swap>';
    force('halloween');
    off = startAutoSwap();
    expect(document.querySelector('[data-festive-on]')).toBeNull();
  });
});
