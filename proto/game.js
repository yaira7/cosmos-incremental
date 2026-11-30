// ===== バージョンと更新履歴 =====
// 更新したら GAME_VERSION を1つ増やし、version.json の数字も同じにして、CHANGELOG の先頭に追記する
const GAME_VERSION = 15; // 上げるときは version.json と index.html の game.js?v= も同じ数字に（古いgame.jsが使われないように）。小さい修正はバージョンを上げず、game.js?v= だけ 9-1 のように変える
const CHANGELOG = [
  { v: 15, date: "12/1", items: [
    "2回目のビッグクランチのあと、質量ショップに「暗黒の解放」が並ぶ。買うと「暗黒」タブが開く。物質を代償にして構造（小惑星帯・惑星系・星団・銀河団）を作ると、暗黒物質が生まれる",
    "暗黒物質で強化を買える（重力・円盤・直列・法則）。上限はないけど、どれかを強化するとほかの値段も少し上がる。暗黒物質を少し払えば振り直せる",
    "構造は超新星爆発で消えるけど、暗黒物質と暗黒物質の強化はビッグクランチでも消えない。構造はそれぞれ相性のいい強化があって、たくさん持っているほどその強化がよく効く",
    "ビッグクランチの回数が増えると、質量ショップにほかの構造の解放も並ぶ（買ったらずっと残る）。回数が増えるほど、暗黒物質もたくさん生まれる",
  ] },
  { v: 14, date: "11/30", items: [
    "設定タブに「更新履歴」を追加。今までの更新を全部見返せる",
    "遊び方が変わる強化（自動形成・円盤・自動超新星など）が初めて買えるようになったら、タブとショップに「NEW」の印を付けるようにした。その行を一度見たら消える",
    "ブラックホールのタブの円盤の絵をタップすると、その円盤の説明が出るようにした（点線の円盤は、まだ作っていない円盤）",
    "便利な仕組みをまだ使っていなさそうなときに、1回だけ一言で教えるようにした",
    "宇宙の手引きに「数字の読み方」を追加（K・M・B…と、1.23e45 の読み方の一覧）。設定タブの「数字の表記」の「一覧」からも開ける",
  ], fixes: [
    "アプリを切り替えて戻ってきたとき、すぐに流れ星やUFOなどが来てしまっていたのを直した（開いたときと同じように、少し待ってから来る）",
    "部品の付け替えで、ほかの円盤に付いている部品を選ぶとそちらから外れたままになっていたのを直した。別の部品に選び直すと、元の円盤に戻る",
  ] },
  { v: 13, date: "11/30", items: [
    "質量ショップの「自動形成の記憶」を買うと、直前のブラックホールで消えた自動形成も元のレベルに戻るようにした（前は次のブラックホールからしか効かなかった）",
    "自動形成の記憶を持たずにブラックホールを作って自動形成が消えたときは、そのことをお知らせで知らせるようにした",
  ], fixes: [
    "図鑑の絵が、UFOなどをタップしたときにすぐ閉じてしまうことがあったのを直した",
    "効果音が途中から鳴らなくなることがあったのを直した",
    "開いてすぐに閉じると、進み具合が消えてしまうことがあったのを直した",
    "超新星爆発などで画面が光るとき、上の塵の表示とタブのところだけ光っていなかったのを直した",
  ] },
  { v: 12, date: "11/29", items: [
    "効果音を付けた。初めて開いたときに鳴らすかどうか聞くよ。設定タブでON・OFFと音の大きさを変えられる（この端末だけの設定）",
    "天体を観測すると、その天体の絵と説明が真ん中に出るようにした。図鑑でも、記録した天体を押すと見られる",
    "まだ図鑑にない天体が宇宙の絵に出ているときは、物質が先に進んでも、絵だけ少しの間（最大6秒）そのままにするようにした。すぐ次の絵に変わってしまって、観測が間に合わないことがあったため",
  ] },
  { v: 11, date: "11/29", items: [
    "セーブの書き出しの文字列をうんと短くした（長く遊んでも2,000字くらいまで。「COSMOS3:」から始まる）。前に書き出した文字列も、今まで通り読み込める",
    "書き出しの文字列が途中で欠けたり、1文字違ったりしていたら、読み込む前に知らせるようにした",
  ], fixes: [
    "流れ星・UFO・探査機が重ならないようにした。来る場所と向きも毎回ばらばらに",
    "パソコンなど大きい画面で、流れ星やUFOなどが速すぎたのを直した",
  ] },
  { v: 10, date: "11/29", items: [
    "宇宙の絵の天体をタップすると「観測」できるようにした。まだ観測していない天体には照準が出る。観測すると「宇宙の図鑑」に記録されて、1つにつき塵の産出 +1%（設定タブから図鑑が見られる）",
    "ときどき探査機（小惑星探査機・外宇宙探査機・宇宙望遠鏡）やUFOが飛んでくるようになった。タップすると図鑑に記録",
    "最初の超新星爆発のあと、宇宙の絵の右上に「超新星爆発の名残」が見えるようになった。星屑を集めるほど育って、ブラックホールを作れるようになると脈打つ",
    "彗星をつかまえると、星屑 ×2 か「流星群」のどちらかが起きるようにした。流星群では25秒のあいだ流れ星がたくさん流れてくる",
    "まだ開いていない「？？？」のタブを押すと、開き方を教えてくれるようにした",
  ] },
  { v: 9, date: "11/29", items: [
    "スマホでも、下にスクロールしたときにタブ（物質・超新星・ブラックホール…）が上に残るようにした。下の方でタブを切り替えると、新しいタブの一番上から表示される",
  ] },
  { v: 8, date: "11/29", items: [
    "言葉を見直した。物質を「買う」→「形成」、物質が下の段を「生む」→「産出」、「買えるだけ買う」→「まとめて形成」、「自動購入」→「自動形成」",
    "「超新星を起こす」→「超新星爆発を起こす」、「ブラックホールを起こす」→「ブラックホールを作る」",
    "降着円盤の「周」を「回転」にした（「周回」は超新星から次の超新星までの1回分のことなので、まぎれないように）",
  ] },
  { v: 7, date: "11/29", items: [
    "ブラックホールを起こす前に、ブラックホールタブの「次の節目」の？だけが残っていたのを直した",
  ] },
  { v: 6, date: "11/29", items: [
    "法則カードを8種類追加（近い節目・明るい星雲・長い直列・そろう軌道・彗星の宇宙・早い星雲・直列の宇宙・なごりの宇宙）。全部で18種類",
    "ガチャの最初の1回は、レア以上が確定するようにした",
    "「回る円盤」で、流れ星も少し早く来るようにした（ブラックホールの前でも効く）",
    "設定タブに「宇宙の記録」を追加。遊んだ時間・回数・初めて届いたとき・一番の記録が見られる。「宇宙の手引き」もボタンから開くようにした",
  ] },
  { v: 5, date: "11/29", items: [
    "降着円盤が新しくなった。円盤の1周は「刻」で数える。回っている円盤が全部同時に1周し終わると「直列」が起きて、しばらく円盤の力が3倍になる",
    "「円盤を加速」をなくして、質量ショップで「部品」を買えるようにした。部品は円盤に1つずつ付けられて、回り方や強さが変わる（加速の軸・重り・共鳴の石、ブラックホール5回で上級の部品も）",
    "ブラックホール周期の節目を追加。周期で集めた星屑が増えると、流れ星が2倍になったり、5つ目の物質「星雲」や彗星が出てきたりする（その周期の間だけ）",
    "星雲を一度でも出すと、星屑ショップの自動購入がLv5（星雲も自動で買う）まで上げられるようになる",
    "説明を整理。画面には一言だけ置いて、詳しい説明は「？」から。新しい仕組みが初めて出たときは解説カードが1回出る。設定タブの「宇宙の手引き」で全部読める",
  ] },
  { v: 4, date: "11/28", items: [
    "超新星・ブラックホール・ビッグクランチのタブに「最近の〜」の履歴を追加。タップで開くと、かかった時間ともらえた量が見られる（この版から記録を始める）",
  ] },
  { v: 3, date: "11/28", items: [
    "はじめての超新星の前に、起こすと何がいいのか（もらえる星屑・買える強化・粘りすぎると損なこと）を超新星タブに出すようにした。1回起こすと消える",
  ] },
  { v: 2, date: "11/28", items: [
    "セーブの書き出しの文字列を、大文字・小文字が変わっても読み込める形にした（「COSMOS2:」から始まる）。前の「COSMOS1:」の文字列もそのまま読み込める",
  ] },
  { v: 1, date: "11/28", items: [
    "アップデートのお知らせを出すようにした。遊んでいる途中に新しい版が出たら、画面の下に「更新する」の案内が出る",
    "輝き・重力の値段を見直した（レベルが上がるほど高くなる）",
    "ビッグクランチと法則カードを追加。条件は「1回の周回で塵1e50」と「質量を35持っていること」",
    "ブラックホールに必要な星屑が、回数に応じて増えるようにした（最初は30、そのあと200→400→800）",
    "残光は「前の周回の長さの1/3（最大60秒）」だけ続くようにした",
    "流れ星を追加（タップするといいことがある）。PCなど横に広い画面では2列で表示",
  ] },
];

// ===== バランス調整用の定数（ここをいじって遊び心地を変える） =====
// base = 最初の1個の値段、r = 1個買うごとに値段が何倍になるか、prod = 1個が毎秒生む量
const TIERS = [
  { name: "岩",   makes: "塵",   base: 10,   r: 1.15, prod: 1 },
  { name: "惑星", makes: "岩",   base: 200,  r: 1.20, prod: 0.4 },
  { name: "恒星", makes: "惑星", base: 5000, r: 1.25, prod: 0.2 },
  { name: "銀河", makes: "恒星", base: 2e5,  r: 1.30, prod: 0.1 },
  // 5つ目は、ブラックホール周期の節目（条件の1/16）で、その周期の間だけ出てくる
  { name: "星雲", makes: "銀河", base: 2e6,  r: 1.35, prod: 0.05 },
];
// ===== ブラックホール周期の節目 =====
const COMET_CHANCE = 0.2; // 節目のあと、流れ星が彗星になる確率
const COMET_NOVAS = 5;    // 彗星の効果（星屑 ×2）が続く超新星の回数
const SHOWER_TIME = 25;   // 流星群が続く秒数（彗星のもう1つの効果）
const SHOWER_REWARD = 15; // 流星群の流れ星を1つつかまえるごとに、塵の産出の何秒分がもらえるか
// その周期で集めた星屑が、ブラックホールの条件の何割かを超えると、周期の間だけ何かが出てくる
// 星屑は周期の後半に一気に増えるので、割合は 1/64・1/16・1/4 と離しておく（時間で見るとだいたい等間隔になる）
const CYCLE_MS = [
  { id: "stars2", frac: 1 / 64, name: "流れ星が2倍", desc: "流れ星が2倍の頻度で来る" },
  { id: "nebula", frac: 1 / 16, name: "星雲",       desc: "5つ目の物質「星雲」が形成できるようになる（銀河を産出する）" },
  { id: "comet",  frac: 1 / 4,  name: "彗星",       desc: "ときどき流れ星の代わりに彗星が来る。つかまえると、星屑 ×2 か流星群のどちらかが起きる" },
];
// 倍率UPの節目：最初は10個。そこから間隔が25, 50, 75…と広がる（10, 35, 85, 160, 260…）
const FIRST_MILESTONE = 10;
const MILESTONE_STEP = 25;
const MILESTONE_MULT = 2;
const SN_REQ_BASE = 500;      // 超新星に必要な恒星の量（法則カードで変わる）

const memMultAt = lv => 1 + 0.5 * lv;            // 恒星の記憶：×1 → ×1.5 → ×2 → ×2.5
const COMPRESS_RATE = 0.8;                       // 圧縮1レベルごとに、値上がり幅がこの割合になる（−20%ずつ）
const AFTERGLOW_TIME = 60;                       // 残光が続く最大の秒数
const AFTERGLOW_RATIO = 1 / 3;                   // 残光は「前の周回の長さ」のこの割合だけ続く（周回の頭だけに効くように）
const afterglowPeakAt = lv => 1 + 4 * lv;         // 超新星直後の倍率（Lv1で×5、Lv2で×9…）
// 自動形成は「今の塵のこの割合以下」の買い物しかしない（上の段を買う分を残すため）
const AUTO_BUDGET = 0.1;

// ===== ブラックホールと降着円盤 =====
const BH_REQ_BASE = 100;                              // この周期で手に入れた星屑がこれだけあると起こせる（法則カードで変わる）
// 質量は「星屑が2倍になるごとに+1」：100で2、200で3、400で4、800で5…
// 超新星層が完成して星屑の増え方が一定になると、+1までの時間がどんどん倍になるので、
// 「どこかで止めてブラックホールを作った方が得」になる
const MASS_BASE = 25;
const massBase = () => MASS_BASE * bhReqMult();
const massGainFor = sd => {
  if (sd < bhReq()) return 0;
  let g = Math.max(0, Math.floor(Math.log2(sd / massBase()))) + lawMassBonus();
  if ((S.blackholes || 0) === 0) g = Math.max(g, FIRST_BH_MASS + lawMassBonus());
  return g;
};
const massNextAt = g => massBase() * Math.pow(2, g + 1 - lawMassBonus()); // 質量が g+1 になる星屑の量
// 円盤の周期は「刻（こく）」で数える。1刻の長さは法則カードで短くなる
const KOKU_SEC = 8;                                   // 1刻の秒数（法則カードなし）。8秒で本編と同じくらいの長さになる（ロボットの計算で1回目のビッグクランチまで約12時間）
const ALIGN_KOKU = 6;                                 // 直列が続く刻数
const RINGS = [
  { name: "内側の円盤", koku: 2,  per: 0.1,  target: "塵の産出" },
  { name: "中間の円盤", koku: 6,  per: 0.04, target: "惑星・恒星・銀河の産出" },
  { name: "外側の円盤", koku: 24, per: 0.07, target: "超新星で手に入る星屑" },
];
// 円盤に付ける部品（各円盤に1つ。同じ部品は1つしか持てない）
// 基本の3つは周期を「半分」か「2倍」にするだけなので、直列は崩れない。
// はみ出し歯車だけは周期を1刻ずらすので、付ける場所によって直列が崩れる（上級の部品・パズル担当）
// 強化は強くなるだけで、周期は変わらない（ビッグクランチまでのつなぎ）
const ODD_UNLOCK_BH = 5; // はみ出し歯車が出てくるブラックホールの回数
// short：画面に出す一言／eff：レベルごとの数字（詳しい説明は手引きの「部品」）
const PARTS = [
  { id: "p_fast",   name: "加速の軸",     costs: [3, 5, 7],
    short: "速く回る。直列が起きやすくなる",
    eff: lv => `1回転の効果 ×${(0.4 + 0.1 * lv).toFixed(1)}` },
  { id: "p_weight", name: "重り",         costs: [4, 6, 8], needs: "ring1",
    short: "ゆっくり回って、大きく育つ",
    eff: lv => `1回転の効果 ×${2 + lv}` },
  { id: "p_reso",   name: "共鳴の石",     costs: [5, 7, 9], needs: "ring2",
    short: "円盤を止めて、直列のときに力を解き放つ",
    eff: lv => `直列のとき ×${3 + 2 * lv}` },
  { id: "p_odd",    name: "はみ出し歯車", costs: [5, 7, 9], unlock: () => S.blackholes >= ODD_UNLOCK_BH, advanced: true,
    short: "回転数がたくさんたまる。付ける場所で直列がずれる",
    eff: lv => `回転数 ×${1 + lv}` },
];
const partById = id => PARTS.find(p => p.id === id);
const partName = id => `${partById(id).name}${mlvl(id) > 1 ? " Lv" + mlvl(id) : ""}`;
// 質量ショップ（cost(lv)、max、needs = 先に必要な強化）
const MUPGRADES = [
  { id: "ring1",    name: "中間の円盤",       desc: `2つ目の円盤ができる。${RINGS[1].koku}刻で1回転し、1回転ごとに${RINGS[1].target}が +${RINGS[1].per}倍`, max: 1,
    cost: () => 2,                   effect: lv => lv ? "あり" : "なし" },
  { id: "ring2",    name: "外側の円盤",       desc: `3つ目の円盤ができる。${RINGS[2].koku}刻で1回転し、1回転ごとに${RINGS[2].target}が +${RINGS[2].per}倍`, max: 1, needs: "ring1",
    cost: () => 4,                   effect: lv => lv ? "あり" : "なし" },
  ...PARTS.map(p => ({ id: p.id, name: `部品：${p.name}`, desc: `${p.advanced ? "上級の部品。" : ""}${p.short}<button class="help-q" data-help="parts" aria-label="部品の説明">？</button>`,
    max: 3, part: true, needs: p.needs, unlock: p.unlock,
    cost: lv => p.costs[lv], effect: lv => lv ? p.eff(lv) : "なし" })),
  { id: "autoNova", name: "自動超新星",       desc: "恒星が決めた段階に届いたら、自動で超新星爆発を起こす", max: 1,
    cost: () => 2,                   effect: lv => lv ? "あり" : "なし" },
  { id: "keepAuto", name: "自動形成の記憶",   desc: "ブラックホールを作っても、星屑ショップの自動形成が残る", max: 1,
    cost: () => 2,                   effect: lv => lv ? "残る" : "残らない" },
];
const freshMup = () => Object.fromEntries(MUPGRADES.map(u => [u.id, 0]));
const mlvl = id => (S.mup && S.mup[id]) || 0;
const ringActive = i => S.blackholes > 0 && (i === 0 || mlvl("ring" + i) > 0);
const ringLaps = i => Math.floor((S.rings[i] || 0) + 1e-9);
// 部品を付けたときの周期（刻）と、1周でたまる周回数
const periodWith = (i, part) => {
  const b = RINGS[i].koku;
  if (part === "p_fast") return Math.ceil(b / 2);
  if (part === "p_weight") return b * 2;
  if (part === "p_odd") return b + 1;
  return b;
};
const ringPeriodK = i => periodWith(i, S.equip[i]);
const lapValueWith = part => {
  const lv = part ? Math.max(1, mlvl(part)) : 0;
  if (part === "p_fast") return 0.4 + 0.1 * lv;
  if (part === "p_weight") return 2 + lv;
  if (part === "p_odd") return 1 + lv;
  return 1;
};
const resoOn = () => S.equip.some((p, i) => p === "p_reso" && ringActive(i));
// 直列のときの倍率：共鳴の石を付けた円盤だけ大きい
const ALIGN_BASE = () => (law("sync") ? 4 + law("sync") : 3) + darkAlign(); // 直列のときの倍率（そろう軌道・直列を強めるで上がる）
const RESO_MULT = () => ALIGN_BASE() + 2 * Math.max(1, mlvl("p_reso"));
const alignMultWith = (i, eq) => eq[i] === "p_reso" ? RESO_MULT() : ALIGN_BASE();
const alignMult = () => ALIGN_BASE();
const alignLen = () => ALIGN_KOKU + law("longal");
const aligned = () => S.alignLeft > 0;
// 直列の宇宙：直列していないときは円盤の効果がない
const ringMult = i => !ringActive(i) ? 1
  : law("alignu") && !aligned() ? 1
  : 1 + RINGS[i].per * darkDisk() * lawLap() * ringLaps(i) * (aligned() ? alignMultWith(i, S.equip) : 1);
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const lcm = (a, b) => a / gcd(a, b) * b;
// 直列の間隔（刻）。円盤が2つ以上回っていないと直列は起きない
const alignEvery = periods => periods.length >= 2 ? periods.reduce(lcm) : 0;
const activeRings = () => [0, 1, 2].filter(ringActive);
// 共鳴の石を付けた円盤は止まって、直列の判定から外れる
const stoppedWith = (i, eq) => eq[i] === "p_reso";
const alignRingsWith = eq => activeRings().filter(i => !stoppedWith(i, eq));
const alignRings = () => alignRingsWith(S.equip);
// 次の直列まであと何刻か
function kokuToAlign() {
  const act = alignRings();
  const L = alignEvery(act.map(ringPeriodK));
  if (!L) return null;
  const from = Math.max(S.koku, ...act.map(i => S.ringPause[i]));
  const next = (Math.floor(from / L) + 1) * L;
  return { left: next - S.koku, every: L };
}
let alignFlashAt = 0;
// 刻を進める：区切りの刻ごとに、1周し終わった円盤に周回数を足し、全部そろったら直列
function advanceRings(dt, live) {
  const dk = dt / KOKU_SEC * lawSpin();
  const k0 = S.koku, k1 = k0 + dk;
  S.koku = k1;
  if (S.alignLeft > 0) S.alignLeft = Math.max(0, S.alignLeft - dk);
  const act = alignRings(); // 回っている円盤（止まっている円盤は周回数も増えない）
  if (!act.length) return;
  for (let k = Math.floor(k0) + 1; k <= Math.floor(k1 + 1e-9); k++) {
    let done = 0;
    for (const i of act) {
      if (k <= S.ringPause[i] || k % ringPeriodK(i) !== 0) continue;
      S.rings[i] += lapValueWith(S.equip[i]);
      done++;
    }
    if (act.length >= 2 && done === act.length) {
      // 直列は「直列の間隔の半分」までしか続かない（ずっと直列にならないように）
      const len = Math.min(alignLen(), alignEvery(act.map(ringPeriodK)) / 2);
      S.alignLeft = Math.max(0, len - (k1 - k));
      S.alignCount = (S.alignCount || 0) + 1;
      countStat("aligns");
      if (live) { alignFlashAt = performance.now(); showAlignBanner(); sfx("align"); }
    }
  }
}

// ===== ビッグクランチと法則カード =====
const CRUNCH_REQ = 1e50;         // 1回の周回で塵がこれだけ貯まったらビッグクランチを起こせる
const CRUNCH_MASS = 35;          // さらに、質量をこれだけ持っていること（使わずに貯めておく必要がある）
const crunchMassOk = () => S.mass >= CRUNCH_MASS;
const crunchReady = () => seedGainFor(S.runPeak) > 0 && crunchMassOk();
// もらえる宇宙の種：1e50で3つ、そこから塵が100億倍（e+10）になるごとに+1
const seedGainFor = peak => peak >= CRUNCH_REQ ? 3 + Math.floor((Math.log10(peak) - 50) / 10) : 0;
const GACHA_COST = 1;            // ガチャ1回に使う宇宙の種
const PITY = 10;                 // この回数のうちにエピックが出なければ、10回目はエピック確定
const LAW_MAX = 5;               // カードの最大レベル（ダブるとレベルが上がる）
const RARITY = {
  c: { name: "コモン",   weight: 65 },
  r: { name: "レア",     weight: 27 },
  e: { name: "エピック", weight: 8 },
};
// good / bad は説明文。効果そのものは下の law〜 関数で計算する
const LAWS = [
  { id: "dense",  rar: "c", name: "濃い塵",     good: lv => `塵の産出 ×${1 + lv}` },
  { id: "spin",   rar: "c", name: "回る円盤",   good: lv => `1刻が短くなる（円盤の回転 ×${(1 + 0.2 * lv).toFixed(1)}）。流れ星も少し早く来る` },
  { id: "meteor", rar: "c", name: "流れ星の夜", good: lv => `流れ星が出る間隔 ×${Math.pow(0.85, lv).toFixed(2)}` },
  { id: "cheap",  rar: "c", name: "安い星",     good: lv => `値上がり幅 −${5 * lv}%` },
  { id: "heavy",  rar: "r", name: "重い宇宙",   good: lv => `節目の倍率 ×${(1.2 + 0.1 * lv).toFixed(1)}`, bad: "値上がり幅 +30%" },
  { id: "light",  rar: "r", name: "速い光",     good: lv => `惑星・恒星・銀河の産出 ×${2 + lv}`, bad: "岩の産出 ×0.5" },
  { id: "cold",   rar: "r", name: "冷えた宇宙", good: lv => `1刻が短くなる（円盤の回転 ×${(2 + 0.5 * lv).toFixed(1)}）`, bad: "星屑ショップで残光が買えない" },
  { id: "young",  rar: "e", name: "若い宇宙",   good: lv => `超新星の星屑 ×${2 + lv}`, bad: "超新星に必要な恒星 ×10" },
  { id: "swell",  rar: "e", name: "膨らむ宇宙", good: lv => `ブラックホールの質量 +${lv}`, bad: "ブラックホールに必要な星屑 ×2" },
  { id: "silent", rar: "e", name: "静かな宇宙", good: lv => `塵の産出 ×${5 + 2 * lv}`, bad: "自動形成が効かない" },
  // ここから下はバージョン6で追加（直列・部品・周期の節目・星雲・彗星につながるカード）
  { id: "near",     rar: "c", name: "近い節目",   good: lv => `周期の節目に必要な星屑 ×${Math.pow(0.8, lv).toFixed(2)}` },
  { id: "bright",   rar: "c", name: "明るい星雲", good: lv => `星雲の産出 ×${1 + lv}` },
  { id: "longal",   rar: "c", name: "長い直列",   good: lv => `直列が続く時間 +${lv}刻` },
  { id: "sync",     rar: "r", name: "そろう軌道", good: lv => `直列のときの倍率 ×3 → ×${4 + lv}`, bad: "円盤の1回転ごとの効果 ×0.7" },
  { id: "cometu",   rar: "r", name: "彗星の宇宙", good: lv => `彗星になる確率 ${Math.round(COMET_CHANCE * 100)}% → ${40 + 10 * lv}%`, bad: "流れ星が出る間隔 ×1.5" },
  { id: "earlyneb", rar: "r", name: "早い星雲",   good: lv => `星雲が周期の最初から出てくる。星雲の産出 ×${(1 + 0.5 * (lv - 1)).toFixed(1)}`, bad: "ブラックホールに必要な星屑 ×1.5" },
  { id: "alignu",   rar: "e", name: "直列の宇宙", good: lv => `直列中に起こした超新星の星屑 ×${2 + lv}`, bad: "直列していないとき、円盤の効果がない" },
  { id: "remnant",  rar: "e", name: "なごりの宇宙", good: lv => `超新星爆発を起こしても、物質（岩〜銀河）が${5 + 5 * lv}%残る`, bad: "超新星の星屑 ×0.5" },
];
const lawById = id => LAWS.find(l => l.id === id);
// 装備している法則のレベル（装備していなければ0）
const law = id => (S.laws || []).includes(id) ? ((S.cards || {})[id] || 0) + darkLaw() : 0; // 法則を強める（暗黒物質）で小数のレベルが足される
const lawSlots = () => 2 + (S.crunches >= 3 ? 1 : 0) + (S.crunches >= 5 ? 1 : 0);
const lawRock   = () => (law("dense") ? 1 + law("dense") : 1) * (law("light") ? 0.5 : 1) * (law("silent") ? 5 + 2 * law("silent") : 1);
const lawUpper  = () => law("light") ? 2 + law("light") : 1;
const lawMs     = () => law("heavy") ? 1.2 + 0.1 * law("heavy") : 1;
const lawGrowth = () => (law("cheap") ? 1 - 0.05 * law("cheap") : 1) * (law("heavy") ? 1.3 : 1);
const lawSpin   = () => (law("spin") ? 1 + 0.2 * law("spin") : 1) * (law("cold") ? 2 + 0.5 * law("cold") : 1);
const lawSnGain = () => (law("young") ? 2 + law("young") : 1) * (law("remnant") ? 0.5 : 1)
  * (law("alignu") && aligned() ? 2 + law("alignu") : 1);
