// Animated icons in plain HTML need no script: their markup and CSS play them on a hover or in a loop. These two
// functions are for playing one from your own code, such as a bell when a notification arrives.

/** Plays an icon once from the start, even while it is already playing. */
export function play(icon: Element): void {
  icon.removeAttribute('data-playing');
  // Reading the layout ends the running animation, so setting the attribute again starts it afresh.
  void icon.getBoundingClientRect();
  icon.setAttribute('data-playing', '');
}

/** Stops an icon that `play` started and returns it to its resting pose. */
export function stop(icon: Element): void {
  icon.removeAttribute('data-playing');
}
