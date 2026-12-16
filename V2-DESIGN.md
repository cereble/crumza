# Crumza V2 design review

The first question a visitor should be able to answer is “How does this feel in my hand?” The homepage puts the kit within reach in one scroll. The gallery helps someone find the right control, and the examples let them try its states before taking the source.

## What changed and why

| Finding                                                                                                                                          | V2 decision                                                                                                                                                                  | How to judge it                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| The homepage opened on a long, pinned camera tour. The apparent controls in the windows were inert.                                              | Give the tour its own Showcase route. Open the homepage with one draggable three-dimensional object, a direct install link and a command you can copy.                       | A first-time visitor can explain the product and reach installation without scrolling.                                    |
| Six isolated controls made it hard to see how motion works in a complete interface.                                                              | Lead with a print studio. Pair the revenue chart with a record player to show the same motion system on the web and mobile.                                                  | Edit two prints, switch between them and check that the downloaded SVG matches the preview.                               |
| A list of component names assumed that visitors knew the vocabulary. The desktop controls were missing from that list.                           | Show 60 visual entries in seven groups. Search, filter and keep the result in the address. A tile has one destination and one keyboard stop.                                 | Find a control by sight, reload the filtered gallery, then use the clear action after an empty search.                    |
| Checking a theme or density required a change of context. The code could dominate a page of examples.                                            | Give each preview local density and theme controls. Open the first source block and let the reader expand the rest. Keep framework and package manager choices across pages. | Compare two densities on the same page. Switch one preview into the other colour mode and keep reading the original page. |
| Desktop interactions lose their meaning in isolation. A split handle needs panes, and a formula needs surrounding cells.                         | Link the 16 plain HTML desktop components to five working example apps. Keep the instruction, component selector and copyable CLI command together.                          | Enter a sum in the design inspector, reorder slides, or change an invoice amount and watch the totals.                    |
| A long jump between two items could stretch the selection across several intervening rows. A fast dismissal could restart a dialog at full size. | Bound the travelling highlight, follow resized selections and start a dismissal from the dialog's painted position.                                                          | Move from one end of a long menu to the other. Press Escape immediately after opening a dialog.                           |

## What the homepage promises

“Motion that feels natural” leads into one design system for websites, desktop apps and mobile apps built with web technologies. The install guide and source tabs start with plain HTML and CSS. Interactive components use JavaScript. The CLI detects existing React projects, and the docs remember the reader’s choice. Tailwind integration is optional.

The three demos use the kit’s controls and springs. Each one links to the source for the featured component.

- The revenue chart draws in as it enters view. Changing periods reshapes the line and rolls the total. A pointer or the arrow keys reveal values along the curve.
- The print studio opens on Folio, a stack of folded pages that picks up the rhythm of the hero loop. Orbit refracts light through fluted glass. Solar, Iris, Reef and Steel use fine threads, translucent petals, overlapping crests and metal grooves. Each print remembers its depth and twist. Twist runs from −150° to 150° with the original composition at 0°. The angle controls the spacing and turn of the layers, the phase of the threads or the direction of the glass. Drag the print, move the slider or enter an angle such as `180/2`. Animate sweeps the same angle until the visitor pauses, edits the print or leaves the studio. Canvas, grid and list track the same artwork. The download saves the displayed SVG.
- The player follows a swipe, then uses the release velocity to settle on a track. Play starts an original loop using Web Audio. The waveform comes from the sound itself. Leaving the page stops playback.

Keyboard changes apply immediately. Reduced motion keeps manual editing and audio available. It hides the automatic animation control and stops the moving artwork and waveform. The colour studio now holds both the copyable install command and the theme download so the settings and the result stay together.

## Visual direction

