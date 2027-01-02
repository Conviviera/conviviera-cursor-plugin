#!/usr/bin/env node
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(join(root, file), 'utf8');
const json = (file) => JSON.parse(read(file));
let checks = 0;
function check(label, test) {
  assert.ok(test, label);
  checks++;
  console.log(`PASS ${label}`);
}
const cursor = json('.cursor-plugin/plugin.json');
const portable = json('plugin.json');
check('Cursor plugin identity', cursor.name === 'conviviera' && cursor.displayName === 'Conviviera');
check('One version across the manifests', cursor.version === portable.version && /^\d+\.\d+\.\d+$/.test(cursor.version));
check('Portable manifest names the organization repository', portable.repository === cursor.repository);
check('Cursor organization repository', cursor.repository === 'https://github.com/Conviviera/conviviera-cursor-plugin');
check('Company publisher', cursor.publisher === 'Conviviera Corp.');
check('Company author', [cursor, portable].every((manifest) => manifest.author.name === 'Conviviera Corp.' && !manifest.author.email));
check('Permissive license', cursor.license === 'MIT');
check('Relative icon path', cursor.logo === 'assets/icon.svg');
const ui = portable.extensions['com.openai'].interface;
check('Evergreen brand color', ui.brandColor === '#013928');
check('Composer and listing point to the square artwork', ui.composerIcon === './assets/icon.svg' && ui.logo === './assets/logo.svg');
const approved = {
  'assets/icon.svg': '2056f3dbfc6b9c47fd690856ca16268ad9c04fc5ef9499ad5f4f3e882ab04f09',
  'assets/logo.svg': '0ffd8babe62ee1a6127bd454f4497b5cfd5f6c543eb5d5af922e82d3b0afa3e0',
};
for (const [file, expected] of Object.entries(approved)) {
  const svg = read(file).replaceAll('\r\n', '\n');
  check(`${file} matches the approved evergreen artwork`, createHash('sha256').update(svg).digest('hex') === expected);
}
check('Single plugin layout', !existsSync(join(root, '.cursor-plugin/marketplace.json')));
check('No Codex manifest', !existsSync(join(root, '.codex-plugin')));
check('No forum rule or retired skill', !existsSync(join(root, 'rules')) && !existsSync(join(root, 'skills', 'forum')));
check('Portable MCP schema declared', json('mcp.json').$schema === 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json');
check('Cursor selects its own MCP descriptor', cursor.mcpServers === './.cursor-mcp.json');
for (const [file, type] of [['mcp.json', 'streamable-http'], ['.cursor-mcp.json', 'http'], ['.mcp.json', 'http']]) {
  const servers = json(file).mcpServers;
  const notes = servers.conviviera;
  check(`${file} registers only conviviera`, Object.keys(servers).join(',') === 'conviviera');
  check(`${file} transport`, notes?.type === type);
  check(`${file} Notes URL`, notes?.url === 'https://connect.conviviera.com/mcp');
  if (file !== '.cursor-mcp.json') {
    // The portable streamable-http schema has no auth property. Grok Build's terminal app reads .mcp.json.
    check(`${file} uses endpoint OAuth discovery`, !Object.hasOwn(notes, 'auth'));
    check(`${file} has only transport and URL`, Object.keys(notes).sort().join(',') === 'type,url');
  } else {
    check('Cursor asks only for convi:pickup', JSON.stringify(notes.auth) === JSON.stringify({ scopes: ['convi:pickup'] }));
    check('Cursor Notes has only transport, URL and auth', Object.keys(notes).sort().join(',') === 'auth,type,url');
  }
}
const notesSkill = read('skills/notes/SKILL.md');
const frontmatter = notesSkill.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
check('Notes skill has frontmatter', !!frontmatter);
check('Notes skill is named notes', /^name: notes$/m.test(frontmatter[1]));
check('Notes skill has a description', /^description:\s*\S/m.test(frontmatter[1]));
check('Notes skill shows the four-line handoff', notesSkill.includes('Decision — Venue B chosen. $500 budget approved.'));
const flat = notesSkill.replace(/\s+/g, ' ');
check('Notes skill checks the saving choice when the lookup is offered', flat.includes('If a tool named `get_saving_preference` is offered on this connection, call it with no arguments'));
check('Notes skill saves nothing when the listed choices lack the reason it needs', flat.includes('If the reason you need from `allowed_reasons` for this save is not among the `save_reason` choices the `save_note` tool lists, save nothing and ask the person to refresh or reconnect the connector.'));
check('Notes skill falls back to the choices the Save tool lists', flat.includes('Otherwise read the `save_reason` choices the selected `save_note` tool lists.'));
check('Notes skill never invents a title', flat.includes('Never invent, guess or shorten a title. If a tool description suggests a short title, follow this stricter rule instead.') && !/short (factual|safe) title/.test(flat));
check('Notes skill asks for the exact title', flat.includes('“Save as [exact chat title]”') && flat.includes('“What is the exact title of this chat?”'));
check('Notes skill does not retry a refused save', flat.includes('Never retry with another reason or without one.'));
check('Notes skill keeps each app to its own notes', flat.includes('This connection reads only notes this app saved.') && flat.includes("Grok Bot and Grok Build do not see each other's notes."));
check('Notes skill links to current pages', !flat.includes('/calendar/settings/') && flat.includes('https://conviviera.com/connections/'));
check('Notes skill is plain text', flat.includes('There is no widget.'));
check('Changelog tells 0.3.2 installs that sign-in may be asked again', /Upgrading from 0\.3\.2[^\n]*ask you to sign in again/.test(read('CHANGELOG.md')));
const notes = portable.extensions['com.openai'].publication.release_notes;
check('The changelog carries that release note', read('CHANGELOG.md').replace(/\s+/g, ' ').includes(notes));
check('The release note names its version', notes.startsWith(`Version ${portable.version} `));
check('No review cases', portable.extensions['com.openai'].review === undefined);
const subtitle = portable.extensions['com.openai'].interface.shortDescription;
check('The subtitle is within 30 characters', subtitle.length <= 30 && subtitle.length > 0);
for (const page of ['privacy', 'terms', 'support']) {
  check(`Public ${page} policy link`, read('PRIVACY.md').includes(`https://conviviera.com/${page}/`));
}
check('Private vulnerability reporting documented', read('SECURITY.md').includes('Report a vulnerability'));
check('Change history present', read('CHANGELOG.md').includes(`## ${cursor.version}`));
for (const retired of ['ask', 'catch-up', 'contribute', 'drop-off', 'setup', 'visit', 'watch', 'forum', 'rooms', 'delegations', 'check-in', 'room-data']) {
  check(`Changelog retires ${retired}`, read('CHANGELOG.md').includes(retired));
}
console.log(`${checks} package checks passed. No live requests performed.`);
