/**
 * A code editor with an assistant, built from Crumza's desktop parts: a frameless title bar with a menu bar, an
 * activity bar, an explorer tree with a right-click menu, document tabs, a terminal panel, an assistant pane and a
 * status bar, every pane resizable and foldable.
 */

interface MenuSelectDetail {
  readonly value: string;
  readonly checked?: boolean;
}
interface ResizeDetail {
  readonly pane: HTMLElement;
  readonly collapsed: boolean;
}
interface TreeSelectDetail {
  readonly items: readonly HTMLElement[];
}

/** The code editor's window. `id` keeps its parts' ids apart when it shows more than once on a page. */
export const editorApp = (id = 'editor'): string => `
<div class="app app-editor" data-app="editor" id="${id}">
  <header class="cz-titlebar" data-tips>
    <div class="cz-window-controls">
      <button type="button" class="cz-window-button" data-action="close" aria-label="Close"></button>
      <button type="button" class="cz-window-button" data-action="minimize" aria-label="Minimize"></button>
      <button type="button" class="cz-window-button" data-action="maximize" aria-label="Zoom"></button>
    </div>
    <div class="cz-titlebar-start">
      <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-cz-pane-toggle="${id}-pane-side" aria-label="Toggle sidebar" data-tip="Sidebar ⌘B"><svg class="cz-icon" aria-hidden="true"><use href="#i-sidebar"/></svg></button>
      <div class="cz-menubar" role="menubar" aria-label="Application">
        <button type="button" class="cz-menubar-item" role="menuitem" popovertarget="${id}-mb-file">File</button>
        <button type="button" class="cz-menubar-item" role="menuitem" popovertarget="${id}-mb-view">View</button>
        <button type="button" class="cz-menubar-item" role="menuitem" popovertarget="${id}-mb-go">Go</button>
      </div>
    </div>
    <div class="cz-titlebar-title"><span id="${id}-win-title">page.tsx</span><span class="cz-titlebar-state" id="${id}-win-state">harbor-web</span></div>
    <div class="cz-titlebar-end">
      <button type="button" class="cz-button win-search" data-variant="soft" data-size="sm" aria-label="Search files" command="show-modal" commandfor="${id}-palette"><svg class="cz-icon" aria-hidden="true"><use href="#i-search"/></svg><span>Search harbor-web</span><span class="cz-menu-hint">⌘P</span></button>
      <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" data-cz-pane-toggle="${id}-pane-ai" aria-label="Toggle assistant" data-tip="Assistant ⌥⌘B"><svg class="cz-icon" aria-hidden="true"><use href="#i-panel-right"/></svg></button>
    </div>
  </header>

  <div class="win-body">
    <nav class="cz-activitybar" aria-label="Views" data-controls="${id}-pane-side" data-tips="end">
      <button type="button" class="cz-activity" aria-pressed="true" aria-label="Explorer" data-tip="Explorer ⇧⌘E"><svg class="cz-icon" aria-hidden="true"><use href="#i-files"/></svg></button>
      <button type="button" class="cz-activity" aria-label="Search" data-tip="Search ⇧⌘F"><svg class="cz-icon" aria-hidden="true"><use href="#i-search"/></svg></button>
      <button type="button" class="cz-activity" aria-label="Source control" data-tip="Source control ⌃⇧G"><svg class="cz-icon" aria-hidden="true"><use href="#i-git-branch"/></svg><span class="cz-count">3</span></button>
      <button type="button" class="cz-activity" aria-label="Run and debug" data-tip="Run and debug ⇧⌘D"><svg class="cz-icon" aria-hidden="true"><use href="#i-play"/></svg></button>
      <button type="button" class="cz-activity" aria-label="Extensions" data-tip="Extensions ⇧⌘X"><svg class="cz-icon" aria-hidden="true"><use href="#i-blocks"/></svg></button>
      <div class="cz-activitybar-end">
        <button type="button" class="cz-activity" data-action aria-label="Account" data-tip="Asha Rao"><svg class="cz-icon" aria-hidden="true"><use href="#i-user"/></svg></button>
        <button type="button" class="cz-activity" data-action aria-label="Settings" data-tip="Settings ⌘,"><svg class="cz-icon" aria-hidden="true"><use href="#i-settings"/></svg></button>
      </div>
    </nav>

    <div class="cz-split win-split" data-persist="${id}-main">
      <section class="cz-pane" id="${id}-pane-side" data-size="256" data-min="180" data-max="440" data-collapsible aria-label="Explorer">
        <nav class="cz-sidebar" aria-label="Explorer">
          <div class="cz-sidebar-head">
            <span class="cz-sidebar-title">Explorer</span>
            <div class="cz-sidebar-actions" data-tips>
              <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-label="New file" data-tip="New file" id="${id}-new-file"><svg class="cz-icon" aria-hidden="true"><use href="#i-file-plus"/></svg></button>
              <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-label="Collapse folders" data-tip="Collapse folders" id="${id}-collapse-all"><svg class="cz-icon" aria-hidden="true"><use href="#i-collapse"/></svg></button>
            </div>
          </div>
          <details class="cz-sidebar-section">
            <summary class="cz-sidebar-heading">Open editors</summary>
            <div class="cz-sidebar-body">
              <a class="cz-sidebar-item" href="#page" aria-current="true"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span>page.tsx</span><span class="cz-sidebar-count">app</span></a>
              <a class="cz-sidebar-item" href="#invoices"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span>invoices.tsx</span><span class="cz-sidebar-count">components</span></a>
            </div>
          </details>
          <details class="cz-sidebar-section" open>
            <summary class="cz-sidebar-heading">harbor-web</summary>
            <div class="cz-sidebar-body" data-cz-contextmenu="${id}-ctx-tree">
              <!-- biome-ignore lint/a11y/noNoninteractiveElementToInteractiveRole: the WAI-ARIA tree pattern on a list, readable without script -->
              <ul class="cz-tree" role="tree" aria-label="Files" aria-multiselectable="true" id="${id}-files" data-loop="tree" data-label-rename="Rename {name}" data-label-moved="{name}, moved to {position} of {total}">
                <li class="cz-tree-item" role="treeitem" tabindex="-1" aria-expanded="true">
                  <span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-folder"/></svg><span class="cz-tree-label">src</span></span>
                  <!-- biome-ignore lint/a11y/useSemanticElements: a tree's group of items, as the WAI-ARIA tree pattern writes it -->
                  <ul role="group">
                    <li class="cz-tree-item" role="treeitem" tabindex="-1" aria-expanded="true">
                      <span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-folder"/></svg><span class="cz-tree-label">app</span></span>
                      <!-- biome-ignore lint/a11y/useSemanticElements: a tree's group of items, as the WAI-ARIA tree pattern writes it -->
                      <ul role="group">
                        <li class="cz-tree-item" role="treeitem" tabindex="-1" data-file="layout"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span class="cz-tree-label">layout.tsx</span></span></li>
                        <li class="cz-tree-item" role="treeitem" tabindex="0" data-file="page" aria-selected="true"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span class="cz-tree-label">page.tsx</span><span class="cz-tree-meta" data-tone="warning">M</span></span></li>
                        <li class="cz-tree-item" role="treeitem" tabindex="-1" data-file="globals"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-hash-file"/></svg><span class="cz-tree-label">globals.css</span></span></li>
                      </ul>
                    </li>
                    <li class="cz-tree-item" role="treeitem" tabindex="-1" aria-expanded="false">
                      <span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-folder"/></svg><span class="cz-tree-label">components</span><span class="cz-tree-meta">4</span></span>
                      <!-- biome-ignore lint/a11y/useSemanticElements: a tree's group of items, as the WAI-ARIA tree pattern writes it -->
                      <ul role="group">
                        <li class="cz-tree-item" role="treeitem" tabindex="-1" data-file="invoices"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span class="cz-tree-label">invoices.tsx</span><span class="cz-tree-meta" data-tone="success">U</span></span></li>
                        <li class="cz-tree-item" role="treeitem" tabindex="-1" data-file="sidebar"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span class="cz-tree-label">sidebar.tsx</span></span></li>
                        <li class="cz-tree-item" role="treeitem" tabindex="-1" data-file="stat"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span class="cz-tree-label">stat.tsx</span></span></li>
                        <li class="cz-tree-item" role="treeitem" tabindex="-1" data-file="chart"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span class="cz-tree-label">chart.tsx</span></span></li>
                      </ul>
                    </li>
                    <li class="cz-tree-item" role="treeitem" tabindex="-1" aria-expanded="false">
                      <span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-folder"/></svg><span class="cz-tree-label">lib</span></span>
                      <!-- biome-ignore lint/a11y/useSemanticElements: a tree's group of items, as the WAI-ARIA tree pattern writes it -->
                      <ul role="group">
                        <li class="cz-tree-item" role="treeitem" tabindex="-1" data-file="api"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span class="cz-tree-label">api.ts</span><span class="cz-tree-meta" data-tone="warning">M</span></span></li>
                        <li class="cz-tree-item" role="treeitem" tabindex="-1" data-file="money"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span class="cz-tree-label">money.ts</span></span></li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li class="cz-tree-item" role="treeitem" tabindex="-1" aria-expanded="false">
                  <span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-folder"/></svg><span class="cz-tree-label">public</span></span>
                  <!-- biome-ignore lint/a11y/useSemanticElements: a tree's group of items, as the WAI-ARIA tree pattern writes it -->
                  <ul role="group">
                    <li class="cz-tree-item" role="treeitem" tabindex="-1" data-file="logo"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-image"/></svg><span class="cz-tree-label">logo.svg</span></span></li>
                  </ul>
                </li>
                <li class="cz-tree-item" role="treeitem" tabindex="-1" data-file="package"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-braces"/></svg><span class="cz-tree-label">package.json</span></span></li>
                <li class="cz-tree-item" role="treeitem" tabindex="-1" data-file="readme"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-doc"/></svg><span class="cz-tree-label">README.md</span></span></li>
                <li class="cz-tree-item" role="treeitem" tabindex="-1" data-file="tsconfig"><span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-braces"/></svg><span class="cz-tree-label">tsconfig.json</span></span></li>
              </ul>
            </div>
          </details>
          <details class="cz-sidebar-section">
            <summary class="cz-sidebar-heading">Outline</summary>
            <div class="cz-sidebar-body">
              <a class="cz-sidebar-item" href="#page"><svg class="cz-icon" aria-hidden="true"><use href="#i-braces"/></svg><span>Page</span></a>
              <a class="cz-sidebar-item" href="#page"><svg class="cz-icon" aria-hidden="true"><use href="#i-braces"/></svg><span>loadInvoices</span></a>
            </div>
          </details>
        </nav>
      </section>
      <hr class="cz-split-handle" aria-label="Resize the explorer">

      <section class="cz-pane win-center" aria-label="Editor">
        <div class="cz-split win-vsplit" data-orientation="vertical" data-persist="${id}-editor">
          <div class="cz-pane win-editor">
            <div class="cz-doctabs" role="tablist" aria-label="Open files" id="${id}-tabs" data-loop="tabs" data-label-moved="{name}, moved to {position} of {total}">
              <div class="cz-doctab" role="tab" tabindex="0" aria-selected="true" data-file="page" data-edited><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span class="cz-doctab-label">page.tsx</span><span class="cz-doctab-close"></span></div>
              <div class="cz-doctab" role="tab" tabindex="-1" aria-selected="false" data-file="invoices"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span class="cz-doctab-label">invoices.tsx</span><span class="cz-doctab-close"></span></div>
              <div class="cz-doctab" role="tab" tabindex="-1" aria-selected="false" data-file="api" data-edited><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span class="cz-doctab-label">api.ts</span><span class="cz-doctab-close"></span></div>
              <div class="cz-doctab" role="tab" tabindex="-1" aria-selected="false" data-file="globals"><svg class="cz-icon" aria-hidden="true"><use href="#i-hash-file"/></svg><span class="cz-doctab-label">globals.css</span><span class="cz-doctab-close"></span></div>
            </div>
            <div class="win-crumbs">
              <nav class="win-path" aria-label="Path" id="${id}-path"><span>src</span><span>app</span><span>page.tsx</span></nav>
              <div class="cz-toolbar" role="toolbar" aria-label="Editor" data-tips>
                <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-pressed="false" aria-label="Word wrap" data-tip="Word wrap ⌥Z" data-wrap><svg class="cz-icon" aria-hidden="true"><use href="#i-align-left"/></svg></button>
                <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-label="Toggle panel" data-tip="Panel ⌘J" data-cz-pane-toggle="${id}-pane-panel"><svg class="cz-icon" aria-hidden="true"><use href="#i-panel"/></svg></button>
              </div>
            </div>
            <div class="win-code" id="${id}-code"></div>
          </div>
          <hr class="cz-split-handle" aria-label="Resize the panel">
          <section class="cz-pane win-panel" id="${id}-pane-panel" data-size="168" data-min="96" data-max="420" data-collapsible aria-label="Panel">
            <div class="win-panel-head">
              <div class="cz-tabs-list" role="tablist" aria-label="Panel">
                  <button type="button" class="cz-tab" role="tab" aria-selected="true" aria-controls="${id}-panel-terminal" id="${id}-tab-terminal">Terminal</button>
                  <button type="button" class="cz-tab" role="tab" aria-selected="false" tabindex="-1" aria-controls="${id}-panel-problems" id="${id}-tab-problems">Problems</button>
                  <button type="button" class="cz-tab" role="tab" aria-selected="false" tabindex="-1" aria-controls="${id}-panel-output" id="${id}-tab-output">Output</button>
              </div>
              <div class="cz-toolbar" role="toolbar" aria-label="Panel actions" data-tips>
                <button type="button" class="cz-button" data-variant="ghost" data-icon data-size="sm" aria-label="Close panel" data-tip="Close panel ⌘J" data-cz-pane-toggle="${id}-pane-panel"><svg class="cz-icon" aria-hidden="true"><use href="#i-close"/></svg></button>
              </div>
            </div>
            <div class="win-terminal" id="${id}-panel-terminal" role="tabpanel" aria-labelledby="${id}-tab-terminal">
              <p><span class="t-dim">~/harbor-web</span> pnpm dev</p>
              <p><span class="t-ok">ready</span> started server on localhost:3000</p>
              <p><span class="t-ok">compiled</span> /page in 412 ms</p>
              <p><span class="t-warn">warn</span> invoices.tsx: total is computed on every render</p>
            </div>
            <div class="win-terminal" id="${id}-panel-problems" role="tabpanel" aria-labelledby="${id}-tab-problems" hidden>
              <p><span class="t-warn">warn</span> invoices.tsx 14:7 total is computed on every render</p>
              <p><span class="t-warn">warn</span> api.ts 3:1 unused import of retry</p>
            </div>
            <div class="win-terminal" id="${id}-panel-output" role="tabpanel" aria-labelledby="${id}-tab-output" hidden>
              <p>Type checking finished: 0 errors, 2 warnings</p>
            </div>
          </section>
        </div>
      </section>
      <hr class="cz-split-handle" aria-label="Resize the assistant">

      <section class="cz-pane win-ai" id="${id}-pane-ai" data-size="320" data-min="260" data-max="520" data-collapsible aria-label="Assistant">
        <div class="win-ai-head">
          <svg class="cz-icon" aria-hidden="true"><use href="#i-sparkle"/></svg>
          <span>Assistant</span>
        </div>
        <div class="win-ai-log">
          <div class="win-ai-me">Show a loading state in the invoice table while it fetches.</div>
          <div class="win-ai-reply">
            <p>I added a <code>loading</code> prop to the table and three skeleton rows that show while <code>loadInvoices</code> runs.</p>
            <div class="win-ai-change">
              <div class="win-ai-file"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span>invoices.tsx</span><span class="win-ai-plus">+14</span><span class="win-ai-minus">−3</span></div>
              <div class="win-ai-file"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span>page.tsx</span><span class="win-ai-plus">+2</span><span class="win-ai-minus">−1</span></div>
            </div>
            <div class="win-ai-actions">
              <button type="button" class="cz-button" data-size="sm" data-toast="Changes applied to two files">Apply</button>
              <button type="button" class="cz-button" data-variant="ghost" data-size="sm" data-review>Review changes</button>
            </div>
          </div>
        </div>
        <div class="win-ai-compose">
          <textarea class="win-ai-input" rows="2" placeholder="Ask about harbor-web" aria-label="Message"></textarea>
        </div>
      </section>
    </div>
  </div>

  <footer class="cz-statusbar">
    <div class="cz-statusbar-start">
      <span class="cz-status-item"><svg class="cz-icon" aria-hidden="true"><use href="#i-git-branch"/></svg>main</span>
      <button type="button" class="cz-status-item" data-toast="Pushed two commits to main"><svg class="cz-icon" aria-hidden="true"><use href="#i-sync"/></svg>2 to push</button>
      <button type="button" class="cz-status-item" data-problems><svg class="cz-icon" aria-hidden="true"><use href="#i-warning"/></svg>2</button>
    </div>
    <div class="cz-statusbar-end">
      <span class="cz-status-item" data-roll id="${id}-cursor-pos" data-loop="cursor">Ln 12, Col 18</span>
      <span class="cz-status-item">Spaces: 2</span>
      <span class="cz-status-item">UTF-8</span>
      <span class="cz-status-item">TypeScript JSX</span>
    </div>
  </footer>
  <ol class="cz-toaster app-toasts" aria-label="Notifications" aria-live="polite"></ol>
</div>

<!-- The command palette: files to open and things to do, from the search field, the menus or ⌘P. -->
<dialog class="cz-command" id="${id}-palette" aria-label="Command palette">
  <div class="cz-command-search">
    <svg class="cz-icon" aria-hidden="true"><use href="#i-search"/></svg>
    <input type="text" placeholder="Search files and commands" aria-label="Search" autocomplete="off">
    <kbd class="cz-kbd">Esc</kbd>
  </div>
  <div class="cz-command-list" role="listbox" aria-label="Results">
    <div class="cz-command-group" role="group" aria-labelledby="${id}-palette-files">
      <div class="cz-command-heading" id="${id}-palette-files">Files</div>
      ${['page', 'invoices', 'api', 'globals'].map((file) => `<div class="cz-command-item" data-value="${file}">${'<svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg>'}${file === 'page' ? 'page.tsx' : file === 'invoices' ? 'invoices.tsx' : file === 'api' ? 'api.ts' : 'globals.css'}</div>`).join('')}
    </div>
    <div class="cz-command-group" role="group" aria-labelledby="${id}-palette-commands">
      <div class="cz-command-heading" id="${id}-palette-commands">Commands</div>
      <div class="cz-command-item" data-value="sidebar" data-keywords="explorer hide show"><svg class="cz-icon" aria-hidden="true"><use href="#i-sidebar"/></svg>Toggle the sidebar<span class="cz-menu-hint">⌘B</span></div>
      <div class="cz-command-item" data-value="panel" data-keywords="terminal hide show"><svg class="cz-icon" aria-hidden="true"><use href="#i-panel"/></svg>Toggle the panel<span class="cz-menu-hint">⌘J</span></div>
      <div class="cz-command-item" data-value="assistant" data-keywords="chat ai hide show"><svg class="cz-icon" aria-hidden="true"><use href="#i-panel-right"/></svg>Toggle the assistant</div>
      <div class="cz-command-item" data-value="new-file" data-keywords="create add"><svg class="cz-icon" aria-hidden="true"><use href="#i-file-plus"/></svg>New file</div>
    </div>
    <div class="cz-command-empty" aria-hidden="true" hidden>Nothing matches. Try another word.</div>
  </div>
</dialog>

<!-- The menu bar's menus. -->
<div class="cz-popover cz-menu" id="${id}-mb-file" popover role="menu" aria-label="File">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="new-file">New file<span class="cz-menu-hint">⌘N</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="open">Open…<span class="cz-menu-hint">⌘P</span></button>
  <hr class="cz-menu-sep">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="save" data-toast="Saved">Save<span class="cz-menu-hint">⌘S</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-toast="All files saved">Save all<span class="cz-menu-hint">⌥⌘S</span></button>
  <hr class="cz-menu-sep">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="close">Close editor<span class="cz-menu-hint">⌘W</span></button>
</div>
<div class="cz-popover cz-menu" id="${id}-mb-view" popover role="menu" aria-label="View">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="open">Command palette<span class="cz-menu-hint">⌘P</span></button>
  <hr class="cz-menu-sep">
  <div class="cz-menu-label" role="presentation">Layout</div>
  <button type="button" class="cz-menu-item" role="menuitemcheckbox" aria-checked="true" data-value="sidebar">Sidebar<span class="cz-menu-hint">⌘B</span></button>
  <button type="button" class="cz-menu-item" role="menuitemcheckbox" aria-checked="true" data-value="panel">Panel<span class="cz-menu-hint">⌘J</span></button>
  <button type="button" class="cz-menu-item" role="menuitemcheckbox" aria-checked="true" data-value="assistant">Assistant<span class="cz-menu-hint">⌥⌘B</span></button>
  <button type="button" class="cz-menu-item" role="menuitemcheckbox" aria-checked="false" data-value="wrap">Word wrap<span class="cz-menu-hint">⌥Z</span></button>
  <hr class="cz-menu-sep">
  <!-- biome-ignore lint/a11y/useSemanticElements: radio rows of a menu are grouped with role=group -->
  <div role="group" aria-label="Appearance">
    <div class="cz-menu-label" role="presentation">Appearance</div>
    <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="false" data-value="light">Light</button>
    <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="false" data-value="dark">Dark</button>
    <button type="button" class="cz-menu-item" role="menuitemradio" aria-checked="true" data-value="system">Match the system</button>
  </div>
</div>
<div class="cz-popover cz-menu" id="${id}-mb-go" popover role="menu" aria-label="Go">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="open">Go to file<span class="cz-menu-hint">⌘P</span></button>
  <div class="cz-menu-sub" role="none">
    <button type="button" class="cz-menu-item" role="menuitem" aria-haspopup="menu">Open recent</button>
    <div class="cz-popover cz-menu" popover role="menu" aria-label="Open recent">
      <button type="button" class="cz-menu-item" role="menuitem" data-value="invoices">invoices.tsx<span class="cz-menu-hint">components</span></button>
      <button type="button" class="cz-menu-item" role="menuitem" data-value="api">api.ts<span class="cz-menu-hint">lib</span></button>
      <button type="button" class="cz-menu-item" role="menuitem" data-value="globals">globals.css<span class="cz-menu-hint">app</span></button>
    </div>
  </div>
</div>

<!-- The explorer's right-click menu. -->
<div class="cz-popover cz-menu" id="${id}-ctx-tree" role="menu" aria-label="File actions">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="new-file"><svg class="cz-icon" aria-hidden="true"><use href="#i-file-plus"/></svg>New file</button>
  <hr class="cz-menu-sep">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="open-file"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg>Open</button>
  <div class="cz-menu-sub" role="none">
    <button type="button" class="cz-menu-item" role="menuitem" aria-haspopup="menu"><svg class="cz-icon" aria-hidden="true"><use href="#i-link"/></svg>Copy</button>
    <div class="cz-popover cz-menu" popover role="menu" aria-label="Copy">
      <button type="button" class="cz-menu-item" role="menuitem" data-value="copy-path" data-toast="Path copied">Path<span class="cz-menu-hint">⌥⌘C</span></button>
      <button type="button" class="cz-menu-item" role="menuitem" data-value="copy-name" data-toast="Name copied">Name</button>
    </div>
  </div>
  <hr class="cz-menu-sep">
  <button type="button" class="cz-menu-item" role="menuitem" data-value="rename"><svg class="cz-icon" aria-hidden="true"><use href="#i-edit"/></svg>Rename<span class="cz-menu-hint">F2</span></button>
  <button type="button" class="cz-menu-item" role="menuitem" data-value="delete" data-tone="danger"><svg class="cz-icon" aria-hidden="true"><use href="#i-trash"/></svg>Delete<span class="cz-menu-hint">⌘⌫</span></button>
</div>`;