const snReq     = () => SN_REQ_BASE * (law("young") ? 10 : 1);
const bhReqMult = () => (law("swell") ? 2 : 1) * (law("earlyneb") ? 1.5 : 1);
// ブラックホールに必要な星屑は、起こすたびに倍になる（100 → 200 → 400 → 800、そこから先は800のまま）。
// ビッグクランチで回数が0に戻るので、また100から。
// 周期の後半で星屑が一気に増えるので、要求が低いままだと「届いたらすぐ起こす」が損な選択になるため
const BH_REQ_STEPS = 3;
const FIRST_BH_REQ = 30;     // 最初のブラックホール（宇宙ごと）だけは軽く。序盤のつかみなので
const FIRST_BH_MASS = 2;    // 最初のブラックホールでもらえる質量の最低保証（中間の円盤がすぐ買えるように）
const bhReq     = () => ((S.blackholes || 0) === 0 ? FIRST_BH_REQ : BH_REQ_BASE * Math.pow(2, Math.min(S.blackholes, BH_REQ_STEPS))) * bhReqMult();
const lawMassBonus = () => law("swell");
const lawStarGap = () => (law("meteor") ? Math.pow(0.85, law("meteor")) : 1) * (law("spin") ? Math.pow(0.93, law("spin")) : 1) * (law("cometu") ? 1.5 : 1);
const lawNebula = () => (law("bright") ? 1 + law("bright") : 1) * (law("earlyneb") ? 1 + 0.5 * (law("earlyneb") - 1) : 1);
const lawMsFrac = () => law("near") ? Math.pow(0.8, law("near")) : 1;
const lawLap = () => law("sync") ? 0.7 : 1;
const cometChance = () => law("cometu") ? 0.4 + 0.1 * law("cometu") : COMET_CHANCE;
const lawNoAuto  = () => law("silent") > 0;
// ===== 暗黒タブ（2回目のビッグクランチから） =====
// 物質を代償にして（払った物質は消える）「構造」を作る。構造は毎秒、暗黒物質を生む。
// 構造は超新星爆発で消える（粘るほど貯まる）。暗黒物質と、暗黒物質で買った強化は、ビッグクランチでも消えない（次の層まで）。
// 構造には相性のいい強化があって、その構造をたくさん持っているほど、その強化がよく効く。
// at = 何回目のビッグクランチから作れるか / from = 代償にする物質（TIERS の何番目か）
// base・r = n個目の値段は base × r^n（代償の物質の個数）/ dm = 1つが毎秒生む暗黒物質
const DARK_AT = 2;
const DARK = [
  // 上り幅を大きめにして「最初の1〜2個はすぐ、そこから先はだんだん遠くなる」ようにしている
  // at の回数のビッグクランチのあと、質量ショップに「暗黒の解放」が並ぶ（mass の質量で買う。買ったらずっと残る）
  // 上り幅を小さめにして、粘っている間はこまめに作れるようにしている（そのぶん1つが生む暗黒物質は少なめ）
  { id: "belt",     name: "小惑星帯", from: 0, base: 1e9,  r: 4,   dm: 0.01,  up: "dAlign", at: 2, mass: 8 },
  { id: "system",   name: "惑星系",   from: 1, base: 1e6,  r: 4,   dm: 0.025, up: "dDisk",  at: 3, mass: 10 },
  { id: "cluster",  name: "星団",     from: 2, base: 3000, r: 2,   dm: 0.025, up: "dGrav",  at: 4, mass: 12 },
  { id: "gcluster", name: "銀河団",   from: 3, base: 20,   r: 1.2, dm: 0.1,   up: null,     at: 5, mass: 15 },
];
const DARK_SYN = 0.08;   // 相性のいい構造1つごとに、強化の効果 +8%
const DUP_BASE = 20;      // 暗黒物質の強化の最初の値段
const DUP_R = 1.35;       // 1レベル上げるごとに値段 ×1.35（安く・小さく・たくさん買えるように）
const DUP_CROSS = 1.04;   // ほかの強化を1レベル上げるごとに、この強化の値段 ×1.04
const DARK_REFUND = 0.8; // 振り直すと、使った暗黒物質のこの割合が戻る
// per = 1レベルあたりの効果（相性の構造で増える）
const DUPGRADES = [
  { id: "dGrav",  name: "重力を強める",   desc: "節目1つごとの倍率に掛かる", per: 0.01,
    eff: v => `×${(1 + v).toFixed(3)}` },
  { id: "dDisk",  name: "円盤を重くする", desc: "降着円盤の1回転ごとの効果に掛かる", per: 0.05,
    eff: v => `×${(1 + v).toFixed(2)}` },
  { id: "dAlign", name: "直列を強める",   desc: "直列のときの倍率に足される", per: 0.1,
    eff: v => `+${v.toFixed(2)}` },
  { id: "dLaw",   name: "法則を強める",   desc: "組み込んでいる法則カードのレベルに足される（小数のレベルも効く。相性の構造はなし）", per: 0.03,
    eff: v => `Lv +${v.toFixed(1)}` },
];
// 暗黒物質は小さい数から始まるので、10未満は小数2桁で出す
const dmFmt = x => x < 10 ? (Math.floor(x * 100) / 100).toFixed(2) : fmt(x, true);
const freshDup = () => Object.fromEntries(DUPGRADES.map(u => [u.id, 0]));
// 質量ショップの「暗黒の解放」（小惑星帯 → 惑星系 → 星団 → 銀河団の順。1つ目を買うと暗黒タブが開く）
const darkUnlockId = k => "dk_" + DARK[k].id;
const darkUnlocked = k => mlvl(darkUnlockId(k)) > 0;
const darkOpen = () => darkUnlocked(0);
const darkShown = k => (S.crunches || 0) >= DARK[k].at; // 質量ショップに並ぶか
const DARK_UNLOCK_IDS = DARK.map((d, k) => darkUnlockId(k));
MUPGRADES.push(...DARK.map((d, k) => ({
  id: darkUnlockId(k), name: `暗黒の解放：${d.name}`, max: 1, dark: true,
  desc: `${k === 0 ? "「暗黒」タブが開いて、" : "暗黒タブで"}構造「${d.name}」（${TIERS[d.from].name}を代償に作る）が作れるようになる。ビッグクランチでも消えない`,
  needs: k > 0 ? darkUnlockId(k - 1) : undefined, unlock: () => darkShown(k),
  cost: () => d.mass, effect: lv => lv ? "解放済み" : "まだ",
})));
const dkN = k => (S.dkN && S.dkN[k]) || 0;
const dlvl = id => (S.dup && S.dup[id]) || 0;
const darkPrice = k => DARK[k].base * Math.pow(DARK[k].r, dkN(k));                 // 次の1つの値段
const darkBulk = (k, n) => darkPrice(k) * (Math.pow(DARK[k].r, n) - 1) / (DARK[k].r - 1); // n個まとめての値段
const darkMax = k => {
  const have = S.amt[DARK[k].from], r = DARK[k].r;
  if (!(have >= darkPrice(k))) return 0;
  let n = Math.floor(Math.log(have * (r - 1) / darkPrice(k) + 1) / Math.log(r));
  if (n > 0 && darkBulk(k, n) > have) n--;
  return Math.max(0, n);
};
// ビッグクランチの回数で暗黒物質が増える（2回で×1、5回で×2、10回で×3。だんだん伸びにくい）
const darkCrunchMult = () => Math.sqrt(Math.max(1, (S.crunches || 0) - 1));
const dmRate = () => darkOpen() ? DARK.reduce((s, d, k) => s + dkN(k) * d.dm, 0) * darkCrunchMult() : 0;
const dupSynK = id => DARK.findIndex(d => d.up === id);
const dupSyn = id => { const k = dupSynK(id); return k < 0 ? 1 : 1 + DARK_SYN * dkN(k); };
const dupValAt = (id, lv) => DUPGRADES.find(u => u.id === id).per * lv * dupSyn(id);
const dupVal = id => dupValAt(id, dlvl(id));
const darkGrav = () => 1 + dupVal("dGrav");
const darkDisk = () => 1 + dupVal("dDisk");
const darkAlign = () => dupVal("dAlign");
const darkLaw = () => dupVal("dLaw");
const dupCost = id => DUP_BASE * Math.pow(DUP_R, dlvl(id))
  * Math.pow(DUP_CROSS, DUPGRADES.reduce((s, u) => s + (u.id === id ? 0 : dlvl(u.id)), 0));
// 構造を作る（count は個数か "max"）。代償の物質は消える（買った数は減らないので、物質の値段は変わらない）
function buildDark(k, count) {
  if (!darkUnlocked(k)) return false;
  const n = count === "max" ? darkMax(k) : count;
  if (n <= 0) return false;
  const c = darkBulk(k, n), f = DARK[k].from;
  if (S.amt[f] < c) return false;
  S.amt[f] -= c;
  S.dkN[k] = dkN(k) + n;
  sfx("buy");
  return true;
}
function buyDup(id) {
  if (!darkOpen()) return;
  const c = dupCost(id);
  if (S.dm < c) return;
  S.dm -= c;
  S.dmSpent = (S.dmSpent || 0) + c;
  S.dup[id] = dlvl(id) + 1;
  sfx("shop");
  save();
}
// 振り直し：強化を全部Lv0に戻して、使った暗黒物質の8割を返す
function respecDark() {
  if (!(S.dmSpent > 0)) return;
  const back = S.dmSpent * DARK_REFUND;
  S.dm += back;
  S.dmSpent = 0;
  S.dup = freshDup();
  toast(`強化を振り直した。暗黒物質 +${fmt(back)} が戻った`);
  save();
}

// ビッグクランチの回数でもらえるマイルストーン
const CRUNCH_MILESTONES = [
  { at: 1, text: "法則カードとガチャが解放。法則の枠 2つ" },
  { at: 1, text: "2回目のビッグクランチから、自動化（自動形成・自動超新星・自動形成の記憶）が消えなくなる" },
  { at: 3, text: "法則の枠 +1（3つ）" },
  { at: 5, text: "法則の枠 +1（4つ）" },
  // 暗黒タブ（構造の種類が回数で増える）
  ...DARK.map(d => ({ at: d.at, text: `質量ショップに「暗黒の解放：${d.name}」が並ぶ（質量${d.mass}）${d.at === DARK_AT ? "。買うと「暗黒」タブが開く" : ""}` })),
  { at: 3, text: "ビッグクランチの回数が増えるほど、暗黒物質がたくさん生まれる" },
].sort((a, b) => a.at - b.at);

// ===== 星屑ショップ =====
// cost(lv) = 次のレベルの値段、max = 最大レベル（なしなら無限）
const UPGRADES = [
  { id: "glow",     name: "岩の輝き",   desc: "岩が産出する塵が増える",
    cost: lv => Math.ceil(Math.pow(1.7, lv)),     effect: lv => `塵の産出 ×${1 + lv}` },
  { id: "gravity",  name: "重力",       desc: "節目の倍率が強くなる",
    cost: lv => Math.ceil(2 * Math.pow(1.7, lv)), effect: lv => `節目1つごと ×${milestoneMultAt(lv).toFixed(2)}` },
  { id: "afterglow", name: "残光",      desc: `超新星の直後、塵の産出が一時的に跳ね上がる。前の周回の長さの1/3だけ続く（最大${AFTERGLOW_TIME}秒）`, max: 5,
    cost: lv => 1 + lv,               effect: lv => lv === 0 ? "なし" : `直後の塵の産出 ×${afterglowPeakAt(lv)}` },
  { id: "compress", name: "圧縮",       desc: "1個ごとの値上がりがゆるやかになる", max: 5,
    cost: lv => 5 * Math.pow(2, lv),  effect: lv => `値上がり幅 −${Math.round((1 - Math.pow(COMPRESS_RATE, lv)) * 100)}%` },
  // 星雲を一度でも出すと、Lv5（星雲も自動で形成）まで上げられるようになる
  { id: "auto",     name: "自動形成",   desc: "下の段から順に、自動で形成してくれるようになる", get max() { return S && S.nebulaSeen ? 5 : 4; },
    cost: lv => Math.pow(2, lv),      effect: lv => lv === 0 ? "なし" : TIERS.slice(0, lv).map(t => t.name).join("・") },
  { id: "memory",   name: "恒星の記憶", desc: "超新星でもらえる星屑が増える。端数は確率で+1", max: 3,
    cost: lv => [20, 50, 120][lv],    effect: lv => `獲得する星屑 ×${memMultAt(lv)}` },
];
const freshUp = () => Object.fromEntries(UPGRADES.map(u => [u.id, 0]));
const lvl = id => S.up[id] || 0;
const milestoneMultAt = lv => Math.pow(MILESTONE_MULT, 1 + lv * 0.15);
const SN_GAIN_SCALE = 10;     // 星屑がもう1つ増えるのに、恒星が何倍必要か
const OFFLINE_CAP = 24 * 3600; // 留守中に進む最大秒数
const SAVE_KEY = "cosmos-save-proto"; // 試作版は本編とセーブを分ける
// 効果音の設定（端末ごと。くわしくは「効果音」のところ）。読み込みの途中で音を鳴らそうとしても困らないように、ここで先に決めておく
const SOUND_KEY = SAVE_KEY + "-sound";
let sound = { on: null, vol: 0.6 };
try { const v = JSON.parse(localStorage.getItem(SOUND_KEY)); if (v && typeof v === "object") Object.assign(sound, v); } catch (e) {}

// ===== 記録 =====
const HIST_MAX = { nova: 10, bh: 5, crunch: 5 };
const freshHist = () => ({ nova: [], bh: [], crunch: [] });
// play: 画面を開いていた時間（秒）、away: 閉じていた時間（秒、上限なし）
// first: 初めて超新星・ブラックホール・ビッグクランチに届いたときの { play, away, at(日時) }
// total：合計の回数（ブラックホール・直列・ガチャ。バージョン6から数える）／best：一番の記録
const freshStats = () => ({ play: 0, away: 0, first: {}, total: { bh: 0, aligns: 0, pulls: 0 }, best: { novaRate: 0, bhCycle: 0 }, totalSince: 6 });
function countStat(k) { S.stats.total[k] = (S.stats.total[k] || 0) + 1; }
let histVer = 0; // 履歴が変わったら増やす（表示の作り直し用）
function pushHist(kind, entry) {
  const list = S.hist[kind] || (S.hist[kind] = []);
  list.unshift(entry);
  if (list.length > HIST_MAX[kind]) list.length = HIST_MAX[kind];
  histVer++;
}
function markFirst(kind) {
  if (S.stats.first[kind]) return;
  S.stats.first[kind] = { play: Math.round(S.stats.play), away: Math.round(S.stats.away), at: Date.now() };
}
// 留守中の自動超新星は1行にまとめる
let awayNova = null;

// ===== 状態 =====
function freshState() {
  return {
    // 超新星やブラックホールのたびに最初の岩を買う手間を省くため、岩1個を持った状態で始まる
    dust: 0,
    amt: [1, 0, 0, 0, 0],
    bought: [1, 0, 0, 0, 0],
    cycleMsSeen: 0,     // この周期で知らせた節目の数
    cometBoost: 0,      // 彗星の効果が残っている超新星の回数（星屑 ×2）
    nebulaSeen: false,  // 星雲を一度でも出したか（自動形成のLv5が解放される。ずっと残る）
    firstPullDone: false, // ガチャを一度でも引いたか（最初の1回はレア以上確定）
    obs: {},            // 観測して図鑑に記録した天体（ずっと残る）
    helpSeen: null,     // もう出した解説カード（null＝まだ決めていない）
    stardust: 0,        // 手持ちの星屑（ショップで使う）
    stardustTotal: 0,   // これまでに手に入れた星屑の合計（次の層で使う予定）
    supernovas: 0,
    up: freshUp(),
    autoOn: true,
    afterglow: 0,       // 残光の残り秒数
    afterglowMax: 0,    // 今回の残光の長さ（前の周回の長さの1/3、最大60秒）
    memV2: true,        // 恒星の記憶が掛け算版になってからのセーブか
    compV2: true,       // 圧縮が値上げされてからのセーブか
    novaSeen: false,
    cycleStardust: 0,   // 今のブラックホール周期で手に入れた星屑
    mass: 0,            // 手持ちの質量（質量ショップで使う）
    massTotal: 0,
    blackholes: 0,
    bhSeen: false,
    rings: [0, 0, 0],   // 各円盤の回転数（小数部分は今の回転の進み具合）
    mup: freshMup(),
    autoNovaOn: true,
    bhNotified: false,  // この周期で「ブラックホールを作れる」を知らせたか
    windBoost: 0,       // 流れ星の追い風の残り秒数
    runPeak: 0,         // この周回で貯まった塵の最高値（ビッグクランチの条件）
    crunchNotified: false,
    seeds: 0,           // 宇宙の種（ガチャに使う）
    cards: {},          // 持っている法則カード { id: レベル }
    laws: [],           // 今の宇宙に組み込んでいる法則
    crunches: 0,
    crunchSeen: false,
    pity: 0,            // エピックが出ていない回数
    lastPull: null,     // 最後に引いたカード（表示用）
    lawDraft: null,     // 次の宇宙の法則の下書き（null なら今の法則のまま）
    choosing: false,    // ビッグクランチ後、法則を選ぶ画面を開いている（この間は時間が止まる）
    chooseOnCrunch: true, // ビッグクランチ後に法則を選ぶ画面を出すか（設定）
    flashOn: true,      // 超新星などで画面をフラッシュさせるか
    starsCaught: 0,     // 流れ星をつかまえた回数
    seenVersion: GAME_VERSION, // お知らせを読んだバージョン
    costV3: true,       // 輝き・重力が値上げされてからのセーブか
    hintOn: true,       // 起こしどきのヒントを出すか（ブラックホール後のみ）
    autoNovaAt: 3,      // 自動超新星：星屑がこの数以上もらえるときに起こす
    runTime: 0,         // この周回（前の超新星から）の経過秒数
    bhTime: 0,          // 今のブラックホール周期の経過秒数（超新星では消えない）
    koku: 0,            // このブラックホール周期の経過刻数（円盤の時計）
    ringPause: [0, 0, 0], // 部品を付け替えた円盤は、この刻まで止まる
    alignLeft: 0,       // 直列の残り刻数
    alignCount: 0,      // このブラックホール周期で起きた直列の回数
    equip: [null, null, null], // 円盤に付けている部品
    bhNovas: 0,         // 今のブラックホール周期で起こした超新星の回数
    newSeen: {},        // 「NEW」を見たことがある、遊び方が変わる強化
    hintsShown: {},     // 止まってそうなときの1行のお知らせを出したもの
    dkN: [0, 0, 0, 0],  // 暗黒タブの構造の数（小惑星帯・惑星系・星団・銀河団）。超新星爆発で消える
    dm: 0,              // 手持ちの暗黒物質（ビッグクランチでも消えない）
    dmTotal: 0,         // これまでに生まれた暗黒物質の合計
    dup: freshDup(),    // 暗黒物質の強化（ビッグクランチでも消えない）
    dmSpent: 0,         // 強化に使った暗黒物質（振り直しで8割戻る）
    dupV2: true,        // 暗黒物質の強化が値上げ（最初の値段 50→200）されてからのセーブか
    dupV3: true,        // 暗黒物質の強化を「安く・小さく・たくさん」にしてからのセーブか（p25）
    autoLost: 0,        // 直前のブラックホールで消えた自動形成のレベル（あとから「自動形成の記憶」を買ったら、ここまで戻す）
    crunchTime: 0,      // 今の宇宙（前のビッグクランチから）の経過秒数
    hist: freshHist(),  // 最近の超新星・ブラックホール・ビッグクランチの記録（画面の履歴用）
    stats: freshStats(), // 遊んだ時間の合計と、初めて届いたときの記録（セーブにだけ残す。調整用）
    runBestRate: 0,     // この周回で一番よかった「1分あたりの星屑」
    runLastBase: 0,     // この周回で最後に届いた獲得量（+1, +2…）
    runJumpRate: 0,     // 最後に獲得量が+1されたときの「1分あたりの星屑」
    last: Date.now(),
    notation: "suffix",
    speed: 1,
  };
}
let S = freshState();

// ===== 計算 =====
// 購入数 b に対して「何回節目を越えたか」「直前の節目」「次の節目」を返す
function msInfo(b) {
  let n = 0, prev = 0, next = FIRST_MILESTONE;
  while (b >= next) { n++; prev = next; next += MILESTONE_STEP * n; }
  return { n, prev, next };
}
const milestoneMult = () => milestoneMultAt(lvl("gravity")) * lawMs() * darkGrav();
const msMult = i => Math.pow(milestoneMult(), msInfo(S.bought[i]).n); // 節目による倍率
const glowMult = i => i === 0 ? 1 + lvl("glow") : 1;                  // 岩の輝き（岩だけ）
// 残光：超新星直後に最大、afterglowMax秒かけて×1まで直線的に下がる（岩だけ）
const afterglowMult = i => {
  if (i !== 0 || !S.afterglow || lvl("afterglow") === 0 || law("cold")) return 1;
  const len = S.afterglowMax || AFTERGLOW_TIME;
  return 1 + (afterglowPeakAt(lvl("afterglow")) - 1) * Math.min(1, S.afterglow / len);
};
const diskMult = i => i === 0 ? ringMult(0) : ringMult(1);           // 降着円盤（内側は塵、中間は上の段）
// 流れ星の「追い風」：決まった秒数だけ塵の産出が上がる
const WIND_TIME = 30, WIND_MULT = 3;
const windMult = i => i === 0 && S.windBoost > 0 ? WIND_MULT : 1;
const lawMult = i => i === 0 ? lawRock() : lawUpper() * (i === 4 ? lawNebula() : 1);
// 図鑑：1つ記録するごとに塵の産出 +1%（種類はこれからも増えるので小さめ）
const OBS_BONUS = 0.01;
const obsMult = i => i === 0 ? 1 + OBS_BONUS * obsCount() : 1;
const mult = i => msMult(i) * glowMult(i) * afterglowMult(i) * diskMult(i) * windMult(i) * lawMult(i) * obsMult(i);
// ===== 数字の安全装置 =====
// JavaScriptの数値は約1.8e308を超えると「Infinity（∞）」になり、0×∞ = NaN などで計算が壊れる。
// セーブにもnullとして書かれてしまうので、すべての量を NUM_CAP で頭打ちにする。
const NUM_CAP = 1e300;
const safeNum = x => (typeof x !== "number" || Number.isNaN(x)) ? 0 : Math.max(-NUM_CAP, Math.min(NUM_CAP, x));
let capWarned = false;
function clampState() {
  let hit = false;
  const c = x => { const v = safeNum(x); if (v >= NUM_CAP) hit = true; return v; };
  S.dust = c(S.dust);
  S.amt = S.amt.map(c);
  S.bought = S.bought.map(x => safeNum(x));
  ["stardust", "stardustTotal", "cycleStardust", "mass", "massTotal", "seeds", "runPeak", "runTime", "runBestRate", "runJumpRate", "dm", "dmTotal", "dmSpent"]
    .forEach(k => { S[k] = c(S[k]); });
  S.rings = (S.rings || [0, 0, 0]).map(x => safeNum(x));
  if (hit && !capWarned) {
    capWarned = true;
    toast("数字が上限（1e300）に届いたので、そこで止めています");
  }
}

const rateOf = i => {
  if (!(S.amt[i] > 0)) return 0;                      // 0 × ∞ = NaN を避ける
  return Math.min(NUM_CAP, S.amt[i] * TIERS[i].prod * Math.min(NUM_CAP, mult(i))); // その段が毎秒生む量
};
// 圧縮で値上がり幅（r − 1）が1レベルごとに10%ずつ縮む
const rOf = i => 1 + (TIERS[i].r - 1) * Math.pow(COMPRESS_RATE, lvl("compress")) * lawGrowth();
const price = i => TIERS[i].base * Math.pow(rOf(i), S.bought[i]);
// n個まとめて買うときの合計（等比数列の和）
const bulkCost = (i, n) => price(i) * (Math.pow(rOf(i), n) - 1) / (rOf(i) - 1);
// 今の塵で何個まで買えるか
const maxAffordable = i => {
  const r = rOf(i);
  let n = Math.floor(Math.log(S.dust * (r - 1) / price(i) + 1) / Math.log(r));
  if (n > 0 && bulkCost(i, n) > S.dust) n--; // 丸め誤差で1個多く出たとき用
  return Math.max(0, n);
};
const msOn = id => {
  if (id === "nebula" && law("earlyneb")) return true; // 早い星雲：周期の最初から
  const m = CYCLE_MS.find(x => x.id === id);
  return S.blackholes > 0 && S.cycleStardust >= bhReq() * m.frac * lawMsFrac();
};
const msCount = () => CYCLE_MS.filter(m => msOn(m.id)).length;
const tierShown = i => i < 4 || msOn("nebula");
const unlocked = i => tierShown(i) && (i === 0 || S.bought[i - 1] > 0);
const dustPerSec = () => rateOf(0);
// 恒星がsnReq()で1つ、その10倍で2つ、100倍で3つ…
const snBase = () => S.amt[2] >= snReq() ? Math.floor(Math.log(S.amt[2] / snReq()) / Math.log(SN_GAIN_SCALE)) + 1 : 0;
const snExpected = () => snBase() * memMultAt(lvl("memory")) * ringMult(2) * lawSnGain();   // 端数込みの獲得量
const snGain = () => Math.max(snBase() > 0 ? 1 : 0, Math.floor(snExpected())); // 最低保証の獲得量（届いていれば最低1）
// 表示用：端数があるときは「3〜4」のように幅で出す
const snGainText = () => {
  const x = snExpected(), lo = Math.floor(x), hi = Math.ceil(x);
  return lo === hi ? fmt(lo) : `${fmt(lo)}〜${fmt(hi)}`;
};
// 実際にもらえる量：端数の分は確率で+1（2.5なら半々で2か3）
const rollGain = () => {
  const x = snExpected();
  return Math.floor(x) + (Math.random() < x - Math.floor(x) ? 1 : 0);
};

function tick(dt) {
  // 上の段から順に足す（下の段が同じフレームで二重に増えないように）
  const r = TIERS.map((_, i) => rateOf(i));
  S.dust += r[0] * dt;
  for (let i = 1; i < TIERS.length; i++) S.amt[i - 1] += r[i] * dt;
  if (S.afterglow > 0) S.afterglow = Math.max(0, S.afterglow - dt);
  if (S.windBoost > 0) S.windBoost = Math.max(0, S.windBoost - dt);
  if (S.dust > S.runPeak) S.runPeak = S.dust;
  S.runTime += dt;
  S.bhTime += dt;
  S.crunchTime += dt;
  const rate = runRate();
  if (rate > S.runBestRate) S.runBestRate = rate;
  const base = snBase();
  if (base > S.runLastBase) { S.runLastBase = base; S.runJumpRate = rate; }
  advanceRings(dt, !offlineRunning);
  const dr = dmRate();
  if (dr > 0) { S.dm += dr * dt; S.dmTotal += dr * dt; }
  autoBuy(dt); // 留守中の計算でも自動形成が動く
  clampState();
}

// count は個数、"max" なら買えるだけ
// 買ったときの演出用
let buyingAuto = false, pulseAt = -1e9, msPulseAt = -1e9;
function buy(i, count) {
  const msBefore = msInfo(S.bought[i]).n;
  const ok = buyCore(i, count);
  if (ok && !buyingAuto) {
    const t = performance.now();
    pulseAt = t;
    const msAfter = msInfo(S.bought[i]).n;
    if (msAfter > msBefore) { msPulseAt = t; sfx("milestone", msAfter); }
    else sfx("buy");
  }
  return ok;
}
function buyCore(i, count) {
  if (!unlocked(i)) return false;
  const n = count === "max" ? maxAffordable(i) : count;
  if (n <= 0) return false;
  const cost = bulkCost(i, n);
  if (S.dust < cost) return false;
  S.dust -= cost;
  S.amt[i] += n;
  S.bought[i] += n;
  return true;
}

function buyMax() {
  // そのとき一番安いものから1個ずつ買っていく
  for (let guard = 0; guard < 5000; guard++) {
    let best = -1;
    for (let i = 0; i < TIERS.length; i++) {
      if (unlocked(i) && S.dust >= price(i) && (best < 0 || price(i) < price(best))) best = i;
    }
    if (best < 0) break;
    buy(best, 1);
  }
}

// 超新星・ブラックホールで消えないもの
const META_KEYS = ["newSeen", "hintsShown", "obs", "firstPullDone", "nebulaSeen", "helpSeen", "equip", "hist", "stats", "crunchTime", "seenVersion", "lawDraft", "chooseOnCrunch", "starsCaught", "costV3", "flashOn", "seeds", "cards", "laws", "crunches", "crunchSeen", "pity", "lastPull", "windBoost", "notation", "speed", "last", "mass", "massTotal", "blackholes", "bhSeen", "mup", "autoNovaOn", "autoNovaAt", "hintOn", "supernovas", "stardustTotal", "memV2", "compV2", "autoLost", "dm", "dmTotal", "dup", "dmSpent"];
function keepMeta() { const k = {}; META_KEYS.forEach(key => k[key] = S[key]); return k; }

// silent: 留守中の計算など、何も出さない / auto: 自動超新星（フラッシュとお知らせは出さず、保存はいつものタイミングで）
function supernova(silent, auto) {
  if (snGain() <= 0) return;
  let g = rollGain();
  if (S.cometBoost > 0 && g > 0) { g *= 2; S.cometBoost--; }
  // 残光の長さは、終わった周回の長さで決まる（周回が短いほど、残光も短い）
  const glowLen = Math.min(AFTERGLOW_TIME, S.runTime * AFTERGLOW_RATIO);
  const sg = safeNum(g);
  if (silent) {
    // 留守中：まとめて1行にする
    if (!awayNova) awayNova = { n: 0, t: 0, g: 0 };
    awayNova.n++; awayNova.t += S.runTime; awayNova.g += sg;
  } else {
    pushHist("nova", { no: S.supernovas + 1, t: Math.round(S.runTime * 10) / 10, g: sg, auto: auto ? 1 : 0 });
    sfx(auto ? "novaAuto" : "nova");
    if (S.runTime >= 1) S.stats.best.novaRate = Math.max(S.stats.best.novaRate || 0, sg / S.runTime * 60);
  }
  markFirst("nova");
  if (!silent && !auto) toast(S.supernovas === 0
    ? `はじめての超新星！ 星屑 +${fmt(g)}。下の星屑ショップで強化を買おう`
    : `超新星！ 星屑 +${fmt(g)}`);
  const keep = Object.assign(keepMeta(), {
    stardust: S.stardust + g, stardustTotal: S.stardustTotal + g, supernovas: S.supernovas + 1,
    cycleStardust: S.cycleStardust + g, bhNotified: S.bhNotified, bhTime: S.bhTime, bhNovas: S.bhNovas + 1, cycleMsSeen: S.cycleMsSeen, cometBoost: S.cometBoost, koku: S.koku, ringPause: S.ringPause, alignLeft: S.alignLeft, alignCount: S.alignCount, rings: S.rings, up: S.up, autoOn: S.autoOn, novaSeen: true,
  });
  const prevAmt = S.amt.slice();
  S = Object.assign(freshState(), keep);
  S.afterglow = glowLen;
  S.afterglowMax = glowLen;
  // なごりの宇宙：物質の一部が残る（買った数は0に戻るので、値段は安いまま）
  if (law("remnant")) {
    const keepRate = (5 + 5 * law("remnant")) / 100;
    for (let i = 0; i < 4; i++) S.amt[i] = Math.max(S.amt[i], Math.floor(prevAmt[i] * keepRate));
  }
  if (!silent && !auto) { flash(); save(); }
}

// 1分あたりに稼げる星屑（今超新星したら）
const runRate = () => S.runTime > 0 && snGain() > 0 ? snExpected() / S.runTime * 60 : 0;
// 獲得量は恒星10倍ごとに+1なので、効率は「+1されるたびに跳ねて、次の+1まで下がる」をくり返す。
// 最後に+1されたときの効率が、それまでの最高に届かなかったら、粘るほど損している合図
// ヒントはブラックホールを作ったあと、設定でONのときだけ（最初は自分でタイミングを決めてほしいので）
const hintActive = () => S.blackholes > 0 && S.hintOn !== false;
const pastPeak = () => S.runLastBase >= 2 && S.runJumpRate < S.runBestRate * 0.98;
const fmtTime = sec => `${Math.floor(sec / 60)}分${String(Math.floor(sec % 60)).padStart(2, "0")}秒`;

// 自動超新星：基準に届いていたら起こす
function autoNova(silent) {
  if (!mlvl("autoNova") || !S.autoNovaOn) return;
  // 星屑の量（倍率や端数で変わる）ではなく、恒星が何段階目に届いたかで判定する
  if (snBase() >= S.autoNovaAt) supernova(silent, true);
}

function blackhole() {
  const g = massGainFor(S.cycleStardust);
  if (g <= 0) return;
  sfx("bh");
  pushHist("bh", { no: S.blackholes + 1, t: Math.round(S.bhTime), novas: S.bhNovas, g: safeNum(g) });
  markFirst("bh");
  countStat("bh");
  if (S.bhTime > 0 && (!S.stats.best.bhCycle || S.bhTime < S.stats.best.bhCycle)) S.stats.best.bhCycle = Math.round(S.bhTime);
  const up = freshUp();
  const kept = mlvl("keepAuto") > 0;
  if (kept) up.auto = lvl("auto");
  // 自動形成の記憶を持っていなくて、自動形成が消えたときは、そのレベルを覚えておく
  const autoLost = kept ? 0 : lvl("auto");
  const keep = Object.assign(keepMeta(), {
    mass: S.mass + g, massTotal: S.massTotal + g, blackholes: S.blackholes + 1, bhSeen: true,
    up, autoOn: S.autoOn, novaSeen: true, autoLost,
  });
  S = Object.assign(freshState(), keep);
  const msg = S.blackholes === ODD_UNLOCK_BH ? `ブラックホール！ 質量 +${fmt(g)}。質量ショップに上級の部品「はみ出し歯車」が出てきた` : `ブラックホール！ 質量 +${fmt(g)}`;
  // 自動形成が消えたときの1行は見落とされないように、説明カードなどが閉じてから出す（最初のブラックホールでは説明カードが出るため）
  if (autoLost > 0) toastWhenFree(`${msg}\n自動形成もリセットされた。星屑ショップで買い直せるよ`, 6000);
  else toast(msg);
  flash(true);
  save();
  buildTiers();
}

// ビッグクランチで消えないもの（設定・記録・法則カードまわり）
const CRUNCH_KEYS = ["obs", "firstPullDone", "nebulaSeen", "helpSeen", "hist", "stats", "seenVersion", "chooseOnCrunch", "starsCaught", "costV3", "flashOn", "notation", "speed", "last", "hintOn", "supernovas", "stardustTotal", "memV2", "compV2",
  "seeds", "cards", "laws", "pity", "lastPull", "autoNovaOn", "autoNovaAt", "autoOn", "windBoost", "newSeen", "hintsShown", "dm", "dmTotal", "dup", "dmSpent"];
