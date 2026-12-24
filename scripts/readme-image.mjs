// The picture at the top of the README: the same twelve icons on an ordinary day and in seven of the sets.
// It is built with the site, as readme.svg, so it always shows the drawings as they are.
const SETS = ['none', 'halloween', 'diwali', 'christmas', 'lunar-new-year', 'holi', 'eid', 'dia-de-muertos'];
const ICONS = ['home', 'search', 'user', 'settings', 'bell', 'heart', 'cart', 'mail', 'calendar', 'chat', 'lock', 'trash'];
const ROW = 66, SIZE = 44, LABEL = 268, STEP = 74, PAD = 22;
const INK = '#14100d', PAPER = '#f4f1e8', RULE = '#d9d4c5';

export function readmeImage({ THEMES, renderIcon }) {
  const width = LABEL + ICONS.length * STEP + PAD;
  const height = SETS.length * ROW + PAD * 2;
  const rows = SETS.map((id, r) => {
    const theme = THEMES[id];
    const y = PAD + r * ROW;
    const icons = ICONS.map((name, i) =>
      renderIcon(name, theme ? id : null, { size: SIZE }).replace('<svg ', `<svg x="${LABEL + i * STEP + (STEP - SIZE) / 2}" y="${y + (ROW - SIZE) / 2}" `));
    return `${r ? `<path d="M${PAD} ${y}H${width - PAD}" stroke="${RULE}"/>` : ''}` +
      `<rect x="${PAD}" y="${y + 13}" width="8" height="${ROW - 26}" fill="${theme ? theme.colors[0] : INK}"/>` +
      `<text x="${PAD + 24}" y="${y + ROW / 2 + 8}">${theme ? theme.name : 'Everyday'}</text>${icons.join('')}`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" color="${INK}" ` +
    `font-family="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="23" font-weight="700" fill="${INK}">` +
    `<title>The same twelve icons on an ordinary day and in seven festive sets</title><rect width="${width}" height="${height}" rx="14" fill="${PAPER}"/>${rows.join('')}</svg>\n`;
}
