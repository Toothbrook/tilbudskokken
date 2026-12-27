// Nutrients behind the site's "needs" setting (high cholesterol, vitamin D, ...).
//
// Per 100 g as bought: saturated fat g, fibre g, salt g, vitamin D µg, iron mg, calcium mg.
// Rounded, typical values for the kind of product, not for the exact pack. Vitamin D for fish, eggs and pork follows
// the Danish food table as published by Hvidovre Hospital ("Mad ved D-vitaminmangel"): farmed
// salmon 7.86, mackerel in tomato 2.6, eggs 2.12, cod 1.0, tuna 2.1, smoked farmed salmon 3.56,
// pork 0.64. The rest are typical food-table values. Dried spices are counted as zero iron, fibre and
// calcium: tables give them a lot, but in these amounts it's not something to rely on.
const T = {
  hkokse: [5.5,0,0.15,0.3,2.3,8], hkgris: [4,0,0.15,0.6,0.9,8], hkblanding: [4.8,0,0.15,0.5,1.6,8],
  kyllingebryst: [0.4,0,0.15,0.2,0.5,6], kyllingelaar: [2.5,0,0.2,0.3,0.8,10], kyllingfars: [2,0,0.2,0.2,0.8,8], helkylling: [2.9,0,0.2,0.3,0.8,11],
  moerbrad: [1.4,0,0.13,0.6,1.1,6], svinestrimler: [2.5,0,0.15,0.6,0.9,7], flaeskesteg: [7.5,0,0.15,0.6,0.8,7], flaesk: [9.5,0,0.15,0.6,0.6,7],
  medister: [7.5,0.3,1.8,0.6,1,15], bacon: [9.5,0,2.8,0.6,0.6,8], polser: [8,0.5,2,0.5,1,20], leverpostej: [8,0.5,1.7,0.5,6.5,20], skinke: [1.2,0,2.2,0.5,0.7,10],
  oksetern: [2.2,0,0.15,0.3,2.3,7],
  laks: [2.3,0,0.12,7.86,0.3,8], hvidfisk: [0.15,0,0.2,1,0.2,15], rejer: [0.2,0,1.2,0,0.4,60], rogetfisk: [3.3,0,2.5,3.56,0.6,15], tun: [0.2,0,0.9,2.1,1.2,10],
  makreltomat: [2.8,0.3,0.9,2.6,1,25],
  aeg: [2.9,0,0.35,2.12,1.8,52],
  skyr: [0.1,0,0.1,0,0.1,120], yoghurt: [2.2,0,0.1,0.05,0.05,120], kvark: [0.3,0,0.1,0,0.1,100], hytteost: [2.6,0,0.8,0.05,0.1,80], maelk: [1,0,0.1,0.04,0,120],
  ost: [17,0,1.6,0.3,0.2,750], revetost: [16,0,1.5,0.3,0.2,750], feta: [14,0,2.5,0.2,0.3,450], mozzarella: [11,0,0.6,0.2,0.2,500],
  floede: [12,0,0.1,0.2,0,90], cremefraiche: [11.5,0,0.1,0.15,0,100], smor: [52,0,1,0.6,0,15],
  rugbrod: [0.3,8.5,1.1,0,2,30], boller: [1,4,1,0,1.3,40], toast: [0.7,4,1,0,1.5,50], burgerboller: [1,3.5,1.1,0,1.3,60], wraps: [2.5,3,1.2,0,1.2,60],
  pasta: [0.4,9,0.02,0,3.5,35], ris: [0.2,1.5,0,0,0.6,10], havregryn: [1.2,10,0,0,4,50], muesli: [2,8,0.1,0,3,45], mel: [0.3,3.5,0,0,1.2,18],
  bulgur: [0.3,12,0.02,0,2.5,35], nudler: [1,3,0.1,0.2,1.5,25], lasagne: [0.4,4,0,0,1.5,25], pizzadej: [0.6,2.5,1.2,0,1,20], taertedej: [10,2,0.9,0,1,15],
  kartofler: [0,1.8,0,0,0.7,8], sodkartoffel: [0,3,0.1,0,0.6,30], kaal: [0,2.5,0.03,0,0.4,42], rodkaal: [0,2.5,0.02,0,0.6,40], gulerod: [0,2.8,0.1,0,0.3,32],
  log: [0,1.8,0,0,0.2,22], hvidlog: [0,2.5,0.03,0,1.5,50], peber: [0,2,0,0,0.4,8], broccoli: [0.1,3,0.05,0,0.8,45], blomkaal: [0.1,2.2,0.05,0,0.4,22],
  tomat: [0,1.3,0,0,0.3,10], agurk: [0,0.7,0,0,0.2,16], salat: [0,1.5,0.08,0,1.2,50], squash: [0.05,1.1,0,0,0.4,18], champignon: [0.05,1.3,0,0.1,0.4,4],
  porre: [0,2.2,0.03,0,0.9,45], persille: [0,4,0.1,0,5,190], rodbeder: [0,2.8,0.15,0,0.8,16], aeble: [0,2.2,0,0,0.1,5], banan: [0.1,1.8,0,0,0.3,6],
  citrus: [0,1.7,0,0,0.2,35], citron: [0,1.5,0,0,0.3,20], baer: [0,4,0,0,0.6,22], frostgront: [0,4,0.05,0,1,30], avocado: [2.5,6,0.02,0,0.6,12],
  ingefaer: [0.2,2,0.03,0,0.6,16], dild: [0,2,0.1,0,6,200], purloeg: [0,2.5,0,0,1.6,90], basilikum: [0,1.6,0,0,3,170],
  hakkedetomater: [0,1.2,0.1,0,0.6,20], tomatpure: [0,4,0.2,0,3,40], kokosmaelk: [16,0.5,0.05,0,1.5,15], bonner: [0.1,6,0.6,0,1.8,45], roedelinser: [0.3,11,0.02,0,6.5,40],
  majs: [0.2,2.5,0.5,0,0.5,4], noedder: [4.5,9,0,0,3,120], peanutbutter: [9,6,0.9,0,1.9,45], rosiner: [0.1,4.5,0.05,0,2,60],
  olie: [8,0,0,0,0,0], soja: [0,0,14,0,2,20], sennep: [0.3,4,4,0,1.5,70], honning: [0,0,0,0,0.4,6], brunsauce: [0.8,0.3,1.2,0,0.2,15], bearnaise: [10,0,1.5,0.2,0.2,20],
  fond: [0,0,1.5,0,0,0], gaer: [0.2,5,0.05,0,3,10], salt: [0,0,100,0,0,0], bagepulver: [0,0,25,0,0,0], tacokrydderi: [0,0,20,0,0,0],
};
export const NUTRIENTS = ['sat', 'fibre', 'salt', 'vitd', 'iron', 'calcium', 'fish', 'egg'];
const FISH = new Set(['laks', 'hvidfisk', 'rejer', 'rogetfisk', 'tun', 'makreltomat']);
// { sat, fibre, salt, vitd, iron, calcium, fish } per 100 g ('fish' and 'egg' are grams of fish and egg).
export const NUT = Object.fromEntries(Object.entries(T).map(([k, v]) => [k, { ...Object.fromEntries(v.map((x, i) => [NUTRIENTS[i], x])), fish: FISH.has(k) ? 100 : 0, egg: k === 'aeg' ? 100 : 0 }]));