// ビッグクランチと「法則を変えて作り直す」で共通の、宇宙のリセット
const keepAutomationNow = () => S.crunches >= 1; // 1回目のビッグクランチのあとからは、自動化が消えない
function resetUniverse(extra) {
  const k = {};
  CRUNCH_KEYS.forEach(key => k[key] = S[key]);
  const up = freshUp(), mup = freshMup();
  if (keepAutomationNow()) {
    up.auto = lvl("auto");
    mup.autoNova = mlvl("autoNova");
    mup.keepAuto = mlvl("keepAuto");
  }
  DARK_UNLOCK_IDS.forEach(id => { mup[id] = mlvl(id); }); // 暗黒の解放は一度買ったらずっと残る
  Object.assign(k, { crunches: S.crunches, crunchSeen: true, novaSeen: true, bhSeen: true, up, mup }, extra);
  S = Object.assign(freshState(), k);
}
function bigCrunch() {
  const g = seedGainFor(S.runPeak);
  if (g <= 0 || !crunchMassOk()) return;
  const choose = S.chooseOnCrunch !== false;
  sfx("crunch");
  pushHist("crunch", { no: S.crunches + 1, t: Math.round(S.crunchTime), bhs: S.blackholes, g: safeNum(g) });
  markFirst("crunch");
  resetUniverse({ seeds: S.seeds + g, crunches: S.crunches + 1 });
  const newDark = DARK.find(d => d.at === S.crunches);
  if (newDark) toastWhenFree(`質量ショップに「暗黒の解放：${newDark.name}」が並んだ（質量${newDark.mass}）`, 6000);
  if (choose) { S.choosing = true; S.lawDraft = S.laws.slice(); }
  toast(`ビッグクランチ！ 宇宙の種 +${fmt(g)}`);
  flash(true);
  save();
  buildTiers();
  if (choose) openChooser();
}
// 下書きの法則で宇宙を作り直す（ビッグクランチと同じリセット、宇宙の種はもらえない）
function rebuildUniverse() {
  if (!draftChanged()) return;
  const laws = currentDraft().slice();
  resetUniverse({ laws, lawDraft: null });
  toast("新しい法則で宇宙を作り直した");
  flash(true);
  save();
  buildTiers();
}
// 法則を選ぶ画面で「始める」：時間を動かし始める
function startUniverse(laws) {
  S.laws = laws.slice(0, lawSlots());
  S.lawDraft = null;
  S.choosing = false;
  S.last = Date.now();
  closeChooser();
  save();
  render();
}

// ===== アップデートのお知らせ =====
// 開いたとき、前回より新しい版なら変更点を、セーブを書き換えたならその説明を出す
function showUpdateNotice() {
  const news = CHANGELOG.filter(c => c.v > (S.seenVersion || 0)).slice(0, 5);
  const notes = migrationNotes.slice();
  migrationNotes = [];
  if (!news.length && !notes.length) { S.seenVersion = GAME_VERSION; return; }
  const box = $("noticeBody");
  box.innerHTML = "";
  if (notes.length) {
    const h = document.createElement("p");
    h.className = "notice-reset";
    h.textContent = "進み具合に関わる変更があります";
    box.appendChild(h);
    const ul = document.createElement("ul");
    ul.className = "notice-list reset";
    notes.forEach(t => { const li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
    box.appendChild(ul);
  }
  news.forEach(c => {
    const h = document.createElement("p");
    h.className = "notice-ver num";
    h.textContent = `バージョン ${c.v}（${c.date}）`;
    box.appendChild(h);
    const ul = document.createElement("ul");
    ul.className = "notice-list";
    c.items.forEach(t => { const li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
    box.appendChild(ul);
  });
  $("updateNotice").hidden = false;
}
function closeUpdateNotice() {
  $("updateNotice").hidden = true;
  S.seenVersion = GAME_VERSION;
  save();
}
// 遊んでいる途中に新しい版が出ていないか、ときどき確かめる（version.json の数字と比べる）
async function checkNewVersion() {
  try {
    const r = await fetch(`version.json?t=${Date.now()}`, { cache: "no-store" });
    if (!r.ok) return;
    const j = await r.json();
    if (typeof j.version === "number" && j.version > GAME_VERSION) {
      $("newVersionBar").hidden = false;
      document.body.classList.add("has-update");
    }
  } catch (e) { /* ファイルとして開いているときなどは確かめない */ }
}
setInterval(() => { if (!document.hidden) checkNewVersion(); }, 5 * 60 * 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkNewVersion(); });

// ===== 法則の下書き =====
const currentDraft = () => S.lawDraft || S.laws;
const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));
const draftChanged = () => !!S.lawDraft && !sameSet(S.lawDraft, S.laws);

// ガチャ：レア度を決めてから、そのレア度のカードを1枚選ぶ
function pullLaw() {
  if (S.seeds < GACHA_COST) return null;
  S.seeds -= GACHA_COST;
  let rar;
  // 最初の1回はレア以上確定（コモンだけだと法則の楽しさが伝わりにくいので）
  const first = !S.firstPullDone;
  S.firstPullDone = true;
  if (S.pity >= PITY - 1) rar = "e";
  else if (first) rar = Math.random() * (RARITY.r.weight + RARITY.e.weight) < RARITY.e.weight ? "e" : "r";
  else {
    let x = Math.random() * 100;
    rar = x < RARITY.e.weight ? "e" : x < RARITY.e.weight + RARITY.r.weight ? "r" : "c";
  }
  S.pity = rar === "e" ? 0 : S.pity + 1;
  const pool = LAWS.filter(l => l.rar === rar);
  const card = pool[Math.floor(Math.random() * pool.length)];
  const before = S.cards[card.id] || 0;
  let result;
  if (before === 0) { S.cards[card.id] = 1; result = "new"; }
  else if (before < LAW_MAX) { S.cards[card.id] = before + 1; result = "up"; }
  else { S.seeds += GACHA_COST; result = "max"; } // 最大レベルのダブりは種を返す
  S.lastPull = { id: card.id, result, lv: S.cards[card.id] };
  sfx("pull", rar);
  countStat("pulls");
  save();
  return S.lastPull;
}
// カードを付け外しすると、今の法則ではなく下書きが変わる（使うには作り直しが必要）
function toggleLaw(id) {
  const d = currentDraft().slice();
  const i = d.indexOf(id);
  if (i >= 0) d.splice(i, 1);
  else if (d.length < lawSlots() && S.cards[id]) d.push(id);
  S.lawDraft = d;
  if (!S.choosing && sameSet(d, S.laws)) S.lawDraft = null; // 今と同じに戻ったら下書きは消す
  save();
}

function buyMassUpgrade(u) {
  const lv = mlvl(u.id);
  if (lv >= u.max) return;
  if (u.needs && !mlvl(u.needs)) return;
  if (u.unlock && !u.unlock()) return;
  const c = u.cost(lv);
  if (S.mass < c) return;
  S.mass -= c;
  S.mup[u.id] = lv + 1;
  // 自動形成の記憶：次のブラックホールからだけでなく、直前のブラックホールで消えた自動形成も戻す
  if (u.id === "keepAuto" && S.autoLost > 0) {
    const back = S.autoLost;
    S.up.auto = Math.max(lvl("auto"), back);
    S.autoLost = 0;
    toast(`自動形成の記憶：ブラックホールで消えた自動形成が戻った（Lv${back}）`);
  }
  if (u.dark && u.id !== DARK_UNLOCK_IDS[0]) toast(`暗黒タブで構造「${DARK[DARK_UNLOCK_IDS.indexOf(u.id)].name}」が作れるようになった`);
  sfx("shop");
  save();
}

// 法則のせいで買えない強化（冷えた宇宙では残光が買えない）
const upgradeBlocked = u => u.id === "afterglow" && law("cold") > 0;
function buyUpgrade(u) {
  if (upgradeBlocked(u)) return;
  const lv = lvl(u.id);
  if (u.max !== undefined && lv >= u.max) return;
  const c = u.cost(lv);
  if (S.stardust < c) return;
  S.stardust -= c;
  S.up[u.id] = lv + 1;
  sfx("shop");
  save();
}

// この段が今、自動形成されているか（表示用）
const autoActive = i => i < lvl("auto") && S.autoOn && !lawNoAuto();
// 自動形成：解放された段を、上の段から順に買う。ただし1回の買い物は今の塵のAUTO_BUDGET以下だけ
let autoTimer = 0;
function autoBuy(dt) {
  const n = lvl("auto");
  if (n === 0 || !S.autoOn || lawNoAuto()) return;
  autoTimer += dt;
  if (autoTimer < 0.5) return;
  autoTimer = 0;
  buyingAuto = true;
  for (let i = Math.min(n, TIERS.length) - 1; i >= 0; i--) {
    for (let guard = 0; guard < 200; guard++) {
      if (!unlocked(i) || price(i) > S.dust * AUTO_BUDGET) break;
      buy(i, 1);
    }
  }
  buyingAuto = false;
}

// ===== 数字の表記 =====
const SUF = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"];
function fmt(n, decimals) {
  if (!isFinite(n)) return "∞";
  if (n < 1000) {
    if (decimals && n < 100) return n.toFixed(1);
    return Math.floor(n).toString();
  }
  const e = Math.floor(Math.log10(n));
  const g = Math.floor(e / 3);
  if (S.notation === "suffix" && g < SUF.length) {
    return (n / Math.pow(10, g * 3)).toFixed(2) + SUF[g];
  }
  return (n / Math.pow(10, e)).toFixed(2) + "e" + e;
}

// ===== セーブ（Claudeのアーティファクト用ストレージ。自分で公開するときはここをlocalStorageに差し替え） =====
// セーブはブラウザのlocalStorage（遊ぶ人ごと・端末ごとに別々）。使えない環境では何もしない
// 保存に失敗したら画面に警告を出す（黙って消えるのを防ぐ）
let storageOk = true;
function setStorageOk(ok) {
  if (ok === storageOk) return;
  storageOk = ok;
  const w = document.getElementById("storageWarn");
  if (w) w.hidden = ok;
}
// セーブを読み込み終わるまでは保存しない。開いた直後（ほかのタブを確かめている0.4秒）に画面を閉じたりアプリを切り替えたりすると、
// まだ「最初の状態」のまま保存されて、進み具合が消えてしまうため
let saveReady = false;
async function save() {
  if (!tabActive || !saveReady) return; // 別のタブに譲ったあと・読み込む前は保存しない
  clampState();
  const json = JSON.stringify(S);
  try {
    localStorage.setItem(SAVE_KEY, json);
    // 書いたものが本当に読めるかまで確認する
    if (localStorage.getItem(SAVE_KEY) === json) { setStorageOk(true); return; }
  } catch (e) {}
  if (window.storage) {
    try { await window.storage.set(SAVE_KEY, json, false); setStorageOk(true); return; } catch (e) {}
  }
  setStorageOk(false);
}

// ===== 同じゲームを複数のタブで開いたとき =====
// 先に開いていたタブが優先。あとから開いたタブは止まった状態で始まり、「このタブで遊ぶ」を押すと、
// 前のタブが保存してから止まり、こちらに切り替わる（Claudeの画面のプレビューなどで勝手に切り替わらないように）
const TAB_ID = Math.random().toString(36).slice(2);
let tabActive = true;
let tabChannel = null;
try { tabChannel = new BroadcastChannel("cosmos-tabs-proto"); } catch (e) {}
let handoffWaiter = null, aliveWaiter = null;
function tabSend(msg) { if (tabChannel) { try { tabChannel.postMessage(msg); } catch (e) {} } }
if (tabChannel) {
  tabChannel.onmessage = ev => {
    const m = ev.data || {};
    if (m.id === TAB_ID) return;
    if (m.type === "ping" && tabActive) {
      tabSend({ type: "alive", id: TAB_ID });
    } else if (m.type === "alive" && aliveWaiter) {
      aliveWaiter();
    } else if (m.type === "hello" && tabActive) {
      S.last = Date.now();
      save();                 // 最新の状態を残してから
      tabActive = false;      // このタブは止める
      document.getElementById("tabCover").hidden = false;
      tabSend({ type: "handoff", id: TAB_ID });
    } else if (m.type === "handoff" && handoffWaiter) {
      handoffWaiter();
    }
  };
}
// ほかに遊んでいるタブがあるか確かめる（あればtrue）
function otherTabAlive() {
  if (!tabChannel) return Promise.resolve(false);
  tabSend({ type: "ping", id: TAB_ID });
  return new Promise(resolve => {
    const timer = setTimeout(() => { aliveWaiter = null; resolve(false); }, 400);
    aliveWaiter = () => { aliveWaiter = null; clearTimeout(timer); resolve(true); };
  });
}
// ほかのタブに「今からこっちで遊ぶ」と知らせ、保存し終わるのを少し待つ
function claimTab() {
  tabActive = true;
  tabSend({ type: "hello", id: TAB_ID });
  return new Promise(resolve => {
    const done = () => { handoffWaiter = null; clearTimeout(timer); resolve(); };
    const timer = setTimeout(done, 400);
    handoffWaiter = done;
  });
}
async function readSave() {
  try { const v = localStorage.getItem(SAVE_KEY); if (v) return v; } catch (e) {}
  if (window.storage) { try { const r = await window.storage.get(SAVE_KEY, false); if (r && r.value) return r.value; } catch (e) {} }
  return null;
}
async function load() {
  try {
    const raw = await readSave();
    if (raw) applySave(JSON.parse(raw));
  } catch (e) { /* セーブがまだない */ }
}
// セーブの中身を状態に反映する（古い版のセーブの移行もここでやる）
let migrationNotes = []; // セーブの読み込みで進み具合を変えたときの説明（お知らせに出す）
function applySave(d) {
  migrationNotes = [];
  {
    {
      S = Object.assign(freshState(), d);
      if (d.seenVersion === undefined) S.seenVersion = 0; // お知らせ機能より前のセーブ
      clampState(); // 壊れた数（null・NaN・∞）が入っていたら直す
      S.up = Object.assign(freshUp(), d.up || {});
      S.mup = Object.assign(freshMup(), d.mup || {});
      S.dup = Object.assign(freshDup(), d.dup || {});
      if (!(d.dupV2 && d.dupV3) && DUPGRADES.some(u => S.dup[u.id] > 0)) {
        // 暗黒物質の強化の値段と効果を変えたので、強化をLv0に戻して、使った暗黒物質を全部返す（試作版p22〜p24で買った分）
        const r = S.dmSpent || 0;
        S.dm += r;
        S.dmSpent = 0;
        S.dup = freshDup();
        migrationNotes.push(`暗黒物質の強化の値段が変わったため、強化をLv0に戻し、使った暗黒物質 ${dmFmt(r)} を全部返しました。`);
      }
      S.dupV2 = true;
      S.dupV3 = true;
      // 暗黒タブを質量ショップで開けるようにする前（試作版p22・p23）に、もう暗黒物質を手に入れていたセーブは、
      // 今のビッグクランチの回数で作れた構造をすべて解放済みにする（買い直しにならないように）
      if (!(d.mup && DARK_UNLOCK_IDS[0] in d.mup) && ((d.dmTotal || 0) > 0 || (Array.isArray(d.dkN) && d.dkN.some(x => x > 0)))) {
        DARK.forEach((dd, k) => { if ((S.crunches || 0) >= dd.at) S.mup[darkUnlockId(k)] = 1; });
      }
      if (!Array.isArray(d.dkN)) S.dkN = [0, 0, 0, 0];
      if (!d.cards) S.cards = {};
      S.hist = Object.assign(freshHist(), d.hist || {});
      histVer++;
      S.stats = Object.assign(freshStats(), d.stats || {});
      S.stats.first = Object.assign({}, S.stats.first);
      S.stats.total = Object.assign({ bh: 0, aligns: 0, pulls: 0 }, S.stats.total);
      S.stats.best = Object.assign({ novaRate: 0, bhCycle: 0 }, S.stats.best);
      if (!d.stats) {
        // 記録を始める前のセーブ：もう届いている段階は「記録なし」にしておく（次に起こした時を初回と数えないように）
        S.stats.legacy = true;
        if (S.supernovas > 0) S.stats.first.nova = { old: 1 };
        if (S.massTotal > 0 || S.blackholes > 0 || S.crunches > 0) S.stats.first.bh = { old: 1 };
        if (S.crunches > 0) S.stats.first.crunch = { old: 1 };
      }
      if (!d.costV3) {
        // 輝き・重力を値上げしたので、旧価格（1, 2, 3…）で払い戻してLv0に戻す。
        // 旧価格で育った今の周回（塵が桁違いに多い）も、ここでやり直しにする
        const tri = n => n * (n + 1) / 2;
        const refund = tri(S.up.glow || 0) + tri(S.up.gravity || 0);
        if (refund > 0 || S.dust > 10) migrationNotes.push(`輝き・重力の値段が変わったため、輝き・重力をLv0に戻し、星屑 ${fmt(refund)} を払い戻しました。今の周回（塵と岩〜銀河）もやり直しになっています。`);
        S.stardust += refund;
        S.up.glow = 0; S.up.gravity = 0;
        const f = freshState();
        ["dust", "amt", "bought", "runPeak", "runTime", "runBestRate", "runLastBase", "runJumpRate", "crunchNotified"].forEach(k => S[k] = f[k]);
        S.costV3 = true;
      }
      if (!Array.isArray(d.laws)) S.laws = [];
      if (!Array.isArray(d.lawDraft)) S.lawDraft = null;
      if (!S.mup.autoNova && d.autoNovaAt === 5) S.autoNovaAt = 3; // 初期値を5→3に変えたので、まだ使っていない人は3に
      if (d.runTime === undefined) S.runTime = 0;
      if (!Array.isArray(d.rings)) S.rings = [0, 0, 0];
      if (!Array.isArray(d.equip)) S.equip = [null, null, null];
      if (!d.helpSeen) markKnownHelp();
      if (d.firstPullDone === undefined) S.firstPullDone = Object.keys(S.cards || {}).length > 0;
      // 円盤が刻になる前のセーブ：周回数はそのままだけど、1周ごとの効果が変わったことを知らせる
      if (d.koku === undefined && (d.blackholes > 0) && Array.isArray(d.rings) && d.rings.some(x => x > 0)) {
        migrationNotes.push("降着円盤の仕組みが変わりました（刻・直列・部品）。円盤の回転数はそのままですが、中間と外側の円盤の1回転ごとの効果が変わったので、円盤の倍率が少し下がることがあります。");
      }
      if (typeof S.cometBoost !== "number") S.cometBoost = S.cometBoost ? 1 : 0;
      while (S.amt.length < TIERS.length) S.amt.push(0);
      while (S.bought.length < TIERS.length) S.bought.push(0);
      if (!Array.isArray(d.ringPause)) S.ringPause = [0, 0, 0];
      {
        // 「円盤を加速」は部品に置き換えたので、使った質量を返す
        const om = d.mup || {};
        let r = 0;
        for (let lv = 0; lv < (om.spd0 || 0); lv++) r += Math.pow(2, lv);
        for (let lv = 0; lv < (om.spd1 || 0); lv++) r += 2 * Math.pow(2, lv);
        for (let lv = 0; lv < (om.spd2 || 0); lv++) r += 3 * Math.pow(2, lv);
        ["spd0", "spd1", "spd2"].forEach(k => delete S.mup[k]);
        // 試作版でだけあった「流星の軸」も返す（本編のセーブには無い）
        for (let lv = 0; lv < (om.p_meteor || 0); lv++) r += [2, 3, 4][lv];
        delete S.mup.p_meteor;
        S.equip = S.equip.map(e => e === "p_meteor" ? null : e);
        if (r > 0) {
          S.mass += r;
          migrationNotes.push(`「円盤を加速」がなくなって部品に変わったので、加速に使った質量 ${fmt(r)} を返しました。`);
        }
      }
      if (d.cycleStardust === undefined) S.cycleStardust = S.stardustTotal; // ブラックホール追加前のセーブ
      if (!d.compV2 && S.up.compress > 0) { // 圧縮を値上げしたので、旧価格（1, 2, 3…）で払い戻してLv0に戻す
        let r = 0;
        for (let lv = 0; lv < Math.min(S.up.compress, 5); lv++) r += 1 + lv;
        S.stardust += r;
        migrationNotes.push(`圧縮の値段が変わったため、圧縮をLv0に戻し、星屑 ${fmt(r)} を払い戻しました。`);
        S.up.compress = 0;
      }
      if (!d.memV2 && S.up.memory > 0) {
        let r = 0;
        for (let lv = 0; lv < S.up.memory; lv++) r += 4 * Math.pow(4, lv);
        S.stardust += r;
        migrationNotes.push(`恒星の記憶の仕組みが変わったため、恒星の記憶をLv0に戻し、星屑 ${fmt(r)} を払い戻しました。`);
        S.up.memory = 0;
      }
      if (S.up.compress > 5) {
        let r = 0;
        for (let lv = 5; lv < S.up.compress; lv++) r += 3 * Math.pow(2, lv);
        S.stardust += r;
        migrationNotes.push(`圧縮の上限がLv5になったため、超えた分の星屑 ${fmt(r)} を払い戻しました。`);
        S.up.compress = 5;
      }
      if (d.up && d.up.primal) { // 廃止した「原始の塵」の分は星屑で払い戻す
        let r = 0;
        for (let lv = 0; lv < d.up.primal; lv++) r += Math.pow(3, lv);
        S.stardust += r;
        migrationNotes.push(`「原始の塵」をなくしたため、星屑 ${fmt(r)} を払い戻しました。`);
        delete S.up.primal;
      }
      if (!d.stardustTotal) S.stardustTotal = S.stardust; // 前の版のセーブから引き継ぐとき
    }
  }
}

// 書き出し：JSONを小文字と数字だけの文字列にしたもの（「COSMOS2:」から始まる）
// 大文字・小文字が変わっても読めるように、base32（0-9とa-zの一部）を使う。
// 前の形式（「COSMOS1:」+ base64）も読み込める。今の書き出しは下の「COSMOS3:」（短くしたもの）
const SAVE_PREFIX = "COSMOS2:";
const OLD_PREFIX = "COSMOS1:";
const B32 = "0123456789abcdefghjkmnpqrstvwxyz";
function b32encode(bytes) {
  let out = "", bits = 0, val = 0;
  for (const b of bytes) {
    val = (val << 8) | b; bits += 8;
    while (bits >= 5) { out += B32[(val >>> (bits - 5)) & 31]; bits -= 5; }
    val &= (1 << bits) - 1;
  }
  if (bits > 0) out += B32[(val << (5 - bits)) & 31];
  return out;
}
function b32decode(str) {
  // 読み間違えやすい文字（o→0、i/l→1）も受け付ける
  const t = str.toLowerCase().replace(/o/g, "0").replace(/[il]/g, "1");
  const out = []; let bits = 0, val = 0;
  for (const ch of t) {
    const v = B32.indexOf(ch);
    if (v < 0) throw new Error("char");
    val = (val << 5) | v; bits += 5;
    if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; }
    val &= (1 << bits) - 1;
  }
  return new Uint8Array(out);
}
// ===== 書き出しを短くする（「COSMOS3:」から始まる） =====
// 1. 最初のままの項目は書かない（読み込むときに初期値で埋め直す）
// 2. 項目名を短い記号にする（SAVE_WORDS の何番目か）
// 3. 同じ形の記録が並ぶところ（履歴）は、項目名を1回だけ書く
// 4. 細かすぎる桁を丸める（小数と、とても大きい数だけ。日時や回数はそのまま）
// 5. LZW で縮めてから、大文字・小文字が変わっても読める base32 にする
// 6. 最後に確かめ用の2文字を付ける（写し間違いで1文字欠けたり変わったりしたら、読み込まずに知らせる）
// ※ SAVE_WORDS は並び替え・削除をしないこと（前の書き出しが読めなくなる）。新しい項目名は末尾に足す。
//   表に無い項目名も「~名前」の形で書かれるので、足し忘れても壊れはしない（少し長くなるだけ）
const SAVE_PREFIX3 = "COSMOS3:";
const SAVE_WORDS = [
  "dust", "amt", "bought", "cycleMsSeen", "cometBoost", "nebulaSeen", "firstPullDone", "obs",
  "helpSeen", "stardust", "stardustTotal", "supernovas", "up", "glow", "gravity", "afterglow",
  "compress", "auto", "memory", "autoOn", "afterglowMax", "memV2", "compV2", "novaSeen",
  "cycleStardust", "mass", "massTotal", "blackholes", "bhSeen", "rings", "mup", "ring1", "ring2",
  "p_fast", "p_weight", "p_reso", "p_odd", "autoNova", "keepAuto", "autoNovaOn", "bhNotified",
  "windBoost", "runPeak", "crunchNotified", "seeds", "cards", "laws", "crunches", "crunchSeen",
  "pity", "lastPull", "lawDraft", "choosing", "chooseOnCrunch", "flashOn", "starsCaught",
  "seenVersion", "costV3", "hintOn", "autoNovaAt", "runTime", "bhTime", "koku", "ringPause",
  "alignLeft", "alignCount", "equip", "bhNovas", "crunchTime", "hist", "nova", "bh", "crunch",
  "stats", "play", "away", "first", "total", "aligns", "pulls", "best", "novaRate", "bhCycle",
  "totalSince", "runBestRate", "runLastBase", "runJumpRate", "last", "notation", "speed", "no", "t",
  "g", "n", "novas", "bhs", "at", "old", "legacy", "id", "result", "lv", "dense", "spin", "meteor",
  "cheap", "heavy", "light", "cold", "young", "swell", "silent", "near", "bright", "longal", "sync",
  "cometu", "earlyneb", "alignu", "remnant", "rock", "bigrock", "planet", "moon", "ring", "moons4",
  "star", "orbits3", "orbits6", "galaxy", "arms4", "sparkle", "nebula", "nebula5", "remnant2",
  "shooting", "comet", "shower", "probe_ast", "probe_deep", "telescope", "ufo",
  "autoLost",
  "newSeen", "hintsShown",
  "dkN", "dm", "dmTotal", "dup", "dmSpent", "dGrav", "dDisk", "dAlign", "dLaw",
  "dupV2", "dk_belt", "dk_system", "dk_cluster", "dk_gcluster",
  "dupV3",
];
const wordCode = i => {
  const A = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return i < 52 ? A[i] : A[Math.floor(i / 52) - 1] + A[i % 52];
};
const WORD_TO_CODE = new Map(SAVE_WORDS.map((w, i) => [w, wordCode(i)]));
const CODE_TO_WORD = new Map(SAVE_WORDS.map((w, i) => [wordCode(i), w]));
const isPlainObj = v => v !== null && typeof v === "object" && !Array.isArray(v);
// 初期値と同じところを取り除く
function saveDiff(a, b) {
  if (!isPlainObj(a)) return JSON.stringify(a) === JSON.stringify(b) ? undefined : a;
  const o = {};
  for (const k in a) {
    const d = saveDiff(a[k], isPlainObj(b) ? b[k] : undefined);
    if (d === undefined) continue;
    if (isPlainObj(d) && !Object.keys(d).length && isPlainObj(b) && isPlainObj(b[k])) continue;
    o[k] = d;
  }
  return o;
}
// 省いたところを初期値で埋める
function saveFill(base, d) {
  for (const k in d) {
    if (isPlainObj(d[k]) && isPlainObj(base[k])) saveFill(base[k], d[k]);
    else base[k] = d[k];
  }
  return base;
}
const renameKeys = (v, f) => Array.isArray(v) ? v.map(x => renameKeys(x, f))
  : isPlainObj(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [f(k), renameKeys(x, f)])) : v;
const toCode = k => WORD_TO_CODE.get(k) || "~" + k;
const fromCode = k => k[0] === "~" ? k.slice(1) : (CODE_TO_WORD.get(k) || k);
// [{no:1,t:2},{no:2,t:3}] → {"@":["no","t"], r:[[1,2],[2,3]]}
function packRows(v) {
  if (Array.isArray(v)) {
    if (v.length > 1 && v.every(isPlainObj)) {
      const keys = [...new Set(v.flatMap(Object.keys))];
      return { "@": keys, r: v.map(x => keys.map(k => x[k] === undefined ? null : packRows(x[k]))) };
    }
    return v.map(packRows);
  }
  if (isPlainObj(v)) { const o = {}; for (const k in v) o[k] = packRows(v[k]); return o; }
  return v;
}
function unpackRows(v) {
  if (Array.isArray(v)) return v.map(unpackRows);
  if (isPlainObj(v)) {
    if (Array.isArray(v["@"]) && Array.isArray(v.r)) {
      return v.r.map(row => { const o = {}; v["@"].forEach((k, i) => { if (row[i] !== null) o[k] = unpackRows(row[i]); }); return o; });
    }
    const o = {}; for (const k in v) o[k] = unpackRows(v[k]); return o;
  }
  return v;
}
const roundNum = (k, x) => typeof x === "number" && (!Number.isInteger(x) || Math.abs(x) >= 1e15) ? +x.toPrecision(8) : x;
// LZW：文字（0〜255）の並びを、5ビットずつ base32 の文字にする
function lzwEncode(str) {
  const dict = new Map(); let size = 256, bits = 9, w = "", acc = 0, nb = 0, out = "";
  for (let i = 0; i < 256; i++) dict.set(String.fromCharCode(i), i);
  const put = code => {
    acc = acc * (1 << bits) + code; nb += bits;
    while (nb >= 5) { nb -= 5; const p = 2 ** nb; out += B32[Math.floor(acc / p) & 31]; acc %= p; }
  };
  for (const c of str) {
    const wc = w + c;
    if (dict.has(wc)) { w = wc; continue; }
    put(dict.get(w));
    dict.set(wc, size++);
    if (size > (1 << bits) && bits < 16) bits++;
    w = c;
  }
  if (w) put(dict.get(w));
  if (nb > 0) out += B32[(acc * 2 ** (5 - nb)) & 31];
  return out;
}
function lzwDecode(s) {
  const dict = []; for (let i = 0; i < 256; i++) dict.push(String.fromCharCode(i));
  let bits = 9, acc = 0, nb = 0, w = null, out = "";
  for (const ch of s) {
    const v = B32.indexOf(ch);
    if (v < 0) throw new Error("char");
    acc = acc * 32 + v; nb += 5;
    if (nb < bits) continue;
    nb -= bits; const p = 2 ** nb; const code = Math.floor(acc / p); acc %= p;
    let e;
    if (code < dict.length) e = dict[code];
    else if (code === dict.length && w !== null) e = w + w[0];
    else throw new Error("lzw");
    out += e;
    if (w !== null) dict.push(w + e[0]);
    w = e;
    if (dict.length + 1 > (1 << bits) && bits < 16) bits++;
  }
  return out;
}
// 確かめ用の2文字（FNV-1a の下10ビット）
const saveCheck = str => { let h = 0x811c9dc5; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return B32[(h >>> 5) & 31] + B32[h & 31]; };
const bytesToStr = b => { let s = ""; for (const x of b) s += String.fromCharCode(x); return s; };
const strToBytes = s => Uint8Array.from(s, c => c.charCodeAt(0));
function packSave() {
  const t = JSON.parse(JSON.stringify(S));
  delete t.last; // 読み込んだときに今の時刻になる
  t.obs = Object.keys(t.obs || {}).filter(k => t.obs[k]); // 観測した日時は使っていないので、名前だけにする
  const f = JSON.parse(JSON.stringify(freshState())); f.obs = [];
  const d = saveDiff(t, f);
  d.seenVersion = S.seenVersion; // 省くと「読み込んだ版の数字」になって、お知らせが出なくなるので必ず書く
  if (d.obs) d.obs = d.obs.map(toCode).join(",");
  const json = JSON.stringify(packRows(renameKeys(d, toCode)), roundNum);
  const body = lzwEncode(bytesToStr(new TextEncoder().encode(json)));
  return SAVE_PREFIX3 + body + saveCheck(body);
}
function unpackSave(text) {
  const t = text.toLowerCase().replace(/o/g, "0").replace(/[il]/g, "1");
  const body = t.slice(0, -2);
  if (t.length < 3 || saveCheck(body) !== t.slice(-2)) throw new Error("check");
  const json = new TextDecoder().decode(strToBytes(lzwDecode(body)));
  const d = renameKeys(unpackRows(JSON.parse(json)), fromCode);
  if (typeof d.obs === "string") {
    const now = Date.now(), o = {};
    for (const c of d.obs.split(",")) if (c) o[fromCode(c)] = now;
    d.obs = o;
  }
  return saveFill(JSON.parse(JSON.stringify(freshState())), d);
}
function exportSave() {
  clampState();
  return packSave();
}
function importSave(text) {
  // 途中に改行や空白が入っても読めるようにする
  const t = text.replace(/\s+/g, "");
  const head = t.slice(0, 8).toUpperCase();
  let d;
  if (head === SAVE_PREFIX3) {
    d = unpackSave(t.slice(8));
  } else if (head === SAVE_PREFIX) {
    d = JSON.parse(new TextDecoder().decode(b32decode(t.slice(8))));
  } else if (head === OLD_PREFIX) {
    const body = t.slice(8);
    try {
      d = JSON.parse(decodeURIComponent(escape(atob(body))));
    } catch (e) {
      // 前の形式は大文字・小文字の区別が必要。全部小文字（大文字）になっていたら直せない
      if (body === body.toLowerCase() || body === body.toUpperCase()) throw new Error("case");
      throw e;
    }
  } else throw new Error("prefix");
  if (typeof d !== "object" || !d || !Array.isArray(d.amt)) throw new Error("shape");
  applySave(d);
  S.last = Date.now(); // 別の端末の留守時間を二重に数えないように
}
async function wipe() {
  S = freshState();
  shownStage = 0;
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  if (window.storage) { try { await window.storage.delete(SAVE_KEY, false); } catch (e) {} }
  buildTiers();
}