const k = (text: string): string => `<span class="tk-k">${text}</span>`;
const s = (text: string): string => `<span class="tk-s">${text}</span>`;
const n = (text: string): string => `<span class="tk-n">${text}</span>`;
const f = (text: string): string => `<span class="tk-f">${text}</span>`;
const c = (text: string): string => `<span class="tk-c">${text}</span>`;
/** A name someone typed, as text rather than markup. */
const plain = (text: string): string => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

interface File {
  readonly name: string;
  readonly path: readonly string[];
  readonly icon: string;
  readonly lines: readonly string[];
}

const FILES: Record<string, File> = {
  page: {
    name: 'page.tsx',
    path: ['src', 'app'],
    icon: 'i-code',
    lines: [
      `${k('import')} { InvoiceTable } ${k('from')} ${s("'@/components/invoices'")};`,
      `${k('import')} { loadInvoices } ${k('from')} ${s("'@/lib/api'")};`,
      `${k('import')} { formatMoney } ${k('from')} ${s("'@/lib/money'")};`,
      '',
      c('// The overview: open invoices, newest first.'),
      `${k('export default async function')} ${f('Page')}() {`,
      `  ${k('const')} invoices = ${k('await')} ${f('loadInvoices')}({ status: ${s("'open'")} });`,
      `  ${k('const')} total = invoices.${f('reduce')}((sum, invoice) => sum + invoice.amount, ${n('0')});`,
      '',
      `  ${k('return')} (`,
      `    &lt;${f('main')} className=${s('"overview"')}&gt;`,
      `      &lt;${f('h1')}&gt;Open invoices&lt;/${f('h1')}&gt;`,
      `      &lt;${f('p')}&gt;{invoices.length} open, {${f('formatMoney')}(total)} due&lt;/${f('p')}&gt;`,
      `      &lt;${f('InvoiceTable')} invoices={invoices} sort=${s('"due"')} /&gt;`,
      `    &lt;/${f('main')}&gt;`,
      '  );',
      '}',
    ],
  },
  invoices: {
    name: 'invoices.tsx',
    path: ['src', 'components'],
    icon: 'i-code',
    lines: [
      `${k('import')} { Table, Skeleton } ${k('from')} ${s("'@/crumza'")};`,
      '',
      `${k('export function')} ${f('InvoiceTable')}({ invoices, loading }: Props) {`,
      `  ${k('if')} (loading) ${k('return')} &lt;${f('Skeleton')} rows={${n('3')}} /&gt;;`,
      `  ${k('return')} &lt;${f('Table')} rows={invoices} columns={columns} /&gt;;`,
      '}',
    ],
  },
  api: {
    name: 'api.ts',
    path: ['src', 'lib'],
    icon: 'i-code',
    lines: [
      `${k('const')} BASE = ${s("'https://api.harbor.dev'")};`,
      '',
      `${k('export async function')} ${f('loadInvoices')}(query: Query) {`,
      `  ${k('const')} response = ${k('await')} ${f('fetch')}(\`\${BASE}/invoices?\${${f('params')}(query)}\`);`,
      `  ${k('return')} response.${f('json')}();`,
      '}',
    ],
  },
  globals: {
    name: 'globals.css',
    path: ['src', 'app'],
    icon: 'i-hash-file',
    lines: [
      `${k('@import')} ${s('"./crumza/crumza.css"')};`,
      '',
      `${f(':root')} {`,
      `  --cz-brand-primary: ${n('#171717')};`,
      '}',
    ],
  },
};
const fallback = (name: string): File => ({
  name,
  path: ['harbor-web'],
  icon: 'i-doc',
  lines: [c(`// ${plain(name)}`), '', `${k('export')} {};`],
});