The site uses cobalt on white or graphite, with one italic word in the main headline. Type is capped at weight 400 across the kit, examples, site and share cards. Size, colour, spacing and the italic face create hierarchy. Large display type belongs to the marketing pages. The kit keeps its compact desktop scale, comfortable touch scale, tonal surfaces, visible focus and three corner styles. The site palette is a demonstration. The CLI still starts with Mochi and accepts an explicit colour or `--brand plain`.

The header groups brand, corners and reduced motion under the colour swatch. The colour change applies to live examples and the sculpture. The installation command in the colour studio carries the primary colour. After a download, a checkmark briefly takes the place of the arrow. The downloaded `theme.css` also records the site's light and dark paper and ink colours, with the corner setting in a comment.

The 112 panels of the sculpture share a single mesh and one instanced WebGL2 draw. Each panel follows a tangent as the shape changes between Loop, Wave and Stack. The animation pauses off screen and when the tab is hidden. Reduced motion holds the pose and changes the shape immediately. Without WebGL2, a local WebP rendered from the same geometry takes its place. The same artwork appears on the two sharing cards.

## Motion across the site

The homepage headline now tops out at 78px on desktop and 64px on phones and narrow tablets. The shorter introduction gives the sculpture more room. On the gallery, keep the filters in view while browsing. The category, brand and app selectors share a gliding highlight, one keyboard stop and arrow keys. The Home and End keys jump to the first and last choices. When a filter changes, the first matching row returns to view.

All 60 gallery illustrations are passive examples inside ordinary links. Each uses the spacing, colours and glyphs of the control it represents. The spreadsheet shows column and row headings, the canvas shows a selection with handles, and the inspector shows editable dimensions. Hovering a preview demonstrates the relevant action. On a touch screen, one tap follows the link.

### Moving between pages

The kit exports `pageTransitions()` and `transitionPanel()` from `lib/motion`. The motion guide includes the CSS needed to opt a pair of pages into browser navigation transitions. On forward navigation the outgoing page recedes while the incoming page opens from the bottom in a broad arc. Back reverses the reveal. The header and mobile navigation stay pinned to the viewport, including after scroll restoration. A selected gallery example expands into its preview on the documentation page.

All pages continue to ship complete HTML. The router is the browser, so a direct URL, opening a new tab and returning with Back work normally. The site loads the gallery illustration styles only on the gallery. The page transition setup has a small separate entry point. No framework rendering, network fetch or timeout stands between a click and a navigation. Unsupported browsers use ordinary document navigation.

### Changing views

The HTML and React tabs, ribbon, code examples and workspaces share one spring. Small panels move nine pixels in the tab direction. Above 600px, a six-pixel vertical settle keeps columns aligned. The switch fades the whole track between colours. Only its thumb moves across the track.

## Laptop and mobile previews

Showcase opens on a working slide editor. The preview uses the available width at normal browser scale. The slide keeps its fitted scale when switching slides. The morph animates only the artwork or bars so the type stays steady. The five apps share a selector above the preview and keep their edits when you switch. Present opens the selected slide with its current title, colour and position in the deck. Arrow keys browse the deck and Escape returns to editing.

The site examples use `data-cz-density="comfortable"`. The kit keeps its compact desktop default. On small screens the slide rail becomes horizontal, the inbox opens a message in place of the list, and the playground offers the full desktop layout with horizontal scrolling. Selecting Tree or Sidebar makes the explorer visible even in the phone layout.

The inbox shows matching messages only. It has a separate reading pane on laptops, and search, unread state and flags update the same list. The Forma website lets visitors turn, pause and browse three sculptures. Each work has its own geometry, material and description. Static artwork is available without WebGL2.

The separate desktop playground keeps state when moving between components of the same app. Changing apps there or reloading resets edits. In the spreadsheet, each tab keeps its own edits. Clients and Summary follow the current invoices until the visitor edits that report directly.

## Component decisions

The first 44 entries have both HTML and React examples. The text field combines the field and input files, and the checkbox and radio group share their base. The last 16 entries are the existing plain HTML desktop components. The gallery identifies their platform and opens them in context.

