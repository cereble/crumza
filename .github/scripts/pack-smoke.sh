#!/usr/bin/env bash
# Packs the crumza CLI exactly as npm publishes it, then runs the tarball in a new plain HTML project outside the
# workspace: init, add button, view button, update. The package's prepack rebuilds the kit and the registry first, so
# this is also what `npm publish` ships. In a workflow step, the tarball's path becomes the step output `tarball`.
set -euo pipefail

work="$(mktemp -d)"
# Outside a workflow nothing needs the tarball afterwards, so the folder goes when the script ends.
if [ -z "${GITHUB_OUTPUT:-}" ]; then trap 'rm -rf "$work"' EXIT; fi
(cd packages/crumza && npm pack --pack-destination "$work" >/dev/null)
tarball="$(ls "$work"/crumza-*.tgz)"

listing="$(tar -tzf "$tarball")"
for file in package/LICENSE package/THIRD_PARTY_NOTICES.md package/README.md package/package.json package/dist/cli.js \
  package/registry/index.json; do
  grep -qx "$file" <<<"$listing" || { echo "::error::$file is missing from the package"; exit 1; }
done
if grep -q -E '^package/(src|tests|scripts)/' <<<"$listing"; then
  echo "::error::the package ships source or tests"
  exit 1
fi

app="$work/app"
mkdir "$app"
cd "$app"
printf '<!doctype html>\n<title>Smoke test</title>\n' >index.html
npm init -y >/dev/null
npm install --no-audit --no-fund "$tarball" >/dev/null

npx --no -- crumza --version
npx --no -- crumza init --yes --framework html
npx --no -- crumza add button --yes
for file in crumza.json crumza/crumza.css crumza/enhance.js crumza/components/button.css crumza/components/button.js; do
  test -f "$file" || { echo "::error::init and add did not write $file"; exit 1; }
done
npx --no -- crumza view button >view.txt
grep -qx '# Button' view.txt || { echo "::error::view button did not print the button's docs"; exit 1; }
# What the CLI just wrote is on its record, so an update finds every file up to date.
npx --no -- crumza update --json | grep -q '"updated": \[\]' || { echo "::error::update found something to change"; exit 1; }
# A drawing under another project's licence takes its notice along, in the JavaScript twin too.
npx --no -- crumza add icon-github --yes
grep -q 'ISC License' crumza/icons/github.js || { echo "::error::the GitHub icon lost its licence notice"; exit 1; }

echo "Packed and checked: $tarball"
if [ -n "${GITHUB_OUTPUT:-}" ]; then echo "tarball=$tarball" >>"$GITHUB_OUTPUT"; fi
