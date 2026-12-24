import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BASE_ICON_NAMES, FESTIVALS, REGIONS, THEMES } from '../src/index.js';

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const readme = read('README.md');
const skill = read('skills/add-festicon/SKILL.md');
const sets = Object.keys(THEMES).length;

describe('the documents say what the library does', () => {
  it('gives the right numbers in the README', () => {
    expect(readme).toContain(`There are ${sets} festive sets`);
    expect(readme).toContain(`${sets * BASE_ICON_NAMES.length} in all`);
    expect(readme).toContain(`${FESTIVALS.length} festivals, `);
    expect(readme).toContain(`in ${Object.keys(REGIONS).length} countries`);
  });

  it('lists every icon and every set', () => {
    for (const name of BASE_ICON_NAMES) {
      expect(readme, name).toContain(`\`${name}\``);
      expect(skill, name).toContain(`\`${name}\``);
    }
    for (const theme of Object.values(THEMES)) expect(readme, theme.id).toContain(theme.name);
  });

  it('lists every festival id in the skill', () => {
    for (const { id } of FESTIVALS) expect(skill, id).toContain(`\`${id}\``);
  });

  it('has one version number', () => {
    const { version } = JSON.parse(read('package.json'));
    expect(JSON.parse(read('package-lock.json')).packages[''].version).toBe(version);
    expect(JSON.parse(read('.claude-plugin/plugin.json')).version).toBe(version);
    expect(read('CHANGELOG.md')).toContain(`## ${version}\n`);
  });
});
