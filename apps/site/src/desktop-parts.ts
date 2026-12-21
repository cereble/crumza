export const workspaces = {
  editor: 'Code editor',
  design: 'Design',
  docs: 'Document',
  sheets: 'Sheets',
  slides: 'Slides',
} as const;

export type Workspace = keyof typeof workspaces;

/**
 * A desktop part as the playground shows it: the app it is at work in, what to try there, and where that is. Its docs
 * are its component page, `/docs/components/<slug>/`.
 */
function part(app: Workspace, slug: string, name: string, summary: string) {
  return { app, slug, name, summary, href: `/showcase/desktop/#${slug}` };
}

export const desktopParts = [
  part(
    'editor',
    'menubar',
    'Menu bar',
    'Open File and move across to View. The same menu changes size as it follows the pointer.',
  ),
  part(
    'editor',
    'titlebar',
    'Title bar',
    'Use the panel buttons at the top to hide the sidebar or assistant. The title stays centred as you switch tabs.',
  ),
  part(
    'editor',
    'split',
    'Split view',
    'Drag the edge of the explorer towards the left. Pull it past its limit to collapse it, then use the sidebar button to reopen it.',
  ),
  part(
    'editor',
    'sidebar',
    'Sidebar',
    'Open and close a section in the explorer. Watch the rows move together as the space changes.',
  ),
  part('editor', 'activity-bar', 'Activity bar', 'Pick a view on the left rail. Pick it again to collapse its panel.'),
  part(
    'editor',
    'tree',
    'Tree',
    'Expand a folder and drag a file onto another folder. Right-click a file for more actions.',
  ),
  part(
    'editor',
    'doc-tabs',
    'Document tabs',
    'Drag an open tab past its neighbour or close a tab. The remaining files slide into the space.',
  ),
  part(
    'design',
    'canvas',
    'Canvas',
    'Select an object on the artboard. Move it close to another object to see the alignment guides.',
  ),
  part(
    'design',
    'scrub',
    'Scrub field',
    'Drag the X label sideways in the inspector. You can also type 240/2 in the width field and press Enter.',
  ),
  part(
    'design',
    'color-picker',
    'Colour picker',
    'Open the fill swatch in the inspector. Drag inside the colour area or choose a preset.',
  ),
  part(
    'design',
    'inspector',
    'Inspector',
    'Choose a layer on the left. Open and close Position on the right to see the other properties move into place.',
  ),
  part(
    'docs',
    'ribbon',
    'Ribbon',
    'Switch between the ribbon tabs to see the command groups slide in from the direction of travel.',
  ),
  part('docs', 'findbar', 'Find bar', 'Click Find, type “invoice” and press Enter to step through the matches.'),
  part(
    'sheets',
    'spreadsheet',
    'Spreadsheet',
    'Select an amount in column E, type a new number and press Enter. The totals update as the selection moves.',
  ),
  part(
    'sheets',
    'statusbar',
    'Status bar',
    'Select an amount in column E. Hold Shift and click a second amount to see the sum in the bottom bar.',
  ),
  part(
    'slides',
    'sortable',
    'Sortable',
    'Drag the first slide past the third one. The other thumbnails move aside to show where it will land.',
  ),
];

const bySlug = new Map(desktopParts.map((entry) => [entry.slug, entry]));

/** The playground's entry for a component, when it is a desktop part: plain HTML that React wires with useBehavior. */
export const desktopPart = (slug: string): (typeof desktopParts)[number] | undefined => bySlug.get(slug);