// ===== 留守中の進行 =====
let offlineRunning = false;
function applyOffline(seconds) {
  offlineRunning = true;
  try { applyOfflineInner(seconds); } finally { offlineRunning = false; }
}
function applyOfflineInner(seconds) {
  S.stats.away += seconds;
  const sec = Math.min(seconds, OFFLINE_CAP);
  const before = S.dust;
  const steps = 300;
  const dt = sec / steps;
  const novasBefore = S.supernovas;
  const dmBefore = S.dm;
  awayNova = null;
  for (let k = 0; k < steps; k++) { tick(dt); autoNova(true); }
  if (awayNova) {
    pushHist("nova", { no: S.supernovas, n: awayNova.n, t: Math.round(awayNova.t), g: awayNova.g, away: 1 });
    awayNova = null;
  }
  const gained = S.dust - before;
  const dmGot = S.dm - dmBefore;
  const dmLine = dmGot > 0 ? `\n暗黒物質 +${dmFmt(dmGot)}` : "";
  if (S.supernovas > novasBefore) {
    toast(`留守中に超新星爆発が ${S.supernovas - novasBefore} 回起きた${dmLine}`);
    return;
  }
  if (gained > 0) {
    const mins = sec >= 3600 ? (sec / 3600).toFixed(1) + "時間" : Math.max(1, Math.round(sec / 60)) + "分";
    toast(`留守中（${mins}）に塵が +${fmt(gained)}${dmLine}`);
  }
}

// ===== UI =====
const $ = id => document.getElementById(id);
const tierEls = [];

function buildTiers() {
  const wrap = $("tiers");
  wrap.innerHTML = "";
  tierEls.length = 0;
  TIERS.forEach((t, i) => {
    // 段と段の間に「この段が上の段を生んでいる」ことを示す行を入れる（岩の上の行は、画面上部の塵を指す）
    const flow = document.createElement("div");
    flow.className = "flow";
    flow.innerHTML = `<span class="flow-arrow" aria-hidden="true">▲</span><span class="flow-text"></span><span class="flow-rate num"></span>`;
    wrap.appendChild(flow);
    const row = document.createElement("div");
    row.className = "tier";
    row.innerHTML = `
      <div>
        <div class="tier-name"><span class="tname"></span><span class="mult num"></span><span class="auto-chip" hidden>自動</span></div>
        <div class="tier-info num info"></div>
        <div class="tier-progress"><span></span></div>
        <div class="tier-info num ms"></div>
      </div>
      <div class="tier-buttons">
        <button class="buy primary one"><span class="num">1個</span><small class="num"></small></button>
        <button class="buy ten"><span class="num">10個</span><small class="num"></small></button>
        <button class="buy max"><span class="num"></span><small class="num"></small></button>
      </div>`;
    row.querySelector(".one").addEventListener("click", () => { buy(i, 1); render(); });
    row.querySelector(".ten").addEventListener("click", () => { buy(i, 10); render(); });
    row.querySelector(".max").addEventListener("click", () => { buy(i, "max"); render(); });
    wrap.appendChild(row);
    tierEls.push({
      row,
      flow,
      flowText: flow.querySelector(".flow-text"),
      flowRate: flow.querySelector(".flow-rate"),
      auto: row.querySelector(".auto-chip"),
      name: row.querySelector(".tname"),
      mult: row.querySelector(".mult"),
      info: row.querySelector(".info"),
      ms: row.querySelector(".ms"),
      bar: row.querySelector(".tier-progress span"),
      one: row.querySelector(".one"),
      oneCost: row.querySelector(".one small"),
      ten: row.querySelector(".ten"),
      tenCost: row.querySelector(".ten small"),
      max: row.querySelector(".max"),
      maxLabel: row.querySelector(".max span"),
      maxCost: row.querySelector(".max small"),
    });
  });
}

const shopEls = [];
function buildShop() {
  const wrap = $("shop");
  wrap.innerHTML = "";
  shopEls.length = 0;
  UPGRADES.forEach(u => {
    const row = document.createElement("div");
    row.className = "up";
    row.innerHTML = `
      <div class="up-name">${u.name}<span class="lv num"></span></div>
      <div class="up-desc">${u.desc}</div>
      <div class="up-effect num"></div>
      <button class="buy sd"><span>強化</span><small class="num"></small></button>`;
    row.querySelector("button.buy").addEventListener("click", () => { buyUpgrade(u); render(); });
    wrap.appendChild(row);
    shopEls.push({ row, lv: row.querySelector(".lv"), effect: row.querySelector(".up-effect"), btn: row.querySelector("button.buy"), cost: row.querySelector("button.buy small") });
  });
}
function renderShop() {
  UPGRADES.forEach((u, k) => {
    const el = shopEls[k];
    const lv = lvl(u.id);
    const maxed = u.max !== undefined && lv >= u.max;
    el.row.classList.toggle("maxed", maxed);
    el.lv.textContent = u.max !== undefined ? `Lv ${lv} / ${u.max}` : `Lv ${lv}`;
    const blocked = upgradeBlocked(u);
    el.row.classList.toggle("blocked", blocked);
    if (blocked) el.effect.textContent = "冷えた宇宙の法則で買えない";
    else el.effect.innerHTML = maxed ? `<b>${u.effect(lv)}</b>（最大）` : `${u.effect(lv)} → <b>${u.effect(lv + 1)}</b>`;
    const c = u.cost(lv);
    el.cost.textContent = `${fmt(c)} 星屑`;
    el.btn.disabled = blocked || maxed || S.stardust < c;
  });
}

const ringEls = [], mshopEls = [];
function buildBH() {
  const rw = $("rings");
  rw.innerHTML = ""; ringEls.length = 0;
  RINGS.forEach((r, i) => {
    const row = document.createElement("div");
    row.className = "ring-row";
    row.innerHTML = `
      <div class="up-name">${r.name}</div>
      <div class="up-effect num"></div>
      <div class="laps num"></div>
      <div class="ring-bar"><span></span></div>`;
    rw.appendChild(row);
    ringEls.push({ row, effect: row.querySelector(".up-effect"), laps: row.querySelector(".laps"), bar: row.querySelector(".ring-bar span") });
  });
  buildPartEditor();
  const mw = $("mshop");
  mw.innerHTML = ""; mshopEls.length = 0;
  MUPGRADES.forEach(u => {
    const row = document.createElement("div");
    row.className = "up";
    row.innerHTML = `
      <div class="up-name">${u.name}<span class="lv num"></span></div>
      <div class="up-desc">${u.desc}</div>
      <div class="up-effect num"></div>
      <button class="buy mass"><span>${u.dark ? "解放" : "強化"}</span><small class="num"></small></button>`;
    // 説明の中に？ボタンがあるので、強化ボタンは .buy で探す
    row.querySelector("button.buy").addEventListener("click", () => { buyMassUpgrade(u); render(); });
    mw.appendChild(row);
    mshopEls.push({ row, lv: row.querySelector(".lv"), effect: row.querySelector(".up-effect"), btn: row.querySelector("button.buy"), cost: row.querySelector("button.buy small") });
  });
}
// ===== 暗黒タブの表示 =====
const darkEls = [], dupEls = [];
function buildDarkUI() {
  const sw = $("dkStructs");
  sw.innerHTML = ""; darkEls.length = 0;
  DARK.forEach((d, k) => {
    const up = d.up ? DUPGRADES.find(u => u.id === d.up).name : null;
    const row = document.createElement("div");
    row.className = "up dk-row";
    row.innerHTML = `
      <div class="up-name">${d.name}<span class="lv num"></span></div>
      <div class="up-desc">${TIERS[d.from].name}を代償に作る。1つで暗黒物質 毎秒 ${d.dm}<br>${up ? `相性：<b>${up}</b>（1つごとに効果 +${Math.round(DARK_SYN * 100)}%）` : "相性：なし（そのかわり暗黒物質がたくさん）"}</div>
      <div class="up-effect num"></div>
      <div class="dk-btns">
        <button class="buy dk" data-n="1"><span>1つ作る</span><small class="num"></small></button>
        <button class="buy dk" data-n="max"><span>作れるだけ</span><small class="num"></small></button>
      </div>`;
    const [one, max] = row.querySelectorAll("button.buy");
    one.addEventListener("click", () => { buildDark(k, 1); render(); });
    max.addEventListener("click", () => { buildDark(k, "max"); render(); });
    sw.appendChild(row);
    darkEls.push({ row, lv: row.querySelector(".lv"), effect: row.querySelector(".up-effect"), one, max,
      oneCost: one.querySelector("small"), maxCost: max.querySelector("small"), maxLabel: max.querySelector("span") });
  });
  const uw = $("dkShop");
  uw.innerHTML = ""; dupEls.length = 0;
  DUPGRADES.forEach(u => {
    const row = document.createElement("div");
    row.className = "up";
    row.innerHTML = `
      <div class="up-name">${u.name}<span class="lv num"></span></div>
      <div class="up-desc">${u.desc}</div>
      <div class="up-effect num"></div>
      <button class="buy dkm"><span>強化</span><small class="num"></small></button>`;
    row.querySelector("button.buy").addEventListener("click", () => { buyDup(u.id); render(); });
    uw.appendChild(row);
    dupEls.push({ row, lv: row.querySelector(".lv"), effect: row.querySelector(".up-effect"), btn: row.querySelector("button.buy"), cost: row.querySelector("button.buy small") });
  });
}
let respecArmedAt = -1e9; // 振り直しは2回押し（1回目で確認の文に変わる）
function renderDark() {
  const tab = $("darkTab");
  const open = darkOpen();
  tab.textContent = open ? "暗黒" : "？？？";
  tab.classList.toggle("locked", !open);
  if ($("panel-dark").hidden) return;
  $("dkAmount").textContent = `${dmFmt(S.dm)} 暗黒物質`;
  const cm = darkCrunchMult();
  $("dkRate").textContent = `毎秒 +${dmFmt(dmRate())}` + (cm > 1 ? `（ビッグクランチ ${S.crunches}回で ×${cm.toFixed(2)}）` : "");
  // 自動超新星が低い段階だと、構造がすぐ消えてしまうことを知らせる
  const hint = $("dkHint");
  const lowNova = mlvl("autoNova") && S.autoNovaOn;
  hint.hidden = !lowNova;
  if (lowNova) hint.textContent = `自動超新星がON（恒星 ${S.autoNovaAt} 段階目で起こす）。構造は超新星爆発で消えるので、たくさん作るなら超新星タブで段階を上げるかOFFにして粘ろう`;
  DARK.forEach((d, k) => {
    const el = darkEls[k];
    const ok = darkUnlocked(k);
    el.row.classList.toggle("locked", !ok);
    el.lv.textContent = ok ? `${dkN(k)}個` : "";
    if (!ok) {
      el.effect.textContent = darkShown(k) ? `ブラックホールタブの質量ショップで解放（質量${d.mass}）` : `ビッグクランチ${d.at}回目のあと、質量ショップに並ぶ`;
      el.one.disabled = el.max.disabled = true;
      el.oneCost.textContent = el.maxCost.textContent = "—";
      return;
    }
    const tn = TIERS[d.from].name, have = S.amt[d.from], p = darkPrice(k), n = darkMax(k);
    el.effect.innerHTML = `持っている${tn} ${fmt(Math.floor(have))}・ 毎秒 +${dmFmt(dkN(k) * d.dm * cm)} 暗黒物質`;
    el.oneCost.textContent = `${tn} ${fmt(p)}`;
    el.one.disabled = !(have >= p);
    el.maxLabel.textContent = n > 0 ? `作れるだけ（${n}個）` : "作れるだけ";
    el.maxCost.textContent = n > 0 ? `${tn} ${fmt(darkBulk(k, n))}` : "—";
    el.max.disabled = n === 0;
  });
  DUPGRADES.forEach((u, k) => {
    const el = dupEls[k];
    const lv = dlvl(u.id), sk = dupSynK(u.id);
    el.lv.textContent = `Lv ${lv}`;
    const syn = sk >= 0 && dkN(sk) > 0 ? `<br>${DARK[sk].name} ${dkN(sk)}個で効果 ×${dupSyn(u.id).toFixed(2)}` : "";
    el.effect.innerHTML = `${u.eff(dupValAt(u.id, lv))} → <b>${u.eff(dupValAt(u.id, lv + 1))}</b>${syn}`;
    const c = dupCost(u.id);
    el.cost.textContent = `${dmFmt(c)} 暗黒物質`;
    el.btn.disabled = S.dm < c;
  });
  const rb = $("dkRespec");
  const armed = performance.now() - respecArmedAt < 4000;
  rb.disabled = !(S.dmSpent > 0);
  rb.textContent = armed ? "もう一度押すと振り直す" : "強化を振り直す";
  rb.classList.toggle("armed", armed);
  $("dkRespecInfo").textContent = S.dmSpent > 0
    ? `全部 Lv0 に戻して、使った暗黒物質 ${dmFmt(S.dmSpent)} の8割（${dmFmt(S.dmSpent * DARK_REFUND)}）が戻る`
    : "強化を買うと、あとから振り直せる（使った暗黒物質の8割が戻る）";
}

// ===== 直列の表示 =====
function showAlignBanner() {
  if (S.flashOn === false) return; // 演出オフの設定に従う
  const b = $("alignBanner");
  $("alignBannerSub").textContent = resoOn() ? `円盤の力 ×${+ALIGN_BASE().toFixed(2)}・共鳴 ×${+RESO_MULT().toFixed(2)}` : `円盤の力 ×${+ALIGN_BASE().toFixed(2)}`;
  b.classList.remove("show"); void b.offsetWidth; b.classList.add("show");
}
function renderAlignChip() {
  const cc = $("cometChip");
  cc.hidden = !(S.cometBoost > 0) && !shower;
  if (shower) cc.textContent = `流星群 ${showerLeft()}秒・${shower.caught}個`;
  else if (!cc.hidden) cc.textContent = `彗星 ×2 あと${S.cometBoost}回`;
  const chip = $("alignChip");
  chip.hidden = !aligned();
  if (aligned()) chip.textContent = `直列中 ×${+alignMult().toFixed(2)}`;
}
function renderAlign() {
  const box = $("alignBox");
  const a = kokuToAlign();
  box.hidden = !S.blackholes;
  if (box.hidden) return;
  const bar = $("alignBar"), txt = $("alignText");
  box.classList.toggle("on", aligned());
  if (aligned()) {
    txt.innerHTML = `<b>直列中！</b> 円盤の上乗せ分が ×${+ALIGN_BASE().toFixed(2)}${resoOn() ? `（共鳴の石の円盤は ×${+RESO_MULT().toFixed(2)}）` : ""}`;
    bar.style.width = Math.min(100, S.alignLeft / alignLen() * 100) + "%";
  } else if (!a) {
    txt.textContent = "円盤が2つ以上回ると、全部が同時に1回転し終わったときに「直列」が起きる";
    bar.style.width = "0";
  } else {
    txt.innerHTML = `次の直列まで（${a.every}刻ごと）`;
    bar.style.width = Math.max(0, Math.min(100, (1 - a.left / a.every) * 100)) + "%";
  }
}

// ===== 部品の付け替え =====
let draftEquip = null; // 付け替え画面で選んでいる途中の組み合わせ
// 別の円盤から借りてきた部品 { 部品: 元の円盤 }。借りた先で別の部品に変えたら、元の円盤に戻す
let draftTaken = {};
function buildPartEditor() {
  $("partOpen").onclick = () => { draftEquip = S.equip.slice(); draftTaken = {}; renderPartEditor(true); };
  $("partCancel").onclick = () => { draftEquip = null; draftTaken = {}; renderPartEditor(true); };
  $("partApply").onclick = () => { applyEquip(); renderPartEditor(true); render(); };
}
const ownedParts = () => PARTS.filter(p => mlvl(p.id) > 0);
function applyEquip() {
  if (!draftEquip) return;
  let changed = 0;
  for (let i = 0; i < 3; i++) {
    if (draftEquip[i] === S.equip[i]) continue;
    const p = periodWith(i, draftEquip[i]);
    S.ringPause[i] = (Math.floor(S.koku / p) + 1) * p; // 区切りのいい刻まで止まる
    changed++;
  }
  S.equip = draftEquip.slice();
  draftEquip = null;
  draftTaken = {};
  if (changed) { sfx("equip"); toast("部品を付け替えた！ 付け替えた円盤は、区切りのいい刻から回り出す"); save(); }
}
function setDraft(i, id) {
  const prev = draftEquip[i];
  if (prev === id) return;
  // この円盤を自分で選び直したので、この円盤から借りていった記録は消す（もう戻さない）
  for (const k in draftTaken) if (draftTaken[k] === i) delete draftTaken[k];
  // 同じ部品は1つだけ：ほかの円盤に付いていたら外して、どこから借りたか覚えておく
  if (id) for (let j = 0; j < 3; j++) if (j !== i && draftEquip[j] === id) { draftEquip[j] = null; draftTaken[id] = j; }
  draftEquip[i] = id;
  // 借りてきた部品をやめたら、元の円盤が空いていれば戻す
  if (prev && draftTaken[prev] !== undefined) {
    const from = draftTaken[prev];
    delete draftTaken[prev];
    if (draftEquip[from] === null) draftEquip[from] = prev;
  }
  renderPartEditor(true);
}
let partEditorKey = "";
function renderPartEditor(force) {
  const owned = ownedParts();
  $("partOpen").parentElement.hidden = !!draftEquip || !S.blackholes;
  $("partOpen").disabled = owned.length === 0;
  $("partOpen").textContent = owned.length ? "部品を付け替える" : "部品を付け替える（質量ショップで部品を買うと使える）";
  const ed = $("partEditor");
  ed.hidden = !draftEquip;
  if (!draftEquip) return;
  const key = JSON.stringify([draftEquip, owned.map(p => p.id + mlvl(p.id)), activeRings()]);
  if (!force && key === partEditorKey) return;
  partEditorKey = key;
  const act = activeRings();
  // 円盤ごとの選択肢
  const rows = act.map(i => {
    const opts = [null, ...owned.map(p => p.id)].map(id => {
      const on = draftEquip[i] === id;
      const name = id ? partName(id) : "なし";
      return `<button class="chip${on ? " on" : ""}" data-i="${i}" data-id="${id || ""}">${name}</button>`;
    }).join("");
    const id = draftEquip[i];
    const p = periodWith(i, id), base = RINGS[i].koku;
    const lapGain = +(RINGS[i].per * lapValueWith(id)).toFixed(2);
    // 選んでいる部品の説明と、この円盤でどうなるか
    const what = id ? `<b>${partName(id)}</b>：${partById(id).short}` : "<b>部品なし</b>";
    const up = RINGS[i].per * ringLaps(i);
    const am = alignMultWith(i, draftEquip);
    const res = (stoppedWith(i, draftEquip)
      ? `→ この円盤は <b>止まる</b>（${RINGS[i].target} ×${(1 + up).toFixed(2)} のまま）`
      : `→ この円盤は <b>${p}刻で1回転</b>${p !== base ? `（部品なしだと${base}刻）` : ""}、1回転ごとに${RINGS[i].target} <b>+${lapGain}</b>`)
      + `<br>→ 今の回転数だと、直列のとき <b>×${(1 + up).toFixed(2)} → ×${(1 + up * am).toFixed(2)}</b>${draftEquip[i] === "p_reso" ? "（共鳴）" : ""}`;
    return `<div class="pe-row"><div class="pe-name">${RINGS[i].name}<span class="pe-per num">${p}刻で1回転</span></div><div class="chips">${opts}</div>`
      + `<p class="pe-what">${what}<br>${res}</p></div>`;
  }).join("");
  // 直列の間隔の比較
  const nowL = alignEvery(alignRings().map(ringPeriodK));
  const newL = alignEvery(alignRingsWith(draftEquip).map(i => periodWith(i, draftEquip[i])));
  const cmp = !newL ? "回っている円盤が2つ以上ないと直列は起きない"
    : (nowL === newL ? `直列は <b>${newL}刻ごと</b>（今と同じ）`
    : `直列は ${nowL}刻ごと → <b>${newL}刻ごと</b>${newL < nowL ? "（増える）" : "（減る）"}`)
      + `<br><span class="pe-sub">直列している時間：だいたい ${Math.round(Math.min(alignLen(), newL / 2) / newL * 100)}%</span>`;
  // 刻の表（各円盤が1周し終わる刻に印、全部そろう刻はピンク）
  const cols = Math.max(12, Math.min(48, newL || 24));
  let grid = `<div class="pe-grid" style="grid-template-columns: 64px repeat(${cols}, minmax(0, 1fr))">`;
  act.forEach(i => {
    const p = periodWith(i, draftEquip[i]), st = stoppedWith(i, draftEquip);
    grid += `<span class="pe-gl">${RINGS[i].name.replace("の円盤", "")}${st ? "（止）" : ""}</span>`;
    for (let t = 1; t <= cols; t++) {
      const hit = !st && t % p === 0, al = !st && newL && t % newL === 0;
      grid += `<span class="pe-c${hit ? (al ? " al" : " hit") : ""}"></span>`;
    }
  });
  grid += `<span></span>`;
  for (let t = 1; t <= cols; t++) grid += `<span class="pe-n num">${t % 6 === 0 ? t : ""}</span>`;
  grid += `</div>`;
  const changedN = act.filter(i => draftEquip[i] !== S.equip[i]).length;
  const list = `<details class="pe-list"><summary>持っている部品の効果</summary><ul>${owned.map(p => `<li><b>${partName(p.id)}</b>：${p.short}（${p.eff(mlvl(p.id))}）</li>`).join("")}</ul><button class="action pe-help" data-help="parts">部品のくわしい説明</button></details>`;
  $("peBody").innerHTML = list + rows + `<p class="pe-cmp">${cmp}</p>` + grid
    + `<p class="pe-note">${cols < newL ? `表は最初の${cols}刻だけ。` : ""}紫は1回転し終わる刻、ピンクは全部そろう刻（直列）。`
    + (changedN ? `付け替えた円盤（${changedN}つ）は、区切りのいい刻まで止まって回り直す。回りかけの1回転はなくなる。` : "") + `</p>`;
  $("peBody").querySelectorAll(".chip").forEach(b => b.onclick = () => setDraft(+b.dataset.i, b.dataset.id || null));
  $("partApply").disabled = changedN === 0;
}

let pullAnimAt = 0;
function renderCrunch() {
  if (S.blackholes >= 3 || S.crunches > 0) S.crunchSeen = true;
  const tab = $("crunchTab");
  tab.textContent = S.crunchSeen ? "ビッグクランチ" : "？？？";
  tab.classList.toggle("locked", !S.crunchSeen);
  const ready = crunchReady();
  if (ready && !S.crunchNotified) {
    S.crunchNotified = true;
    toast(`ビッグクランチを起こせるようになった！（宇宙の種 +${seedGainFor(S.runPeak)}）`);
  }
  tab.classList.toggle("ready", ready);
  if ($("panel-crunch").hidden) return;

  $("crSeeds").textContent = `${fmt(S.seeds)} 宇宙の種`;
  const lg = S.runPeak > 1 ? Math.log10(S.runPeak) : 0;
  $("crBar").style.width = Math.min(100, lg / Math.log10(CRUNCH_REQ) * 100) + "%";
  const g = seedGainFor(S.runPeak);
  $("crProgress").textContent = (g > 0 ? "✓ " : "") + (g > 0
    ? `この周回の塵の最高 ${fmt(S.runPeak)}。種がもう1つ増えるまで 塵 ${fmt(Math.pow(10, 50 + 10 * (g - 2)))}`
    : `この周回の塵の最高 ${fmt(S.runPeak)} / ${fmt(CRUNCH_REQ)}`);
  $("crMassBar").style.width = Math.min(100, S.mass / CRUNCH_MASS * 100) + "%";
  $("crMass").textContent = (crunchMassOk() ? "✓ " : "") + `持っている質量 ${fmt(S.mass)} / ${CRUNCH_MASS}（質量ショップで使うと減る）`;
  const btn = $("crBtn");
  btn.disabled = !crunchReady();
  if (!crunchArmed) btn.textContent = g > 0 ? `ビッグクランチを起こす（宇宙の種 +${fmt(g)}）` : "ビッグクランチを起こす";

  $("crMilestones").innerHTML = "";
  CRUNCH_MILESTONES.forEach(m => {
    const li = document.createElement("li");
    li.className = S.crunches >= m.at ? "done" : "";
    li.textContent = `${m.at}回：${m.text}`;
    $("crMilestones").appendChild(li);
  });

  const lawOpen = S.crunches > 0 || S.seeds > 0 || Object.keys(S.cards).length > 0;
  $("lawArea").hidden = !lawOpen;
  if (!lawOpen) return;

  renderGacha($("pullBtn"), $("pityText"), $("pullResult"));
  renderLawList($("lawList"), $("lawSlots"), false);
  // 作り直しの案内
  const changed = draftChanged();
  $("rebuildBox").hidden = !changed;
  if (changed) {
    $("rebuildDiff").textContent = draftDiffText();
    $("rebuildLoss").textContent = `作り直すと、物質・星屑・星屑ショップ・質量・質量ショップ・円盤がリセットされる（宇宙の種はもらえない）。自動化は${keepAutomationNow() ? "残る" : "消える"}。`;
    if (!rebuildArmed) $("rebuildBtn").textContent = "この法則で宇宙を作り直す";
  }
}

function renderGacha(btn, pityEl, resultEl) {
  btn.disabled = S.seeds < GACHA_COST;
  btn.textContent = S.seeds < GACHA_COST ? "宇宙の種がない（ビッグクランチでもらえる）" : `ガチャを引く（宇宙の種 ${GACHA_COST}・残り ${fmt(S.seeds)}）`;
  const left = PITY - S.pity;
  pityEl.textContent = `あと ${left} 回のうちにエピックが出なければ、${left}回目はエピック確定`;
  if (S.lastPull) {
    const l = lawById(S.lastPull.id);
    const label = S.lastPull.result === "new" ? "NEW!" : S.lastPull.result === "up" ? `Lv ${S.lastPull.lv - 1} → ${S.lastPull.lv}` : "最大レベルなので種を返した";
    resultEl.hidden = false;
    resultEl.className = `pull-result law rar-${l.rar}` + (performance.now() - pullAnimAt < 700 ? " pop" : "");
    resultEl.innerHTML = "";
    resultEl.appendChild(lawCardBody(l, S.cards[l.id] || 1, label));
  } else resultEl.hidden = true;
}

// 手持ちのカードを並べる。付け外しは下書きに入る。「今」の印は、今の宇宙で効いている法則
function renderLawList(list, titleEl, inChooser) {
  const draft = currentDraft();
  titleEl.textContent = inChooser
    ? `この宇宙の法則（${draft.length} / ${lawSlots()}）`
    : `法則（${draft.length} / ${lawSlots()}）`;
  list.innerHTML = "";
  const owned = LAWS.filter(l => S.cards[l.id]);
  if (owned.length === 0) {
    const p = document.createElement("p");
    p.className = "sn-text";
    p.textContent = "まだ法則カードを持っていない。宇宙の種でガチャを引こう。";
    list.appendChild(p);
  }
  owned.forEach(l => {
    const on = draft.includes(l.id);
    const active = !inChooser && S.laws.includes(l.id);
    const row = document.createElement("div");
    row.className = `law rar-${l.rar}` + (on ? " on" : "");
    const body = lawCardBody(l, S.cards[l.id], null);
    if (active) {
      const tag = document.createElement("span");
      tag.className = "law-now";
      tag.textContent = "今の宇宙";
      body.querySelector(".law-head").appendChild(tag);
    }
    row.appendChild(body);
    const b = document.createElement("button");
    b.className = "buy law-btn";
    b.textContent = on ? "外す" : "選ぶ";
    b.disabled = !on && draft.length >= lawSlots();
    b.addEventListener("click", () => { toggleLaw(l.id); render(); if (S.choosing) renderChooser(); });
    row.appendChild(b);
    list.appendChild(row);
  });
}
function draftDiffText() {
  const d = currentDraft();
  const add = d.filter(id => !S.laws.includes(id)).map(id => `＋ ${lawById(id).name}`);
  const del = S.laws.filter(id => !d.includes(id)).map(id => `− ${lawById(id).name}`);
  return add.concat(del).join("　");
}

// ===== ビッグクランチ後に法則を選ぶ画面 =====
function openChooser() {
  $("chooser").hidden = false;
  document.body.classList.add("choosing");
  renderChooser();
}
function closeChooser() {
  $("chooser").hidden = true;
  document.body.classList.remove("choosing");
}
function renderChooser() {
  if (!S.choosing) return;
  $("chSeeds").textContent = `${fmt(S.seeds)} 宇宙の種`;
  renderGacha($("chPull"), $("chPity"), $("chResult"));
  renderLawList($("chList"), $("chSlots"), true);
  const prev = S.laws.length ? S.laws.map(id => lawById(id).name).join("・") : "法則なし";
  $("chSame").textContent = `前回と同じ法則で始める（${prev}）`;
}

function lawCardBody(l, lv, label) {
  const d = document.createElement("div");
  d.className = "law-body";
  const head = document.createElement("div");
  head.className = "law-head";
  const name = document.createElement("span");
  name.className = "law-name";
  name.textContent = l.name;
  const meta = document.createElement("span");
  meta.className = "law-meta num";
  // 引いた結果のカードは「Lv 1 → 2」などをレベルの代わりに出す（同じことを2回書かない）
  meta.textContent = label && label !== "NEW!" ? `${RARITY[l.rar].name} ・ ${label}` : `${RARITY[l.rar].name} ・ Lv ${lv}` + (label ? ` ・ ${label}` : "");
  head.append(name, meta);
  const good = document.createElement("div");
  good.className = "law-good num";
  good.textContent = `＋ ${l.good(lv)}`;
  d.append(head, good);
  if (l.bad) {
    const bad = document.createElement("div");
    bad.className = "law-bad";
    bad.textContent = `− ${l.bad}`;
    d.append(bad);
  }
  return d;
}

