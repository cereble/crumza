import { readFileSync } from 'node:fs';

// Prints the CHANGELOG.md section for one version, the text under its `## <version>` heading, for the GitHub release.
// Fails when there is none, so a release never goes out without its notes.
const version = process.argv[2];
if (!version) throw new Error('Usage: node release-notes.ts <version>');

const lines = readFileSync(new URL('../../CHANGELOG.md', import.meta.url), 'utf8').split('\n');
const start = lines.indexOf(`## ${version}`);
if (start === -1) {
  console.error(`CHANGELOG.md has no "## ${version}" section. Add one before tagging.`);
  process.exit(1);
}
const end = lines.findIndex((line, index) => index > start && line.startsWith('## '));
const notes = lines
  .slice(start + 1, end === -1 ? undefined : end)
  .join('\n')
  .trim();
if (!notes) {
  console.error(`The "## ${version}" section of CHANGELOG.md is empty.`);
  process.exit(1);
}
console.log(notes);