### Actions

| Component    | What to look for                                                                                                                                                             |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Button       | The surface compresses on press. Icon movement follows the action. Busy, completion and the returning label have distinct states, with busy exposed to assistive technology. |
| Link         | The underline extends with the action. Reduced motion brings it straight to the final width.                                                                                 |
| Chip         | A selection fills from the press location using the current tone. The check makes the state visible independently of colour.                                                 |
| Toolbar      | One highlight follows the pointer. A pressed command keeps a tinted surface and briefly scales its icon.                                                                     |
| Theme toggle | The sun and moon anticipate a pointer press with a small rotation. The theme change starts at the control.                                                                   |
| Copy         | The glyph tilts before the press and becomes a check after a successful copy. The live label confirms the action.                                                            |

### Forms

| Component         | What to look for                                                                                                                           |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Text field        | Focus reaches the leading icon and label. Invalid text tints the label and opens the error space below the field.                          |
| Select            | The chevron follows the open state. In reduced motion it turns immediately.                                                                |
| Combobox          | The selected option has stronger text. A matching substring stays distinct from the moving highlight.                                      |
| Chip input        | Tokens inherit the current tone. The remove glyph turns on hover or focus and the remaining tokens close the gap.                          |
| Checkbox          | The box compresses briefly before the check draws. Focus remains visible with motion reduced.                                              |
| Radio group       | The inner mark arrives on a short spring. Its checked state remains legible at rest.                                                       |
| Switch            | The thumb lengthens under pressure, stays anchored to the selected end and settles into the new side.                                      |
| Slider            | A pressed thumb gains contrast. The value bubble follows the hand, and a cancelled drag releases the active state in both implementations. |
| Segmented control | The selected label stays tinted. The moving plate stretches briefly between choices and rests on resize. Disabled options stay quiet.      |
| Number field      | The two steppers indicate direction on press. A change from 24 to 25 rolls just the last digit.                                            |
| Code input        | Filled cells share the active tone. Confirmation travels across them with a short, bounded stagger.                                        |

### Navigation and overlays

| Component    | What to look for                                                                                                           |
| ------------ | -------------------------------------------------------------------------------------------------------------------------- |
| App shell    | Active items carry a tinted icon. The current mobile tab gains emphasis and the sidebar respects reduced motion.           |
| Tabs         | The selected label and travelling surface share the same tone. Hover can preview another tab without losing the selection. |
| Accordion    | The open heading keeps its emphasis. The disclosure indicator moves with the content.                                      |
| Breadcrumbs  | A small movement of the next separator points along the path.                                                              |
| Pagination   | The current number carries the same accent with and without the moving highlight.                                          |
| Dialog       | The opening blur is lighter. Closing early reverses from the current frame, and long child sequences have a delay cap.     |
| Sheet        | A wider grabber and larger hit area make the drag easier to find. It compresses and changes colour under the hand.         |
| Popover      | The layer grows from the trigger with one scale factor. Items settle in a short sequence, including in long lists.         |
| Menu         | Checked items and open submenus retain their own state while the pointer moves.                                            |
| Context menu | A tinted moving selection keeps the current row clear on a surface opened at the pointer.                                  |
| Command      | The active result and search icon carry the accent. Keyboard and pointer selection update the accessible option state.     |
| Hover card   | Extra space and a larger radius separate the content from the trigger without a shadow.                                    |
| Tooltip      | Height and side padding follow density. The tip stays aligned to the item it describes.                                    |

### Feedback and display