function renderBH() {
  if (S.cycleStardust >= bhReq() / 2 || S.blackholes > 0) S.bhSeen = true;
  const tab = $("bhTab");
  tab.textContent = S.bhSeen ? "ブラックホール" : "？？？";
  tab.classList.toggle("locked", !S.bhSeen);
  // ブラックホールを作れるようになったら知らせる（周期ごとに1回）。起こせる間はタブに印を付ける
  const ready = massGainFor(S.cycleStardust) > 0;
  if (ready && !S.bhNotified) {
    S.bhNotified = true;
    toast(`ブラックホールを作れるようになった！（質量 +${fmt(massGainFor(S.cycleStardust))}）`);
  }
  tab.classList.toggle("ready", ready);
  if ($("panel-bh").hidden) return;

  $("bhMass").textContent = `${fmt(S.mass)} 質量`;
  $("bhBar").style.width = Math.min(100, S.cycleStardust / bhReq() * 100) + "%";
  renderCycleMs();
  const g = massGainFor(S.cycleStardust);
  $("bhProgress").textContent = g > 0
    ? `この周期で手に入れた星屑 ${fmt(S.cycleStardust)}。質量がもう1つ増えるまで あと ${fmt(Math.ceil(massNextAt(g) - S.cycleStardust))}`
    : `この周期で手に入れた星屑 ${fmt(S.cycleStardust)} / ${bhReq()}`;
  const btn = $("bhBtn");
  btn.disabled = g === 0;
  btn.textContent = g > 0 ? `ブラックホールを作る（質量 +${fmt(g)}）` : "ブラックホールを作る";

  RINGS.forEach((r, i) => {
    const el = ringEls[i];
    const on = ringActive(i);
    el.row.classList.toggle("locked", !on);
    if (!on) {
      const how = i === 0 ? "ブラックホールを作るとできる" : "質量ショップで解放";
      el.effect.textContent = `${how}。${r.koku}刻で1回転し、1回転ごとに${r.target}が +${r.per}倍`;
      el.laps.textContent = "";
      el.bar.style.width = "0";
      return;
    }
    const pk = ringPeriodK(i), part = S.equip[i];
    const stopped = stoppedWith(i, S.equip);
    const paused = !stopped && S.koku < S.ringPause[i];
    el.effect.innerHTML = (stopped
      ? `${r.target} <b>×${ringMult(i).toFixed(2)}</b>（止まっている。直列のときに強くなる）`
      : `${r.target} <b>×${ringMult(i).toFixed(2)}</b>（${pk}刻で1回転、1回転ごとに +${+(r.per * darkDisk() * lapValueWith(part)).toFixed(2)}）`)
      + `<br><span class="part-tag">${part ? "部品：" + partName(part) : "部品なし"}${paused ? "・付け替え中（もうすぐ回り出す）" : ""}</span>`;
    el.laps.textContent = `${ringLaps(i)} 回転`;
    el.bar.style.width = (paused || stopped) ? "0" : (((S.koku % pk) / pk) * 100) + "%";
  });
  renderAlign();
  renderPartEditor();

  MUPGRADES.forEach((u, k) => {
    const el = mshopEls[k];
    const lv = mlvl(u.id);
    const locked = (u.needs && !mlvl(u.needs)) || (u.unlock && !u.unlock());
    const maxed = lv >= u.max;
    el.row.hidden = !!locked;
    el.row.classList.toggle("maxed", maxed);
    el.lv.textContent = u.max > 1 ? `Lv ${lv} / ${u.max}` : "";
    el.effect.innerHTML = maxed ? `<b>${u.effect(lv)}</b>${u.max > 1 ? "（最大）" : ""}` : `${u.effect(lv)} → <b>${u.effect(lv + 1)}</b>`;
    if (u.id === "keepAuto" && !maxed && S.autoLost > lvl("auto")) el.effect.innerHTML += `<br>今買うと、消えた自動形成もLv${S.autoLost}に戻る`;
    const c = u.cost(lv);
    el.cost.textContent = `${fmt(c)} 質量`;
    el.btn.disabled = maxed || S.mass < c;
  });
}

// 一度も超新星爆発を起こしていない人向けの説明（超新星タブの上）
let firstNovaToasted = false;
function renderFirstNova() {
  const box = $("firstNova");
  box.hidden = S.supernovas > 0;
  if (box.hidden || $("panel-nova").hidden) return;
  const g = snGain();
  const items = [];
  items.push("<b>星屑とショップの強化は消えない。</b>次の周回は強化が付いた状態で始まるから、今の周回より速く進む");
  if (g > 0) {
    const can = UPGRADES.filter(u => !upgradeBlocked(u) && u.cost(lvl(u.id)) <= S.stardust + g)
      .map(u => `${u.name}（${fmt(u.cost(lvl(u.id)))}星屑：${u.effect(lvl(u.id) + 1)}）`);
    items.push(`今起こすと<b>星屑 +${snGainText()}</b>。それで買えるもの：${can.length ? can.join("、") : "まだない"}`);
  } else {
    items.push(`恒星を ${fmt(snReq())} 集めると起こせる`);
  }
  items.push("星屑は恒星が10倍になるごとに1つずつしか増えない。<b>長く粘るより、早めに起こして強化を重ねたほうが速い</b>");
  $("firstNovaList").innerHTML = items.map(t => `<li>${t}</li>`).join("");
}

function goalText() {
  if (S.bought[0] === 0) return `まずは<strong>岩</strong>を1つ形成しよう（${fmt(price(0))} 塵）`;
  for (let i = 1; i < TIERS.length; i++) {
    if (!tierShown(i)) break;
    if (S.bought[i] === 0) {
      return S.dust >= price(i)
        ? `<strong>${TIERS[i].name}</strong>が形成できるようになった`
        : `<strong>${TIERS[i].name}</strong>まで あと ${fmt(price(i) - S.dust)} 塵`;
    }
  }
  const g = snGain();
  if (g === 0) return `超新星まで 恒星あと <strong>${fmt(snReq() - S.amt[2])}</strong>`;
  // 一度も超新星爆発を起こしていない人には、起こすと何がいいのかを伝える
  if (S.supernovas === 0) return `<strong>超新星</strong>で星屑 +${snGainText()} → 強化を買うと次の周回が速くなる`;
  if (hintActive() && pastPeak()) return `粘るより<strong>超新星爆発を起こした方が速そう</strong>（星屑 +${snGainText()}）`;
  return `超新星爆発を起こすと 星屑 <strong>+${snGainText()}</strong>`;
}

// ===== 説明（？・手引き・解説カード） =====
// 画面には一言だけ置いて、詳しい説明は「？」から開く。新しい仕組みが初めて出たときだけ、解説カードを1回出す。
// unlock：手引きに出てくる条件（まだなら「？？？」）／trigger：解説カードを出す条件（初めて満たしたときに1回だけ）
const HELP = [
  { id: "matter", title: "物質と節目",
    unlock: () => true,
    trigger: () => S.supernovas === 0 && S.stardustTotal === 0,
    card: "上の段の物質は、1つ下の段の物質を自動で産出する。岩は塵を、惑星は岩を、恒星は惑星を産出する。同じ物質を決まった数そろえる（節目）と、その物質の産出が2倍になる。",
    body: `
<p><b>上の段が下の段を産出する</b><br>岩は塵を、惑星は岩を、恒星は惑星を、銀河は恒星を、毎秒産出する。上の段を形成すると、下の段が勝手に増えていく。</p>
<p><b>値段</b><br>同じ物質を1つ形成するごとに、次の値段が少し上がる。</p>
<p><b>節目</b><br>同じ物質を10個、35個、85個…とそろえるたびに、その物質の産出が2倍になる。節目の間隔はだんだん広がる。星屑ショップの「重力」で、節目の倍率を強くできる。</p>
<p><b>まとめて形成</b><br>そのとき一番安いものから順に、形成できるだけ形成する。</p>` },
  { id: "nova", title: "超新星と星屑",
    unlock: () => S.novaSeen,
    trigger: () => S.supernovas > 0 || snGain() > 0,
    card: "恒星を500集めると、超新星爆発を起こせる。物質はリセットされるけど、星屑が手に入る。星屑で強化を買うと、次の周回がずっと速くなる。",
    body: `
<p><b>起こすと</b><br>塵と物質（岩〜銀河）がリセットされて、星屑が手に入る。星屑と星屑ショップの強化は残る。</p>
<p><b>もらえる星屑</b><br>恒星500で1つ。そこから恒星が10倍になるごとに+1（5000で2つ、5万で3つ…）。長く粘っても星屑はゆっくりしか増えないので、早めに起こして強化を重ねるほうが速いことが多い。</p>
<p><b>毎分の星屑</b><br>超新星タブに、今起こしたときの「1分あたりの星屑」が出る。この数字が下がり始めたら起こしどき。</p>
<p><b>自動超新星</b><br>質量ショップで買える。恒星が決めた段階に届いたら、自動で起こしてくれる。</p>` },
  { id: "star", title: "流れ星",
    unlock: () => (S.starsCaught || 0) > 0,
    body: `
<p>遊んでいる間だけ、ときどき宇宙を流れ星が横切る。タップすると、どれか1つが起きる。</p>
<p>・追い風：${WIND_TIME}秒間、塵の産出 ×${WIND_MULT}<br>・塵の雨：60秒分の塵がもらえる<br>・軌道の加速：降着円盤がそれぞれ3回転進む（ブラックホールのあと）</p>
<p>ブラックホール周期の節目で、流れ星が2倍来るようになったり、ときどき彗星が来るようになったりする。</p>` },
  { id: "bh", title: "ブラックホールと質量",
    unlock: () => S.bhSeen || S.blackholes > 0,
    trigger: () => S.blackholes > 0 || S.crunches > 0 || massGainFor(S.cycleStardust) > 0,
    card: "星屑を集めると、ブラックホールを作れる。星屑と星屑ショップの強化もリセットされるけど、質量が手に入る。質量は質量ショップで使う。",
    body: `
<p><b>作ると</b><br>物質・星屑・星屑ショップの強化がリセットされて、質量が手に入る。質量と質量ショップは残る。</p>
<p><b>もらえる質量</b><br>「この周期で手に入れた星屑の合計」で決まる。星屑ショップで使った星屑も数に入る。合計が2倍になるごとに質量が+1。</p>
<p><b>作れる条件</b><br>この周期で手に入れた星屑が、決まった量に届くこと。1回目は30で、回数が増えると多くなる。</p>
<p><b>周期</b><br>ブラックホールから次のブラックホールまでを「周期」と呼ぶ。周期の途中で節目が来ると、その周期の間だけ新しいものが出てくる。</p>` },
  { id: "disks", title: "降着円盤と刻",
    unlock: () => S.blackholes > 0 || S.crunches > 0,
    trigger: () => S.blackholes > 0 || S.crunches > 0,
    card: "ブラックホールのまわりに降着円盤ができた。円盤は回るたびに強くなる。回転数は超新星爆発では消えず、ブラックホールで0に戻る。",
    body: `
<p><b>円盤</b><br>内側の円盤は塵の産出、中間の円盤は惑星・恒星・銀河の産出、外側の円盤は超新星の星屑を強くする。1回転するたびに倍率が上がる。中間と外側は質量ショップで手に入る。</p>
<p><b>刻</b><br>円盤の1回転の長さは「刻」で数える。内側は2刻、中間は6刻、外側は24刻で1回転する。法則カードによっては、刻そのものが短くなる。</p>
<p><b>回転数</b><br>超新星爆発では消えない。ブラックホールを作ると0に戻る。</p>` },
  { id: "align", title: "直列",
    unlock: () => S.blackholes > 0 && mlvl("ring1") > 0,
    trigger: () => (S.alignCount || 0) > 0,
    card: "直列が起きた！ 回っている円盤が全部、同時に1回転し終わると「直列」。しばらくの間、円盤の上乗せ分が3倍になる。",
    body: `
<p><b>起きる条件</b><br>回っている円盤が2つ以上あって、全部が同時に1回転し終わったとき。たとえば2刻・6刻・24刻なら、24刻ごとにそろう。</p>
<p><b>効果</b><br>6刻のあいだ、円盤の上乗せ分が3倍になる（内側が ×21 なら ×61）。共鳴の石を付けた円盤は、もっと大きくなる。</p>
<p><b>長さ</b><br>直列は、直列の間隔の半分より長くは続かない。</p>
<p><b>次の直列</b><br>ブラックホールタブの「次の直列まで」のゲージで分かる。</p>` },
  { id: "parts", title: "部品",
    unlock: () => S.blackholes > 0,
    trigger: () => PARTS.some(p => mlvl(p.id) > 0),
    card: "部品を手に入れた！ 円盤に1つずつ付けられて、回り方や強さが変わる。「部品を付け替える」から付けてみよう。",
    body: `
<p><b>付け方</b><br>円盤1つに部品1つ。同じ部品は1つしか付けられない。付け替えた円盤は、区切りのいい刻まで止まってから回り直す（回りかけの1回転はなくなる）。</p>
<p><b>加速の軸</b><br>1回転にかかる時間が半分になるけど、1回転ごとの効果も小さくなる。直列が起きやすくなる。</p>
<p><b>重り</b><br>1回転に2倍の時間がかかるけど、1回転ごとの効果が3倍。円盤がよく育つ。</p>
<p><b>共鳴の石</b><br>付けた円盤は止まる。直列のとき、この円盤の力が ×5（ほかは ×3）。止まった円盤は直列の判定から外れるので、残りの円盤がそろいやすくなる。</p>
<p><b>はみ出し歯車（上級）</b><br>1回転が1刻長くなるけど、回転数が2倍たまる。付ける場所によっては直列が崩れる。</p>
<p><b>考え方の目安</b><br>周期の前半は重りや加速で円盤を育てる。後半は、一番育った円盤に共鳴の石を付けて、直列で力を解き放つ。付け替え画面で、直列のときの倍率を見比べられる。</p>` },
  { id: "cycle", title: "周期の節目",
    unlock: () => S.blackholes > 0,
    trigger: () => msCount() > 0,
    card: "周期の節目！ この周期で集めた星屑が増えると、周期の間だけ新しいものが出てくる。ブラックホールを作ると消えて、次の周期でまた順番に出てくる。",
    body: `
<p>この周期で集めた星屑が、ブラックホールの条件のある割合を超えると、周期の間だけ新しいものが出てくる。</p>
<p>・1/64：流れ星が2倍の頻度で来る<br>・1/16：5つ目の物質「星雲」が形成できる（銀河を産出する）。一度でも出すと、自動形成がLv5まで上げられるようになって、星雲も自動で形成できる<br>・1/4：流れ星の${Math.round(COMET_CHANCE * 100)}%が彗星になる。つかまえると、次の${COMET_NOVAS}回の超新星の星屑 ×2（残っていれば足される）か、${SHOWER_TIME}秒の流星群のどちらかが起きる。流星群の流れ星は、1つつかまえるごとに塵の産出${SHOWER_REWARD}秒分</p>
<p>ブラックホールタブのゲージの下に、次の節目が出ている。</p>` },
  { id: "crunch", title: "ビッグクランチ",
    unlock: () => S.crunchSeen,
    trigger: () => S.crunchSeen,
    card: "ビッグクランチ：宇宙を一点に潰して作り直す。条件は「1回の周回で塵を大量に貯める」と「質量を持っておく」の2つ。宇宙の種が手に入る。",
    body: `
<p><b>起こすと</b><br>物質・星屑・質量・ショップ・円盤がすべてリセットされて、宇宙の種が手に入る。</p>
<p><b>条件1：1回の周回で塵 1e50</b><br>超新星爆発をはさまない1回の周回で貯める必要がある。自動超新星を止めて、1回の周回をじっくり育てよう。塵がさらに100億倍になるごとに、種が+1。</p>
<p><b>条件2：質量を${CRUNCH_MASS}持っている</b><br>質量ショップで使うと減る。どこかで「貯める側」に切り替えよう。</p>` },
  { id: "dark", title: "暗黒物質",
    unlock: () => darkOpen(),
    trigger: () => darkOpen() && !S.choosing,
    card: "暗黒タブが開いた！ 物質を代償にして「構造」を作ると、暗黒物質が生まれる。暗黒物質はビッグクランチでも消えないので、強化を買って少しずつ積み上げよう。構造は超新星爆発で消えるので、自動超新星の段階を上げて粘るとたくさん作れる。",
    get body() { return `
<p><b>構造を作る</b><br>物質（岩・惑星・恒星・銀河）を払って作る。払った物質は消えるけど、形成した数は減らないので、物質の値段は上がらない。1つ作るごとに、次の値段が上がる。</p>
<p><b>暗黒物質</b><br>構造は毎秒、暗黒物質を生む。留守中も生まれる。ビッグクランチの回数が増えるほど、たくさん生まれる。2回で×1、5回で×2、10回で×3、17回で×4。最初の数回はぐんと増えて、そのあとは増え方がゆっくりになる（今は ${S.crunches || 0}回で ×${darkCrunchMult().toFixed(2)}）。</p>
<p><b>超新星爆発で構造は消える</b><br>暗黒物質と強化は消えない（ブラックホール・ビッグクランチでも）。構造をたくさん作りたいときは、超新星タブで自動超新星の段階を上げるかOFFにして、1回の周回を長く粘ろう。星屑を稼ぎたいときは段階を下げて回す。</p>
<p><b>代償にする物質を選ぶ</b><br>恒星を払うと、超新星でもらえる星屑が減る。銀河を払うと、恒星が増えにくくなる。どれを削るかも考えどころ。</p>
<p><b>強化と相性</b><br>暗黒物質で強化を買える。上限はないけど、どれかを強化するとほかの強化の値段も少し上がる。構造にはそれぞれ相性のいい強化があって、その構造を1つ持つごとに強化の効果が +${Math.round(DARK_SYN * 100)}%：${DARK.filter(d => d.up).map(d => `${d.name}→${DUPGRADES.find(u => u.id === d.up).name}`).join("、")}。銀河団は相性なしのかわりに暗黒物質をたくさん生む。</p>
<p><b>振り直し</b><br>強化は全部Lv0に戻して振り直せる。使った暗黒物質の8割が戻る。放置する日と触る日で組み替えるのもあり。</p>
<p><b>作れる構造</b><br>ビッグクランチの回数で、ブラックホールタブの質量ショップに「暗黒の解放」が並ぶ。質量で買うと、その構造が作れるようになる（ビッグクランチでも消えない）。<br>${DARK.map(d => `${d.name}：ビッグクランチ${d.at}回目から・質量${d.mass}`).join("<br>")}</p>`; } },
  { id: "laws", title: "法則カードとガチャ",
    unlock: () => S.crunches > 0,
    trigger: () => S.crunches > 0 && !S.choosing,
    card: "宇宙の種でガチャを引くと、法則カードが出る。カードを付けると、次の宇宙のルールが変わる。いいことと悪いことがセットのカードもある。",
    body: `
<p><b>ガチャ</b><br>宇宙の種${GACHA_COST}つで1回。最初の1回はレア以上が確定。${PITY}回のうちにエピックが出なければ、${PITY}回目はエピック確定。同じカードが出るとレベルが上がる（最大Lv${LAW_MAX}）。</p>
<p><b>法則の枠</b><br>付けられるカードの数には限りがある。ビッグクランチの回数で増える。</p>
<p><b>付け替え</b><br>カードを選ぶと「次の宇宙の下書き」になる。使うには、その法則で宇宙を作り直す（ビッグクランチと同じように全部リセット）。今付けているカードのレベルが上がったときは、すぐ反映される。</p>` },
  { id: "obs", title: "観測と図鑑",
    unlock: () => S.bought[1] > 0 || S.supernovas > 0,
    trigger: () => S.bought[1] > 0 || S.supernovas > 0,
    card: "宇宙の絵に照準が出ている天体は、タップすると「観測」できる。観測すると図鑑に記録されて、塵の産出が少し上がる。物質が育つと、新しい天体が見えてくる。",
    body: `
<p><b>観測</b><br>まだ観測していない天体が見えていると、そこに照準が出る。タップすると図鑑に記録される。同じ天体は1回だけ。押し間違えても何も起きない。</p>
<p><b>ごほうび</b><br>1つ記録するごとに、塵の産出 +${Math.round(OBS_BONUS * 100)}%（ずっと残る）。</p>
<p><b>見つけ方</b><br>物質を形成して節目を越えると、絵が変わって新しい天体が見えてくる。流れ星や彗星は、つかまえると記録される。ごくたまに、探査機やめずらしいものが飛んでくることも。</p>
<p><b>図鑑</b><br>設定タブの「宇宙の図鑑」で見られる。まだ見つけていない天体は「？？？」。</p>` },
  { id: "numbers", title: "数字の読み方",
    unlock: () => true,
    // 表は SUF（略記の一覧）から作るので、略記を増やしたら自動で表も増える
    get body() {
      const rows = SUF.slice(1).map((u, g) => `<tr><td class="num">1.00${u}</td><td class="num">1.00e${(g + 1) * 3}</td></tr>`).join("");
      return `
<p>大きな数は、設定タブの「数字の表記」で<b>略記</b>（1.23M など）か<b>指数</b>（1.23e6 など）を選べる。</p>
<table class="num-table"><thead><tr><th>略記</th><th>指数で書くと</th></tr></thead><tbody>${rows}</tbody></table>
<p><b>e のうしろの数字は「0がいくつ付くか」</b><br>1.23e45 なら、1.23 のあとに0が45個くらい付く大きさ。</p>
<p>K（千）・M（百万）・B（十億）・T（兆）から先は、0が3つずつ増えていく。</p>
<p>Dc より大きくなると、略記を選んでいても指数で表示される。</p>`;
    } },
  { id: "offline", title: "留守中",
    unlock: () => true,
    body: `
<p>ページを閉じていた間も、最大24時間分まで進む。自動形成と自動超新星も、留守中に動く。</p>
<p>流れ星と直列の演出は、遊んでいる間だけ。留守中も円盤は回って、直列の効果は入る。</p>
<p>セーブはこのブラウザに保存される。別の端末に移すときや控えを取るときは、設定タブの「書き出す」を使おう。</p>` },
];
const helpById = id => HELP.find(h => h.id === id);
let helpQueue = [], helpOpen = null;
function openHelp(id, asCard) {
  const h = helpById(id);
  if (!h) return;
  helpOpen = id;
  $("helpTitle").textContent = h.title;
  $("helpCard").hidden = !asCard;
  $("helpCard").textContent = asCard ? h.card : "";
  $("helpBody").innerHTML = h.body;
  $("helpBody").hidden = !!asCard;
  $("helpMore").hidden = !asCard;
  $("helpBack").hidden = !helpFromGuide;
  $("helpModal").hidden = false;
}
function closeHelp() {
  $("helpModal").hidden = true;
  helpOpen = null;
}
// 解説カード：初めて条件を満たしたら1回だけ（ほかの画面が出ている間は待つ）
function checkHelpCards() {
  if (!S.helpSeen) S.helpSeen = {};
  for (const h of HELP) {
    if (!h.trigger || S.helpSeen[h.id]) continue;
    if (h.trigger()) { S.helpSeen[h.id] = 1; helpQueue.push(h.id); }
  }
  if (helpOpen || !helpQueue.length) return;
  if (S.choosing || !$("updateNotice").hidden) return;
  openHelp(helpQueue.shift(), true);
}
// 前から遊んでいるセーブ：もう知っている仕組みのカードは出さない
function markKnownHelp() {
  S.helpSeen = {};
  for (const h of HELP) if (h.trigger && h.trigger()) S.helpSeen[h.id] = 1;
}
// 設定タブの「宇宙の手引き」
// 設定タブの「宇宙の手引き」：ポップアップで項目を並べる。項目を開いたら「手引きにもどる」で戻れる
let helpFromGuide = false;
function openGuide() {
  helpOpen = "guide";
  helpFromGuide = false;
  $("helpTitle").textContent = "宇宙の手引き";
  $("helpCard").hidden = true;
  $("helpMore").hidden = true;
  $("helpBack").hidden = true;
  $("helpBody").hidden = false;
  $("helpBody").innerHTML = `<div class="guide-list">${HELP.map(h => h.unlock()
    ? `<button class="guide-item" data-help="${h.id}" data-from-guide="1">${h.title}</button>`
    : `<button class="guide-item locked" disabled>？？？</button>`).join("")}</div>`;
  $("helpModal").hidden = false;
}
// 設定タブの「宇宙の記録」
function openStats() {
  helpOpen = "stats";
  $("helpTitle").textContent = "宇宙の記録";
  $("helpCard").hidden = true;
  $("helpMore").hidden = true;
  $("helpBack").hidden = true;
  $("helpBody").hidden = false;
  const st = S.stats, tot = st.total || {}, best = st.best || {};
  const row = (k, v) => `<tr><th>${k}</th><td class="num">${v}</td></tr>`;
  const firstText = f => !f ? "まだ" : f.old ? "記録なし" : `${fmtDur(f.play + f.away)}<br><span class="stat-sub">うち開いていた ${fmtDur(f.play)}</span>`;
  // まだ出てきていないものは名前も数字も「？？？」（ネタバレしない）
  const seen = { bh: S.bhSeen || S.blackholes > 0 || S.crunches > 0, crunch: S.crunchSeen || S.crunches > 0,
    align: (tot.aligns || 0) > 0 || S.crunches > 0, gacha: S.crunches > 0 };
  const srow = (ok, k, v) => ok ? row(k, v) : row("？？？", "？？？");
  $("helpBody").innerHTML = `
<h3 class="stat-h">遊んだ時間</h3>
<table class="stat-t">${row("開いていた時間", fmtDur(st.play))}${row("閉じていた時間（留守中）", fmtDur(st.away))}${row("合計", fmtDur(st.play + st.away))}</table>
<h3 class="stat-h">回数</h3>
<table class="stat-t">${row("超新星", fmt(S.supernovas))}${srow(seen.bh, "ブラックホール", fmt(tot.bh || 0))}${srow(seen.crunch, "ビッグクランチ", fmt(S.crunches || 0))}${srow(seen.align, "直列", fmt(tot.aligns || 0))}${row("流れ星をつかまえた", fmt(S.starsCaught || 0))}${srow(seen.gacha, "ガチャ", fmt(tot.pulls || 0))}</table>
<h3 class="stat-h">初めて届いたとき<span class="stat-sub">（遊び始めてから）</span></h3>
<table class="stat-t">${row("超新星", firstText(st.first.nova))}${srow(seen.bh, "ブラックホール", firstText(st.first.bh))}${srow(seen.crunch, "ビッグクランチ", firstText(st.first.crunch))}</table>
<h3 class="stat-h">一番の記録</h3>
<table class="stat-t">${row("超新星の毎分の星屑", best.novaRate ? fmt(best.novaRate) : "まだ")}${srow(seen.bh, "一番短いブラックホール周期", best.bhCycle ? fmtDur(best.bhCycle) : "まだ")}</table>
<p class="stat-note">遊んだ時間と「初めて届いたとき」はバージョン4から、そのほかの回数と一番の記録はバージョン6から数えている。「記録なし」は記録を始める前に届いていたもの。「？？？」はまだ出てきていないもの。</p>`;
  $("helpModal").hidden = false;
}

