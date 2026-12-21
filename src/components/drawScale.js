// How sharply the card draws its own moving parts (the sky, the moving pictures, the petals and the
// sparkles): how many canvas pixels to each of the page's own, across and down. Never more than
// twice, and on an Android phone never more than one and a half times. Android phones' screens
// pack 2.6 to 3.5 pixels into each of the page's, and many of them draw far more slowly than an
// iPhone: at 1.5 their graphics chip draws the water, the swaying flowers, the clouds, the petals
// and the sparkles with a little over half the pixels it did (a little softer, as they move), so
// frames are not missed. The pictures themselves stay as sharp as ever, everywhere.
const ANDROID = typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent)
export const SHARPEST = ANDROID ? 1.5 : 2
export const drawScale = () => Math.min(window.devicePixelRatio || 1, SHARPEST)
