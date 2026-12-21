# Security

## Reporting a vulnerability

Please report it privately, through GitHub's private vulnerability reporting:
[open a report](https://github.com/cereble/crumza/security/advisories/new) (the repository's Security tab, then
"Report a vulnerability"). Do not open a public issue or pull request for it.

Say what is affected, how to reproduce it, and what an attacker gains. We reply in the report, work on the fix there
with you, and credit you in the advisory unless you would rather we did not.

Fixes go into the newest release only. Crumza is in beta, so update to the latest version before you report.

## In scope

- The `crumza` CLI on npm: reading registries and `crumza.json`, writing files into a project, `.env` handling, the
  `mcp` server and `crumza build`.
- The source it copies into projects: components, behaviours and libraries, for example markup or script injection
  through text a component puts on the page.
- How Crumza is built and released: the workflows in `.github/` and the npm package's provenance.
- crumza.com.

Out of scope: code you changed after `crumza add` copied it, registries other than the built-in one (report those to
their owners), and denial of service by a registry you chose to add.

## Third-party registries

A registry you add under a namespace in `crumza.json` ships source code into your project, so adding from it trusts its
owner as installing their npm package would; Crumza checks only that the files land inside your project folder. Its
address must be `https` (plain `http` only on localhost), and redirects to another origin are refused. `${VAR}` fills
only that registry's own header and query values, and only from variables whose names start with `CRUMZA_`, in your
shell, the project's `.env.local` or its `.env`: any other name, and the CLI's own `CRUMZA_REGISTRY_DIR` and
`CRUMZA_DEBUG`, is never sent, so a `crumza.json` from someone else cannot send your app's secrets. Keep a registry's
key in the project's `.env.local`, not in your shell profile, so only that project's config can use it.

Text a registry sends is data. `view` and the MCP server print it between two markers that carry a nonce made for that
call, and `view --json` marks every item with its `source` and whether it is from a third party.

## What Crumza cannot protect

- Do not run Crumza while a program you do not trust can change the project folder. Crumza checks every folder and
  file before it uses them, but a program that swaps a folder for a link in the moment between the check and the write
  can still leave an empty file elsewhere.
- Every `CRUMZA_*` variable in your shell, or in the project's `.env` and `.env.local`, can be sent to any registry the
  project's `crumza.json` names. Read `registries` in a cloned repo before you `view` or `add` from it, keep each
  registry key in that project's `.env.local`, and never export registry keys in your shell profile.
- `crumza build` runs the TypeScript compiler installed in the project, from its `node_modules`: the same trust as
  `npm run build`. Build only a project whose dependencies you trust.
- Crumza checks the way to the project folder only where it can see it: in `--cwd` as you typed it, or in the shell's
  `$PWD`. A program that starts Crumza without them, or a shell after `cd -P`, gives it only the real folder, and a
  link a downloaded or cloned project brought along is then followed unseen. Run Crumza from a shell inside the
  project's real folder.
