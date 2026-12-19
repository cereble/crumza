// Animated icons in plain HTML need no script: their markup and CSS play them on a hover or in a loop. These two
// functions are for playing one from your own code, such as a bell when a notification arrives.

/** Plays an icon once from the start, even while it is already playing. */
export function play(icon: Element): void {
  icon.setAttribute('data-playing', '');
  // Hover or keyboard focus may already be driving the same animation.
  // Rewind only the icon's CSS tracks, leaving a host's transitions untouched.
  // Where Web Animations is missing, as in some test environments, the attribute alone plays it.
  if (typeof icon.getAnimations !== 'function' || typeof CSSAnimation === 'undefined') return;
  for (const track of icon.getAnimations({ subtree: true })) {
    if (track instanceof CSSAnimation && track.animationName.startsWith('cz-ani-')) track.currentTime = 0;
  }
}

/** Stops an icon that `play` started and returns it to its resting pose. */
export function stop(icon: Element): void {
  icon.removeAttribute('data-playing');
}
