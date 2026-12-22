# Releasing Crumza

Releases are published by `.github/workflows/release.yml` when a version tag is pushed, never from a laptop. npm
receives the package through trusted publishing, so no npm token exists, and every version carries provenance that
ties it to the commit and the workflow run that built it. `publishConfig.provenance` makes a local `npm publish` fail.

## Steps

1. On a branch, set the new version in `packages/crumza/package.json`, and add its section to `CHANGELOG.md` under the
   heading `## <version>`, with nothing else on that line: a one-line summary, the features, and one "Bug fixes" line
   when there are fixes. Update the version wherever the docs name it.
2. Merge the pull request into main once CI passes.
3. Tag the merge commit on main with an annotated tag, and push the tag:

   ```sh
   git switch main && git pull
   git tag -a v0.1.0-beta.1 -m "Crumza 0.1.0-beta.1"
   git push origin v0.1.0-beta.1
   ```

4. The release workflow then:
   1. checks that the tag matches the package's version, that the commit is on main, and that `CHANGELOG.md` has the
      version's section;
   2. waits until CI has passed on that commit on main, every check of it, so the tag can be pushed right after the
      merge;
   3. installs with the frozen lockfile;
   4. builds the kit, the registry and the CLI;
   5. packs the CLI and runs the tarball in a new project (`init`, `add button`, `view button`, `update`);
   6. publishes that tarball with `npm publish --provenance --access public`;
   7. creates the GitHub release from the version's `CHANGELOG.md` section, marked as a prerelease for a prerelease.
5. Once npm serves the new version, deploy the site: `pnpm --filter @crumza/site run deploy`. The deploy refuses while
   the registry it documents differs from the one npm serves as `latest`, so crumza.com never documents what
   `npx crumza` cannot add.
   It also brings the database that visits are counted in up to date (`apps/site/migrations`). The password of the
   page that shows them, `/stats/`, is the Worker's secret `STATS_PASSWORD`.

## Dist-tags

A stable version is published as `latest`. A prerelease is published under its own name (`alpha`, `beta`, `rc`),
except while npm has no stable version of crumza: until 1.0, each prerelease is `latest` too, so `npx crumza` runs it.

## When a step fails

Nothing is published before the smoke test passes. If the workflow fails before "Publish to npm", fix the cause on a
branch, merge it, delete the tag (`git push origin :refs/tags/v<version>`, then `git tag -d v<version>`) and tag the new
commit.

If a later step fails, run the job again: it finds the version on npm, leaves it as it is and writes the GitHub release.
Once npm has a version it cannot be published again, so a fix to what it holds needs a new version.
