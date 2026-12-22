// Chrome on an Android phone. Many Android phones have far less memory for the graphics chip than an
// iPhone, and once the card holds more than that, Chrome leaves parts of the pages undrawn (a strip
// along the bottom of the people, the balustrade, the flowers...). So on Android the card holds on
// to the least it can: a canvas that is not being drawn (its page out of sight) gives back its
// pixels, and the moving pictures are kept only for the page come to rest on and the pages either
// side of it (see Invitation.jsx).
export const ANDROID = typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent)

/**
 * On Android, empties `canvas` (sized to nothing, it gives its pixels back) as it stops being drawn,
 * and clears the size its drawing `state` last gave it (`w` and `h`), so the canvas is sized again
 * as soon as it next draws. Anywhere else it is left as it is.
 */
export function rest(canvas, state) {
  if (!ANDROID) return
  canvas.width = 0
  canvas.height = 0
  state.w = 0
  state.h = 0
}
