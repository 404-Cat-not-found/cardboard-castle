/* Cardboard Castle — World 1: The Back Alley
   One file per world. Adding a world means adding a file like this one and
   listing it in index.html; nothing else in the game needs touching.

   Coordinates live in the 1280x720 design space and were traced off the
   painted background, not the other way round:
     path    the road, corner to corner. First point starts off-screen left.
     castle  where the box sits (bottom-centre of the sprite).
     road    road width in px; enemies fan out across it.
     plots   tower slabs, in the order they should be offered.
     hp      enemy health multiplier for the whole level.
     waves   m=mouse, r=rat, c=roach. 'm6 r1' = six mice and one rat.
*/
window.CC_WORLDS = window.CC_WORLDS || {};
window.CC_WORLDS[1] = {
  id: 1,
  name: 'THE BACK ALLEY',
  cat: 'STRAY',
  levels: [
 {n:'Behind the Bins',gold:300,art:'level-1.webp',
  path:[[-45,250],[330,250],[330,464],[778,464],[778,287],[1108,287]],
  castle:[1124,302],road:154,
  plots:[[540,364],[882,386],[678,288],[230,390],[430,250],[882,186]],
  towers:['archer','artillery'],hp:1,
  waves:['m4','m6','m6 c2','m8','m6 r1','m10 c4']},

 {n:'The Gutter',gold:280,art:'level-2.webp',
  path:[[-45,207],[130,207],[130,242],[201,242],[201,434],[586,434],[586,244],[911,244],[911,397],[1102,397],[1102,422]],
  castle:[1102,422],road:145,
  plots:[[341,334],[726,344],[486,260],[101,348],[1016,297],[911,497]],
  towers:['archer','artillery','mage'],hp:1.15,
  waves:['m6','m8 c3','c8','m10 r1','m8 c6','r2 m8','m12 c6','r3 m10 c6']},

 {n:'Fire Escape',gold:300,art:'level-3.webp',
  path:[[-45,438],[280,438],[280,247],[567,247],[567,461],[816,461],[816,255],[1106,255],[1106,244]],
  castle:[1106,244],road:143,
  plots:[[707,386],[956,355],[385,347],[130,364],[642,247],[492,457]],
  towers:['archer','artillery','mage','support'],hp:1.35,
  waves:['m8','c10','m10 r1','m12 c6','r2 m10','c14','m14 r2','r3 m12 c8','r3 m16 c10']},

 {n:'Loading Dock',gold:320,art:'level-4.webp',
  path:[[-45,299],[378,299],[378,515],[911,515],[911,430],[1107,430]],
  castle:[1106,422],road:151,
  plots:[[518,415],[278,439],[1016,530],[130,399],[981,330],[378,615]],
  towers:['archer','artillery','mage','support'],hp:1.6,
  waves:['m10','m12 c6','r2 m10','c16','m14 r2 c6','r3 m12','m18 c10','r3 m14 c8','c20 m10','r4 m16 c12']},

 {n:'The Drainworks',gold:340,art:'level-5.webp',
  path:[[-45,430],[228,430],[228,250],[403,250],[403,493],[630,493],[630,382],[782,382],[782,212],[965,212],[965,436],[1124,436],[1124,471]],
  castle:[1124,471],road:144,
  plots:[[508,418],[770,482],[1065,318],[503,250],[128,324],[665,282],[882,346],[328,324]],
  towers:['archer','artillery','mage','support'],hp:1.9,
  waves:['m12','c12','m14 r2','r3 m12','m16 c10','c18 m8','r3 m16 c8','m20 c12','r4 m14 c10','c24 r2','r5 m18 c14']},

 {n:'Last Alley Standing',gold:360,art:'level-6.webp',
  path:[[-45,261],[258,261],[258,486],[471,486],[471,228],[682,228],[682,458],[867,458],[867,422],[899,422],[899,214],[1056,214],[1056,363],[1128,363],[1128,520]],
  castle:[1128,520],road:144,
  plots:[[576,328],[158,471],[782,228],[787,384],[571,486],[362,411],[358,261],[981,354]],
  towers:['archer','artillery','mage','support'],hp:2.25,
  waves:['m14','m16 c8','r3 m12','c20','m18 r3 c8','r4 m16','c26 m12','r4 m18 c12','m24 c16','r5 m16 c14','c30 r3 m12','r6 m22 c18']}
  ]
};