// ===== 更新履歴 =====
// 今までの更新を全部見られる（お知らせは新しいものしか出ないので）。バージョンを上げない小さな直しは fixes に
function openHistory() {
  helpOpen = "history";
  $("helpTitle").textContent = "更新履歴";
  $("helpCard").hidden = true;
  $("helpMore").hidden = true;
  $("helpBack").hidden = true;
  $("helpBody").hidden = false;
  const esc = t => t.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  const li = list => `<ul class="notice-list">${list.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
  $("helpBody").innerHTML = `<p class="stat-note history-now">いまのバージョン：${GAME_VERSION}</p>` + CHANGELOG.map(c =>
    `<p class="notice-ver num">バージョン ${c.v}（${c.date}）${c.v === GAME_VERSION ? '<span class="tag">いま</span>' : ""}</p>${li(c.items)}` +
    (c.fixes && c.fixes.length ? `<p class="history-fix">小さな直し</p>${li(c.fixes)}` : "")).join("");
  $("helpModal").hidden = false;
  $("helpBody").scrollTop = 0;
}

// ===== 履歴の表示 =====
const fmtDur = sec => {
  sec = Math.max(0, Math.round(sec));
  if (sec < 60) return `${sec}秒`;
  if (sec < 3600) return fmtTime(sec);
  return `${Math.floor(sec / 3600)}時間${String(Math.floor(sec % 3600 / 60)).padStart(2, "0")}分`;
};
const HIST_EMPTY = { nova: "まだ記録がない。次の超新星から記録される", bh: "まだ記録がない。次のブラックホールから記録される", crunch: "まだ記録がない。次のビッグクランチから記録される" };
function histTable(kind) {
  const list = S.hist[kind] || [];
  if (!list.length) return `<p class="hist-empty">${HIST_EMPTY[kind]}</p>`;
  const tr = (cells, cls) => `<tr${cls ? ` class="${cls}"` : ""}>${cells.map(c => `<td>${c}</td>`).join("")}</tr>`;
  let head, rows, foot = "";
  if (kind === "nova") {
    const perMin = e => e.t > 0 ? e.g / e.t * 60 : 0;
    const normal = list.filter(e => !e.away);
    const best = normal.length >= 2 ? Math.max(...normal.map(perMin)) : -1;
    head = ["回", "時間", "星屑", "毎分"];
    rows = list.map(e => e.away
      ? tr([`留守中<span class="tag">${e.n}回</span>`, `平均 ${fmtDur(e.t / e.n)}`, `+${fmt(e.g)}`, perMin(e).toFixed(2)])
      : tr([`${e.no}回目${e.auto ? '<span class="tag">自動</span>' : ""}`, fmtDur(e.t), `+${fmt(e.g)}`, perMin(e).toFixed(2)],
           perMin(e) === best ? "best" : ""));
    if (normal.length >= 2) {
      const t = normal.reduce((a, e) => a + e.t, 0), g = normal.reduce((a, e) => a + e.g, 0);
      foot = `留守中を除いた${normal.length}回の平均：${fmtDur(t / normal.length)}・毎分 ${(g / t * 60).toFixed(2)} 星屑。太字は毎分が一番よかった回`;
    }
  } else if (kind === "bh") {
    head = ["回", "時間", "超新星", "質量"];
    rows = list.map(e => tr([`${e.no}回目`, fmtDur(e.t), `${e.novas}回`, `+${fmt(e.g)}`]));
  } else {
    head = ["回", "時間", "ブラックホール", "宇宙の種"];
    rows = list.map(e => tr([`${e.no}回目`, fmtDur(e.t), `${e.bhs}回`, `+${fmt(e.g)}`]));
  }
  return `<table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>`
    + (foot ? `<p class="hist-foot">${foot}</p>` : "");
}
const histShown = { nova: -1, bh: -1, crunch: -1 };
function renderHist(force) {
  ["nova", "bh", "crunch"].forEach(k => {
    const d = $(k + "Hist");
    if (!d || !d.open) return;
    if (!force && histShown[k] === histVer) return;
    histShown[k] = histVer;
    $(k + "HistBody").innerHTML = histTable(k);
  });
}
["nova", "bh", "crunch"].forEach(k => $(k + "Hist").addEventListener("toggle", () => renderHist(true)));

// ブラックホールのゲージに節目の印と、次に出てくるもの
let cycleMsBuilt = false;
function renderCycleMs() {
  const wrap = $("bhMsMarks");
  if (!cycleMsBuilt) {
    wrap.innerHTML = CYCLE_MS.map(m => `<span class="ms-mark" style="left:${m.frac * 100}%" data-id="${m.id}"></span>`).join("");
    cycleMsBuilt = true;
  }
  wrap.querySelectorAll(".ms-mark").forEach(el => el.classList.toggle("on", msOn(el.dataset.id)));
  const next = CYCLE_MS.find(m => !msOn(m.id));
  $("bhMsRow").hidden = !S.blackholes; // ブラックホールの前は、節目の行ごと（？も）隠す
  $("bhMsText").innerHTML = !S.blackholes ? ""
    : next ? `次の節目：<b>${next.name}</b>（この周期の星屑 ${fmt(Math.ceil(bhReq() * next.frac))}）`
    : `節目はぜんぶ出ている：${CYCLE_MS.map(m => m.name).join("・")}`;
}

// 節目に届いたら知らせる（超新星で星屑が入ったときに届く）
function checkCycleMs() {
  if (!S.nebulaSeen && msOn("nebula")) {
    S.nebulaSeen = true;
    buildShop(); // 自動形成の上限が変わるので作り直す
    toast("5つ目の物質「星雲」が出てきた。星屑ショップの自動形成がLv5まで上げられるようになった（星雲も自動で形成）");
    if (S.cycleMsSeen < 2) S.cycleMsSeen = 2; // 同じ節目のお知らせを重ねて出さない
    return;
  }
  const n = msCount();
  if (n > (S.cycleMsSeen || 0)) {
    const m = CYCLE_MS[n - 1];
    S.cycleMsSeen = n;
    toast(`周期の節目！ ${m.desc}`);
  }
}
function render() {
  checkCycleMs();
  checkHelpCards();
  checkStuckHints();
  flushPendingToast();
  renderNewMarks();
  renderHist();
  renderAlignChip();
  $("dust").textContent = fmt(S.dust);
  const ag = afterglowMult(0);
  const extras = [];
  if (ag > 1) extras.push(`残光 ×${ag.toFixed(1)} あと${Math.ceil(S.afterglow)}秒`);
  if (S.windBoost > 0) extras.push(`追い風 ×${WIND_MULT} あと${Math.ceil(S.windBoost)}秒`);
  $("rate").textContent = `毎秒 ${fmt(dustPerSec(), true)}` + (extras.length ? `（${extras.join("、")}）` : "");
  const sd = $("sdChip");
  sd.hidden = S.stardust === 0;
  sd.textContent = `星屑 ${fmt(S.stardust)}`;
  const mc = $("massChip");
  mc.hidden = S.massTotal === 0;
  mc.textContent = `質量 ${fmt(S.mass)}`;
  const dc = $("dmChip");
  dc.hidden = !darkOpen();
  dc.textContent = `暗黒物質 ${dmFmt(S.dm)}`;
  $("goal").innerHTML = goalText();

  TIERS.forEach((t, i) => {
    const el = tierEls[i];
    el.row.hidden = !tierShown(i);
    if (el.row.hidden) { el.flow.hidden = true; return; } // 行の上の矢印も一緒に隠す
    const open = unlocked(i);
    el.row.classList.toggle("locked", !open);
    el.flow.hidden = !open;
    el.auto.hidden = !(open && autoActive(i));
    if (!open) {
      el.name.textContent = "？？？";
      el.mult.textContent = "";
      el.info.textContent = `${TIERS[i - 1].name}を1つ形成すると解放`;
      el.ms.textContent = "";
      el.bar.style.width = "0";
      return;
    }
    const b = S.bought[i];
    const perSec = rateOf(i);
    el.name.textContent = t.name;
    el.mult.textContent = `×${fmt(mult(i), true)}`;
    el.info.textContent = `${fmt(Math.floor(S.amt[i]))} 個 持っている`; // 内部は小数、表示は切り捨て
    if (S.amt[i] >= 1) {
      el.flowText.textContent = `${t.name}が${t.makes}を産出している`;
      el.flowRate.textContent = `毎秒 +${fmt(perSec, true)}`;
    } else {
      el.flowText.textContent = `${t.name}を形成すると、${t.makes}が自動で増えていく`;
      el.flowRate.textContent = "";
    }
    const m = msInfo(b);
    el.bar.style.width = ((b - m.prev) / (m.next - m.prev) * 100) + "%";
    const parts = [`節目 ×${fmt(msMult(i), true)}`];
    if (glowMult(i) > 1) parts.push(`輝き ×${glowMult(i)}`);
    if (afterglowMult(i) > 1) parts.push(`残光 ×${afterglowMult(i).toFixed(1)}`);
    el.ms.textContent = `${b} / ${m.next} 個で次の節目（×${milestoneMult().toFixed(2)}）・ 内訳 ${parts.join(" × ")}`;
    const p = price(i);
    el.oneCost.textContent = `${fmt(p)} 塵`;
    el.one.disabled = S.dust < p;
    const c10 = bulkCost(i, 10);
    el.tenCost.textContent = `${fmt(c10)} 塵`;
    el.ten.disabled = S.dust < c10;
    const n = maxAffordable(i);
    el.maxLabel.textContent = n > 0 ? `最大 ${n}個` : "最大";
    el.maxCost.textContent = n > 0 ? `${fmt(bulkCost(i, n))} 塵` : "—";
    el.max.disabled = n === 0;
  });

  // 超新星タブ：恒星を初めて買うか、一度でも超新星爆発を起こしたら解放
  if (S.bought[2] > 0 || S.supernovas > 0) S.novaSeen = true;
  const novaTab = $("novaTab");
  novaTab.textContent = S.novaSeen ? "超新星" : "？？？";
  novaTab.classList.toggle("locked", !S.novaSeen);
  // 最初の1回だけ：起こせるようになったら知らせて、タブに印を付ける
  const firstReady = S.supernovas === 0 && snGain() > 0;
  novaTab.classList.toggle("ready", firstReady);
  if (firstReady && !firstNovaToasted) {
    firstNovaToasted = true;
    toast("超新星爆発を起こせるようになった！ 超新星タブで、もらえる星屑と買える強化を見てみよう");
  }
  renderFirstNova();

  $("snStardust").textContent = `${fmt(S.stardust)} 星屑`;
  // ゲージ：次に獲得量が+1されるまでの進み具合。恒星10倍ごとなので対数で測る（最初の1つ目までは普通に割合）
  const b0 = snBase();
  let ratio;
  if (b0 === 0) ratio = Math.min(1, S.amt[2] / snReq());
  else {
    const lo = snReq() * Math.pow(SN_GAIN_SCALE, b0 - 1);
    ratio = Math.log(S.amt[2] / lo) / Math.log(SN_GAIN_SCALE);
  }
  $("snBar").style.width = (Math.max(0, Math.min(1, ratio)) * 100) + "%";
  const g = snGain();
  $("snProgress").textContent = g > 0
    ? `恒星 ${fmt(S.amt[2])}。星屑がもう1段階増えるまで 恒星 ${fmt(Math.ceil(snReq() * Math.pow(SN_GAIN_SCALE, snBase()) - S.amt[2]))}`
    : `恒星 ${fmt(S.amt[2])} / ${fmt(snReq())}`;
  const btn = $("novaBtn");
  btn.disabled = g === 0;
  btn.textContent = g > 0 ? `超新星爆発を起こす（星屑 +${snGainText()}）` : "超新星爆発を起こす";
  const hi = Math.ceil(snExpected());
  const rb = $("rateBox");
  rb.classList.toggle("idle", g === 0);
  if (g === 0) {
    rb.classList.remove("peak");
    $("rateMain").textContent = `この周回 ${fmtTime(S.runTime)}`;
    $("rateSub").textContent = "起こせるようになると毎分の星屑が出る";
  } else {
    const peak = hintActive() && pastPeak();
    rb.classList.toggle("peak", peak);
    $("rateMain").textContent = `この周回 ${fmtTime(S.runTime)} ・ 毎分 ${runRate().toFixed(2)} 星屑`;
    $("rateSub").textContent = peak
      ? `最高は毎分 ${S.runBestRate.toFixed(2)}。粘るより起こした方が速そう`
      : `この周回の最高 毎分 ${S.runBestRate.toFixed(2)}`;
  }
  $("snPreview").textContent = g > 0
    ? `手持ちの星屑 ${fmt(S.stardust)} → ${g === hi ? fmt(S.stardust + g) : `${fmt(S.stardust + g)}〜${fmt(S.stardust + hi)}`}`
    : "\u00a0"; // 空でも1行分の高さを残す
  renderShop();
  renderBH();
  renderCrunch();
  renderDark();
  renderTabGroup();
  // 自動超新星の設定
  const an = $("autoNovaRow");
  an.hidden = !mlvl("autoNova");
  $("autoNovaDesc").textContent = `恒星が ${S.autoNovaAt} 段階目（${fmt(snReq() * Math.pow(SN_GAIN_SCALE, S.autoNovaAt - 1))}個）に届いたら自動で起こす`;
  $("anToggle").textContent = S.autoNovaOn ? "ON" : "OFF";
  $("anToggle").setAttribute("aria-pressed", S.autoNovaOn);
  const ab = $("autoBtn");
  ab.hidden = lvl("auto") === 0;
  ab.textContent = lawNoAuto() ? "自動形成（静かな宇宙で停止中）" : S.autoOn ? "自動形成 ON" : "自動形成 OFF";
  ab.classList.toggle("on", S.autoOn && !lawNoAuto());
  ab.setAttribute("aria-pressed", S.autoOn);
}

// まだ開いていないタブを押したときの一言
function lockedTabText(k) {
  // 名前は出さず、開き方だけ（何が出てくるかは開いてからのお楽しみ）
  if (k === "nova") return "？？？：恒星を1つ形成すると開く";
  if (k === "bh") return `？？？：超新星爆発で星屑を${fmt(Math.ceil(bhReq() / 2))}集めると開く`;
  if (k === "crunch") return S.bhSeen ? "？？？：ブラックホールを3回作ると開く" : "？？？：まだずっと先";
  if (/^dark\d$/.test(k)) return "？？？：まだずっと先";
  if (k === "dark") return darkShown(0) ? `？？？：ブラックホールタブの質量ショップで開ける（質量${DARK[0].mass}）` : "？？？：ビッグクランチを2回起こすと、開き方がわかる";
  return "";
}
// ===== タブの切り替え（物質側 ⇄ 暗黒側） =====
// タブが増えすぎないように、物質〜ビッグクランチの「物質側」と、暗黒から先の「暗黒側」に分ける。設定はどちらにも出る
let tabGroup = "matter";
const lastTab = { matter: "matter", dark: "dark" }; // それぞれの側で最後に開いていたタブ
function showTabGroup(g) {
  tabGroup = g;
  document.querySelector(".tabs").classList.toggle("side-dark", g === "dark");
  // 今開いているタブが隠れる側なら、その側で最後に開いていたタブに移る（設定はそのまま）
  const cur = document.querySelector('.tab[aria-selected="true"]');
  if (cur && cur.dataset.group && cur.dataset.group !== g) {
    const t = document.querySelector(`.tab[data-tab="${lastTab[g]}"]`);
    const first = document.querySelector(`.tab[data-group="${g}"]:not(.locked)`);
    // その側にまだ開けるタブがないときは、設定を開いておく（「？？？」のタブは押すと開き方がわかる）
    (t && !t.classList.contains("locked") ? t : first || document.querySelector('.tab[data-tab="settings"]')).click();
  }
  renderTabGroup();
}
function renderTabGroup() {
  const sw = $("tabSwitch");
  sw.hidden = !S.crunchSeen;
  if (sw.hidden && tabGroup !== "matter") { tabGroup = "matter"; }
  document.querySelectorAll(".tab[data-group]").forEach(t => {
    const own = t.dataset.group === (sw.hidden ? "matter" : tabGroup);
    // 暗黒タブは、ビッグクランチを1回起こすまで（切り替えが出るまで）出さない
    t.hidden = !own || (t.dataset.group === "dark" && sw.hidden);
  });
  const other = tabGroup === "matter" ? "dark" : "matter";
  sw.textContent = other === "dark" ? "暗黒 ▸" : "◂ 物質";
  sw.setAttribute("aria-label", other === "dark" ? "暗黒側のタブに切り替える" : "物質側のタブに切り替える");
  sw.classList.toggle("to-dark", other === "dark");
  // 見ていない側のタブに「起こせる」「NEW」の印があれば、切り替えボタンにも出す
  const others = [...document.querySelectorAll(`.tab[data-group="${other}"]`)];
  sw.classList.toggle("ready", others.some(t => t.classList.contains("ready")));
  sw.classList.toggle("has-new", others.some(t => t.classList.contains("has-new")));
}
$("tabSwitch").addEventListener("click", () => { showTabGroup(tabGroup === "matter" ? "dark" : "matter"); render(); });

// タブ切り替え
document.querySelectorAll(".tab[data-tab]").forEach(tab => {
  tab.addEventListener("click", () => {
    // まだ開いていないタブ：名前は見せて、押すと行き方だけ教える（中身はお楽しみ）
    if (tab.classList.contains("locked")) { toast(lockedTabText(tab.dataset.tab)); return; }
    newViewing.clear(); // 別のタブに移ったら、見たNEWの印は消す
    document.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t === tab ? "true" : "false"));
    ["matter", "nova", "bh", "crunch", "dark", "settings"].forEach(k => $("panel-" + k).hidden = k !== tab.dataset.tab);
    if (tab.dataset.group) lastTab[tab.dataset.group] = tab.dataset.tab;
    if (tab.dataset.tab === "bh") resizeBH();
    syncSettings();
    // 下までスクロールしてから切り替えたときは、新しいタブを一番上から見せる
    const target = $("tabsAnchor").getBoundingClientRect().top + window.scrollY - topHeight();
    if (window.scrollY > target) window.scrollTo({ top: Math.max(0, target) });
  });
});
// 塵の表示の高さを測って、タブが止まる位置（--top-h）に使う
const topHeight = () => document.querySelector(".top").getBoundingClientRect().height;
function syncTopHeight() { document.documentElement.style.setProperty("--top-h", topHeight() + "px"); }
syncTopHeight();
window.addEventListener("resize", syncTopHeight);
if (window.ResizeObserver) new ResizeObserver(syncTopHeight).observe(document.querySelector(".top"));

$("buyMax").addEventListener("click", () => { buyMax(); render(); });
document.addEventListener("click", e => {
  const q = e.target.closest("[data-help]");
  if (q && !q.disabled) { helpFromGuide = !!q.dataset.fromGuide; openHelp(q.dataset.help, false); }
});
$("guideBtn").addEventListener("click", openGuide);
$("statsBtn").addEventListener("click", openStats);
$("historyBtn").addEventListener("click", openHistory);
$("helpBack").addEventListener("click", openGuide);
$("helpOk").addEventListener("click", closeHelp);
$("helpMore").addEventListener("click", () => { $("helpBody").hidden = false; $("helpMore").hidden = true; });
$("helpModal").addEventListener("click", e => { if (e.target.id === "helpModal") closeHelp(); });
$("autoBtn").addEventListener("click", () => { S.autoOn = !S.autoOn; render(); });
$("bhBtn").addEventListener("click", () => { blackhole(); render(); });
$("dkRespec").addEventListener("click", () => {
  if (!(S.dmSpent > 0)) return;
  if (performance.now() - respecArmedAt < 4000) { respecArmedAt = -1e9; respecDark(); }
  else respecArmedAt = performance.now();
  render();
});
let crunchArmed = false;
$("crBtn").addEventListener("click", () => {
  // 全部リセットされるので、2回押しで確定
  if (!crunchArmed) {
    crunchArmed = true;
    $("crBtn").textContent = "もう一度押すとビッグクランチ（全部リセット）";
    setTimeout(() => { crunchArmed = false; render(); }, 4000);
    return;
  }
  crunchArmed = false;
  bigCrunch();
  render();
});
$("pullBtn").addEventListener("click", () => { if (pullLaw()) { pullAnimAt = performance.now(); render(); } });
$("chPull").addEventListener("click", () => { if (pullLaw()) { pullAnimAt = performance.now(); renderChooser(); } });
$("chStart").addEventListener("click", () => startUniverse(currentDraft()));
$("noticeOk").addEventListener("click", closeUpdateNotice);
$("reloadBtn").addEventListener("click", () => { S.last = Date.now(); save(); location.reload(); });
$("chSame").addEventListener("click", () => startUniverse(S.laws));
let rebuildArmed = false;
$("rebuildBtn").addEventListener("click", () => {
  if (!rebuildArmed) {
    rebuildArmed = true;
    $("rebuildBtn").textContent = "もう一度押すと作り直す（全部リセット）";
    setTimeout(() => { rebuildArmed = false; render(); }, 4000);
    return;
  }
  rebuildArmed = false;
  rebuildUniverse();
  render();
});
$("draftReset").addEventListener("click", () => { S.lawDraft = null; save(); render(); });
$("shootingStar").addEventListener("click", catchStar);
$("goExport").addEventListener("click", () => {
  document.querySelector('.tab[data-tab="settings"]').click();
  document.getElementById("saveText").scrollIntoView({ block: "center" });
});
$("takeOver").addEventListener("click", async () => {
  saveReady = false;       // 読み直すまでは、このタブの古い状態で上書きしない
  await claimTab();
  await load();            // 向こうのタブが残した最新のセーブを読み直す
  saveReady = true;
  shownStage = currentStage();
  buildTiers();
  syncSettings();
  const gap = (Date.now() - S.last) / 1000;
  if (gap > 5) applyOffline(gap);
  S.last = Date.now();
  document.getElementById("tabCover").hidden = true;
  render();
});
$("anMinus").addEventListener("click", () => { S.autoNovaAt = Math.max(1, S.autoNovaAt - 1); render(); });
$("anPlus").addEventListener("click", () => { S.autoNovaAt += 1; render(); });
$("anToggle").addEventListener("click", () => { S.autoNovaOn = !S.autoNovaOn; render(); });
$("novaBtn").addEventListener("click", () => { supernova(); render(); });

function syncSettings() {
  document.querySelectorAll("#notationSeg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === S.notation));
  document.querySelectorAll("#speedSeg button").forEach(b => b.setAttribute("aria-pressed", Number(b.dataset.v) === S.speed));
  document.querySelectorAll("#hintSeg button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.v === "on") === S.hintOn));
  document.querySelectorAll("#flashSeg button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.v === "on") === (S.flashOn !== false)));
  document.querySelectorAll("#chooseSeg button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.v === "on") === (S.chooseOnCrunch !== false)));
  document.querySelectorAll("#soundSeg button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.v === "on") === !!sound.on));
  $("soundVol").value = Math.round(sound.vol * 100);
  $("soundVolRow").hidden = !sound.on;
}
document.querySelectorAll("#notationSeg button").forEach(b => b.addEventListener("click", () => { S.notation = b.dataset.v; syncSettings(); render(); }));
document.querySelectorAll("#speedSeg button").forEach(b => b.addEventListener("click", () => { S.speed = Number(b.dataset.v); syncSettings(); }));
document.querySelectorAll("#hintSeg button").forEach(b => b.addEventListener("click", () => { S.hintOn = b.dataset.v === "on"; syncSettings(); render(); }));
document.querySelectorAll("#flashSeg button").forEach(b => b.addEventListener("click", () => { S.flashOn = b.dataset.v === "on"; syncSettings(); }));
document.querySelectorAll("#chooseSeg button").forEach(b => b.addEventListener("click", () => { S.chooseOnCrunch = b.dataset.v === "on"; syncSettings(); }));
document.querySelectorAll("#soundSeg button").forEach(b => b.addEventListener("click", () => setSound(b.dataset.v === "on")));
$("soundVol").addEventListener("input", () => { sound.vol = $("soundVol").value / 100; saveSound(); if (master) master.gain.value = sound.vol * 0.6; });
$("soundVol").addEventListener("change", () => { sfxAt.milestone = 0; sfx("milestone", 3); }); // 手を離したら、その大きさで1回鳴らす

$("exportBtn").addEventListener("click", () => {
  const box = $("saveText");
  box.value = exportSave();
  const fallback = () => { box.focus(); box.select(); toast("書き出しました。欄の文字を長押ししてコピーしてね"); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(box.value).then(() => toast("書き出してコピーしました"), fallback);
  } else fallback();
});
let importArmed = false;
$("importBtn").addEventListener("click", () => {
  const box = $("saveText");
  if (!box.value.trim()) { toast("先に欄にセーブの文字列を貼り付けてね"); return; }
  if (!importArmed) {
    importArmed = true;
    $("importBtn").textContent = "今のセーブを上書きして読み込む";
    setTimeout(() => { importArmed = false; $("importBtn").textContent = "読み込む"; }, 4000);
    return;
  }
  importArmed = false;
  $("importBtn").textContent = "読み込む";
  try {
    importSave(box.value);
    shownStage = currentStage();
    buildTiers();
    syncSettings();
    save();
    render();
    box.value = "";
    toast(`読み込みました（星屑 ${fmt(S.stardust)}、超新星 ${S.supernovas}回）`);
    if (migrationNotes.length) showUpdateNotice();
  } catch (e) {
    if (e && e.message === "check") toast("読み込めませんでした。文字列の一部が欠けたり変わったりしているみたい。元のゲームで「書き出す」の文字列を全部コピーし直して、貼り付けてね");
    else if (e && e.message === "case") toast("読み込めませんでした。文字の大文字・小文字が変わってしまっているみたい。元のゲームで「書き出す」をやり直して、新しい文字列を貼り付けてね");
    else toast("読み込めませんでした。「COSMOS」から始まる文字列を全部貼り付けてね");
  }
});

let wipeArmed = false;
$("wipe").addEventListener("click", async () => {
  if (!wipeArmed) {
    wipeArmed = true;
    $("wipe").textContent = "もう一度押すと消去";
    setTimeout(() => { wipeArmed = false; $("wipe").textContent = "消去"; }, 3000);
    return;
  }
  wipeArmed = false;
  $("wipe").textContent = "消去";
  await wipe();
  render();
  toast("セーブデータを消去しました");
});

// 説明カード・図鑑の絵・お知らせなどが開いている間は待って、閉じたら出す
let pendingToast = null;
// ===== 新しい仕組みに気づいてもらう =====
// 遊び方が変わる強化だけ（輝きや重力みたいな小さい強化は入れない）。
// 初めて買えるようになったら、タブとショップの行に「NEW」。その行が画面に入ったら「見た」にして、次からは出ない（強要しないように1回だけ）
const MECH_STARDUST = ["auto"];
const MECH_MASS = ["ring1", "ring2", "autoNova", "keepAuto", "p_fast", "p_weight", "p_reso", "p_odd", ...DARK_UNLOCK_IDS];
const newViewing = new Set(); // 今見ているタブで、さっきまでNEWだったもの（タブを移るまでは印を残す）
function mechAffordableNew(id, mass) {
  if ((S.newSeen || {})[id]) return false;
  if (mass) {
    const u = MUPGRADES.find(x => x.id === id);
    if (mlvl(id) > 0 || (u.needs && !mlvl(u.needs)) || (u.unlock && !u.unlock())) return false;
    return S.mass >= u.cost(0);
  }
  const u = UPGRADES.find(x => x.id === id);
  return lvl(id) === 0 && S.stardust >= u.cost(0);
}
// 行の名前が、上に残る塵の表示・タブに隠れずに画面に見えているか
function rowOnScreen(row) {
  if (document.hidden || !row.offsetParent) return false;
  const name = row.querySelector(".up-name").getBoundingClientRect();
  const headerBottom = document.querySelector(".tabs").getBoundingClientRect().bottom;
  return name.bottom > headerBottom && name.top < window.innerHeight;
}
function renderNewMarks() {
  if (!S.newSeen) S.newSeen = {};
  for (const [tab, ids, mass, els, list] of [["nova", MECH_STARDUST, false, shopEls, UPGRADES], ["bh", MECH_MASS, true, mshopEls, MUPGRADES]]) {
    let waiting = false;
    list.forEach((u, k) => {
      const el = els[k];
      const isNew = ids.includes(u.id) && mechAffordableNew(u.id, mass);
      if (isNew && el && rowOnScreen(el.row)) { S.newSeen[u.id] = 1; newViewing.add(u.id); } // 見た
      else if (isNew) waiting = true;
      if (!el) return;
      const owned = mass ? mlvl(u.id) > 0 : lvl(u.id) > 0;
      el.row.classList.toggle("is-new", (isNew || newViewing.has(u.id)) && !owned);
    });
    const t = $(tab + "Tab");
    t.classList.toggle("has-new", waiting && !t.classList.contains("locked"));
  }
}
// スクロールして行が画面に入ったときも、すぐ「見た」にする
window.addEventListener("scroll", () => renderNewMarks(), { passive: true });
// 止まってそうなときだけ、1行で教える（それぞれ1回だけ。ポップアップにはしない）
const STUCK_HINTS = [
  { id: "auto", when: () => lvl("auto") === 0 && S.supernovas >= 3 && S.stardust >= UPGRADES.find(u => u.id === "auto").cost(0),
    text: "星屑ショップの「自動形成」で、物質を自動で形成できるようになるよ" },
  { id: "autoNova", when: () => S.blackholes >= 1 && !mlvl("autoNova") && S.mass >= 2 && S.bhNovas >= 30,
    text: "質量ショップの「自動超新星」で、超新星爆発を自動で起こせるようになるよ" },
  { id: "ring1", when: () => S.blackholes >= 2 && !mlvl("ring1") && S.mass >= 2,
    text: "質量ショップの「中間の円盤」で、2つ目の円盤が作れるよ。\n円盤がそろって同時に1回転すると「直列」が起きる" },
];
function checkStuckHints() {
  if (offlineRunning || pendingToast) return;
  if (!S.hintsShown) S.hintsShown = {};
  for (const h of STUCK_HINTS) {
    if (S.hintsShown[h.id] || !h.when()) continue;
    S.hintsShown[h.id] = 1;
    toastWhenFree(h.text, 7000);
    return;
  }
}
function toastWhenFree(msg, ms) { pendingToast = { msg, ms }; } // 次の render で、説明カードを出すかどうか決めたあとに出す
function flushPendingToast() {
  if (!pendingToast) return;
  if (helpOpen || helpQueue.length || !$("helpModal").hidden || !$("obsModal").hidden || !$("updateNotice").hidden || S.choosing) return;
  const t = pendingToast;
  pendingToast = null;
  toast(t.msg, t.ms);
}
function toast(msg, ms) {
  const t = $("toast");
  t.textContent = msg; // \n で2行に分けられる（CSS の white-space: pre-line）
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), ms || 3500);
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// ===== 効果音 =====
// 音のファイルは使わず、その場で合成する（軽い・レトロな電子音）。
// 音の設定（sound）はファイルの最初のほうで読み込んでいる。端末ごとに保存（セーブを別の端末に移しても、その端末の設定のまま）。on: null は「まだ聞いていない」
function saveSound() { try { localStorage.setItem(SOUND_KEY, JSON.stringify(sound)); } catch (e) {} }
let actx = null, master = null;
function audio() {
  if (!sound.on) return null;
  if (actx && actx.state === "closed") actx = null; // 閉じられてしまったら作り直す
  if (!actx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { actx = new AC(); } catch (e) { return null; }
    master = actx.createGain();
    master.connect(actx.destination);
  }
  master.gain.value = sound.vol * 0.6;
  // 一時停止（suspended）だけでなく、iPhoneの「中断」（interrupted：電話・ほかのアプリの音・画面ロックのあと）からも戻す
  if (actx.state !== "running") actx.resume().catch(() => {});
  return actx;
}
// スマホのブラウザは、画面を触るまで音を出せないので、触ったときに音の準備をする。
// iPhoneは「指を離したとき」でないと音を再開させてくれないことがあるので、離したとき・クリック・キーでも
for (const ev of ["pointerdown", "pointerup", "touchend", "click", "keydown"]) {
  document.addEventListener(ev, () => { if (sound.on) audio(); }, { capture: true, passive: true });
}
// 画面に戻ってきたときも、止まっていた音を戻しておく
document.addEventListener("visibilitychange", () => { if (!document.hidden && sound.on && actx) audio(); });
// 音を1つ鳴らす（t0：何秒後に鳴らすか、f2：最後の高さ（すべらせる）、type：音色）
function tone(f, o = {}) {
  const a = actx, t = a.currentTime + (o.t0 || 0), dur = o.dur || 0.12, vol = o.vol || 0.2;
  const osc = a.createOscillator(), g = a.createGain();
  osc.type = o.type || "sine";
  osc.frequency.setValueAtTime(f, t);
  if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + (o.attack || 0.006));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g); g.connect(master);
  osc.start(t); osc.stop(t + dur + 0.05);
}
// ザーッという音（爆発や吸い込み用）。高い音から低い音へフィルターをすべらせる
let noiseBuf = null;
function noise(o = {}) {
  const a = actx, t = a.currentTime + (o.t0 || 0), dur = o.dur || 0.5;
  if (!noiseBuf) {
    noiseBuf = a.createBuffer(1, a.sampleRate * 2, a.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  src.buffer = noiseBuf;
  f.type = o.high ? "highpass" : "lowpass";
  f.frequency.setValueAtTime(o.f || 2000, t);
  if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(o.vol || 0.3, t + (o.attack || 0.01));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(master);
  src.start(t); src.stop(t + dur + 0.05);
}
const PENTA = [0, 2, 4, 7, 9]; // ドレミソラ（どこから並べても気持ちよく聞こえる音階）
const note = k => 523.25 * Math.pow(2, (Math.floor(k / 5) * 12 + PENTA[((k % 5) + 5) % 5]) / 12); // k=0 が「ド」
const SFX = {
  buy:        () => tone(660, { f2: 880, dur: 0.06, type: "triangle", vol: 0.12 }),
  milestone:  n => { const k = Math.min(n, 12); tone(note(k), { dur: 0.14, vol: 0.16 }); tone(note(k + 2), { t0: 0.08, dur: 0.22, vol: 0.16 }); },
  shop:       () => { tone(880, { dur: 0.06, type: "square", vol: 0.08 }); tone(1320, { t0: 0.06, dur: 0.1, type: "square", vol: 0.08 }); },
  nova:       () => {
    noise({ f: 2400, f2: 150, dur: 1.4, vol: 0.45 });
    tone(220, { f2: 50, dur: 0.9, vol: 0.4 });
    for (let i = 0; i < 7; i++) tone(1400 + Math.random() * 1800, { t0: 0.15 + i * 0.09, dur: 0.35, vol: 0.05 });
  },
  novaAuto:   () => { noise({ f: 1400, f2: 250, dur: 0.4, vol: 0.12 }); tone(330, { f2: 120, dur: 0.3, vol: 0.08 }); },
  bh:         () => { tone(200, { f2: 32, dur: 2.2, vol: 0.45, attack: 0.3 }); noise({ f: 900, f2: 60, dur: 2, vol: 0.25, attack: 0.4 }); },
  crunch:     () => {
    for (let i = 0; i < 8; i++) tone(1760 / Math.pow(1.3, i), { t0: i * 0.11, dur: 0.18, type: "triangle", vol: 0.08 });
    noise({ t0: 0.95, f: 3200, f2: 80, dur: 1.8, vol: 0.5 });
    tone(110, { t0: 0.95, f2: 40, dur: 1.4, vol: 0.45 });
  },
  align:      () => { tone(1318.5, { dur: 0.7, vol: 0.1 }); tone(1975.5, { t0: 0.05, dur: 0.8, vol: 0.08 }); },
  starAppear: () => { tone(2093, { dur: 0.25, vol: 0.08 }); tone(2637, { t0: 0.09, dur: 0.3, vol: 0.07 }); },
  catch:      () => [0, 2, 4, 5].forEach((k, i) => tone(note(k + 5), { t0: i * 0.06, dur: 0.18, type: "triangle", vol: 0.1 })),
  comet:      () => { [0, 2, 4, 5, 7].forEach((k, i) => tone(note(k + 3), { t0: i * 0.07, dur: 0.3, type: "triangle", vol: 0.1 })); noise({ t0: 0.1, f: 5000, high: true, dur: 0.8, vol: 0.06 }); },
  showerStart: () => tone(400, { f2: 1600, dur: 0.6, vol: 0.08, type: "triangle" }),
  showerCatch: n => tone(note(4 + (n % 10)), { dur: 0.16, vol: 0.1, type: "triangle" }),
  discover:   () => [[784, 0], [988, 0.1], [1175, 0.2], [1568, 0.32]].forEach(([f, t0], i) => tone(f, { t0, dur: i === 3 ? 0.5 : 0.12, type: "square", vol: 0.1 })),
  ufo:        () => { for (let i = 0; i < 6; i++) tone(i % 2 ? 900 : 700, { t0: i * 0.08, dur: 0.08, type: "square", vol: 0.07 }); },
  probe:      () => { tone(1200, { dur: 0.07, type: "square", vol: 0.07 }); tone(1200, { t0: 0.14, dur: 0.07, type: "square", vol: 0.07 }); },
  pull:       rar => {
    tone(400, { f2: 1200, dur: 0.3, vol: 0.08, type: "triangle" });
    const fan = rar === "e" ? [0, 2, 4, 5, 7] : rar === "r" ? [0, 2, 4] : [2];
    fan.forEach((k, i) => tone(note(k + 3), { t0: 0.32 + i * 0.08, dur: 0.25, type: "square", vol: 0.05 }));
    if (rar === "e") noise({ t0: 0.3, f: 6000, high: true, dur: 1, vol: 0.06 });
  },
  equip:      () => { noise({ f: 3000, high: true, dur: 0.04, vol: 0.12 }); tone(1500, { t0: 0.03, dur: 0.04, type: "square", vol: 0.04 }); },
};
// 同じ音が続けて鳴りすぎないように、音ごとに最短の間隔を決める（ミリ秒）
const SFX_GAP = { buy: 45, milestone: 120, novaAuto: 1500, starAppear: 500, showerCatch: 60, align: 1000 };
const sfxAt = {};
function sfx(name, arg) {
  if (!sound.on || document.hidden) return;
  try { // 音が鳴らせなくても、ゲームは止めない
    if (offlineRunning) return;
    const now = performance.now();
    if (now - (sfxAt[name] || -1e9) < (SFX_GAP[name] || 0)) return;
    if (!audio()) return;
    sfxAt[name] = now;
    SFX[name](arg);
  } catch (e) {}
}
function setSound(on) {
  sound.on = on;
  saveSound();
  if (on) { audio(); sfx("discover"); }
  syncSettings();
}
$("soundYes").addEventListener("click", () => { $("soundAsk").hidden = true; setSound(true); });
$("soundNo").addEventListener("click", () => { $("soundAsk").hidden = true; setSound(false); });
// 初めて開いたときに、音を鳴らすか聞く
if (sound.on === null) $("soundAsk").hidden = false;

function flash(dark) {
  const f = $("flash");
  if (reduceMotion || S.flashOn === false) return;
  f.style.background = dark ? "#000" : "#fff";
  f.style.transition = "none";
  f.style.opacity = "0.95";
  requestAnimationFrame(() => requestAnimationFrame(() => {
    f.style.transition = "";
    f.style.opacity = "0";
  }));
}

// ===== 宇宙のビジュアル =====
const cv = $("universe");
let ctx = cv.getContext("2d"); // 図鑑の絵を描くときだけ、一時的に別のキャンバスに差し替える
let W = 0, H = 0;
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resize);

// 固定シードの乱数で、毎回同じ配置の塵を作る
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const specks = Array.from({ length: 160 }, () => ({ a: rnd() * Math.PI * 2, r: 0.15 + rnd() * 0.85, s: 0.02 + rnd() * 0.08, z: 0.6 + rnd() * 1.4 }));
const rocks = Array.from({ length: 30 }, () => ({ a: rnd() * Math.PI * 2, r: 0.25 + rnd() * 0.6, s: 0.1 + rnd() * 0.25, z: 2.5 + rnd() * 3.5, k: Math.floor(rnd() * 3) + 5 }));
const orbits = Array.from({ length: 8 }, (_, i) => ({ a: rnd() * Math.PI * 2, r: 0.26 + i * 0.09, s: 0.6 / (1 + i * 0.7), z: 2.5 + rnd() * 3 }));
const arms = Array.from({ length: 1200 }, () => ({ t: Math.pow(rnd(), 0.8), u: rnd(), off: (rnd() - 0.5) * 0.4, z: 0.6 + rnd() * 1.6 }));
const sparkles = Array.from({ length: 8 }, () => ({ t: 0.2 + rnd() * 0.7, a: rnd() * Math.PI * 2, ph: rnd() * 10 }));

let colors = {};
function readColors() {
  const cs = getComputedStyle(document.documentElement);
  ["--speck", "--rock", "--planet", "--star", "--line", "--accent", "--bh-core", "--bg", "--muted"].forEach(k => colors[k] = cs.getPropertyValue(k).trim());
}
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", readColors);
new MutationObserver(readColors).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

// 星雲の雲（位置と大きさは最初に決めておく）
const NEB_COLORS = [[236, 120, 170], [110, 160, 240], [170, 120, 230], [90, 200, 190], [240, 170, 90]]; // ピンク・青・紫・青緑・橙
const nebBlobs = Array.from({ length: 12 }, (_, k) => ({
  a: Math.random() * Math.PI * 2, r: 0.15 + Math.random() * 0.75, s: 0.35 + Math.random() * 0.4,
  ph: Math.random() * 10, c: k % NEB_COLORS.length,
}));
// 重くならないように：雲は「ぼかした丸」の絵を色ごとに1回だけ作っておき、
// 画面の1/4の大きさの別のキャンバスにまとめて描いてから、引き伸ばして重ねる（雲はぼんやりしているので粗さは見えない）
const NEB_SCALE = 4;
const nebSprites = NEB_COLORS.map(col => {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const g = c.getContext("2d");
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},1)`);
  gr.addColorStop(0.6, `rgba(${col[0]},${col[1]},${col[2]},0.45)`);
  gr.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return c;
});
// 雲は宇宙の絵の後ろに置いた別のキャンバス（1/4の解像度。引き伸ばしはブラウザに任せる）。
// 雲はゆっくりしか動かないので、描き直すのは1秒に10回まで
const nebCv = $("nebula");
const nctx = nebCv.getContext("2d");
let nebDrawnAt = -1e9, nebShown = false;
function hideNebula() { if (nebShown) { nebCv.style.opacity = "0"; nebShown = false; } }
function drawNebula(t, R, zoom, now) {
  if (now - nebDrawnAt < 100 && nebShown) return;
  nebDrawnAt = now;
  const dark = isDark();
  const lw = Math.ceil(W / NEB_SCALE), lh = Math.ceil(H / NEB_SCALE);
  if (nebCv.width !== lw || nebCv.height !== lh) { nebCv.width = lw; nebCv.height = lh; }
  nctx.setTransform(1, 0, 0, 1, 0, 0);
  nctx.clearRect(0, 0, lw, lh);
  // 本体の絵と同じ位置・同じ拡大になるように、1/4の大きさで座標を合わせる
  nctx.setTransform(zoom / NEB_SCALE, 0, 0, zoom / NEB_SCALE, (W / 2) / NEB_SCALE, (H / 2 - 10) / NEB_SCALE);
  paintNebula(nctx, t, R, S.bought[4], msN(4), dark);
  nebCv.style.mixBlendMode = dark ? "screen" : "normal";
  if (!nebShown) { nebCv.style.opacity = "1"; nebShown = true; }
}
const isDark = () => document.documentElement.dataset.theme === "dark" || (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
// 星雲の雲を描く（c は真ん中を原点にしたキャンバス。宇宙の絵と図鑑の絵で共通）
function paintNebula(c, t, R, b, ms, dark) {
  const colorsN = Math.min(NEB_COLORS.length, 1 + ms);               // 節目ごとに色が1つ増える
  const count = Math.min(nebBlobs.length, 3 + Math.floor(b / 4));    // 増やすほど雲が増える
  const grow = Math.min(1.35, 0.7 + Math.log10(b + 1) * 0.35);       // 増やすほど大きく
  // 重なっても白く飛ばないように、濃さに上限をつける（暗い画面は光を足す、明るい画面は普通に重ねる）
  const alpha = Math.min(dark ? 0.2 : 0.26, 0.08 + Math.log10(b + 1) * 0.07);
  c.save();
  c.globalCompositeOperation = dark ? "lighter" : "source-over";
  c.globalAlpha = alpha;
  for (let k = 0; k < count; k++) {
    const p = nebBlobs[k];
    const a = p.a + Math.sin(t * 0.05 + p.ph) * 0.25;                 // ゆっくり漂う
    const x = Math.cos(a) * p.r * R, y = Math.sin(a) * p.r * R * 0.6;
    const rr = R * p.s * grow * (1 + 0.08 * Math.sin(t * 0.3 + p.ph)); // ゆっくり形を変える
    c.save();
    c.translate(x, y); c.rotate(p.a); c.scale(1, 0.65);
    c.drawImage(nebSprites[p.c % colorsN], -rr, -rr, rr * 2, rr * 2);
    c.restore();
  }
  c.restore();
}
// 名残の場所（宇宙の真ん中は物質の絵があるので、右上に置く）
const REMNANT_POS = { x: 0.66, y: -0.34 };
const remnantShown = () => S.supernovas > 0 || S.blackholes > 0;
const remnantProgress = () => Math.min(1, S.cycleStardust / bhReq());
function drawRemnant(t, R, pos = REMNANT_POS) {
  if (!remnantShown()) return;
  // 物質の絵のズームや弾みとは関係なく、いつも同じ場所・同じ大きさに描く
  ctx.save();
  ctx.translate(W / 2, H / 2 - 10);
  const p = remnantProgress();
  const x = pos.x * R, y = pos.y * R;
  const ready = p >= 1;
  const beat = ready ? 1 + 0.12 * Math.max(0, Math.sin(t * 3)) : 1;    // 作れるようになったら脈打つ
  const core = R * (0.012 + 0.05 * Math.sqrt(p)) * beat;               // 集めるほど大きく
  // まわりの光が吸い込まれる輪（重力レンズのような細い輪）
  ctx.save();
  ctx.globalAlpha = 0.25 + 0.55 * p;
  ctx.strokeStyle = colors["--accent"];
  ctx.lineWidth = 1 + 1.5 * p;
  ctx.beginPath(); ctx.arc(x, y, core * 1.7, 0, Math.PI * 2); ctx.stroke();
  // 輪のまわりを回る小さな光（集まってくる名残）
  const n = 2 + Math.floor(6 * p);
  ctx.fillStyle = colors["--star"];
  for (let k = 0; k < n; k++) {
    const a = t * (0.8 + k * 0.13) + k * 2.1;
    const rr = core * (2.2 + 0.9 * Math.sin(t * 0.7 + k));
    ctx.globalAlpha = 0.35 + 0.4 * p;
    ctx.fillRect(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.6, 1.6, 1.6);
  }
  // 暗い芯
  ctx.globalAlpha = 0.55 + 0.45 * p;
  ctx.fillStyle = colors["--hole"] || "#05030a";
  ctx.beginPath(); ctx.arc(x, y, core, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.restore();
}
// ===== 観測（宇宙の絵の天体をタップすると図鑑に記録） =====
// 1つの天体は1回だけ記録できる（何回押しても増えない・押し間違えても何も失わない）
// where："center"＝真ん中の物質の絵、"remnant"＝生まれかけのブラックホール、"any"＝絵のどこでも、null＝タップ以外で記録
const OBS = [
  { id: "rock",     name: "岩",               desc: "塵が集まってできたかたまり",                       where: "center", on: () => shownStage === 1 },
  { id: "bigrock",  name: "大きな岩",         desc: "岩の節目を3つ越えると、岩が大きく育つ",           where: "center", on: () => shownStage === 1 && msN(0) >= 3 },
  { id: "planet",   name: "惑星",             desc: "岩が集まってできた星",                             where: "center", on: () => shownStage === 2 },
  { id: "moon",     name: "衛星",             desc: "惑星のまわりを回る小さな星。惑星の節目で増える",   where: "center", on: () => shownStage === 2 && msN(1) >= 1 },
  { id: "ring",     name: "惑星の輪",         desc: "惑星の節目を2つ越えるとできる",                   where: "center", on: () => shownStage === 2 && msN(1) >= 2 },
  { id: "moons4",   name: "4つの衛星",        desc: "惑星の節目を4つ越えると、衛星が4つそろう",         where: "center", on: () => shownStage === 2 && msN(1) >= 4 },
  { id: "star",     name: "恒星",             desc: "自分で光る星。まわりを惑星が回る",                 where: "center", on: () => shownStage === 3 },
  { id: "orbits3",  name: "3つの軌道",        desc: "惑星を20個形成すると、恒星のまわりの軌道が3つになる", where: "center", on: () => shownStage === 3 && S.bought[1] >= 20 },
  { id: "orbits6",  name: "6つの軌道",        desc: "惑星を50個形成すると、軌道が6つになる",            where: "center", on: () => shownStage === 3 && S.bought[1] >= 50 },
  { id: "galaxy",   name: "銀河",             desc: "たくさんの恒星が渦を巻いて集まったもの",           where: "center", on: () => shownStage === 4 },
  { id: "arms4",    name: "4本腕の銀河",      desc: "銀河の節目を2つ越えると、渦の腕が4本になる",       where: "center", on: () => shownStage === 4 && msN(3) >= 2 },
  { id: "sparkle",  name: "瞬く星",           desc: "恒星の節目を越えると、銀河の中で星が瞬く",         where: "center", on: () => shownStage === 4 && msN(2) >= 1 },
  { id: "nebula",   name: "星雲",             desc: "銀河の奥に広がる、色のついたガスの雲",             where: "any",    on: () => shownStage === 4 && S.bought[4] > 0 },
  { id: "nebula5",  name: "五色の星雲",       desc: "星雲の節目を4つ越えると、雲が5色になる",           where: "any",    on: () => shownStage === 4 && msN(4) >= 4 },
  { id: "remnant",  name: "超新星爆発の名残", desc: "集まるとブラックホールになる",                     where: "remnant", on: () => remnantShown() },
  { id: "remnant2", name: "脈打つ名残",       desc: "ブラックホールを作れるくらい名残が集まった",       where: "remnant", on: () => remnantShown() && remnantProgress() >= 1 },
  { id: "shooting", name: "流れ星",           desc: "ときどき宇宙を横切る。つかまえるといいことがある", where: null },
  { id: "comet",    name: "彗星",             desc: "周期の節目のあと、ときどき流れ星の代わりに来る",   where: null },
  { id: "shower",   name: "流星群",           desc: "彗星が残したちりから生まれる、たくさんの流れ星",   where: null },
  { id: "probe_ast",  name: "小惑星探査機", desc: "岩のまわりをうろうろして、かけらを持ち帰ろうとしている（モデルは「はやぶさ」）", where: null },
  { id: "probe_deep", name: "外宇宙探査機", desc: "大きなアンテナで、ずっと遠くへ旅を続けている（モデルは「ボイジャー」）",         where: null },
  { id: "telescope",  name: "宇宙望遠鏡",   desc: "宇宙に浮かんで、遠くの銀河をじっと見ている（モデルは「ハッブル」）",           where: null },
  { id: "ufo",        name: "UFO",          desc: "……見間違いではないはず",                                                    where: null },
];
const obsHas = id => !!(S.obs && S.obs[id]);
// 記録して、新しく記録できたら true
function obsRecord(id) {
  if (!S.obs) S.obs = {};
  if (S.obs[id]) return false;
  S.obs[id] = Date.now();
  return true;
}
let obsTap = null; // タップした場所の波紋 { x, y, at, hit }
$("universe").addEventListener("click", e => {
  const rect = e.currentTarget.getBoundingClientRect();
  const px = e.clientX - rect.left, py = e.clientY - rect.top;
  const R = Math.min(W, H) * 0.46;
  const cx = W / 2, cy = H / 2 - 10;
  const rx = cx + REMNANT_POS.x * R, ry = cy + REMNANT_POS.y * R;
  const onRemnant = remnantShown() && Math.hypot(px - rx, py - ry) <= 34;
  const centerR = R * [0, 0.45, 0.5, 0.6, 0.85][shownStage] ;
  const onCenter = shownStage > 0 && Math.hypot(px - cx, (py - cy) * 1.4) <= centerR;
  // 押した場所で今見えている天体のうち、まだ記録していないものを表の順に1つ（惑星 → 衛星 → 輪 のように、基本から）
  // 名残は名残を押したときだけ、真ん中の天体は真ん中を押したときだけ
  const cands = OBS.filter(o => o.where && o.on() && ((o.where === "remnant" && onRemnant) || (!onRemnant && (o.where === "any" || (o.where === "center" && onCenter)))));
  const pick = cands.find(o => !obsHas(o.id));
  obsTap = { x: px, y: py, at: performance.now(), hit: !!pick };
  if (pick) {
    obsRecord(pick.id);
    queueObs(pick.id);
    save();
    return;
  }
  // もう記録済みの名残：あとどれだけで作れるかを教える
  if (onRemnant) {
    const need = Math.max(0, Math.ceil(bhReq() - S.cycleStardust));
    toast(need > 0
      ? `超新星爆発の名残が集まっている。この周期で星屑をあと ${fmt(need)} 集めると、ブラックホールを作れる`
      : "名残が十分に集まった。ブラックホールタブで、ブラックホールを作れる");
  }
});
function obsCount() { return OBS.filter(o => obsHas(o.id)).length; }
// まだ観測していない天体が見えているときは、そこに目印（照準）を出す
function obsTargets() {
  const R = Math.min(W, H) * 0.46;
  const cx = W / 2, cy = H / 2 - 10;
  const out = [];
  const fresh = OBS.filter(o => o.where && o.on() && !obsHas(o.id));
  if (fresh.some(o => o.where === "center")) out.push({ x: cx, y: cy, r: R * [0, 0.3, 0.32, 0.36, 0.42][shownStage] });
  if (fresh.some(o => o.where === "remnant")) out.push({ x: cx + REMNANT_POS.x * R, y: cy + REMNANT_POS.y * R, r: 22 });
  if (fresh.some(o => o.where === "any")) out.push({ x: cx - R * 0.55, y: cy + R * 0.25, r: 20 });
  return { list: out, n: fresh.length };
}
function drawObsMarks(t) {
  const { list, n } = obsTargets();
  if (!n) return;
  ctx.save();
  ctx.strokeStyle = colors["--accent"];
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.45 + 0.4 * Math.max(0, Math.sin(t * 2.4)); // ゆっくり点滅
  for (const m of list) {
    const r = m.r, L = Math.max(6, r * 0.28);
    // 四隅だけの照準
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      ctx.beginPath();
      ctx.moveTo(m.x + sx * r, m.y + sy * (r - L));
      ctx.lineTo(m.x + sx * r, m.y + sy * r);
      ctx.lineTo(m.x + sx * (r - L), m.y + sy * r);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = colors["--accent"];
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(`観測できる天体：${n}`, W - 10, H - 34);
  ctx.restore();
}
// タップした場所に小さな波紋（記録できたときは大きく）
function drawObsTap(now) {
  if (!obsTap) return;
  const p = (now - obsTap.at) / 600;
  if (p >= 1) { obsTap = null; return; }
  ctx.save();
  ctx.strokeStyle = colors["--accent"];
  ctx.globalAlpha = (1 - p) * (obsTap.hit ? 0.9 : 0.4);
  ctx.lineWidth = obsTap.hit ? 2 : 1;
  ctx.beginPath(); ctx.arc(obsTap.x, obsTap.y, (obsTap.hit ? 10 : 6) + p * (obsTap.hit ? 26 : 12), 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

// ===== ときどき来る訪問者（UFO・探査機） =====
// 遊んでいる間だけ、ごくたまにどれか1つが来る。探査機は物質の段階に合ったものだけ
const VISITORS = {
  ufo:        { stage: 0, dur: 14000, lines: ["UFOに手を振ったら、振り返してくれた気がする", "UFOは塵を少しだけ吸い込んで、どこかへ行ってしまった", "UFOがこちらを観測していた……？", "UFOのライトが3回点滅した。何かの合図かもしれない"] },
  probe_ast:  { stage: 1, dur: 18000, lines: ["小惑星探査機が、岩のかけらをそっと拾っていった", "小惑星探査機が、こちらにカメラを向けた"] },
  probe_deep: { stage: 3, dur: 16000, lines: ["外宇宙探査機が、遠くへ向かって飛んでいく。旅の無事を祈った", "外宇宙探査機のアンテナが、ふるさとの方を向いた"] },
  telescope:  { stage: 4, dur: 20000, lines: ["宇宙望遠鏡が、銀河の写真を1枚撮った", "宇宙望遠鏡が、こちらの宇宙を記録している"] },
};
let visitNextAt = performance.now() + (12 + Math.random() * 25) * 60 * 1000; // 最初は12〜37分後
let visitor = null; // { id, start, dur, ltr, y, pt（UFOの道すじ）, a0（探査機の向き）, dir（回る向き） }
function spawnVisitor(now, force) {
  // 今の段階に合う探査機（まだ図鑑にないものを優先）か、UFO
  const ids = Object.keys(VISITORS).filter(id => VISITORS[id].stage === 0 || VISITORS[id].stage === shownStage);
  const fresh = ids.filter(id => !obsHas(id));
  const pool = force ? [force] : (fresh.length && Math.random() < 0.7 ? fresh : ids);
  const id = pool[Math.floor(Math.random() * pool.length)];
  // 来る場所と向きは毎回ばらばら
  visitor = { id, start: now, dur: VISITORS[id].dur, ltr: Math.random() < 0.5, y: 0.1 + Math.random() * 0.6,
    pt: crossPath(true), a0: Math.random() * Math.PI * 2, dir: Math.random() < 0.5 ? 1 : -1 };
  // 大きい絵（PCなど）では進む道のりが長いので、そのぶん長くいる（速さをスマホとそろえる。最大2倍）
  const wrapEl = $("visitor").parentElement, vw = wrapEl.clientWidth, vh = wrapEl.clientHeight;
  const far = id === "ufo" ? pathInfo(visitor.pt, vw, vh).len : 1.2 * vw;
  visitor.dur *= Math.max(1, Math.min(2, far / (1.2 * VISIT_BASE_W)));
  const el = $("visitor");
  el.className = "visitor v-" + id;
  el.setAttribute("aria-label", OBS.find(o => o.id === id).name);
  el.hidden = false;
  sfx(id === "ufo" ? "ufo" : "probe");
}
function updateVisitor(now) {
  const el = $("visitor");
  if (!visitor) {
    // 流れ星や流星群が出ている間は、それが終わるまで待つ（訪問者はめったに来ないので、来たときは主役に）
    if (now >= visitNextAt && !document.hidden && shownStage > 0 && !star && !shower) spawnVisitor(now);
    return;
  }
  const p = (now - visitor.start) / visitor.dur;
  if (p >= 1) { endVisitor(now); return; }
  const wrap = el.parentElement;
  const w = wrap.clientWidth, h = wrap.clientHeight;
  let x, y, rot = 0;
  if (visitor.id === "probe_ast") {
    // 岩のまわりをうろうろ（ゆっくり近づいて、ぐるっと回って、離れていく）
    const a = visitor.a0 + visitor.dir * p * Math.PI * 2.2;
    const rr = 0.42 - 0.18 * Math.sin(p * Math.PI);
    x = 0.5 + Math.cos(a) * rr; y = 0.45 + Math.sin(a) * rr * 0.6; rot = Math.sin(p * 12) * 6;
  } else if (visitor.id === "probe_deep") {
    // 恒星のそばから外へ外へ（だんだん小さく）。飛んでいく向きは毎回ちがう
    const d = Math.pow(p, 1.3), r0 = 0.08 + d * 0.62;
    x = 0.5 + Math.cos(visitor.a0) * r0; y = 0.45 + Math.sin(visitor.a0) * r0 * 0.75;
    rot = Math.cos(visitor.a0) >= 0 ? -12 : 12;
    el.style.setProperty("--s", String(1 - 0.5 * d));
  } else if (visitor.id === "telescope") {
    // 上のほうをゆっくり漂いながら、銀河のほうを向く
    x = visitor.ltr ? -0.1 + 1.2 * p : 1.1 - 1.2 * p; y = 0.08 + visitor.y * 0.75 + Math.sin(p * 3) * 0.03; rot = (visitor.ltr ? 1 : -1) * 20 + Math.sin(p * 6) * 4;
  } else {
    // UFO：左・右・上・下のどこかから入って、ふらふらしながら反対側へ
    const pt = visitor.pt;
    x = pt.x0 + (pt.x1 - pt.x0) * p + Math.sin(p * 14) * 0.03; y = pt.y0 + (pt.y1 - pt.y0) * p + Math.sin(p * 18) * 0.03; rot = Math.sin(p * 9) * 8;
  }
  el.style.transform = `translate(${x * w - 22}px, ${y * h - 16}px) rotate(${rot}deg) scale(var(--s, 1))`;
}
function endVisitor(now) {
  visitor = null;
  $("visitor").hidden = true;
  $("visitor").style.removeProperty("--s");
  visitNextAt = now + (25 + Math.random() * 35) * 60 * 1000; // 次は25〜60分後
}
function catchVisitor() {
  if (!visitor) return;
  const id = visitor.id;
  endVisitor(performance.now());
  const fresh = obsRecord(id);
  const lines = VISITORS[id].lines;
  const line = lines[Math.floor(Math.random() * lines.length)];
  if (fresh) queueObs(id, line); else toast(line);
  save();
}
$("visitor").addEventListener("pointerdown", e => { e.preventDefault(); catchVisitor(); });

// ===== 宇宙の図鑑（設定タブから） =====
function openObsBook() {
  helpOpen = "obs";
  $("helpTitle").textContent = `宇宙の図鑑（${obsCount()} / ${OBS.length}）`;
  const bonus = `<p class="stat-note" style="margin-top:0"><b>記録するごとに塵の産出 +${Math.round(OBS_BONUS * 100)}%</b>（今は +${Math.round(OBS_BONUS * 100 * obsCount())}%）</p>`;
  $("helpCard").hidden = true; $("helpMore").hidden = true; $("helpBack").hidden = true;
  $("helpBody").hidden = false;
  $("helpBody").innerHTML = bonus + `<p class="stat-note" style="margin-top:0">宇宙の絵で照準が出ている天体をタップすると観測できる。流れ星や彗星は、つかまえると記録される。記録した天体を押すと、絵が見られる。</p>
<div class="obs-list">${OBS.map(o => obsHas(o.id)
    ? `<button class="obs-item" data-obs="${o.id}"><b>${o.name}</b><span>${o.desc}</span></button>`
    : `<div class="obs-item locked"><b>？？？</b></div>`).join("")}</div>`;
  $("helpModal").hidden = false;
}
$("obsBtn").addEventListener("click", openObsBook);
$("helpBody").addEventListener("click", e => {
  const b = e.target.closest("[data-obs]");
  if (b) showObs(b.dataset.obs, { fresh: false });
});

// ===== 図鑑の絵（記録したときと、図鑑で項目を押したときに、真ん中に出す） =====
// 物質の天体は、宇宙の絵と同じ描き方で「その天体がいちばん映える数」にして描く（z は寄り具合）。
// 流れ星やUFOなどは、宇宙の絵と同じ部品を大きくして置く
const boughtFor = n => { let b = 0; while (msInfo(b).n < n && b < 100000) b++; return b; };
const OBS_ART = {
  rock:     { st: 1, z: 1.3, b: [6, 0, 0, 0, 0] },
  bigrock:  { st: 1, z: 1.15, b: () => [boughtFor(4), 0, 0, 0, 0] },
  planet:   { st: 2, z: 1.8, b: [10, 1, 0, 0, 0] },
  moon:     { st: 2, z: 1.6, b: () => [10, boughtFor(1), 0, 0, 0] },
  ring:     { st: 2, z: 1.5, b: () => [10, boughtFor(2), 0, 0, 0] },
  moons4:   { st: 2, z: 1.25, b: () => [10, boughtFor(4), 0, 0, 0] },
  star:     { st: 3, z: 1.7, b: [0, 5, 1, 0, 0] },
  orbits3:  { st: 3, z: 1.35, b: [0, 20, 1, 0, 0] },
  orbits6:  { st: 3, z: 1.05, b: () => [0, 50, boughtFor(1), 0, 0] },
  galaxy:   { st: 4, z: 1.1, b: [0, 0, 1, 1, 0] },
  arms4:    { st: 4, z: 1.1, b: () => [0, 0, 1, boughtFor(2), 0] },
  sparkle:  { st: 4, z: 1.1, b: () => [0, 0, boughtFor(6), 1, 0] },
  nebula:   { st: 4, z: 1.1, b: [0, 0, 1, 2, 6], neb: true },
  nebula5:  { st: 4, z: 1.0, b: () => [0, 0, 1, 2, boughtFor(4)], neb: true },
  remnant:  { rem: 0.45 },
  remnant2: { rem: 1 },
};
let obsArtId = null, obsArtRaf = 0;
const obsQueue = [];
// 記録した天体を順番に出す（流星群の最中は、終わってから）
function queueObs(id, line) { obsQueue.push({ id, line }); flushObs(); }
function flushObs() {
  if (!$("obsModal").hidden || shower || !obsQueue.length) return;
  const q = obsQueue.shift();
  showObs(q.id, { fresh: true, line: q.line });
}
function showObs(id, { fresh, line }) {
  const o = OBS.find(x => x.id === id);
  if (!o) return;
  $("obsEyebrow").textContent = fresh ? "図鑑に記録した！" : "宇宙の図鑑";
  if (fresh) sfx("discover");
  $("obsName").textContent = o.name;
  $("obsDesc").textContent = o.desc;
  $("obsLine").hidden = !line;
  $("obsLine").textContent = line || "";
  $("obsCount").textContent = fresh
    ? `${obsCount()} / ${OBS.length}　塵の産出 +${Math.round(OBS_BONUS * 100 * obsCount())}%`
    : `${OBS.findIndex(x => x.id === id) + 1} / ${OBS.length}`;
  // 部品で作る絵（流れ星・UFOなど）
  const art = $("obsArt");
  art.querySelectorAll(".obs-dom").forEach(e => e.remove());
  const cvArt = $("obsCanvas");
  const dom = obsDomArt(id);
  cvArt.hidden = !!dom;
  if (dom) dom.forEach(e => art.appendChild(e));
  $("obsModal").hidden = false;
  obsOpenedAt = performance.now();
  $("obsModal").classList.remove("pop"); void $("obsModal").offsetWidth; $("obsModal").classList.add("pop");
  obsArtId = dom ? null : id;
  cancelAnimationFrame(obsArtRaf);
  if (obsArtId) obsArtRaf = requestAnimationFrame(drawObsArtLoop);
}
function closeObs() {
  $("obsModal").hidden = true;
  obsArtId = null;
  cancelAnimationFrame(obsArtRaf);
  flushObs();
}
function obsDomArt(id) {
  const mk = (cls, style) => { const e = document.createElement("div"); e.className = "obs-dom " + cls; Object.assign(e.style, style || {}); return e; };
  if (VISITORS[id]) {
    const e = mk("visitor obs-visitor v-" + id);
    e.innerHTML = '<span class="p1"></span><span class="p2"></span><span class="p3"></span><span class="p4"></span>';
    return [e];
  }
  const star = (cls, dx, dy, ang) => { const e = mk("shooting-star obs-star " + cls, { left: `calc(50% + ${dx}px)`, top: `calc(50% + ${dy}px)` }); e.style.setProperty("--ang", ang + "deg"); return e; };
  if (id === "shooting") return [star("", -10, 14, 155)];
  if (id === "comet") return [star("comet", -30, 18, 165)];
  if (id === "shower") return [star("shower-star", -60, 30, 150), star("shower-star", 20, -10, 150), star("shower-star", 70, 40, 150), star("shower-star", -20, 60, 150), star("shower-star", 90, -30, 150)];
  return null;
}
function drawObsArtLoop(now) {
  if (!obsArtId) return;
  const c = $("obsCanvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = c.clientWidth, h = c.clientHeight;
  if (w && h) {
    if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    const g = c.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    drawObsArt(g, obsArtId, now, w, h);
  }
  obsArtRaf = requestAnimationFrame(drawObsArtLoop);
}
// 宇宙の絵の描き方を、一時的に図鑑の絵のキャンバスと見本の数に差し替えて使う
function drawObsArt(g, id, now, w, h) {
  const spec = OBS_ART[id];
  if (!spec) return;
  const t = now / 1000;
  const keep = { ctx, W, H, S };
  try {
    ctx = g; W = w; H = h + 20; // 宇宙の絵は少し上に寄せて描くので、そのぶん高さを足して真ん中にそろえる
    if (spec.rem !== undefined) {
      S = Object.assign({}, S, { supernovas: Math.max(1, S.supernovas) });
      S.cycleStardust = bhReq() * spec.rem;
      drawRemnant(t, Math.min(w, h) * 2.4, { x: 0, y: 0 });
      return;
    }
    const b = typeof spec.b === "function" ? spec.b() : spec.b;
    S = Object.assign({}, S, { bought: b.slice(), amt: b.slice(), dust: 1e12 });
    const R = Math.min(w, h + 20) * 0.46;
    if (spec.neb) {
      g.save(); g.translate(w / 2, h / 2); paintNebula(g, t, R, b[4], msN(4), isDark()); g.restore();
    }
    drawScene(t, spec.st, spec.z || 1, R, now, false);
  } finally {
    ctx = keep.ctx; W = keep.W; H = keep.H; S = keep.S;
  }
}
// 開いた直後のタップでは閉じない。UFOなどを触った指のタップや、流星群で連打していたタップが、
// 開いたばかりのポップアップに当たって、読む前に閉じてしまうため
// OKボタンは短めに（すぐ押したい人のため）、まわりの暗いところは長めに守る
let obsOpenedAt = 0;
const obsJustOpened = ms => performance.now() - obsOpenedAt < ms;
$("obsOk").addEventListener("click", () => { if (!obsJustOpened(350)) closeObs(); });
$("obsModal").addEventListener("click", e => { if (e.target === $("obsModal") && !obsJustOpened(700)) closeObs(); });

let shownStage = 0, zoomStart = 0;
// まだ図鑑にない天体が絵に出ているときは、物質が先に進んでも、絵だけ少しの間そのままにする（観測できるように）。
// ゲームの進み具合は止めない。記録したらすぐ次の絵へ。1段ずつ進み、記録していない天体がある段でだけ止まる
// 説明カードやお知らせが開いている間は、待ち時間を数えない（読んでいるうちに過ぎないように）
const OBS_HOLD_MS = 6000;
let obsHoldLeft = null, obsHoldAt = 0;
function obsWaiting(now) {
  const fresh = OBS.some(o => (o.where === "center" || o.where === "any") && o.on() && !obsHas(o.id));
  if (!fresh) return false;
  if (obsHoldLeft === null) { obsHoldLeft = OBS_HOLD_MS; obsHoldAt = now; }
  const popupOpen = document.querySelector(".update-notice:not([hidden])");
  if (!popupOpen && !document.hidden) obsHoldLeft -= Math.min(200, now - obsHoldAt);
  obsHoldAt = now;
  return obsHoldLeft > 0;
}
function currentStage() {
  for (let i = 3; i >= 0; i--) if (S.amt[i] > 0) return i + 1;
  return 0;
}
const msN = i => msInfo(S.bought[i]).n;

function drawUniverse(now) {
  const t = now / 1000;
  ctx.clearRect(0, 0, W, H);
  const real = currentStage();
  while (shownStage !== real) {
    // 超新星で戻るとき・最初に表示するときは、すぐ切り替える
    if (real < shownStage || shownStage === 0) { shownStage = real; obsHoldLeft = null; break; }
    if (obsWaiting(now)) break; // 絵だけ止めて待つ
    shownStage++; zoomStart = now; obsHoldLeft = null;
  }
  const stage = shownStage;
  // 新しい段に入ったとき、寄った状態から引いていく
  let zoom = 1;
  if (!reduceMotion) {
    const p = Math.min(1, (now - zoomStart) / 1600);
    zoom = 1 + 1.4 * Math.pow(1 - p, 3);
    // 買ったときに少し弾む
    zoom *= 1 + 0.035 * Math.exp(-(now - pulseAt) / 140);
  }
  const R = Math.min(W, H) * 0.46;
  // 星雲：銀河の奥に色つきのガスの雲。星雲を増やすほど大きく濃く、節目ごとに色が増える
  if (stage === 4 && S.bought[4] > 0) drawNebula(t, R, zoom, now); else hideNebula();
  drawScene(t, stage, zoom, R, now, true);
  // 生まれかけのブラックホール：超新星爆発の名残が、星屑を集めるほど育つ（作るものが先に見えている）
  drawRemnant(t, Math.min(W, H) * 0.46);
  drawObsMarks(t);
  drawObsTap(now);
}
// 物質の絵（岩・惑星・恒星系・銀河）。宇宙の絵と図鑑の絵で共通。S の数（買った数・節目）に合わせて描く
function drawScene(t, stage, zoom, R, now, ripple) {
  ctx.save();
  ctx.translate(W / 2, H / 2 - 10);
  ctx.scale(zoom, zoom);

  // 塵（量に応じて増える）
  const speckCount = Math.min(specks.length, 24 + Math.floor(Math.log10(S.dust + 1) * 6));
  ctx.fillStyle = colors["--speck"];
  for (let k = 0; k < speckCount; k++) {
    const p = specks[k];
    const a = p.a + t * p.s * (stage >= 4 ? 0.3 : 1);
    ctx.globalAlpha = 0.3 + 0.3 * Math.sin(t * 1.3 + k);
    ctx.fillRect(Math.cos(a) * p.r * R, Math.sin(a) * p.r * R * 0.8, p.z, p.z);
  }
  ctx.globalAlpha = 1;

  if (stage === 1) {
    // 岩：買うたびに1つずつ増える（30個まで）。節目ごとに少し大きくなる
    const n = Math.min(rocks.length, 1 + S.bought[0]);
    const grow = 1 + 0.12 * Math.min(6, msN(0));
    ctx.fillStyle = colors["--rock"];
    for (let k = 0; k < n; k++) {
      const p = rocks[k];
      const a = p.a + t * p.s;
      polygon(Math.cos(a) * p.r * R, Math.sin(a) * p.r * R * 0.6, p.z * grow, p.k, a);
    }
  }
  if (stage === 2) {
    // 惑星：買うほど大きく、節目で衛星と輪が増える。岩は惑星のまわりを回る
    const ms1 = msN(1);
    const pr = R * Math.min(0.3, 0.11 + 0.025 * Math.min(5, ms1) + 0.015 * Math.log10(S.bought[1] + 1));
    const nRock = Math.min(rocks.length, 3 + Math.floor(S.bought[0] / 6));
    ctx.fillStyle = colors["--rock"];
    for (let k = 0; k < nRock; k++) {
      const p = rocks[k];
      const a = p.a + t * p.s * 0.8;
      const rr = pr / R + 0.18 + (k % 5) * 0.05;
      const x = Math.cos(a) * rr * R, y = Math.sin(a) * rr * R * 0.4;
      if (Math.sin(a) < 0) polygon(x, y, p.z * 0.8, p.k, a); // 奥側は惑星より先に描く
    }
    if (ms1 >= 2) ring2d(pr, ms1, true);
    ctx.fillStyle = colors["--planet"];
    ctx.beginPath(); ctx.arc(0, 0, pr, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = colors["--speck"];
    ctx.beginPath(); ctx.arc(-pr * 0.35, -pr * 0.35, pr * 0.45, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
    if (ms1 >= 2) ring2d(pr, ms1, false);
    ctx.fillStyle = colors["--rock"];
    for (let k = 0; k < nRock; k++) {
      const p = rocks[k];
      const a = p.a + t * p.s * 0.8;
      const rr = pr / R + 0.18 + (k % 5) * 0.05;
      const x = Math.cos(a) * rr * R, y = Math.sin(a) * rr * R * 0.4;
      if (Math.sin(a) >= 0) polygon(x, y, p.z * 0.8, p.k, a);
    }
    // 衛星（節目1つごとに1つ、4つまで）
    for (let k = 0; k < Math.min(4, ms1); k++) {
      const a = t * (0.9 - k * 0.15) + k * 1.7;
      const rr = pr * (1.6 + k * 0.45);
      ctx.fillStyle = colors["--speck"];
      ctx.beginPath(); ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr * 0.5, 2.5 + k * 0.4, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (stage === 3) {
    // 恒星系：惑星を買うほど軌道が増え、恒星の節目で星が大きく明るくなる
    const nPl = Math.min(orbits.length, 1 + Math.floor(S.bought[1] / 10));
    const plGrow = 1 + 0.1 * Math.min(6, msN(1));
    for (let k = 0; k < nPl; k++) {
      const o = orbits[k];
      ctx.strokeStyle = colors["--line"];
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(0, 0, o.r * R, o.r * R * 0.45, 0, 0, Math.PI * 2); ctx.stroke();
      const a = o.a + t * o.s;
      const x = Math.cos(a) * o.r * R, y = Math.sin(a) * o.r * R * 0.45;
      ctx.fillStyle = colors["--planet"];
      ctx.beginPath(); ctx.arc(x, y, o.z * plGrow, 0, Math.PI * 2); ctx.fill();
      if (k % 2 === 1 && msN(1) >= 3) { // 衛星
        ctx.fillStyle = colors["--speck"];
        ctx.beginPath(); ctx.arc(x + Math.cos(t * 2 + k) * o.z * 2.4, y + Math.sin(t * 2 + k) * o.z * 1.2, 1.6, 0, Math.PI * 2); ctx.fill();
      }
    }
    const ms2 = Math.min(8, msN(2));
    glow(0, 0, R * (0.06 + 0.012 * ms2), R * (0.26 + 0.04 * ms2), t);
  }
  if (stage === 4) {
    // 銀河：銀河の節目で腕が増え、銀河や恒星を買うほど星が濃くなる
    const nArms = 2 + Math.min(3, msN(3));
    // 渦の腕は外へ行くほど時計回りに巻いているので、回転は反時計回り（腕が回転の後ろになびく向き）
    const rot = -t * 0.06;
    const n = Math.min(arms.length, 160 + S.bought[3] * 5 + Math.floor(S.bought[2] / 2));
    ctx.fillStyle = colors["--star"];
    for (let k = 0; k < n; k++) {
      const p = arms[k];
      const r = p.t * R * 0.95;
      const arm = Math.floor(p.u * nArms) * (Math.PI * 2 / nArms);
      const a = arm + p.t * 4.2 + p.off + rot;
      ctx.globalAlpha = 0.2 + 0.7 * (1 - p.t);
      ctx.fillRect(Math.cos(a) * r, Math.sin(a) * r * 0.55, p.z, p.z);
    }
    // ときどき瞬く明るい星（恒星の節目で増える）
    for (let k = 0; k < Math.min(sparkles.length, msN(2)); k++) {
      const sp = sparkles[k];
      const tw = Math.max(0, Math.sin(t * 0.9 + sp.ph));
      if (tw < 0.6) continue;
      const a = sp.a + rot;
      ctx.globalAlpha = (tw - 0.6) * 2.5;
      ctx.beginPath(); ctx.arc(Math.cos(a) * sp.t * R, Math.sin(a) * sp.t * R * 0.55, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    glow(0, 0, R * (0.04 + 0.006 * Math.min(8, msN(3))), R * (0.22 + 0.03 * Math.min(8, msN(2))), t);
  }

  // 節目を越えたときの波紋
  if (ripple && !reduceMotion) {
    const p = (now - msPulseAt) / 800;
    if (p >= 0 && p < 1) {
      ctx.strokeStyle = colors["--accent"];
      ctx.globalAlpha = 1 - p;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, 0, R * (0.15 + p), R * (0.15 + p) * 0.6, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }
  ctx.restore();
}

// 惑星の輪（奥側と手前側に分けて描く）
function ring2d(pr, ms, back) {
  ctx.strokeStyle = colors["--rock"];
  ctx.lineWidth = Math.min(6, 1.5 + (ms - 2) * 1.2);
  ctx.globalAlpha = 0.7;
  ctx.beginPath();
  ctx.ellipse(0, 0, pr * 1.7, pr * 0.45, -0.25, back ? Math.PI : 0, back ? Math.PI * 2 : Math.PI);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

// ===== ブラックホールのビジュアル =====
const bcv = $("bhCanvas");
const bctx = bcv.getContext("2d");
let BW = 0, BHh = 0;
function resizeBH() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  BW = bcv.clientWidth; BHh = bcv.clientHeight;
  bcv.width = BW * dpr; bcv.height = BHh * dpr;
  bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", () => { if (!$("panel-bh").hidden) resizeBH(); });
// 円盤の絵をタップすると、その円盤のことを教える（点線の円盤＝まだない円盤は、どこで作れるか）
const BH_RADII = [0.38, 0.62, 0.86], BH_TILT = 0.32;
function ringAt(clientX, clientY) {
  const rect = bcv.getBoundingClientRect();
  const x = clientX - rect.left - BW / 2, y = (clientY - rect.top - BHh / 2) / BH_TILT;
  const R = Math.min(BW * 0.46, BHh * 1.1), d = Math.hypot(x, y);
  let best = -1, bd = Infinity;
  BH_RADII.forEach((r, i) => { const dd = Math.abs(d - r * R); if (dd < bd) { bd = dd; best = i; } });
  return bd < R * 0.12 ? best : -1;
}
function ringInfo(i) {
  const r = RINGS[i];
  if (ringActive(i)) return `${r.name}：${r.koku}刻で1回転、回転数 ${fmt(ringLaps(i))}。1回転ごとに${r.target}が +${r.per}倍`;
  const u = MUPGRADES.find(x => x.id === "ring" + i);
  const need = u.needs && !mlvl(u.needs) ? `（先に${MUPGRADES.find(x => x.id === u.needs).name}が必要）` : "";
  return `${r.name}：まだない。質量ショップで作れる（質量${u.cost(0)}）${need}\n円盤が全部そろって同時に1回転すると「直列」が起きる`;
}
bcv.addEventListener("click", e => {
  const i = ringAt(e.clientX, e.clientY);
  if (i >= 0) toast(ringInfo(i), 6000);
});
function drawBH(now) {
  if (!BW) resizeBH();
  const c = bctx;
  c.clearRect(0, 0, BW, BHh);
  const R = Math.min(BW * 0.46, BHh * 1.1);
  c.save();
  c.translate(BW / 2, BHh / 2);
  const radii = BH_RADII;
  const tilt = BH_TILT;
  // 奥半分の円盤
  for (let i = RINGS.length - 1; i >= 0; i--) drawRing(c, i, radii[i] * R, tilt, true, now);
  // 本体
  const core = R * 0.16;
  const g = c.createRadialGradient(0, 0, core * 0.9, 0, 0, core * 1.8);
  g.addColorStop(0, colors["--accent"] + "aa");
  g.addColorStop(1, colors["--accent"] + "00");
  c.fillStyle = g;
  c.beginPath(); c.arc(0, 0, core * 1.8, 0, Math.PI * 2); c.fill();
  c.fillStyle = colors["--bh-core"];
  c.beginPath(); c.arc(0, 0, core, 0, Math.PI * 2); c.fill();
  // 手前半分の円盤
  for (let i = 0; i < RINGS.length; i++) drawRing(c, i, radii[i] * R, tilt, false, now);
  c.restore();
}
function drawRing(c, i, r, tilt, back, now) {
  const on = ringActive(i);
  const from = back ? Math.PI : 0, to = back ? Math.PI * 2 : Math.PI;
  c.lineWidth = on ? 3 : 1;
  c.strokeStyle = on ? colors["--accent"] : colors["--line"];
  c.globalAlpha = on ? (back ? 0.35 : 0.6) : 0.6;
  if (!on) c.setLineDash([4, 6]);
  c.beginPath(); c.ellipse(0, 0, r, r * tilt, 0, from, to); c.stroke();
  c.setLineDash([]);
  c.globalAlpha = 1;
  if (!on) return;
  // 今の周の位置に光の粒と尾
  const pk = ringPeriodK(i);
  const ph = (S.koku < S.ringPause[i] || stoppedWith(i, S.equip) ? 0 : (S.koku % pk) / pk) * Math.PI * 2;
  // 直列した瞬間：3つの粒がそろった向きに光の筋と、広がる光の輪
  const since = (performance.now() - alignFlashAt) / 1000;
  if (!back && i === 2 && since < 1.4) {
    const rr = r * (0.3 + since / 1.4 * 0.9);
    c.globalAlpha = (1 - since / 1.4) * 0.7;
    c.strokeStyle = colors["--accent"]; c.lineWidth = 4 * (1 - since / 1.4) + 1;
    c.beginPath(); c.ellipse(0, 0, rr, rr * tilt, 0, 0, Math.PI * 2); c.stroke();
    c.globalAlpha = 1;
  }
  if (!back && i === 0 && since < 1.6) {
    c.globalAlpha = (1 - since / 1.6) * 0.8;
    c.strokeStyle = colors["--star"]; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(r / 0.38 * 0.95, 0); c.stroke();
    c.globalAlpha = 1;
  }
  for (let k = 0; k < 14; k++) {
    const a = ph - k * 0.06;
    const isBack = Math.sin(a) < 0;
    if (isBack !== back) continue;
    c.globalAlpha = (1 - k / 14) * (isBack ? 0.5 : 1);
    c.fillStyle = colors["--star"];
    const big = aligned() ? 1.6 : 1;
    if (aligned()) c.fillStyle = colors["--accent"];
    c.beginPath(); c.arc(Math.cos(a) * r, Math.sin(a) * r * tilt, (k === 0 ? 4.5 : 3 - k * 0.15) * big, 0, Math.PI * 2); c.fill();
  }
  c.globalAlpha = 1;
}

function polygon(x, y, r, sides, rot) {
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const a = rot + (i / sides) * Math.PI * 2;
    const rr = r * (0.75 + 0.25 * Math.sin(i * 2.3));
    i === 0 ? ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath(); ctx.fill();
}
function glow(x, y, core, halo, t) {
  const pulse = 1 + 0.04 * Math.sin(t * 2);
  const g = ctx.createRadialGradient(x, y, 0, x, y, halo * pulse);
  g.addColorStop(0, colors["--star"]);
  g.addColorStop(0.3, colors["--star"] + "88");
  g.addColorStop(1, colors["--star"] + "00");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, halo * pulse, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = colors["--star"];
  ctx.beginPath(); ctx.arc(x, y, core, 0, Math.PI * 2); ctx.fill();
}

// ===== 流れ星 =====
// 遊んでいる間だけ、ときどき宇宙を横切る。タップすると、ランダムでいいことがある
const STAR_MIN_GAP = 60, STAR_MAX_GAP = 150; // 次の流れ星までの秒数（実時間）
const STAR_DURATION = 9;                     // 画面を横切る秒数（スマホの目安）
// 速さは「1秒に何px進むか」で決める（時間で決めると、絵が大きいPCでは速く見えてしまうので）。
// ただし大きな画面でいつまでも残らないように、画面にいる時間は5〜14秒におさめる
const STAR_SPEED = 55, STAR_MIN_SEC = 5, STAR_MAX_SEC = 14;
const SHOWER_SPEED = 160;                    // 流星群の流れ星の速さ（px毎秒）
const VISIT_BASE_W = 390;                    // 訪問者の時間はこの幅の絵に合わせてある（大きい絵では長くいる）
const STAR_LABEL_UNTIL = 3;                  // この回数つかまえるまでは「タップ！」の文字を出す
// 宇宙を横切る道すじ：左・右・上のどこかから入って、反対側へ抜ける（いつも同じ角から来ないように）
// bottom: true なら下から上へ抜ける道もある（UFO用）。返す座標は絵の幅・高さを1とした割合
function crossPath(bottom) {
  const r = Math.random(), rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = x => Math.max(-0.1, Math.min(1.1, x));
  if (r < 0.35) return { x0: -0.1, y0: rnd(0, 0.65), x1: 1.1, y1: rnd(0.2, 1.05) };        // 左から
  if (r < 0.7) return { x0: 1.1, y0: rnd(0, 0.65), x1: -0.1, y1: rnd(0.2, 1.05) };         // 右から
  const x0 = rnd(0.1, 0.9), x1 = clamp(x0 + (Math.random() < 0.5 ? -1 : 1) * rnd(0.25, 0.7));
  if (bottom && r > 0.88) return { x0, y0: 1.15, x1, y1: -0.15 };                           // 下から
  return { x0, y0: -0.15, x1, y1: 1.15 };                                                   // 上から
}
// 道すじの長さ（px）と、進む向きの角度（尾の向きに使う）
function pathInfo(pt, w, h) {
  const dx = (pt.x1 - pt.x0) * w, dy = (pt.y1 - pt.y0) * h;
  return { len: Math.hypot(dx, dy), ang: Math.atan2(dy, dx) * 180 / Math.PI };
}
let starNextAt = performance.now() + (20 + Math.random() * 40) * 1000; // 最初の1つは早めに
let star = null;
function scheduleStar(now) {
  starNextAt = now + (STAR_MIN_GAP + Math.random() * (STAR_MAX_GAP - STAR_MIN_GAP)) * lawStarGap() * (msOn("stars2") ? 0.5 : 1) * 1000;
}
// 留守のあと画面に戻ってきたとき：留守の間に「来る予定の時刻」が過ぎていたら、開いたときと同じように予定を作り直す。
// 時計は留守の間も進むので、そのままだと戻った瞬間に流れ星が来て、そのすぐあとにUFOなどの訪問者まで来てしまうため
document.addEventListener("visibilitychange", () => {
  if (document.hidden) return;
  const now = performance.now();
  if (!star && starNextAt <= now) starNextAt = now + (20 + Math.random() * 40) * 1000;           // 20〜60秒後
  if (!visitor && visitNextAt <= now) visitNextAt = now + (12 + Math.random() * 25) * 60 * 1000; // 12〜37分後
});
function updateStar(now) {
  const el = $("shootingStar");
  if (!star) {
    if (now < starNextAt || document.hidden) return;
    // UFO・探査機や流星群がいる間は待つ（押し間違えないように。いなくなったらすぐ来る）
    if (visitor || shower) return;
    const wrap = el.parentElement;
    const pt = crossPath(false), info = pathInfo(pt, wrap.clientWidth, wrap.clientHeight);
    // 速さをそろえる（短い道すじは早く抜ける。でも押せるように最低でも6割の時間はいる）
    const dur = 1000 * Math.max(STAR_MIN_SEC, Math.min(STAR_MAX_SEC, info.len / STAR_SPEED));
    star = { start: now, pt, dur, comet: msOn("comet") && Math.random() < cometChance() };
    el.style.setProperty("--ang", info.ang.toFixed(1) + "deg");
    el.classList.toggle("comet", star.comet);
    el.classList.toggle("labeled", (S.starsCaught || 0) < STAR_LABEL_UNTIL);
    el.hidden = false;
    sfx("starAppear");
    // まだ一度もつかまえたことがなければ、何ができるかを知らせる
    if (!S.starsCaught) toast("流れ星が来た！ タップするといいことがある");
  }
  const p = (now - star.start) / star.dur;
  if (p >= 1) { star = null; el.hidden = true; scheduleStar(now); return; }
  const wrap = el.parentElement;
  const w = wrap.clientWidth, h = wrap.clientHeight;
  const x = star.pt.x0 + (star.pt.x1 - star.pt.x0) * p;
  const y = star.pt.y0 + (star.pt.y1 - star.pt.y0) * p;
  el.style.transform = `translate(${x * w - 22}px, ${y * h - 22}px)`;
}
function catchStar() {
  const el = $("shootingStar");
  if (!star) return;
  const wasComet = star.comet;
  sfx(wasComet ? "comet" : "catch");
  star = null;
  el.hidden = true;
  scheduleStar(performance.now());
  S.starsCaught = (S.starsCaught || 0) + 1;
  const newShooting = obsRecord("shooting");
  if (wasComet) {
    const newComet = obsRecord("comet");
    // 彗星は2つのうちどちらか：星屑×2か、流星群（本物の流星群も、彗星が残したちりから生まれる）
    if (Math.random() < 0.5) {
      S.cometBoost = (S.cometBoost || 0) + COMET_NOVAS; // 残っている分に足す
      toast(`彗星をつかまえた！ 超新星で手に入る星屑 ×2 が、あと${S.cometBoost}回`);
    } else startShower();
    // 図鑑の絵は、流星群が始まったら終わってから出す（流れ星をつかまえるじゃまにならないように）
    if (newShooting) queueObs("shooting");
    if (newComet) queueObs("comet");
    render();
    return;
  }
  const rewards = [
    () => { S.windBoost = WIND_TIME; return `追い風！ ${WIND_TIME}秒間、塵の産出 ×${WIND_MULT}`; },
    () => { const g = dustPerSec() * 60; S.dust += g; return `塵の雨！ 塵 +${fmt(g)}（60秒分）`; },
  ];
  if (S.blackholes > 0) rewards.push(() => {
    for (let k = 0; k < RINGS.length; k++) if (ringActive(k)) S.rings[k] += 3 * lapValueWith(S.equip[k]);
    return "軌道の加速！ 降着円盤がそれぞれ3回転進んだ";
  });
  const msg = rewards[Math.floor(Math.random() * rewards.length)]();
  toast(`流れ星をつかまえた！ ${msg}`);
  if (newShooting) queueObs("shooting");
  render();
}

// ===== 流星群（彗星のあと、しばらく流れ星がたくさん流れる） =====
let shower = null;             // { until, next, caught, gained, items: [{el, start, pt, dur}] }
function startShower() {
  const now = performance.now();
  shower = { until: now + SHOWER_TIME * 1000, next: now + 300, caught: 0, gained: 0, items: [] };
  sfx("showerStart");
  toast(`彗星をつかまえた！ 流星群が始まった。${SHOWER_TIME}秒のあいだ、流れ星をたくさんつかまえよう`);
}
function updateShower(now) {
  if (!shower) return;
  const wrap = $("shootingStar").parentElement;
  const w = wrap.clientWidth, h = wrap.clientHeight;
  // 終わるまでは0.4〜1秒ごとに1つ流れてくる
  if (now < shower.until && now >= shower.next && !document.hidden) {
    shower.next = now + 400 + Math.random() * 600;
    const el = document.createElement("button");
    el.className = "shooting-star shower-star";
    el.setAttribute("aria-label", "流れ星をつかまえる");
    const pt = crossPath(false), info = pathInfo(pt, w, h);
    const it = { el, start: now, pt, dur: 1000 * Math.max(1.8, Math.min(5, info.len / (SHOWER_SPEED * (0.8 + Math.random() * 0.4)))) };
    el.style.setProperty("--ang", info.ang.toFixed(1) + "deg");
    el.addEventListener("pointerdown", e => { e.preventDefault(); catchShowerStar(it); });
    wrap.appendChild(el);
    shower.items.push(it);
  }
  for (const it of shower.items) {
    const p = (now - it.start) / it.dur;
    if (p >= 1) { it.gone = true; it.el.remove(); continue; }
    const x = it.pt.x0 + (it.pt.x1 - it.pt.x0) * p;
    const y = it.pt.y0 + (it.pt.y1 - it.pt.y0) * p;
    it.el.style.transform = `translate(${x * w - 22}px, ${y * h - 22}px)`;
  }
  shower.items = shower.items.filter(it => !it.gone);
  if (now >= shower.until && !shower.items.length) {
    toast(shower.caught ? `流星群が終わった！ ${shower.caught}個つかまえて、塵 +${fmt(shower.gained)}` : "流星群が終わった");
    shower = null;
    flushObs();
  }
}
function catchShowerStar(it) {
  if (it.gone || !shower) return;
  it.gone = true;
  it.el.classList.add("caught");
  setTimeout(() => it.el.remove(), 250);
  const g = dustPerSec() * SHOWER_REWARD;
  S.dust += g;
  shower.caught++; shower.gained += g;
  sfx("showerCatch", shower.caught);
  if (obsRecord("shower")) queueObs("shower"); // 流星群が終わってから出す
  S.starsCaught = (S.starsCaught || 0) + 1;
}
const showerLeft = () => shower ? Math.max(0, Math.ceil((shower.until - performance.now()) / 1000)) : 0;

// ===== ゲームループ =====
let lastUI = 0, lastSave = 0;
function loop(now) {
  if (!tabActive) { requestAnimationFrame(loop); return; }
  if (S.choosing) { S.last = Date.now(); requestAnimationFrame(loop); return; } // 法則を選んでいる間は時間を止める
  const wall = Date.now();
  const gap = (wall - S.last) / 1000;
  if (gap > 5) applyOffline(gap);          // 裏に回っていた分は留守中扱い
  else if (gap > 0) { S.stats.play += gap; tick(gap * S.speed); autoNova(false); }
  S.last = wall;

  drawUniverse(now);
  updateStar(now);
  updateShower(now);
  updateVisitor(now);
  if (!$("panel-bh").hidden) drawBH(now);
  if (now - lastUI > 100) { render(); lastUI = now; }
  if (now - lastSave > 10000) { save(); lastSave = now; }
  requestAnimationFrame(loop);
}

// iPhoneのSafariは、リロードや閉じるときに visibilitychange が来ないことがあるので、pagehide でも保存する
window.addEventListener("pagehide", () => { S.last = Date.now(); save(); });
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { S.last = Date.now(); save(); }
});

// ブラウザに「このサイトのデータは消さないで」とお願いする。
// SafariやChromeは、そのサイトでどれだけ操作してきたかを見て、聞かずに許可するか決める。
// 起動時と、最初に画面を触ったときに1回ずつ頼む（操作のあとの方が通りやすいため）
async function requestPersist() {
  try {
    if (!navigator.storage || !navigator.storage.persist) return;
    if (await navigator.storage.persisted()) return;
    await navigator.storage.persist();
  } catch (e) { /* 使えない環境では何もしない */ }
}
document.addEventListener("pointerdown", requestPersist, { once: true });

(async function start() {
  requestPersist();
  if (await otherTabAlive()) {
    tabActive = false;
    document.getElementById("tabCover").hidden = false;
  }
  await load();
  saveReady = true;
  resize();
  readColors();
  buildTiers();
  buildShop();
  buildBH();
  buildDarkUI();
  syncSettings();
  shownStage = currentStage();
  const gap = (Date.now() - S.last) / 1000;
  if (gap > 5 && !S.choosing) applyOffline(gap);
  S.last = Date.now();
  render();
  if (S.choosing) openChooser();
  showUpdateNotice();
  checkNewVersion();
  requestAnimationFrame(loop);
})();
