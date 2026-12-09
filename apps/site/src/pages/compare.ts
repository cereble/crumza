import { compareTable } from './home.ts';

export const compareShadcn = `
<article class="prose" aria-labelledby="compare-page-title">
  <h1 id="compare-page-title" class="display">Crumza and shadcn/ui.</h1>
  <p class="prose-lede">Both copy components into your project as source you own, through a CLI, instead of shipping a library you import. Pick shadcn/ui for a mature React kit on Tailwind with a large community and many ready-made blocks. Pick Crumza for a whole palette from one colour, real spring motion, Tailwind 4 by default with plain CSS underneath, and the same components for plain HTML pages.</p>

  ${compareTable}

  <h2 class="display">What they share.</h2>
  <p>The idea is the same: a registry of components and a command that writes them into your project, with what each one needs. You read and change the code like any other file in your repository, and an AI agent can too. Both can add components from other registries under a namespace.</p>

  <h2 class="display">Where they part.</h2>
  <h3>Theming</h3>
  <p>shadcn/ui themes through a set of colour variables you write, such as background, foreground and primary. Crumza takes one brand colour and works out every scale from it in the browser, live, for light and dark, checking contrast as it goes. Changing the brand is one variable.</p>
  <h3>Styling</h3>
  <p>shadcn/ui components are written in Tailwind CSS classes. Crumza is plain CSS in cascade layers and needs no Tailwind. If you use Tailwind 4, its layers keep out of your way, and <code>crumza init --tailwind</code> gives your brand to Tailwind, so <code>bg-primary</code> or <code>rounded-lg</code> follow it.</p>
  <h3>Behaviour</h3>
  <p>shadcn/ui builds on a headless library: Radix UI, Base UI or React Aria, chosen when you set it up. Crumza writes its own behaviour for each component on the platform's elements, such as native dialogs and popovers, so it adds no dependency beyond React.</p>
  <h3>Frameworks</h3>
  <p>shadcn/ui is for React. Crumza gives React components and, for plain HTML, a stylesheet and a small behaviour per component, wired by one call.</p>
  <h3>Motion</h3>
  <p>shadcn/ui animates with CSS keyframes. Crumza moves on real springs that keep their speed when interrupted, from a dialog growing out of its button to the plate that glides between tabs.</p>

  <h2 class="display">When to pick shadcn/ui.</h2>
  <p>You are on React and Tailwind, you want the widest choice of components and blocks today, and you value a large community and years of use. shadcn/ui is mature; Crumza is an alpha.</p>

  <h2 class="display">When to pick Crumza.</h2>
  <p>Your brand should run the whole interface from one colour, motion matters to the product, you want plain CSS, or part of your work is plain HTML. You can also use both: Crumza's layers sit under Tailwind's utilities.</p>
</article>`;