// What each need asks of a week. `day` is an amount per day; `pct` a share of calories from
// saturated fat (9 kcal/g); `per1000` an amount per 1000 kcal; `week` an amount per week.
// Limits: saturated fat max 10 E%, fibre 3 g/MJ, vitamin D 10 µg, iron 15 mg (the higher, women's
// figure) and calcium 950 mg from the Nordic Nutrition Recommendations 2023; salt max 6 g from
// Fødevarestyrelsen (5-6 g); fish 300 g a week from Hjerteforeningen's advice on cholesterol; at most
// 7 eggs a week (400 g) with high cholesterol from sundhed.dk. `cap`: only the week's total counts.
export const NEEDS = {
  chol: { label: 'High cholesterol', hint: 'less saturated fat, more fibre, fish twice a week', rules: [
    { n: 'sat', max: true, pct: 10, w: 1.5 }, { n: 'fibre', per1000: 12.5, w: 0.5 }, { n: 'fish', week: 300, w: 0.4 },
    { n: 'egg', max: true, cap: true, week: 400, w: 0.5 }] },
  vitd: { label: 'More vitamin D', hint: 'oily fish and eggs', rules: [{ n: 'vitd', day: 10, w: 1 }] },
  salt: { label: 'High blood pressure', hint: 'less salt', rules: [{ n: 'salt', max: true, day: 6, w: 1.5 }] },
  iron: { label: 'More iron', hint: 'beef, beans, lentils and whole grains', rules: [{ n: 'iron', day: 15, w: 1 }] },
  calcium: { label: 'More calcium', hint: 'dairy, greens and beans', rules: [{ n: 'calcium', day: 950, w: 1 }] },
  fibre: { label: 'More fibre', hint: 'whole grains, beans and vegetables', rules: [{ n: 'fibre', per1000: 12.5, w: 1 }] },
};

// A meal's usual share of the day, so meals eaten out aren't expected of the ones at home.
const SHARE = { breakfast: 0.25, lunch: 0.3, dinner: 0.45 };
const TYPES3 = ['breakfast', 'lunch', 'dinner'];
// rows: [{ n: [need ids], k: kcal per day, at: 21 characters, 1 = eats that meal at home (day 0
// breakfast, lunch, dinner, day 1 ...) }]; avg: the household's average kcal.
// Returns one entry per person and rule: the week's goal in grams/mg/µg for the meals at home.
export function needRules(rows, avg) {
  const out = [];
  rows.forEach((r, who) => {
    const home = (d, t) => r.at[d * 3 + TYPES3.indexOf(t)] !== '0';
    let share = 0;
    for (let d = 0; d < 7; d++) for (const t of TYPES3) if (home(d, t)) share += SHARE[t];
    if (!share) return;
    for (const id of r.n) for (const q of NEEDS[id]?.rules || []) {
      const day = q.pct ? r.k * q.pct / 100 / 9 : q.per1000 ? r.k / 1000 * q.per1000 : q.week ? q.week / 7 : q.day;
      out.push({ who, need: id, n: q.n, max: !!q.max, cap: !!q.cap, goal: day * share, days: share, scale: r.k / avg, kcal: r.k * share, home, w: q.w });
    }
  });
  return out;
}
