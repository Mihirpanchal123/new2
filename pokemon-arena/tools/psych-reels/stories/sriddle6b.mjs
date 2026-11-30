// बहन की उम्र, variant B (the short gate: one comment line + SOLUTION IN 03·02·01). Make it:  node make.mjs --reel=riddle6b
// The reel itself lives in riddle6core.mjs (variant A: sriddle6a.mjs; both share the same voice recordings).
import { makeReel6 } from './riddle6core.mjs';
const R = makeReel6('B');
export default R.story;
export const { LINES, K } = R.reel;