| Component    | What to look for                                                                                                        |
| ------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Toast        | The message enters from its lower edge with room for the device's bottom safe area.                                     |
| Alert        | The explanation settles after the leading content. The layout leaves room for actions.                                  |
| Progress     | Fill position snaps in reduced motion. Completion has a single short pulse.                                             |
| Spinner      | A stationary arc fades gently when motion is reduced.                                                                   |
| Skeleton     | A slower sweep follows the direction of reading.                                                                        |
| Empty state  | The illustration, explanation and action appear in reading order.                                                       |
| Card         | The pointer highlight uses the component tone. A small lift and compression distinguish interactive cards.              |
| Stat         | The chart reveals with its value. The endpoint appears after the line reaches it.                                       |
| Table        | The sorted header remains clear when the moving row highlight passes underneath.                                        |
| Badge        | A small rise and scale mark its arrival.                                                                                |
| Count        | A compact bump marks a change. Stable digits and separators hold still while the changing columns roll.                 |
| Avatar       | Group entrances are offset with a cap so a long row finishes promptly.                                                  |
| Keyboard key | The pressed key compresses and drops slightly in place.                                                                 |
| Chat         | The composer changes tone on focus. Outgoing messages enter from the sender's side, including in right-to-left layouts. |

### Desktop playground

| App         | Component     | What to try                                                                                                     |
| ----------- | ------------- | --------------------------------------------------------------------------------------------------------------- |
| Code editor | Menu bar      | Open File and move to View. One surface follows the active label.                                               |
| Code editor | Title bar     | Change tabs and fold the assistant. Watch the title and state settle.                                           |
| Code editor | Split view    | Drag the wider divider hit area past the minimum pane size and reopen the pane.                                 |
| Code editor | Sidebar       | Fold a section. The short row sequence keeps the panel easy to scan.                                            |
| Code editor | Activity bar  | Choose a view on the rail, then press it again to fold the panel.                                               |
| Code editor | Tree          | Expand a folder, select a file and drag it into a sibling folder.                                               |
| Code editor | Document tabs | Drag a tab across its neighbours and close another. The active file icon keeps its tint.                        |
| Design      | Canvas        | Move an object near its neighbour and watch the selection handles and guides.                                   |
| Design      | Scrub field   | Drag a numeric label, then type an expression to set a precise value.                                           |
| Design      | Colour picker | Drag within the picker, release and choose a swatch. Small changes in scale mark contact.                       |
| Design      | Inspector     | Collapse Position. The adjacent rows settle together and the active label keeps its emphasis.                   |
| Document    | Ribbon        | Switch tabs and fold the ribbon. Wide groups settle vertically in place.                                        |
| Document    | Find bar      | Search for “invoice” and use Enter to step through matches. The count gains contrast while the field has focus. |
| Sheets      | Spreadsheet   | Edit an amount and watch the changed digits in each dependent total.                                            |
| Sheets      | Status bar    | Shift-click to extend the range. The sum changes as the selection moves.                                        |
| Slides      | Sortable      | Reorder thumbnails. A slight lift and tilt distinguish the item being carried from those making room.           |

## Local review

Run `pnpm build` and `pnpm --filter @crumza/site serve` from the workspace. The preview listens on the loopback interface. These are the main places to review.

- [Homepage](http://localhost:4777/), [interactive playground](http://localhost:4777/#playground) and [motion guide](http://localhost:4777/docs/motion/)
- [Component gallery](http://localhost:4777/docs/components/) and [button examples](http://localhost:4777/docs/components/button/)
- [App tour](http://localhost:4777/showcase/) and [desktop playground](http://localhost:4777/showcase/desktop/#scrub)
- [About](http://localhost:4777/about/) and [comparison](http://localhost:4777/compare/shadcn-ui/)

Use `pnpm validate` for the repository checks. The browser coverage includes Chromium and WebKit. The V2 tests exercise filter restoration, roving focus, keyboard search, JavaScript-free navigation, shared previews, local preview choices, source preference, theme export, chart inspection, print downloads, track changes, reduced motion, scene navigation, the WebGL fallback, editor panels and workbook tabs. The example apps use sample data and demonstrate specific interactions. Their files, accounts and services are simulated.
