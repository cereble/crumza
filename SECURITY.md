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
address must be `https` (plain `http` only on localhost), redirects to another origin are refused, and keys from your
environment (`${VAR}`) are sent only in that registry's own headers and query parameters.