/** What the page can lend the editor: a way to change the colour mode, for the View menu's appearance rows. */
export interface EditorOptions {
  readonly setMode?: (mode: 'light' | 'dark') => void;
  /** Match the system again. Without it, the row sets the mode the system has now. */
  readonly followSystem?: () => void;
}

/**
 * Plays the code editor: the tree opens files into tabs that grow in, the code follows the chosen tab, a click in
 * the code moves the cursor in the status bar, the right-click menu renames, adds and deletes, and the View menu
 * shows and hides the panes.
 */
export function wireEditor(root: HTMLElement, options: EditorOptions = {}): void {
  const id = root.id;
  const byId = (name: string): HTMLElement | null => document.getElementById(`${id}-${name}`);
  const code = byId('code');
  const tabs = byId('tabs');
  const path = byId('path');
  const title = byId('win-title');
  const cursor = byId('cursor-pos');
  const tree = byId('files');

  const render = (id: string): void => {
    const item = tree?.querySelector<HTMLElement>(`[data-file="${id}"]`);
    const file = FILES[id] ?? fallback(item?.querySelector('.cz-tree-label')?.textContent ?? id);
    if (code) {
      code.innerHTML = file.lines
        .map((line, i) => `<div${i === 6 ? ' data-current' : ''}>${line || ' '}</div>`)
        .join('');
      code.setAttribute('aria-label', file.name);
    }
    if (path) path.innerHTML = [...file.path, file.name].map((part) => `<span>${plain(part)}</span>`).join('');
    if (title) title.textContent = file.name;
  };

  /** Opens a file: its tab if it has one, a new tab that grows in if not. */
  const open = (id: string): void => {
    if (!tabs) return;
    let tab = tabs.querySelector<HTMLElement>(`.cz-doctab[data-file="${id}"]`);
    if (!tab) {
      const item = tree?.querySelector<HTMLElement>(`[data-file="${id}"]`);
      const name = FILES[id]?.name ?? item?.querySelector('.cz-tree-label')?.textContent ?? id;
      const icon = FILES[id]?.icon ?? 'i-doc';
      tab = document.createElement('div');
      tab.className = 'cz-doctab';
      tab.dataset.file = id;
      tab.innerHTML = `<svg class="cz-icon" aria-hidden="true"><use href="#${icon}"/></svg><span class="cz-doctab-label">${plain(name)}</span><span class="cz-doctab-close"></span>`;
      tabs.append(tab);
    }
    tab.dispatchEvent(new CustomEvent('cz:activate', { bubbles: true }));
  };

  tabs?.addEventListener('cz:select', (event) => {
    const tab = (event as CustomEvent<{ item: HTMLElement }>).detail.item;
    if (tab.dataset.file) render(tab.dataset.file);
  });
  tree?.addEventListener('cz:select', (event) => {
    const { items } = (event as CustomEvent<TreeSelectDetail>).detail;
    const only = items.length === 1 ? items[0] : undefined;
    if (only?.dataset.file) open(only.dataset.file);
  });

  code?.addEventListener('click', (event) => {
    const line = event.target instanceof Element ? event.target.closest<HTMLElement>('.win-code > div') : null;
    if (!line || !code) return;
    for (const other of code.querySelectorAll('[data-current]')) other.removeAttribute('data-current');
    line.dataset.current = '';
    const index = [...code.children].indexOf(line) + 1;
    const offset = window.getSelection()?.focusOffset ?? 0;
    if (cursor) cursor.textContent = `Ln ${index}, Col ${offset + 1}`;
  });

  // Right-click actions on the files.
  const ancestors = (item: HTMLElement): HTMLElement[] => {
    const found: HTMLElement[] = [];
    let at = item.parentElement?.closest<HTMLElement>('[role="treeitem"]');
    while (at) {
      found.push(at);
      at = at.parentElement?.closest<HTMLElement>('[role="treeitem"]');
    }
    return found;
  };
  const focusedItem = (): HTMLElement | null =>
    tree?.querySelector<HTMLElement>('[role="treeitem"][tabindex="0"]') ??
    tree?.querySelector<HTMLElement>('[aria-selected="true"]') ??
    null;
  let made = 0;
  const newFile = (): void => {
    const host = tree?.querySelector<HTMLElement>(':scope > li > [role="group"]') ?? tree;
    if (!host) return;
    made += 1;
    const item = document.createElement('li');
    item.className = 'cz-tree-item';
    item.setAttribute('role', 'treeitem');
    item.dataset.file = `new-${made}`;
    item.innerHTML = `<span class="cz-tree-row"><svg class="cz-icon" aria-hidden="true"><use href="#i-code"/></svg><span class="cz-tree-label">untitled-${made}.ts</span></span>`;
    host.prepend(item);
    item.style.setProperty('--cz-depth', host === tree ? '0' : '1');
    item.dispatchEvent(new CustomEvent('cz:rename-request', { bubbles: true }));
  };
  // The right-click menu acts on the file it was asked for: the row under the pointer or the finger, which takes the
  // tree's focus as a file does when it is clicked. Asked for from the keys, it acts on the row that has the focus.
  const files = root.querySelector<HTMLElement>(`[data-cz-contextmenu="${id}-ctx-tree"]`);
  let asked: HTMLElement | null = null;
  const ask = (event: Event): void => {
    asked = event.target instanceof Element ? event.target.closest<HTMLElement>('[role="treeitem"]') : null;
    if (event.type === 'contextmenu') asked?.focus({ preventScroll: true });
  };
  files?.addEventListener('contextmenu', ask, { capture: true });
  files?.addEventListener('pointerdown', (event) => event.pointerType === 'touch' && ask(event), { capture: true });
  files?.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) asked = null;
    },
    { capture: true },
  );
  byId('ctx-tree')?.addEventListener('cz:select', (event) => {
    const { value } = (event as CustomEvent<MenuSelectDetail>).detail;
    const item = asked?.isConnected ? asked : focusedItem();
    if (value === 'rename' && item) item.dispatchEvent(new CustomEvent('cz:rename-request', { bubbles: true }));
    else if (value === 'new-file') newFile();
    else if (value === 'delete' && item) item.remove();
    else if (value === 'open-file' && item?.dataset.file) open(item.dataset.file);
    else if ((value === 'copy-path' || value === 'copy-name') && item) {
      const names = [item, ...(value === 'copy-path' ? ancestors(item) : [])].map(
        (each) => each.querySelector(':scope > .cz-tree-row .cz-tree-label')?.textContent ?? '',
      );
      void navigator.clipboard?.writeText(names.reverse().join('/')).catch(() => {});
    }
  });
  byId('new-file')?.addEventListener('click', newFile);
  byId('collapse-all')?.addEventListener('click', () => {
    for (const folder of tree?.querySelectorAll<HTMLElement>('[aria-expanded="true"]') ?? []) {
      folder.querySelector<HTMLElement>(':scope > .cz-tree-row')?.click();
    }
  });

  // The View menu shows and hides the panes, and follows them when they fold some other way.
  const PANES: Record<string, string> = {
    sidebar: `${id}-pane-side`,
    panel: `${id}-pane-panel`,
    assistant: `${id}-pane-ai`,
  };
  const view = byId('mb-view');
  view?.addEventListener('cz:select', (event) => {
    const { value, checked } = (event as CustomEvent<MenuSelectDetail>).detail;
    const pane = PANES[value];
    if (pane) document.dispatchEvent(new CustomEvent('cz:pane', { detail: { id: pane, collapsed: !checked } }));
    else if (value === 'light' || value === 'dark') options.setMode?.(value);
    else if (value === 'system' && options.followSystem) options.followSystem();
    else if (value === 'system')
      options.setMode?.(matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });
  document.addEventListener('cz:resize', (event) => {
    // A pane's, from the split view: a canvas fires cz:resize too, with other details.
    if (!(event.target instanceof HTMLElement) || !event.target.matches('.cz-pane')) return;
    const { pane, collapsed } = (event as CustomEvent<ResizeDetail>).detail;
    const name = Object.entries(PANES).find(([, id]) => id === pane.id)?.[0];
    view?.querySelector(`[data-value="${name}"]`)?.setAttribute('aria-checked', String(!collapsed));
  });
  document.addEventListener('keydown', (event) => {
    if (!(event.metaKey || event.ctrlKey) || !root.contains(document.activeElement)) return;
    const key = event.key.toLowerCase();
    // With Option a Mac types another character, so the assistant's key is read by its place.
    const pane = event.altKey
      ? event.code === 'KeyB' && `${id}-pane-ai`
      : key === 'b'
        ? `${id}-pane-side`
        : key === 'j' && `${id}-pane-panel`;
    if (!pane) return;
    event.preventDefault();
    document.dispatchEvent(new CustomEvent('cz:pane', { detail: { id: pane } }));
  });

  // Word wrap, from the toolbar or the View menu, folds long lines into the width the code has.
  const wrapButton = root.querySelector<HTMLElement>('[data-wrap]');
  const wrapRow = view?.querySelector<HTMLElement>('[data-value="wrap"]');
  const wrap = (on: boolean): void => {
    code?.toggleAttribute('data-wrap', on);
    wrapButton?.setAttribute('aria-pressed', String(on));
    wrapRow?.setAttribute('aria-checked', String(on));
  };
  const turnWrap = (): void => wrap(wrapButton?.getAttribute('aria-pressed') !== 'true');
  wrapButton?.addEventListener('click', turnWrap);
  document.addEventListener('keydown', (event) => {
    if (!event.altKey || event.metaKey || event.ctrlKey || event.code !== 'KeyZ') return;
    // In a field, Option with a letter types a character.
    const at = document.activeElement;
    if (!root.contains(at) || at?.matches('input, textarea')) return;
    event.preventDefault();
    turnWrap();
  });
  view?.addEventListener('cz:select', (event) => {
    const { value, checked } = (event as CustomEvent<MenuSelectDetail>).detail;
    if (value === 'wrap') wrap(checked === true);
  });

  // The palette opens files and runs the commands the menus name, from the search field, the menus or ⌘P.
  const search = root.querySelector<HTMLElement>('.win-search');
  const act = (value: string): void => {
    const pane = PANES[value];
    if (value === 'open') search?.click();
    else if (value === 'new-file') newFile();
    else if (value === 'close') tabs?.querySelector<HTMLElement>('[aria-selected="true"] .cz-doctab-close')?.click();
    else if (value === 'save') tabs?.querySelector('[aria-selected="true"]')?.removeAttribute('data-edited');
    else if (pane) document.dispatchEvent(new CustomEvent('cz:pane', { detail: { id: pane } }));
    else if (FILES[value]) open(value);
  };
  for (const menu of [byId('palette'), byId('mb-file'), byId('mb-go')]) {
    menu?.addEventListener('cz:select', (event) => act((event as CustomEvent<MenuSelectDetail>).detail.value));
  }
  // ⌘P belongs to the editor while it is the window last pressed or focused, as a desktop app's shortcuts do.
  let current = false;
  const claim = (event: Event): void => {
    current = event.target instanceof Node && root.contains(event.target);
  };
  document.addEventListener('pointerdown', claim, true);
  document.addEventListener('focusin', claim);
  document.addEventListener('keydown', (event) => {
    if (!current || !(event.metaKey || event.ctrlKey) || event.altKey || event.key.toLowerCase() !== 'p') return;
    event.preventDefault();
    search?.click();
  });
  root.querySelector('[data-review]')?.addEventListener('click', () => open('invoices'));
  root.querySelector('[data-problems]')?.addEventListener('click', () => {
    document.dispatchEvent(new CustomEvent('cz:pane', { detail: { id: `${id}-pane-panel`, collapsed: false } }));
    byId('tab-problems')?.click();
  });

  render('page');
}
