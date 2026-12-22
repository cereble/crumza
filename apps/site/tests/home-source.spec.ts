import { expect, test } from '@playwright/test';
import { PATIENCE, watchConsole } from './site-pages.ts';

test.beforeEach(({ page }) => watchConsole(page));

// The source chapter plays once it comes into view: the terminal runs init and add and ends on what add wrote, the
// project's tree takes the select's files, and the agent's tab gives the command that hands it the MCP server.
test('the source chapter writes the select into the project once in view, and the agent tab gives the MCP command', async ({
  page,
}) => {
  await page.goto('/');
  const tree = page.getByRole('tree', { name: 'Your project' });
  const file = (name: string) => tree.getByRole('treeitem', { name, exact: true });
  await expect(file('select.tsx')).toHaveCount(0);

  await page.locator('[data-source-stage]').scrollIntoViewIfNeeded();
  const you = page.getByRole('tabpanel', { name: 'You', exact: true });
  await expect(you.locator('[data-pending], [data-typing]')).toHaveCount(0, { timeout: PATIENCE });
  await expect(you.locator('.source-line[data-kind="out"]').last()).toHaveText(/^Added select: \d+ files written\.$/);
  for (const name of ['select.tsx', 'select.css', 'crumza.json', 'AGENTS.md']) await expect(file(name)).toBeVisible();

  await page.getByRole('tab', { name: 'Your agent' }).click();
  const agent = page.getByRole('tabpanel', { name: 'Your agent' });
  await expect(agent.locator('[data-pending], [data-typing]')).toHaveCount(0, { timeout: PATIENCE });
  await expect(agent.getByRole('button', { name: 'Copy claude mcp add crumza -- npx crumza mcp' })).toHaveText(
    'claude mcp add crumza -- npx crumza mcp',
    { useInnerText: true },
  );

  // With reduced motion the end shows at once, every command whole.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.locator('[data-source-stage]').scrollIntoViewIfNeeded();
  await expect(you.locator('[data-pending]')).toHaveCount(0);
  await expect(you.getByRole('button', { name: 'Copy npx crumza init' })).toHaveText('npx crumza init', {
    useInnerText: true,
  });
});
