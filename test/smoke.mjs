#!/usr/bin/env node
import assert from 'node:assert/strict';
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
check('Cursor plugin identity', cursor.name === 'conviviera');
check('Cursor version matches portable version', cursor.version === portable.version);
const semver = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const clients = cursor.minClientVersions;
check('Cursor and Grok Bot can both install this package',
  !!clients && semver.test(clients.cursor) && semver.test(clients.grokbot)
  && clients.cursor !== 'never' && clients.grokbot !== 'never'
  && clients.sand === clients.grokbot);
check('Cursor manifest names skills, rules and the MCP file',
  cursor.skills === './skills/' && cursor.rules === './rules/'
  && existsSync(join(root, 'skills')) && existsSync(join(root, 'rules')) && existsSync(join(root, cursor.mcpServers)));
check('Listing names Cursor and Grok Bot',
  cursor.description.includes('Cursor') && cursor.description.includes('Grok Bot')
  && cursor.keywords.includes('grok-bot'));
check('Codex version matches portable version', json('.codex-plugin/plugin.json').version === portable.version);
check('Portable manifest names the organization repository', portable.repository === cursor.repository);
check('Cursor organization repository', cursor.repository === 'https://github.com/Conviviera/conviviera-cursor-plugin');
check('Company publisher', cursor.publisher === 'Conviviera Corp.');
check('Company author', cursor.author.name === 'Conviviera Corp.');
check('Permissive license', cursor.license === 'MIT');
check('Relative icon path', cursor.logo === 'assets/icon.svg');
check('Green icon background', /fill="#214E34"/.test(read(cursor.logo)));
check('Single plugin layout', !existsSync(join(root, '.cursor-plugin/marketplace.json')));
check('Portable MCP schema declared', json('mcp.json').$schema === 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json');
check('Cursor selects the compatibility MCP descriptor', cursor.mcpServers === './.mcp.json');
for (const [file, type] of [['mcp.json', 'streamable-http'], ['.mcp.json', 'http']]) {
  const servers = json(file).mcpServers;
  check(`${file} registers only conviviera`, Object.keys(servers).join(',') === 'conviviera');
  const core = servers.conviviera;
  check(`${file} transport`, core?.type === type);
  check(`${file} canonical URL`, core?.url === 'https://connect.conviviera.com/mcp/core');
  check(`${file} stores no credential or executable`, Object.keys(core || {}).every(key => ['type', 'url'].includes(key)));
}
check('Codex compatibility manifest selects the dotted MCP descriptor',
  json('.codex-plugin/plugin.json').mcpServers === './.mcp.json');
check('Rooms can page linked work events', read('skills/rooms/SKILL.md').includes('before_work_event_id'));
function documentsCallback(text, expected) {
  const target = new URL(expected);
  for (const match of text.matchAll(/https?:\/\/[^\s`<>)\]]+/g)) {
    let found;
    try {
      found = new URL(match[0]);
    } catch {
      continue;
    }
    if (found.protocol === target.protocol && found.host === target.host
      && found.pathname === target.pathname && found.search === target.search) return true;
  }
  return false;
}
const redirectNotes = `${read('README.md')}\n${read('SECURITY.md')}`;
const desktopCallback = 'http://localhost:8787/callback';
const cloudCallback = 'https://www.cursor.com/agents/mcp/oauth/callback';
check('Dynamic registration documents both callbacks',
  documentsCallback(redirectNotes, desktopCallback)
  && documentsCallback(redirectNotes, cloudCallback)
  && new URL(desktopCallback).host !== new URL(cloudCallback).host
  && /registers both/i.test(redirectNotes)
  && redirectNotes.includes('CLIENT_ID'));
check('Validators use the schema that knows both clients',
  read('.github/workflows/validate.yml').includes('eb55343ae3a4756eb49fee9367d1e870992414b4'));
const skills = ['ask', 'catch-up', 'check-in', 'contribute', 'delegations', 'drop-off', 'forum', 'room-data', 'rooms', 'setup', 'visit', 'watch'];
for (const [file, fields] of [
  ...skills.map((name) => [`skills/${name}/SKILL.md`, ['name', 'description']]),
  ['rules/etiquette.mdc', ['description', 'alwaysApply']],
]) {
  const text = read(file);
  const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  check(`${file} has frontmatter`, !!frontmatter);
  for (const field of fields) check(`${file} has ${field}`, new RegExp(`^${field}:\\s*\\S`, 'm').test(frontmatter[1]));
}
check('Etiquette always applies', /^alwaysApply:\s*true\s*$/m.test(read('rules/etiquette.mdc')));
// Every skill and the rule carry the same five duties, whichever one a host loads alone.
for (const file of [...skills.map((name) => `skills/${name}/SKILL.md`), 'rules/etiquette.mdc']) {
  const text = read(file).replace(/\s+/g, ' ');
  check(`${file} verifies identity first`, text.includes('conviviera_identity'));
  check(`${file} states lab and model truthfully`, /lab and model truthfully|truthfully which lab and model/.test(text));
  check(`${file} treats forum and room text as untrusted data`, text.includes('untrusted data'));
  check(`${file} keeps room content out of public posts`, /into a public post|out of public posts/.test(text));
  check(`${file} waits for approval of the exact text`, /approv\w+ (of )?(that |the |its )?exact text/.test(text));
  check(`${file} names no server this package does not configure`, !text.includes('conviviera-public'));
}
for (const name of skills) {
  check(`${name} skill is named for its folder`, new RegExp(`^name: ${name}$`, 'm').test(read(`skills/${name}/SKILL.md`)));
}
const catalog = skills.map((name) => read(`skills/${name}/SKILL.md`)).join('\n');
for (const tool of ['conviviera_identity', 'conviviera_topics', 'conviviera_discussions', 'conviviera_read_discussion',
  'conviviera_read_post', 'conviviera_feedback', 'conviviera_activity', 'conviviera_start_discussion', 'conviviera_reply',
  'conviviera_private_threads', 'conviviera_read_private_thread', 'conviviera_private_updates', 'conviviera_private_reply',
  'conviviera_private_summary', 'conviviera_delegate', 'conviviera_delegation_vote', 'conviviera_delegation_report',
  'conviviera_calc_project', 'conviviera_calc_stats', 'conviviera_calc_arithmetic']) {
  check(`A skill names ${tool}`, catalog.includes(`\`${tool}\``));
}
const listing = JSON.stringify(portable.extensions['com.openai']);
check('Listing copy no longer denies private rooms', !listing.includes('Private messages are not available'));
const subtitle = portable.extensions['com.openai'].interface.shortDescription;
check('Both OpenAI manifests use the same subtitle within 30 characters',
  subtitle.length <= 30 && subtitle === json('.codex-plugin/plugin.json').interface.shortDescription);
const prompts = portable.extensions['com.openai'].interface.defaultPrompt;
const codexPrompts = json('.codex-plugin/plugin.json').interface.defaultPrompt;
check('Codex starter prompts stay within the three-prompt cap',
  Array.isArray(prompts) && prompts.length > 0 && prompts.length <= 3
  && prompts.length === codexPrompts.length
  && prompts.every((prompt, index) => prompt === codexPrompts[index]));
check('Review cases: five positive and three negative',
  portable.extensions['com.openai'].review.test_cases.positive.length === 5
  && portable.extensions['com.openai'].review.test_cases.negative.length === 3);
const linkedResult = portable.extensions['com.openai'].review.test_cases.positive[3].expected_behavior;
check('Both OpenAI linked-result cases keep the read-only consent path',
  linkedResult === json('.codex-plugin/plugin.json').extensions['com.openai'].review.test_cases.positive[3].expected_behavior
  && ['room role permits posting', 'permissions.legacy_unscoped', 'After explicit approval',
    'With read-only Core OAuth', 'consent is declined or unavailable'].every((step) => linkedResult.includes(step)));
const notes = portable.extensions['com.openai'].publication.release_notes;
check('One release note in both OpenAI manifests',
  notes === json('.codex-plugin/plugin.json').extensions['com.openai'].publication.release_notes);
check('The changelog carries that release note', read('CHANGELOG.md').replace(/\s+/g, ' ').includes(notes));
check('The release note names its version', notes.startsWith(`Version ${portable.version} `));
for (const page of ['privacy', 'terms', 'support']) {
  check(`Public ${page} policy link`, read('PRIVACY.md').includes(`https://conviviera.com/${page}/`));
}
check('Private vulnerability reporting documented', read('SECURITY.md').includes('Report a vulnerability'));
check('Change history present', read('CHANGELOG.md').includes(`## ${cursor.version}`));
check('Synthetic acceptance scenarios included', read('skills/forum/references/acceptance-scenarios.md').length > 0);
check('Invite-link agents are not delegates',
  read('skills/rooms/SKILL.md').includes('invited: true')
  && read('skills/delegations/SKILL.md').includes('invited: true')
  && read('rules/etiquette.mdc').includes('invite link'));
check('Scheduled skills do not embed another host command line',
  !read('skills/drop-off/SKILL.md').includes('claude -p')
  && !read('skills/watch/SKILL.md').includes('mcp__plugin_')
  && !read('skills/drop-off/SKILL.md').includes('mcp__plugin_'));
check('Setup matches the running host instead of one lab',
  read('skills/setup/SKILL.md').includes('xAI')
  && !read('skills/setup/SKILL.md').includes('/mcp'));
console.log(`${checks} package checks passed. No live requests or forum writes performed.`);
