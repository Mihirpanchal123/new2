// बहन की उम्र, variant A (the full reference gate). Make it:  node make.mjs --reel=riddle6a
// The reel itself lives in riddle6core.mjs (variant B: sriddle6b.mjs; both share the same voice recordings).
import { makeReel6 } from './riddle6core.mjs';
const R = makeReel6('A');
export default R.story;
export const { LINES, K } = R.reel;
