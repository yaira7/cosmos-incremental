// ===== 言語（日本語・英語） =====
// 文章は L("日本語", "English") の形で、同じ場所に両方書く（新しい文章を足すときも両方書く）。
// HTMLに直接書いてある文章は、下の HTML_EN の表で起動時に置き換える。
// 英語は今のところ、URLに ?lang=en を付けたときだけ（全部訳し終わったら設定タブに「言語」を出す）。?lang=ja で日本語に戻る
const LANG_KEY = "cosmos-lang";
const LANG = (() => {
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "ja" || q === "en") { localStorage.setItem(LANG_KEY, q); return q; }
    const s = localStorage.getItem(LANG_KEY);
    if (s === "ja" || s === "en") return s;
  } catch (e) {}
  return "ja";
})();
const EN = LANG === "en";
const L = (ja, en) => EN && en !== undefined ? en : ja;
// 手引きの中の「？」（押すと詳しい表などが別のポップアップで出る。中身は NOTES）
const noteQ = id => `<button class="help-q" data-note="${id}" aria-label="${L("詳しく", "Details")}">${L("？", "?")}</button>`;
const plural = w => /[^aeiou]y$/.test(w) ? w.slice(0, -1) + "ies" : w + "s"; // 英語の複数形（Galaxy → Galaxies）

// ===== バージョンと更新履歴 =====
// 更新したら GAME_VERSION を1つ増やし、version.json の数字も同じにして、CHANGELOG の先頭に追記する
const GAME_VERSION = 19; // 上げるときは version.json と index.html の game.js?v= も同じ数字に（古いgame.jsが使われないように）。小さい修正はバージョンを上げず、game.js?v= だけ 9-1 のように変える
const CHANGELOG = [
  { v: 19, date: "12/16", items: [
    L("リセットの演出を追加。超新星（手で起こしたとき）はカメラが引いて宇宙が遠ざかり、ブラックホールは渦を巻いて吸い込まれ、ビッグクランチは1つの点につぶれてからまた爆発し、インフレーションは一気に膨らむ。どれもそのあと新しい宇宙が育っていく。流れ星・彗星・流星群は、つかまえるとはじけて塵の表示へ飛んでいく。背景の星に奥行きをつけた。設定タブの「演出の派手さ」で控えめ・ふつう・派手を選べる（最初は派手。「動きを減らす」設定の端末では出ない）", "Added reset effects. A supernova you trigger by hand pulls the camera back, a black hole swirls everything in, a Big Crunch squeezes down to a single point before bursting out again, and Inflation balloons outward. After each, the new universe grows back in. Shooting stars, comets and meteor showers now burst when caught and fly into your dust counter. Background stars now have depth. Pick Subtle, Normal or Wild under "Effects" in Settings (Wild by default; none of this plays on devices set to reduce motion)"),
    L("セーブの書き出しの文字列をさらに短くしました（「COSMOS4:」から始まります。前より2割ほど短くなります）。前に書き出した文字列も、今まで通り読み込むことができます", "Made the exported save text even shorter (it now starts with \"COSMOS4:\" and is about 20% shorter). Older exported text still loads as before"),
   ], fixes: [
    L("設定タブで画面の色を選べるようにした（ダーク・ライト・自動。この端末だけの設定）。はじめて遊ぶ人はダークで始まる", "You can now pick the screen colors in Settings (Dark, Light, or Auto; saved on this device only). New players start in Dark"),
   ] },
  { v: 18, date: "12/5", items: [
    L("暗黒の構造を「入れ子」に：暗黒物質を生むのは小惑星帯だけになり、惑星系は小惑星帯を、星団は惑星系を、銀河団は星団を強める（掛け算で重なる）。構造の値段の上がり方を ×1.1 にして、たくさん作れるようにした。暗黒物質が桁で増えるので、強化・合成・インフレーションの値段も上げた（数字は仮）", "Dark structures are now \"nested\": only asteroid belts make dark matter, while planetary systems boost belts, star clusters boost systems and galaxy clusters boost star clusters (the boosts multiply). Structure prices now go up ×1.1 each, so you can build lots of them. Dark matter now grows by orders of magnitude, so upgrade, fusion and inflation prices went up too (numbers are tentative)"),
    L("宇宙の網：インフレーションのタブが開いたあとは、超新星を起こすと、その周回で構造がどこまで育ったかが宇宙の網に刻まれる。一番広く張った網で暗黒物質の倍率が上がる（インフレーションで戻る）。超新星タブに「暗黒物質 ×◯ → ×◯」と出る。塵の条件（1e250）は、一度届けば次のインフレーションまで残る", "Cosmic Web: once the Inflation tab is open, each supernova weaves how far your structures grew that run into the Cosmic Web. Your widest web raises dark matter production (it resets on inflation). The Supernova tab shows \"Dark matter ×X → ×Y\". Once you reach the dust requirement (1e250), it stays met until your next inflation"),
    L("構造の相性の増え方をゆるくした（25個ぶんまでは今までどおり1つ +8%、そこから先はだんだんゆっくり）。構造を何千個も作ると、重力の効果が強くなりすぎていたため", "Pairing now grows more gently (+8% each up to 25 structures as before, slowing down more after that). With thousands of structures, Gravity was getting far too strong"),
    L("合成のレシピを6つ追加（全部で14）：近道・尾を引く星・凍る円盤・静かな塵・重力の井戸・重なる軌道。今まで合成に使われていなかった近い節目・冷えた宇宙・膨らむ宇宙・静かな宇宙・直列の宇宙も材料になる", "Added 6 fusion recipes (14 in all): Shortcut, Trailing Stars, Frozen Disks, Hushed Dust, Gravity Well and Overlapping Orbits. Near Milestones, Cold Universe, Swelling Universe, Silent Universe and Aligned Universe are now fusion materials too"),
    L("インフレーションを追加。合成を6つ済ませると、暗黒側の3つ目のタブが開く。1回の周回で塵が 1e250 に届いたら起こせる。そのインフレーションの間に生まれた暗黒物質の合計がインフラトン（e-fold）に変わる（多いほどたくさんもらえる。+1.37 のように小数でももらえる。暗黒物質を強化に使っても減らない）。インフラトンで「3つの問題」の強化を買える。かかった時間は「最近のインフレーション」と宇宙の記録に残る", "Added Inflation. After 6 fusions, the 3rd tab on the dark side opens. Once a single run reaches 1e250 dust, you can trigger it: all the dark matter made since the last inflation turns into inflaton (e-fold; more gives more, fractions included, like +1.37, and spending dark matter on upgrades doesn't lower it). Spend inflaton on upgrades for the \"three problems\". How long each took is shown under \"Recent inflations\" and in Records"),
    L("超新星タブの説明を減らした（「いいこと」の箱・お知らせ・自動で出る説明カードをやめて、チュートリアルで伝えるようにした）。はじめて起こす前は、起こしたら買える強化がボタンの下に出る", "Trimmed the Supernova tab's explanations (no more \"why go supernova\" box, toast, or automatic help card; the tutorial covers it). Before your first supernova, the upgrades you could buy are listed under the button"),
    L("最初のチュートリアルを追加。手引きの「もらえる質量」の「？」から、質量の表が見られるようにした", "Added a first-time tutorial. The \"?\" next to \"Mass you get\" in the guide now opens a mass table"),
    L("マルチバースを追加（試作版）。インフレーションの3つの問題を全部解くと、暗黒側の4つ目のタブが開く。インフレーションのたびに泡宇宙が生まれ、暗黒物質を注いで育てると暗黒エネルギーが届く。注いでいる泡の効果がこの宇宙に効く。泡を割ると、その場で大きい効果が1回だけ出る。枠に空きがあると泡が20分ごとに自然に生まれ、「泡を生む」の値段はインフレーションで元に戻る", "Added the Multiverse (prototype). Solve all three inflation problems to open the 4th tab on the dark side. Every inflation gives birth to bubble universes; pour dark matter into them to get dark energy. The bubble you pour into lends its effect to this universe. Pop a bubble for a big one-time boost. While you have a free slot, a bubble is born on its own every 20 minutes, and the price of spawning resets on inflation"),
   ], fixes: [
    L("自動超新星が短い間隔で続いているときは、宇宙の絵が数秒おきに空っぽに戻ってチカチカしないように、超新星の直前の宇宙の絵を出したままにする（寄る動きや節目の波紋も止める）", "When auto-supernovas fire in quick succession, the universe picture now stays on how it looked just before the supernova instead of flickering back to empty every few seconds (zooming and milestone ripples pause too)"),
    L("塵の下に、前の単位・今の単位・次の単位（K › M › B など）を出すようにした。単位が上がると横にすべる。押すと数字の読み方が開く", "The units before and after your current one (like K › M › B) now show under your dust, sliding along as you move up. Tap them to see how to read the number"),
    L("設定タブで文字の大きさを選べるようにした（小・中・大・特大。この端末だけの設定）", "You can now pick the text size in Settings (S, M, L, XL; saved on this device only)"),
    L("設定タブに「法則カード」を追加。持っているカードの効果とレベル、まだ持っていないカードの数がわかる", "Added \"Law cards\" to Settings, listing the cards you own with their levels and effects, plus how many you haven't found yet"),
    L("宇宙の手引きの文章を書き直しました。「もらえる質量」「彗星」「暗黒物質」の「？」から詳しい表が見られるようにして、セーブの説明は「セーブ」の項目に分けました", "Rewrote the Guide to the cosmos. The \"?\" next to mass you get, comets and dark matter now opens a detailed table, and saving has its own section"),
    L("星屑ショップと暗黒物質の強化で、手持ちの1%以下の値段で買えるものに「ほぼタダ」の印を付けた。暗黒物質の強化がほぼタダのときは暗黒タブにも点が付く", "Upgrades in the Stardust shop and Dark Matter upgrades now get an \"Almost free\" tag when they cost 1% or less of what you have. The Dark tab also gets a dot when a Dark Matter upgrade is almost free"),
    L("ビッグクランチのあとの法則を選ぶ画面で、合成のレシピ（まだ合成していないもの）を見られるようにした。選んでいる法則でレシピの2枚がそろうと印が付く", "The law picker after a Big Crunch now shows your fusion recipes (the ones not yet fused), marking any whose two cards are both in your picks"),
  ] },
  { v: 17, date: "12/1", items: [
    L("合成のレシピを5つ追加（全部で8つ）：光る塵雲・彗星の雨・めぐる宇宙・大直列・早咲きの星雲。どれも目標は1e120から先", "Added 5 fusion recipes (8 in all): Glowing Dust Cloud, Comet Rain, Cycling Universe, Grand Alignment, and Early-Blooming Nebula. Their goals start at 1e120"),
    L("合成の値段をレシピごとに決めた（目標が高いレシピほど高い）。前は合成するたびに ×4 ずつ上がっていた", "Fusion costs are now set per recipe (higher goals cost more). They used to go up ×4 with every fusion"),
    L("暗黒物質の強化に「暗黒を濃くする」を追加（暗黒物質の産出が上がる）。暗黒タブに暗黒物質の内訳を出すようにした", "Added the \"Denser Darkness\" dark matter upgrade (raises dark matter production). The Dark tab now shows a dark matter breakdown"),
   ], fixes: [
    L("スマホでタブが帯に入りきらないとき、左右の端に矢印を出すようにした（押すとその向きに流れる）。端で半分隠れているタブを押すと、そのタブと隣が見えるように帯が寄る。PCのライトモードで、暗黒側のタブの帯が明るくなって文字が見えなかったのを直した", "When the tabs don't fit on a phone, arrows now appear at the ends of the tab bar (tap to scroll). Tapping a half-hidden tab scrolls it fully into view. Fixed the dark-side tab bar turning light (and unreadable) in light mode on PC"),
    L("直列・彗星の札が、塵の桁数によって塵の横に出たり下に出たりして、表示がガタガタ動いていたのを直した。札はいつも塵の下に出る", "Fixed the alignment/comet badges jumping between beside and below the dust count as its digits changed. The badges now always sit below the dust"),
    L("なごりの宇宙で残るものを「岩〜銀河」から「岩と惑星」に変えた。恒星が残ると、超新星のすぐあとにまた超新星を起こせて、自動超新星が止まらなくなっていた", "Lingering Universe now keeps rocks and planets instead of rocks to galaxies. Keeping stars let you go supernova again right away, so auto-supernova kept chaining"),
    L("超新星の「？」に、今起こしたときの星屑の内訳（段階・恒星の記憶・外側の円盤・法則）を出すようにした", "The Supernova \"?\" now shows a breakdown of the stardust you'd get right now (stage, Stellar Memory, outer disk, laws)"),
    L("設定をタブの帯の右端の歯車ボタンにした。物質 ⇄ 暗黒の切り替えは、物質側では右端、暗黒側では左端に出る。タブが多くて横にスクロールしても、歯車と切り替えはいつも見える", "Settings is now a gear button at the right end of the tab bar. The Matter ⇄ Dark switch sits at the right end on the matter side and the left end on the dark side. Both stay visible even when the tabs scroll sideways"),
    L("暗黒タブの構造に「まとめて作る」を追加（解放してある構造を、それぞれ作れるだけ作る）", "Added \"Build all\" for dark structures (builds as many of each unlocked structure as you can)"),
    L("宇宙をタップしたときに小さな音が鳴るようにした（図鑑に記録したときは今まで通り図鑑の音）", "Tapping the universe now plays a soft sound (catalog discoveries still play their own sound)"),
    L("法則カードの「選ぶ」「外す」と、合成の「合成」ボタンが押せないことがあったのを直した（指で押している間にボタンが作り直されていた）", "Fixed the law card Pick/Remove buttons and the Fuse button sometimes not responding (they were being rebuilt while you pressed them)"),
  ] },
  { v: 16, date: "12/1", items: [
    L("合成を追加。1回の周回で塵が1e60に届くと、暗黒タブに「合成の解放」が並ぶ（暗黒物質で買う）。買うと暗黒側に「合成」タブが開く", "Added Fusion. Once you reach 1e60 dust in a single run, \"Unlock Fusion\" appears on the Dark tab (bought with dark matter). Buying it opens the Fusion tab on the dark side"),
    L("合成タブには、2枚の法則カードを組み合わせるレシピが並ぶ。最初は「？？？」とヒントの一文だけ。材料のカードを組み込んだ宇宙を作ると、そのカードが鍵だとわかる", "The Fusion tab lists recipes that combine two law cards. At first you only see \"???\" and a one-line hint. Build a universe with an ingredient card and you'll learn it's one of the keys"),
    L("2枚を組み込んだ宇宙で、1回の周回の塵が目標に届くと、暗黒物質で合成できる。合成すると、その組み合わせでしか手に入らない新しい法則カードができる（元の2枚は残る。悪い効果なし。レベルは材料の低いほう。材料と一緒には組み込めない）", "Reach the dust goal in a single run with both cards equipped, then spend dark matter to fuse them. You get a brand-new law card you can't get any other way (you keep both originals; no downside; its level matches the lower of the two; it can't be equipped alongside them)"),
    L("最初のレシピは3つ。これから少しずつ増やしていく", "There are 3 recipes for now, with more to come"),
  ], fixes: [
    L("ビッグクランチの前から「暗黒 ▸」の切り替えが出て、開けるタブがないのに暗黒側に行けてしまっていたのを直した。切り替えは、質量ショップに「暗黒の解放」が並んでから（2回目のビッグクランチのあと）出る", "Fixed the \"Dark ▸\" switch showing up before any Big Crunch, letting you go to the dark side with no tabs to open. It now appears once \"Unlock Dark\" is in the Mass shop (after your 2nd Big Crunch)"),
    L("静かな宇宙の悪い効果を「自動形成が効かない」から「自動形成が10秒に1回になる」に軽くした。放置していても少しずつ進む", "Softened Silent Universe's downside from \"auto-form is disabled\" to \"auto-form only runs once every 10 seconds\", so idling still makes progress"),
    L("上の塵の数や、物質の「◯個 持っている」をタップすると、その数字の読み方（略記・指数・何兆など）と略記の一覧が見られるようにした", "Tap the dust amount at the top, or a matter's \"You have\" line, to see how to read that number (short, scientific, and in words) along with the list of suffixes"),
    L("999,999 のように繰り上がる直前の数が「1000.00K」「10.00e5」と表示されていたのを、「1.00M」「1.00e6」と出るように直した", "Numbers just below a round-up, like 999,999, used to show as \"1000.00K\" or \"10.00e5\"; they now show as \"1.00M\" or \"1.00e6\""),
    L("まだ作っていない「？？？」のタブを押したときは、「未実装」と出るようにした", "Tapping a \"???\" tab that isn't made yet now says \"Not implemented yet\""),
  ] },
  { v: 15, date: "12/1", items: [
    L("暗黒物質を追加。2回目のビッグクランチのあと、ブラックホールタブの質量ショップに「暗黒の解放」が並ぶ。買うと「暗黒」タブが開く", "Added dark matter. After your 2nd Big Crunch, \"Unlock Dark\" appears in the Mass shop on the Black Hole tab. Buying it opens the Dark tab"),
    L("暗黒タブでは、物質を代償にして構造（小惑星帯・惑星系・星団・銀河団）を作る。構造は毎秒、暗黒物質を生む。構造は超新星爆発で消えるけど、暗黒物質はビッグクランチでも消えない", "On the Dark tab, pay with matter to build structures (Asteroid Belt, Planetary System, Star Cluster, Galaxy Cluster). Structures produce dark matter every second. Supernovas clear structures, but dark matter is kept even through Big Crunches"),
    L("暗黒物質で強化を買える（重力・円盤・直列・法則）。上限はないけど、どれかを強化するとほかの値段も少し上がる。構造にはそれぞれ相性のいい強化があって、たくさん持っているほどよく効く。暗黒物質を少し払えば振り直せる", "Spend dark matter on upgrades (Gravity, Disks, Alignment, Laws). There's no cap, but upgrading one makes the others a little pricier. Each structure pairs with an upgrade and boosts it the more you own. You can respec for a small cost"),
    L("ビッグクランチの回数が増えると、質量ショップにほかの構造の解放も並ぶ（買ったらずっと残る）。回数が増えるほど、暗黒物質もたくさん生まれる", "More Big Crunches bring more structure unlocks to the Mass shop (kept once bought), and more dark matter"),
    L("タブを「物質側」と「暗黒側」に分けた。タブの帯の左はしのボタンで切り替える。見ていない側で何か起きると、ボタンに印が付く", "Tabs are now split into a \"matter side\" and a \"dark side\". Switch with the button at the left end of the tab bar. It gets a mark when something happens on the side you're not viewing"),
  ], fixes: [
    L("星屑ショップの「圧縮」の説明をわかりやすくした（物質の値段の上がり方がゆるやかになる、と書いた）", "Made the Stardust shop's Compression description clearer (it slows how fast matter prices climb)"),
    L("暗黒の解放（小惑星帯）を買ったあとは、ビッグクランチしても中間・外側の円盤が残るようにした（部品は買い直し）。毎回買い直すのが大変だったので", "Once you've bought Unlock Dark: Asteroid Belt, your middle and outer disks now stay through Big Crunches (parts still need to be bought again), so you don't have to rebuy them every time"),
    L("暗黒の構造をたくさん作ると、相性の効果が上がりすぎて塵が一気に宇宙の限界（1e300）まで増えてしまっていたのを直した。相性は25個までは今までどおり1つ +8%、そこから先はゆっくり増える", "Fixed building lots of dark structures making their paired effects grow so strong that dust shot straight up to the limit of the universe (1e300). Pairing still gives +8% each up to 25 structures, then grows more slowly"),
  ] },
  { v: 14, date: "11/30", items: [
    L("設定タブに「更新履歴」を追加。今までの更新を全部見返せる", "Added \"Changelog\" to Settings, so you can look back at every update"),
    L("遊び方が変わる強化（自動形成・円盤・自動超新星など）が初めて買えるようになったら、タブとショップに「NEW」の印を付けるようにした。その行を一度見たら消える", "When an upgrade that changes how you play (auto-form, disks, auto-supernova…) first becomes affordable, its tab and shop row get a \"NEW\" mark. It disappears once you've seen the row"),
    L("ブラックホールのタブの円盤の絵をタップすると、その円盤の説明が出るようにした（点線の円盤は、まだ作っていない円盤）", "Tap a disk in the drawing on the Black Hole tab to see what it does (dotted disks are ones you haven't built yet)"),
    L("便利な仕組みをまだ使っていなさそうなときに、1回だけ一言で教えるようにした", "If it looks like you haven't tried a handy feature yet, the game gives you a one-time tip"),
    L("宇宙の手引きに「数字の読み方」を追加（K・M・B…と、1.23e45 の読み方の一覧）。設定タブの「数字の表記」の「一覧」からも開ける", "Added \"Reading numbers\" to the Cosmic guide (what K, M, B… and 1.23e45 mean). You can also open it from \"list\" next to Number format in Settings"),
  ], fixes: [
    L("アプリを切り替えて戻ってきたとき、すぐに流れ星やUFOなどが来てしまっていたのを直した（開いたときと同じように、少し待ってから来る）", "Fixed shooting stars and UFOs arriving right away when you switched back to the app (they now wait a little, just like when you open the game)"),
    L("部品の付け替えで、ほかの円盤に付いている部品を選ぶとそちらから外れたままになっていたのを直した。別の部品に選び直すと、元の円盤に戻る", "Fixed parts staying removed from a disk after you picked them for another disk. Switching to a different part now puts them back"),
  ] },
  { v: 13, date: "11/30", items: [
    L("質量ショップの「自動形成の記憶」を買うと、直前のブラックホールで消えた自動形成も元のレベルに戻るようにした（前は次のブラックホールからしか効かなかった）", "Buying \"Auto-form memory\" in the Mass shop now also restores the auto-form level you lost at your last black hole (it used to only apply from the next one)"),
    L("自動形成の記憶を持たずにブラックホールを作って自動形成が消えたときは、そのことをお知らせで知らせるようにした", "If you create a black hole without Auto-form memory and lose auto-form, a message now tells you"),
  ], fixes: [
    L("図鑑の絵が、UFOなどをタップしたときにすぐ閉じてしまうことがあったのを直した", "Fixed the catalog picture sometimes closing right away after tapping a UFO or similar"),
    L("効果音が途中から鳴らなくなることがあったのを直した", "Fixed sound effects sometimes stopping partway through"),
    L("開いてすぐに閉じると、進み具合が消えてしまうことがあったのを直した", "Fixed progress sometimes being lost if you closed the page right after opening it"),
    L("超新星爆発などで画面が光るとき、上の塵の表示とタブのところだけ光っていなかったのを直した", "Fixed the dust display and tabs at the top not flashing during supernovas and such"),
  ] },
  { v: 12, date: "11/29", items: [
    L("効果音を付けた。初めて開いたときに鳴らすかどうか聞くよ。設定タブでON・OFFと音の大きさを変えられる（この端末だけの設定）", "Added sound effects. You're asked whether to turn them on the first time you open the game. Turn them on/off and set the volume in Settings (saved on this device only)"),
    L("天体を観測すると、その天体の絵と説明が真ん中に出るようにした。図鑑でも、記録した天体を押すと見られる", "Observing a celestial body now shows its picture and description in the middle of the screen. You can also tap recorded bodies in the catalog to see them"),
    L("まだ図鑑にない天体が宇宙の絵に出ているときは、物質が先に進んでも、絵だけ少しの間（最大6秒）そのままにするようにした。すぐ次の絵に変わってしまって、観測が間に合わないことがあったため", "If a body not yet in your catalog is showing in the universe picture, the picture now waits a little (up to 6 seconds) even if your matter has moved on, so you have time to observe it"),
  ] },
  { v: 11, date: "11/29", items: [
    L("セーブの書き出しの文字列をうんと短くした（長く遊んでも2,000字くらいまで。「COSMOS3:」から始まる）。前に書き出した文字列も、今まで通り読み込める", "Made the exported save text much shorter (about 2,000 characters even after long play; starts with \"COSMOS3:\"). Older exported text still loads as before"),
    L("書き出しの文字列が途中で欠けたり、1文字違ったりしていたら、読み込む前に知らせるようにした", "If exported save text is cut off or has a wrong character, you're now told before it loads"),
  ], fixes: [
    L("流れ星・UFO・探査機が重ならないようにした。来る場所と向きも毎回ばらばらに", "Shooting stars, UFOs, and probes no longer overlap. Where they come from and which way they go is now random every time"),
    L("パソコンなど大きい画面で、流れ星やUFOなどが速すぎたのを直した", "Fixed shooting stars, UFOs, and such moving too fast on big screens like PCs"),
  ] },
  { v: 10, date: "11/29", items: [
    L("宇宙の絵の天体をタップすると「観測」できるようにした。まだ観測していない天体には照準が出る。観測すると「宇宙の図鑑」に記録されて、1つにつき塵の産出 +1%（設定タブから図鑑が見られる）", "Tap celestial bodies in the universe picture to \"observe\" them. Bodies you haven't observed yet show a target. Observed bodies go into the \"Cosmic catalog\", and each one gives +1% dust production (open the catalog from Settings)"),
    L("ときどき探査機（小惑星探査機・外宇宙探査機・宇宙望遠鏡）やUFOが飛んでくるようになった。タップすると図鑑に記録", "Probes (asteroid probe, deep space probe, space telescope) and UFOs sometimes fly by now. Tap them to record them in the catalog"),
    L("最初の超新星爆発のあと、宇宙の絵の右上に「超新星爆発の名残」が見えるようになった。星屑を集めるほど育って、ブラックホールを作れるようになると脈打つ", "After your first supernova, a \"supernova remnant\" appears at the top right of the universe picture. It grows as you collect stardust, and pulses when you can create a black hole"),
    L("彗星をつかまえると、星屑 ×2 か「流星群」のどちらかが起きるようにした。流星群では25秒のあいだ流れ星がたくさん流れてくる", "Catching a comet now gives either stardust ×2 or a \"meteor shower\". During a meteor shower, lots of shooting stars fly by for 25 seconds"),
    L("まだ開いていない「？？？」のタブを押すと、開き方を教えてくれるようにした", "Tapping a locked \"???\" tab now tells you how to open it"),
  ] },
  { v: 9, date: "11/29", items: [
    L("スマホでも、下にスクロールしたときにタブ（物質・超新星・ブラックホール…）が上に残るようにした。下の方でタブを切り替えると、新しいタブの一番上から表示される", "On phones too, the tabs (Matter, Supernova, Black Hole…) now stay at the top when you scroll down. Switching tabs further down shows the new tab from the top"),
  ] },
  { v: 8, date: "11/29", items: [
    L("言葉を見直した。物質を「買う」→「形成」、物質が下の段を「生む」→「産出」、「買えるだけ買う」→「まとめて形成」、「自動購入」→「自動形成」", "Reworded things: matter is \"formed\" instead of \"bought\", matter \"produces\" the tier below, \"buy max\" is now \"Form all\", and \"auto-buy\" is now \"Auto-form\""),
    L("「超新星を起こす」→「超新星爆発を起こす」、「ブラックホールを起こす」→「ブラックホールを作る」", "\"Trigger a supernova\" is now \"Go supernova\", and \"Trigger a black hole\" is now \"Create a black hole\""),
    L("降着円盤の「周」を「回転」にした（「周回」は超新星から次の超新星までの1回分のことなので、まぎれないように）", "A disk \"lap\" is now a \"turn\" (a \"run\" means the time from one supernova to the next, so this keeps them apart)"),
  ] },
  { v: 7, date: "11/29", items: [
    L("ブラックホールを起こす前に、ブラックホールタブの「次の節目」の？だけが残っていたのを直した", "Fixed a lone \"?\" for \"next milestone\" staying on the Black Hole tab before your first black hole"),
  ] },
  { v: 6, date: "11/29", items: [
    L("法則カードを8種類追加（近い節目・明るい星雲・長い直列・そろう軌道・彗星の宇宙・早い星雲・直列の宇宙・なごりの宇宙）。全部で18種類", "Added 8 law cards (Near Milestones, Bright Nebula, Long Alignment, Synced Orbits, Comet Universe, Early Nebula, Aligned Universe, Lingering Universe). 18 in total"),
    L("ガチャの最初の1回は、レア以上が確定するようにした", "Your first card draw is now guaranteed to be Rare or better"),
    L("「回る円盤」で、流れ星も少し早く来るようにした（ブラックホールの前でも効く）", "\"Spinning Disks\" now also makes shooting stars come a little sooner (works before black holes too)"),
    L("設定タブに「宇宙の記録」を追加。遊んだ時間・回数・初めて届いたとき・一番の記録が見られる。「宇宙の手引き」もボタンから開くようにした", "Added \"Records\" to Settings: time played, counts, when you first reached each stage, and your best records. The \"Cosmic guide\" now opens from a button too"),
  ] },
  { v: 5, date: "11/29", items: [
    L("降着円盤が新しくなった。円盤の1周は「刻」で数える。回っている円盤が全部同時に1周し終わると「直列」が起きて、しばらく円盤の力が3倍になる", "Accretion disks are new. A disk turn is counted in \"ticks\". When every spinning disk finishes a turn at the same time, an \"alignment\" happens and disk power is ×3 for a while"),
    L("「円盤を加速」をなくして、質量ショップで「部品」を買えるようにした。部品は円盤に1つずつ付けられて、回り方や強さが変わる（加速の軸・重り・共鳴の石、ブラックホール5回で上級の部品も）", "Removed \"Speed up disk\" and added \"parts\" to the Mass shop. Each disk can hold one part, which changes how it spins and how strong it is (Swift Axle, Weight, Resonance Stone, plus an advanced part after 5 black holes)"),
    L("ブラックホール周期の節目を追加。周期で集めた星屑が増えると、流れ星が2倍になったり、5つ目の物質「星雲」や彗星が出てきたりする（その周期の間だけ）", "Added black hole cycle milestones. As you collect stardust in a cycle, shooting stars double, and the 5th matter \"Nebula\" and comets appear (for that cycle only)"),
    L("星雲を一度でも出すと、星屑ショップの自動購入がLv5（星雲も自動で買う）まで上げられるようになる", "Once you've had a nebula, auto-buy in the Stardust shop can go up to Lv5 (auto-buys nebulas too)"),
    L("説明を整理。画面には一言だけ置いて、詳しい説明は「？」から。新しい仕組みが初めて出たときは解説カードが1回出る。設定タブの「宇宙の手引き」で全部読める", "Tidied up explanations. The screen shows just a short line, with details behind \"?\". The first time a new feature appears, an explainer card shows once. Read everything in the \"Cosmic guide\" in Settings"),
  ] },
  { v: 4, date: "11/28", items: [
    L("超新星・ブラックホール・ビッグクランチのタブに「最近の〜」の履歴を追加。タップで開くと、かかった時間ともらえた量が見られる（この版から記録を始める）", "Added \"Recent …\" history to the Supernova, Black Hole, and Big Crunch tabs. Open one to see how long it took and how much you got (recorded from this version on)"),
  ] },
  { v: 3, date: "11/28", items: [
    L("はじめての超新星の前に、起こすと何がいいのか（もらえる星屑・買える強化・粘りすぎると損なこと）を超新星タブに出すようにした。1回起こすと消える", "Before your first supernova, the Supernova tab now explains why to trigger one (the stardust you get, what you can buy, and why waiting too long hurts). It disappears after your first one"),
  ] },
  { v: 2, date: "11/28", items: [
    L("セーブの書き出しの文字列を、大文字・小文字が変わっても読み込める形にした（「COSMOS2:」から始まる）。前の「COSMOS1:」の文字列もそのまま読み込める", "Exported save text now loads even if upper/lowercase gets changed (starts with \"COSMOS2:\"). Older \"COSMOS1:\" text still loads"),
  ] },
  { v: 1, date: "11/28", items: [
    L("アップデートのお知らせを出すようにした。遊んでいる途中に新しい版が出たら、画面の下に「更新する」の案内が出る", "Added update notices. If a new version comes out while you're playing, an \"Update\" prompt appears at the bottom of the screen"),
    L("輝き・重力の値段を見直した（レベルが上がるほど高くなる）", "Rebalanced the prices of Glow and Gravity (they now get pricier as the level goes up)"),
    L("ビッグクランチと法則カードを追加。条件は「1回の周回で塵1e50」と「質量を35持っていること」", "Added the Big Crunch and law cards. You need 1e50 dust in a single run and 35 mass in hand"),
    L("ブラックホールに必要な星屑が、回数に応じて増えるようにした（最初は30、そのあと200→400→800）", "The stardust needed for a black hole now grows with each one (30 at first, then 200 → 400 → 800)"),
    L("残光は「前の周回の長さの1/3（最大60秒）」だけ続くようにした", "Afterglow now lasts 1/3 of your previous run (up to 60 seconds)"),
    L("流れ星を追加（タップするといいことがある）。PCなど横に広い画面では2列で表示", "Added shooting stars (tap them for something nice). Shown in two columns on wide screens like PCs"),
  ] },
];

// ===== バランス調整用の定数（ここをいじって遊び心地を変える） =====
// base = 最初の1個の値段、r = 1個買うごとに値段が何倍になるか、prod = 1個が毎秒生む量
const TIERS = [
  { name: L("岩", "Rock"),   makes: L("塵", "dust"),   base: 10,   r: 1.15, prod: 1 },
  { name: L("惑星", "Planet"), makes: L("岩", "rocks"),   base: 200,  r: 1.20, prod: 0.4 },
  { name: L("恒星", "Star"), makes: L("惑星", "planets"), base: 5000, r: 1.25, prod: 0.2 },
  { name: L("銀河", "Galaxy"), makes: L("恒星", "stars"), base: 2e5,  r: 1.30, prod: 0.1 },
  // 5つ目は、ブラックホール周期の節目（条件の1/16）で、その周期の間だけ出てくる
  { name: L("星雲", "Nebula"), makes: L("銀河", "galaxies"), base: 2e6,  r: 1.35, prod: 0.05 },
];
// ===== ブラックホール周期の節目 =====
const COMET_CHANCE = 0.2; // 節目のあと、流れ星が彗星になる確率
const COMET_NOVAS = 5;    // 彗星の効果（星屑 ×2）が続く超新星の回数
const SHOWER_TIME = 25;   // 流星群が続く秒数（彗星のもう1つの効果）
const SHOWER_REWARD = 15; // 流星群の流れ星を1つつかまえるごとに、塵の産出の何秒分がもらえるか
// その周期で集めた星屑が、ブラックホールの条件の何割かを超えると、周期の間だけ何かが出てくる
// 星屑は周期の後半に一気に増えるので、割合は 1/64・1/16・1/4 と離しておく（時間で見るとだいたい等間隔になる）
const CYCLE_MS = [
  { id: "stars2", frac: 1 / 64, name: L("流れ星が2倍", "Double shooting stars"), desc: L("流れ星が2倍の頻度で来る", "Shooting stars come twice as often") },
  { id: "nebula", frac: 1 / 16, name: L("星雲", "Nebula"), desc: L("5つ目の物質「星雲」が形成できるようになる（銀河を産出する）", "You can form a 5th matter, \"Nebula\" (produces galaxies)") },
  { id: "comet",  frac: 1 / 4,  name: L("彗星", "Comets"), desc: L("ときどき流れ星の代わりに彗星が来る。つかまえると、星屑 ×2 か流星群のどちらかが起きる", "Sometimes a comet comes instead of a shooting star. Catch it for either stardust ×2 or a meteor shower") },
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
const SILENT_AUTO_SEC = 10;  // 静かな宇宙のとき、自動形成が動く間隔（ふつうは0.5秒）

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
  return g + mvMassAdd(); // 重さの泡（マルチバース）
};
const massNextAt = g => massBase() * Math.pow(2, g + 1 - lawMassBonus()); // 質量が g+1 になる星屑の量
// 円盤の周期は「刻（こく）」で数える。1刻の長さは法則カードで短くなる
const KOKU_SEC = 8;                                   // 1刻の秒数（法則カードなし）。8秒で本編と同じくらいの長さになる（ロボットの計算で1回目のビッグクランチまで約12時間）
const ALIGN_KOKU = 6;                                 // 直列が続く刻数
const RINGS = [
  { name: L("内側の円盤", "Inner disk"), koku: 2,  per: 0.1,  target: L("塵の産出", "dust production") },
  { name: L("中間の円盤", "Middle disk"), koku: 6,  per: 0.04, target: L("惑星・恒星・銀河の産出", "planet, star & galaxy production") },
  { name: L("外側の円盤", "Outer disk"), koku: 24, per: 0.07, target: L("超新星で手に入る星屑", "stardust from supernovas") },
];
// 円盤に付ける部品（各円盤に1つ。同じ部品は1つしか持てない）
// 基本の3つは周期を「半分」か「2倍」にするだけなので、直列は崩れない。
// はみ出し歯車だけは周期を1刻ずらすので、付ける場所によって直列が崩れる（上級の部品・パズル担当）
// 強化は強くなるだけで、周期は変わらない（ビッグクランチまでのつなぎ）
const ODD_UNLOCK_BH = 5; // はみ出し歯車が出てくるブラックホールの回数
// short：画面に出す一言／eff：レベルごとの数字（詳しい説明は手引きの「部品」）
const PARTS = [
  { id: "p_fast",   name: L("加速の軸", "Swift Axle"),     costs: [3, 5, 7],
    short: L("速く回る。直列が起きやすくなる", "Spins faster. Alignments happen more often"),
    eff: lv => L(`1回転の効果 ×${(0.4 + 0.1 * lv).toFixed(1)}`, `Effect per turn ×${(0.4 + 0.1 * lv).toFixed(1)}`) },
  { id: "p_weight", name: L("重り", "Weight"),         costs: [4, 6, 8], needs: "ring1",
    short: L("ゆっくり回って、大きく育つ", "Spins slowly and grows big"),
    eff: lv => L(`1回転の効果 ×${2 + lv}`, `Effect per turn ×${2 + lv}`) },
  { id: "p_reso",   name: L("共鳴の石", "Resonance Stone"),     costs: [5, 7, 9], needs: "ring2",
    short: L("円盤を止めて、直列のときに力を解き放つ", "Stops the disk, then unleashes its power during alignments"),
    eff: lv => L(`直列のとき ×${3 + 2 * lv}`, `×${3 + 2 * lv} during alignments`) },
  { id: "p_odd",    name: L("はみ出し歯車", "Odd Gear"), costs: [5, 7, 9], unlock: () => S.blackholes >= ODD_UNLOCK_BH, advanced: true,
    short: L("回転数がたくさんたまる。付ける場所で直列がずれる", "Builds up lots of turns. Can throw alignments off depending on where it goes"),
    eff: lv => L(`回転数 ×${1 + lv}`, `Turns ×${1 + lv}`) },
];
const partById = id => PARTS.find(p => p.id === id);
const partName = id => `${partById(id).name}${mlvl(id) > 1 ? " Lv" + mlvl(id) : ""}`;
// 質量ショップ（cost(lv)、max、needs = 先に必要な強化）
const MUPGRADES = [
  { id: "ring1",    name: L("中間の円盤", "Middle disk"), desc: L(`2つ目の円盤ができる。${RINGS[1].koku}刻で1回転し、1回転ごとに${RINGS[1].target}が +${RINGS[1].per}倍`, `Adds a 2nd disk. It turns once every ${RINGS[1].koku} ticks, and each turn gives +${RINGS[1].per}× ${RINGS[1].target}`), max: 1,
    cost: () => 2,                   effect: lv => lv ? L("あり", "Yes") : L("なし", "No") },
  { id: "ring2",    name: L("外側の円盤", "Outer disk"), desc: L(`3つ目の円盤ができる。${RINGS[2].koku}刻で1回転し、1回転ごとに${RINGS[2].target}が +${RINGS[2].per}倍`, `Adds a 3rd disk. It turns once every ${RINGS[2].koku} ticks, and each turn gives +${RINGS[2].per}× ${RINGS[2].target}`), max: 1, needs: "ring1",
    cost: () => 4,                   effect: lv => lv ? L("あり", "Yes") : L("なし", "No") },
  ...PARTS.map(p => ({ id: p.id, name: L(`部品：${p.name}`, `Part: ${p.name}`), desc: `${p.advanced ? L("上級の部品。", "Advanced part. ") : ""}${p.short}<button class="help-q" data-help="parts" aria-label="${L("部品の説明", "About parts")}">${L("？", "?")}</button>`,
    max: 3, part: true, needs: p.needs, unlock: p.unlock,
    cost: lv => p.costs[lv], effect: lv => lv ? p.eff(lv) : L("なし", "None") })),
  { id: "autoNova", name: L("自動超新星", "Auto-supernova"), desc: L("恒星が決めた段階に届いたら、自動で超新星爆発を起こす", "Automatically goes supernova when your stars reach the stage you set"), max: 1,
    cost: () => 2,                   effect: lv => lv ? L("あり", "Yes") : L("なし", "No") },
  { id: "keepAuto", name: L("自動形成の記憶", "Auto-form memory"), desc: L("ブラックホールを作っても、星屑ショップの自動形成が残る", "Keeps Auto-form from the Stardust shop when you create a black hole"), max: 1,
    cost: () => 2,                   effect: lv => lv ? L("残る", "Kept") : L("残らない", "Not kept") },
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
const ALIGN_BASE = () => (law("sync") ? 4 + law("sync") : law("f_lens") ? 4 + law("f_lens") : 3) + darkAlign() + grandAlign(); // 直列のときの倍率（そろう軌道・直列を強める・大直列で上がる）
// 大直列：直列が始まってから1刻たつごとに倍率が上がる
const grandAlign = () => law("f_grand") && S.alignLeft > 0 ? Math.max(0, Math.floor(S.koku - (S.alignStart || 0) + 1e-9)) * (0.5 + 0.25 * law("f_grand")) : 0;
const RESO_MULT = () => ALIGN_BASE() + 2 * Math.max(1, mlvl("p_reso"));
const alignMultWith = (i, eq) => eq[i] === "p_reso" ? RESO_MULT() : ALIGN_BASE();
const alignMult = () => ALIGN_BASE();
const alignLen = () => ALIGN_KOKU + law("longal") + law("f_trail");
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
      S.alignStart = k;
      S.alignCount = (S.alignCount || 0) + 1;
      countStat("aligns");
      if (live) { alignFlashAt = performance.now(); showAlignBanner(); sfx("align"); }
    }
  }
}

// ===== ビッグクランチと法則カード =====
const CRUNCH_REQ = 1e50;         // 1回の周回で塵がこれだけ貯まったらビッグクランチを起こせる
const CRUNCH_MASS = 35;          // さらに、質量をこれだけ持っていること（使わずに貯めておく必要がある）
const crunchMassOk = () => S.mass >= crunchMass(); // 平坦性問題で減る（インフレーション）
const crunchReady = () => seedGainFor(S.runPeak) > 0 && crunchMassOk();
// もらえる宇宙の種：1e50で3つ、そこから塵が100億倍（e+10）になるごとに+1
const seedGainFor = peak => peak >= CRUNCH_REQ ? 3 + Math.floor((Math.log10(peak) - 50) / 10) : 0;

// ===== インフレーション（暗黒側の3つ目のタブ・p34〜。数字は全部仮で、遊んでから決める） =====
// 合成を INFL_FUSES 個済ませるとタブが開く。1回の周回で塵が INFL_DUST（p40 から 1e250）に届いていて、暗黒物質を払うと起こせる。
// インフラトン（数え方は e-fold）が手に入り、インフレーション理論が解いた3つの問題（地平線・平坦性・モノポール）の強化を買える。
// 1e300 の壁はそのまま。3つとも解くと「宇宙の限界を壊す」（break_infinity。まだ作っていない）。
// ※大きくなる数字にかかる効果は mult()・rOf() を通す（あとで break_infinity にするとき、直す場所をばらけさせないため）
const INFL_FUSES = 6;        // 合成をこれだけ済ませるとタブが開く（全レシピの半分くらい。p37 でレシピが8→14になったので 4 → 6）
const INFL_DUST = 1e250;     // 1回の周回で塵がここに届いていること。p40 で 1e300（宇宙の限界）→ 1e250（上限ぴったりだと「届く/届かない」の2択になり、合成の引きしだいで 1e260〜1e280 で何百時間も足踏みした。Yaira OK）
const INFL_DM = 1.2e11;      // p45 で 6e11 → 1.2e11（もらえる量 約1.5倍。Yaira「もうちょっと短くていい」）。p42 で 1e13 → 6e11（もらえる量が約2倍。1回 +1.3 くらいで全部解くまで30〜45回は多すぎた。Yaira OK）。p39 で 1e10 → 1e13（ロボットで1回 +10〜14 e-fold・5回で全部解けてしまった）。p38：インフレーションで持っている暗黒物質を全部インフラトンに変える。これだけあると 1 e-fold（仮）
const INFL_COSTS = [2, 3, 4, 5, 6]; // 各系統の1〜5段目の値段（e-fold）。3系統全部で60＝史実の60 e-fold（p37 で一度 [3,5,8,12,17] にしたが、p38 で「インフラトンを稼ぐのが大変」な形にしたので戻した）
const INFL_START_DUST = 50;  // 地平線4段目：ブラックホール・ビッグクランチのあと、星屑をこれだけ持って始まる
const INFL_LINES = [
  { id: "hor", name: L("地平線問題", "Horizon Problem"), sub: L("始まりと産出", "Head start and production"),
    steps: [
      L("再加熱 I：岩100個を持って始まる（超新星・ブラックホール・ビッグクランチのあと）", "Reheating I: start with 100 rocks (after supernovas, black holes and Big Crunches)"),
      L("物質5段の産出 ×3", "All 5 matter tiers produce ×3"),
      L("再加熱 II：惑星10個・恒星3個も持って始まる", "Reheating II: also start with 10 planets and 3 stars"),
      L(`ブラックホール・ビッグクランチのあと、星屑${INFL_START_DUST}を持って始まる`, `Start with ${INFL_START_DUST} stardust after black holes and Big Crunches`),
      L("地平線問題を解いた：塵の産出 ×10", "Horizon Problem solved: dust production ×10"),
    ] },
  { id: "flat", name: L("平坦性問題", "Flatness Problem"), sub: L("値段と条件", "Prices and requirements"),
    steps: [
      L("物質の値上がり幅 −5%", "Matter price growth −5%"),
      L("ビッグクランチに要る質量 35 → 30", "Mass needed for a Big Crunch 35 → 30"),
      L("星屑ショップの値段 −20%", "Stardust shop prices −20%"),
      L("ビッグクランチに要る質量 30 → 25", "Mass needed for a Big Crunch 30 → 25"),
      L("平坦性問題を解いた：質量 25 → 20、物質の値上がり幅 さらに −10%", "Flatness Problem solved: mass 25 → 20, matter price growth another −10%"),
    ] },
  { id: "mono", name: L("モノポール問題", "Monopole Problem"), sub: L("暗黒と次のインフレーション", "Darkness and the next inflation"),
    steps: [
      L("インフレーションでもらえるインフラトン ×1.25", "Inflaton from each inflation ×1.25"),
      L("暗黒物質の産出 ×2", "Dark matter production ×2"),
      L("超新星爆発のあと、暗黒の構造が半分残る", "Half of your dark structures survive a supernova"),
      L("相性 +4%（構造1つごと）", "Affinity +4% (per structure)"),
      L("モノポール問題を解いた：もらえるインフラトン さらに ×1.5", "Monopole Problem solved: inflaton from each inflation another ×1.5"),
    ] },
];
const freshIup = () => ({ hor: 0, flat: 0, mono: 0 });
function ilv(id) { return (S.iup && S.iup[id]) || 0; }
function inflOpen() { return (S.fused || []).length >= INFL_FUSES || (S.inflations || 0) > 0; }
// p38（Yaira の A 案）：インフレーションを起こすと、持っている暗黒物質を全部払って、量に応じたインフラトンをもらう。
// もらえる量 ＝ (暗黒物質 ÷ INFL_DM)^INFL_P × 倍率。1以上にならないと起こせない。
// p40：小数のまま持つ（+1.37 など）。p39 は切り捨てで、後半ずっと +1 に張りついていた（Yaira「ありだね」）
// 0.25乗なので、暗黒物質が10倍で ×1.78、16倍で ×2。条件に届いたあと待てば少し増えるが、待つほど割に合わなくなる
// （同じ速さで貯まるなら、周回にかかった時間の1/3くらい待つのが一番効率がいい）。暗黒物質を強化に使うか、インフラトンに回すかの判断にもなる
const INFL_P = 0.25;          // （仮）
const INFL_FUSE_BONUS = 0.1;  // 合成1つごとに倍率 +10%（タブが開く数を超えた分。合成を集めるほど稼ぎやすい）
function inflGainMult() { return (1 + INFL_FUSE_BONUS * Math.max(0, (S.fused || []).length - INFL_FUSES)) * (ilv("mono") >= 1 ? 1.25 : 1) * (ilv("mono") >= 5 ? 1.5 : 1); }
const inflGainRaw = dm => Math.pow(Math.max(0, dm) / INFL_DM, INFL_P) * inflGainMult();
function inflGainFor(dm) { return Math.floor(inflGainRaw(dm) * 100 + 1e-6) / 100; } // p40：小数第2位まで（切り捨て）
function inflGain() { return inflGainFor(S.dmMade); } // p45：持っている量ではなく、このインフレーションの間に生まれた暗黒物質の合計で決める（強化に使っても減らない）
// g e-fold もらうのに要る暗黒物質
const inflDmFor = g => INFL_DM * Math.pow(g / inflGainMult(), 1 / INFL_P);
// p34-9：一度届けば、超新星で周回が変わっても条件は残る（S.inflDust。インフレーションで0に戻る）。暗黒の収穫で超新星を起こしても、1e300 をやり直さなくていいように
function inflDustOk() { return !!S.inflDust || S.runPeak >= INFL_DUST; }
function inflReady() { return inflOpen() && inflDustOk() && inflGain() >= 1; }
// インフラトンの表示（小数第2位まで・切り捨て。表示より多く持っていることはあっても、少ないことはない）
const efFmt = x => x < 1000 ? (Math.floor((x || 0) * 100 + 1e-6) / 100).toFixed(2) : fmt(x);
const inflCan = c => S.infl + 1e-6 >= c;
function inflSolvedAll() { return INFL_LINES.every(l => ilv(l.id) >= INFL_COSTS.length); }
// 効果（mult・rOf・質量の条件・星屑ショップ・暗黒物質に掛かる）
function inflProd(i) { return (ilv("hor") >= 2 ? 3 : 1) * (i === 0 && ilv("hor") >= 5 ? 10 : 1); }
function inflGrowth() { return (ilv("flat") >= 1 ? 0.95 : 1) * (ilv("flat") >= 5 ? 0.9 : 1); }
function crunchMass() { const f = ilv("flat"); return f >= 5 ? 20 : f >= 4 ? 25 : f >= 2 ? 30 : CRUNCH_MASS; }
function inflShopCut() { return ilv("flat") >= 3 ? 0.8 : 1; }
function inflDmMult() { return ilv("mono") >= 2 ? 2 : 1; }
function inflSyn() { return ilv("mono") >= 4 ? 0.04 : 0; }
// p38 で「代金」はなくなった（INFL_DM_GROW は消した）
// 宇宙の網（p36。最初の仮の名前は「暗黒の記録」。中の名前 dkRec・rec◯ はそのまま）：インフレーションのタブが開いたあと、超新星を起こすと、その周回で構造がどこまで育ったか
// （dmBase＝構造だけで出せる暗黒物質/秒。倍率の前）を記録する。このインフレーションの間の一番いい記録で、暗黒物質の倍率が決まる。
// 記録を超えたときだけ上がるので、連打しても意味がない。インフレーションで0に戻る（ブラックホールで星屑ショップが消えるのと同じ）。
// p34-9 の「暗黒の収穫」（構造が5分ぶんの暗黒物質になる）は、まとめて作る→超新星の連打が正解になってしまうのでやめた（Yaira「なくしていい」）
const REC_P = 0.5;             // 倍率 ＝ (記録÷REC_REF)^REC_P（仮）。p36 は 0.2 で、記録2倍でも ×1.15 しか上がらず「強くなった感じがしない」（Yaira）→ p36-1 で 0.5（記録2倍で ×1.41、4倍で ×2）
const REC_REF = 1;             // 記録がこれを超えると倍率がつきはじめる（全体が強くなりすぎないように）
const recOn = () => inflOpen() && darkOpen();
const recMultFor = r => Math.max(1, Math.pow(Math.max(r || 0, 0) / REC_REF, REC_P));
const recMult = () => recMultFor(S.dkRec);
const recNow = () => recOn() ? dmBase() : 0; // 今超新星を起こしたら記録される値
// 超新星タブの見込み：記録を超えていれば「×a → ×b」、まだなら「記録まであと ×c」
const recPreview = () => {
  if (!recOn()) return "";
  const r = recNow(), old = recMult();
  if (r > (S.dkRec || 0) && recMultFor(r) > old) return L(`・暗黒物質 ×${recFmt(old)} → ×${recFmt(recMultFor(r))}（宇宙の網が広がる）`, ` · Dark matter ×${recFmt(old)} → ×${recFmt(recMultFor(r))} (Cosmic Web grows)`);
  if (S.dkRec > 0 && r <= 0) return L(`・宇宙の網 ×${recFmt(old)}（構造を作ると広げられる）`, ` · Cosmic Web ×${recFmt(old)} (build structures to grow it)`);
  return S.dkRec > 0 ? L(`・宇宙の網を広げるには 構造 あと ×${recFmt(S.dkRec / Math.max(r, 1e-9))}`, ` · Structures ×${recFmt(S.dkRec / Math.max(r, 1e-9))} short of growing the Cosmic Web`) : "";
};
const recFmt = m => m < 10 ? m.toFixed(2) : m < 1000 ? m.toFixed(1) : fmt(m);
function inflDmCost() { return inflDmFor(1); } // 起こすのに要る暗黒物質（1 e-fold ぶん）
function inflKeepDark() { return ilv("mono") >= 3 ? 0.5 : 0; } // モノポール3段目：超新星のあと構造が半分残る
// 再加熱：物質を持って始まる（買った数は0のままなので、値段は安いまま）
function reheat() {
  const h = ilv("hor");
  if (!h) return;
  S.amt[0] = Math.max(S.amt[0], 100);
  if (h >= 3) { S.amt[1] = Math.max(S.amt[1], 10); S.amt[2] = Math.max(S.amt[2], 3); }
}
function inflStartStardust() {
  if (ilv("hor") >= 4) { S.stardust = Math.max(S.stardust, INFL_START_DUST); }
}
// ===== マルチバース（p47・p48 でわかりやすく作り直し・dark4。数字は全部仮） =====
// 企画メモ（Docs）：https://claude.ai/artifact/4VqwLrcuKLigs9Z7LsQCh6
// 流れはひとつ：泡に暗黒物質を注ぐ → 泡の★が上がる → この宇宙が便利になる。
// p50：泡の効果は「注いでいる間」だけ効く（Yaira 案。前は生きている間ずっと）。効くのは注いでいる泡1つだけで、切り替えてから1分かけて満ちる（直前の切り替えでは効かない）。
// インフレーションの3つの問題を全部解くと、インフレーションタブの一番下の「マルチバースを開く」で開く。開いた直後に泡が1つ。
// 泡は、インフレーションでもらった e-fold 1 につき1個生まれる（小数は確率）。泡と暗黒エネルギーはどのリセットでも消えない。留守中も育つ。
// 泡は生まれたときから効果の種類が決まっている（★1から効く）。注いだ量で★2・★3に上がる。
// Λ：マイナスの泡は短命で、つぶれるときに暗黒エネルギーをまとめて届ける。プラスの泡は長命で、定期的に届ける。
// 蛇口：毎秒生まれる暗黒物質のうち、決めた割合が選んだ泡1つに流れる。インフラトンは分ける前の合計（dmMade）で数えるので響かない。
// p48 で「見えない定数（重力・対称性）」はなくした（Yaira「わかりにくい」）。古いセーブの rg・rs・bg・bs は使わない。
const MV_SLOTS = 3, MV_SLOTS_MAX = 8;
const MV_STAR_FED = [0, 0, 5e10, 1e12]; // ★2・★3 に要る、注いだ暗黒物質の合計
const MV_DE_MIN = [0, 1, 2, 4];         // 泡1つの暗黒エネルギー 毎分（★1〜3）
const MV_NEG_MULT = 2.5;      // Λ がマイナスの泡は多く貯めるが、つぶれるまで届かない
const MV_PERIOD = 600;        // Λ がプラスの泡が届ける間隔（秒）
const MV_FRAC_MAX = 0.9, MV_FRAC_START = 0.5; // 蛇口の割合（上限・最初）
// 泡の種類（p50）。kd の番号は p47〜p49 のセーブと同じ並び（0 はもと auto、1 はもと carry、2 はもと fast）
const MV_KINDS = ["build", "dust", "nova", "mass"];
const MV_RAMP = 60;                      // 注ぐ先を切り替えてから効果が満ちるまでの秒数
const MV_BUILD_SEC = [0, 60, 20, 5];     // 構造の泡：注いでいる間、暗黒の構造を何秒ごとに自動でまとめて作る（満ちてから）
const MV_DUST = [1, 2, 4, 10];           // 塵の泡：塵の産出 ×
const MV_NOVA = [1, 1.2, 1.35, 1.5];     // 超新星の泡：超新星の星屑 ×
const MV_MASS = [0, 1, 2, 3];            // 重さの泡：ブラックホールの質量 ＋（満ちているとき）
const MV_FAST = [0, 1, 2, 3];            // 重さの泡を割る：次のインフレーションのあと、ブラックホールこの回数ぶん先から始まる
const MV_FAST_MASS = 5;                  // 飛ばしたブラックホール1回ぶんの質量
const MV_PEND_MAX = 5;
const MV_NAT_SEC = 1200;                 // p51：枠に空きがあると、この秒数ごとに泡が自然に生まれる（永久インフレーション）。枠がいっぱいの間は止まる
const freshMv = () => ({ open: 0, bubbles: [], pend: [], slots: MV_SLOTS, sel: 0, frac: MV_FRAC_START, de: 0, deTotal: 0, born: 0, nextId: 1, autoT: 0, pops: 0, flow: 0, flowId: 0, fastNext: 0, natT: 0 });
const mvOpen = () => !!(S.mv && S.mv.open);
const deFmt = x => x < 1e6 ? String(Math.floor(x + 1e-9)) : fmt(x, true); // 暗黒エネルギーは整数で
const mvEtaFmt = t => t > 99 * 3600 ? L("とても長い", "a very long time") : fmtDur(t); // 次の★まで（長すぎるときは丸める）
function mvNewBubble() {
  let lam = Math.round((Math.random() * 2 - 1) * 100) / 100;
  if (Math.abs(lam) < 0.05) lam = lam < 0 ? -0.05 : 0.05;
  const life = lam < 0 ? 1800 + 3600 * (1 + lam) : 4 * 3600 + 20 * 3600 * lam; // マイナス 30〜90分（深いほど短い）／プラス 4〜24時間
  return { id: S.mv.nextId++, lam, age: 0, life: Math.round(life), fed: 0, acc: 0, kd: Math.floor(Math.random() * MV_KINDS.length), star: 1, ext: 0, nx: MV_PERIOD };
}
const mvStar = b => (b.fed || 0) >= MV_STAR_FED[3] ? 3 : (b.fed || 0) >= MV_STAR_FED[2] ? 2 : 1;
const mvKind = b => MV_KINDS[b.kd] || MV_KINDS[0];
const mvRate = b => MV_DE_MIN[mvStar(b)] / 60 * (b.lam < 0 ? MV_NEG_MULT : 1); // 毎秒
const mvSel = () => mvOpen() ? S.mv.bubbles.find(b => b.id === S.mv.sel) : undefined;
const mvFrac = () => Math.min(MV_FRAC_MAX, Math.max(0, +S.mv.frac || 0));
const mvPourRate = () => mvSel() ? dmRate() * mvFrac() : 0;
// 次の★まで：[今の★の下限, 次の★に要る量]（★3 なら null）
const mvNextStar = b => { const s = mvStar(b); return s >= 3 ? null : [MV_STAR_FED[s], MV_STAR_FED[s + 1]]; };
// 注いでいる泡の効果（注いでいなければ null）。f は満ち具合 0〜1
function mvActive() {
  const b = mvSel();
  if (!b || mvFrac() <= 0) return null;
  return { b, k: mvKind(b), t: mvStar(b), f: S.mv.flowId === b.id ? Math.min(1, S.mv.flow || 0) : 0 };
}
// 倍率の効果（塵・超新星）：満ち具合に合わせて 1 から上がる
function mvMult(kind) {
  const a = mvActive();
  if (!a || a.k !== kind) return 1;
  const M = kind === "dust" ? MV_DUST : MV_NOVA;
  return 1 + (M[a.t] - 1) * a.f;
}
const mvProd = i => i === 0 ? mvMult("dust") : 1;
function mvMassAdd() { const a = mvActive(); return a && a.k === "mass" && a.f >= 1 ? MV_MASS[a.t] : 0; }
const MV_KIND_NAME = { build: L("構造の泡", "Structure bubble"), dust: L("塵の泡", "Dust bubble"), nova: L("超新星の泡", "Supernova bubble"), mass: L("重さの泡", "Mass bubble") };
const MV_KIND_ICON = { build: "⚙", dust: "✦", nova: "✸", mass: "●" };
function mvKindText(kind, t) {
  if (kind === "build") return L(`暗黒の構造を${MV_BUILD_SEC[t]}秒ごとに自動でまとめて作る`, `Builds dark structures for you every ${MV_BUILD_SEC[t]}s`);
  if (kind === "dust") return L(`塵の産出 ×${MV_DUST[t]}`, `Dust production ×${MV_DUST[t]}`);
  if (kind === "nova") return L(`超新星でもらえる星屑 ×${MV_NOVA[t]}`, `Supernova stardust ×${MV_NOVA[t]}`);
  return L(`ブラックホールの質量 +${MV_MASS[t]}`, `Black hole mass +${MV_MASS[t]}`);
}
const mvStars = t => "★".repeat(t) + "☆".repeat(3 - t);
// 生まれた暗黒物質のうち、蛇口のぶんを選んだ泡に注ぐ。注いだ量を返す（tick から）
function mvPour(made) {
  const b = mvSel();
  if (!b || !(made > 0)) return 0;
  const p = made * mvFrac();
  b.fed += p;
  return p;
}
let mvAway = null; // 留守中の計算のあいだ、届いた量とつぶれた数をまとめる
let mvBumpT = -1e9; // 暗黒エネルギーが届いた時刻（数字を光らせる）
function mvGive(x) {
  if (!(x > 0)) return;
  S.mv.de += x; S.mv.deTotal += x;
  if (mvAway) mvAway.de += x; else mvBumpT = performance.now();
}
// 生きている泡のうち、寿命が一番残っている泡に蛇口を移す（注いでいた泡が消えたとき）
function mvAutoSel() {
  let best = null;
  S.mv.bubbles.forEach(b => { if (!best || b.life - b.age > best.life - best.age) best = b; });
  S.mv.sel = best ? best.id : 0;
}
function mvAdd(b) {
  if (S.mv.bubbles.length < S.mv.slots) { S.mv.bubbles.push(b); if (!mvSel()) S.mv.sel = b.id; return true; }
  S.mv.pend.push(b);
  if (S.mv.pend.length > MV_PEND_MAX) S.mv.pend.shift();
  return false;
}
// 枠が空いたら、待っている泡を入れる
function mvFillFromPend() {
  while (S.mv.pend.length && S.mv.bubbles.length < S.mv.slots) mvAdd(S.mv.pend.shift());
}
function mvTick(dt) {
  if (!mvOpen()) return;
  const mv = S.mv, gone = [];
  mv.bubbles.forEach(b => {
    const live = Math.max(0, Math.min(dt, b.life - b.age));
    b.acc += mvRate(b) * live;
    b.age += dt;
    const st = mvStar(b);
    if (st > (b.star || 1)) {
      b.star = st;
      if (mvAway) mvAway.up++;
      else toast(L(`泡 #${b.id} が ${mvStars(st)} になった！ ${MV_KIND_NAME[mvKind(b)]}：${mvKindText(mvKind(b), st)}`, `Bubble #${b.id} reached ${mvStars(st)}! ${MV_KIND_NAME[mvKind(b)]}: ${mvKindText(mvKind(b), st)}`));
    }
    if (b.age >= b.life) { mvGive(b.acc); b.acc = 0; gone.push(b); return; }
    if (b.lam > 0 && b.age >= b.nx) { mvGive(b.acc); b.acc = 0; while (b.nx <= b.age) b.nx += MV_PERIOD; }
  });
  if (gone.length) {
    mv.bubbles = mv.bubbles.filter(b => !gone.includes(b));
    if (mvAway) mvAway.gone += gone.length;
    else gone.forEach(b => toast(b.lam < 0
      ? L(`泡 #${b.id} がつぶれて、暗黒エネルギーがまとめて届いた（枠が1つ空いた）`, `Bubble #${b.id} collapsed and sent all its dark energy at once (a slot opened up)`)
      : L(`泡 #${b.id} が寿命を終えて消えた（枠が1つ空いた）`, `Bubble #${b.id} reached the end of its life (a slot opened up)`)));
    if (!mvSel()) mvAutoSel();
    mvFillFromPend();
  }
  // p51：自然に生まれる泡（永久インフレーション）。枠に空きがある間だけ時計が進む
  if (!mvFull()) {
    mv.natT = (mv.natT || 0) + dt;
    while (mv.natT >= MV_NAT_SEC && !mvFull()) {
      mv.natT -= MV_NAT_SEC;
      const nb = mvNewBubble();
      mvAdd(nb);
      if (mvAway) mvAway.born++;
      else toast(L(`泡 #${nb.id} が自然に生まれた（${MV_KIND_NAME[mvKind(nb)]}・${mvLifeTag(nb)}）`, `Bubble #${nb.id} was born on its own (${MV_KIND_NAME[mvKind(nb)]}, ${mvLifeTag(nb)})`));
    }
    if (mvFull()) mv.natT = Math.min(mv.natT, MV_NAT_SEC);
  }
  // 満ち具合：注ぐ先を切り替えると0から、1分かけて1に
  const sb = mvSel();
  if (sb && mvFrac() > 0) {
    if (mv.flowId !== sb.id) { mv.flowId = sb.id; mv.flow = 0; }
    mv.flow = Math.min(1, (mv.flow || 0) + dt / MV_RAMP);
  } else { mv.flow = 0; mv.flowId = 0; }
  // 構造の泡（満ちてから）
  const a = mvActive();
  if (a && a.k === "build" && a.f >= 1 && darkOpen()) {
    mv.autoT += dt;
    if (mv.autoT >= MV_BUILD_SEC[a.t]) { mv.autoT = 0; buildDarkAll(true); }
  } else mv.autoT = 0;
}
// インフレーションの直前に呼ぶ：持ち越し・始まりが速いの中身を覚えておく
function mvBeforeInfl() {
  const fast = mvOpen() ? MV_FAST[S.mv.fastNext || 0] : 0;
  if (mvOpen()) S.mv.fastNext = 0;
  return { fast };
}
// インフレーションのあと（宇宙をリセットしたあと）：効果をかけて、e-fold ぶんの泡を生む。お知らせの文を返す
function mvAfterInfl(pre, g) {
  if (!mvOpen()) return "";
  const lines = [];
  if (pre.fast > 0) {
    S.blackholes += pre.fast; S.bhSeen = true;
    S.mass += pre.fast * MV_FAST_MASS; S.massTotal += pre.fast * MV_FAST_MASS;
    lines.push(L(`ブラックホール${pre.fast}回ぶん先から始まった`, `Started ${pre.fast} black ${pre.fast === 1 ? "hole" : "holes"} ahead`));
  }
  S.mv.pend = []; // 前のインフレーションで待っていた泡は消える
  S.mv.born = 0;  // p51：「泡を生む」の値段はインフレーションで元に戻る
  const n = Math.floor(g) + (Math.random() < g - Math.floor(g) ? 1 : 0);
  let waiting = 0;
  for (let i = 0; i < n; i++) if (!mvAdd(mvNewBubble())) waiting++;
  if (n > 0) lines.push(L(`泡宇宙が${n}つ生まれた`, `${n} bubble ${n === 1 ? "universe was" : "universes were"} born`) + (waiting ? L(`（枠がいっぱいで${waiting}つ待っている）`, ` (${waiting} waiting for a slot)`) : ""));
  return lines.join(L("・", " · "));
}
function mvOpenNow() {
  if (mvOpen() || !inflSolvedAll()) return;
  S.mv.open = 1;
  mvAdd(mvNewBubble());
  sfx("pull", "e");
  toast(L("マルチバースが開いた！ 最初の泡宇宙が生まれた", "The Multiverse is open! Your first bubble universe was born"));
  flash(true);
  save();
}
const mvSlotCost = () => 30 * Math.pow(3, S.mv.slots - MV_SLOTS);
const mvSpawnCost = () => 20 * Math.pow(2, S.mv.born || 0);
const mvExtCost = b => 10 * Math.pow(2, b.ext || 0);
const mvExtSec = b => b.lam < 0 ? 1800 : 4 * 3600;
const mvFull = () => S.mv.bubbles.length >= S.mv.slots;
function mvBuySlot() {
  const c = mvSlotCost();
  if (S.mv.slots >= MV_SLOTS_MAX || S.mv.de < c) return;
  S.mv.de -= c; S.mv.slots++;
  mvFillFromPend();
  sfx("shop"); save();
}
function mvBuySpawn() {
  const c = mvSpawnCost();
  if (S.mv.de < c || mvFull()) return;
  S.mv.de -= c; S.mv.born = (S.mv.born || 0) + 1;
  const b = mvNewBubble();
  mvAdd(b);
  sfx("shop");
  toast(L(`泡 #${b.id} が生まれた（${MV_KIND_NAME[mvKind(b)]}）`, `Bubble #${b.id} was born (${MV_KIND_NAME[mvKind(b)]})`));
  save();
}
function mvBuyExt(id) {
  const b = S.mv.bubbles.find(x => x.id === id);
  if (!b) return;
  const c = mvExtCost(b);
  if (S.mv.de < c) return;
  S.mv.de -= c; b.ext = (b.ext || 0) + 1; b.life += mvExtSec(b);
  sfx("shop"); save();
}
// 割る（p49）：泡が消える代わりに、その場で大きい効果が1回だけ出る。たまっている暗黒エネルギーも全部届く。
// 生かしておけばずっと効く「便利」と、今すぐの一発のどちらを取るか。短命の泡は寿命が来る前に割るのが得。
const MV_POP_DK = [0, 0.1, 0.25, 0.5];   // 構造の泡：解放してある構造がそれぞれ今の数のこの割合（最低 ★×5 個）だけタダで増える
const MV_POP_SD = [0, 1, 2, 4];          // 超新星の泡：次の超新星でもらえる星屑（最低10）のこの倍の星屑がすぐ入る（ショップ用。周期の星屑には入らない）
const MV_POP_BH = [0, 1 / 3, 2 / 3, 1];  // 塵の泡：次のブラックホールまでの残りの星屑のこの割合が、周期の星屑に入る
function mvPopText(kind, t) {
  if (kind === "mass") return L(`次のインフレーションのあと、ブラックホール${MV_FAST[t]}回ぶん先から始まる`, `After your next inflation, start ${MV_FAST[t]} black ${MV_FAST[t] === 1 ? "hole" : "holes"} ahead`);
  if (kind === "build") return L(`構造がそれぞれ ${Math.round(MV_POP_DK[t] * 100)}％（最低${t * 5}個）タダで増える`, `Each structure grows by ${Math.round(MV_POP_DK[t] * 100)}% for free (at least ${t * 5})`);
  if (kind === "nova") return L(`次の超新星の星屑 ×${MV_POP_SD[t]} がすぐ入る`, `Get ${MV_POP_SD[t]}× your next supernova's stardust right now`);
  return t >= 3 ? L("次のブラックホールの条件がすぐそろう", "Instantly meet the next black hole's requirement") : L(`次のブラックホールまでの残りが ${Math.round(MV_POP_BH[t] * 100)}％ 進む`, `Move ${Math.round(MV_POP_BH[t] * 100)}% of the way to your next black hole`);
}
// 割ったときの効果をかけて、お知らせの文を返す
function mvPopEffect(kind, t) {
  if (kind === "mass") {
    S.mv.fastNext = Math.max(S.mv.fastNext || 0, t);
    return L(`次のインフレーションのあと、ブラックホール${MV_FAST[t]}回ぶん先から始まる`, `After your next inflation you'll start ${MV_FAST[t]} black ${MV_FAST[t] === 1 ? "hole" : "holes"} ahead`);
  }
  if (kind === "build") {
    let n = 0;
    if (darkOpen()) DARK.forEach((d, k) => { if (!darkUnlocked(k)) return; const add = Math.max(t * 5, Math.floor(dkN(k) * MV_POP_DK[t])); S.dkN[k] = dkN(k) + add; n += add; });
    return L(`構造が ${n}個 増えた`, `+${n} ${n === 1 ? "structure" : "structures"}`);
  }
  if (kind === "nova") {
    const g = Math.max(10, snGain()) * MV_POP_SD[t];
    S.stardust += g; S.stardustTotal += g;
    return L(`星屑 +${fmt(g)}`, `+${fmt(g)} stardust`);
  }
  const need = Math.max(0, bhReq() - S.cycleStardust), g = Math.ceil(need * MV_POP_BH[t]);
  S.cycleStardust += g; S.stardustTotal += g;
  return L(`ブラックホールまでの星屑 +${fmt(g)}`, `+${fmt(g)} stardust toward your black hole`);
}
function mvPop(id) {
  const b = S.mv.bubbles.find(x => x.id === id);
  if (!b) return;
  const k = mvKind(b), t = mvStar(b);
  const msg = mvPopEffect(k, t);
  mvGive(b.acc); const de = b.acc; b.acc = 0;
  S.mv.bubbles = S.mv.bubbles.filter(x => x !== b);
  S.mv.pops = (S.mv.pops || 0) + 1;
  if (!mvSel()) mvAutoSel();
  mvFillFromPend();
  sfx("pull", "e"); flash(true);
  toast(L(`泡 #${b.id} を割った！ ${msg}`, `Popped Bubble #${b.id}! ${msg}`) + (de >= 1 ? L(`・暗黒エネルギー +${deFmt(de)}`, ` · +${deFmt(de)} dark energy`) : ""));
  save();
}
// 入れかえのとき：たまっている暗黒エネルギーは、プラスの泡なら全部、マイナスの泡なら半分届く（割ったときの効果はない）
function mvReleaseCore(b) {
  mvGive(b.lam < 0 ? b.acc / 2 : b.acc);
  S.mv.bubbles = S.mv.bubbles.filter(x => x !== b);
}
function mvRelease(id) {
  const b = S.mv.bubbles.find(x => x.id === id);
  if (!b) return;
  mvReleaseCore(b);
  if (!mvSel()) mvAutoSel();
  mvFillFromPend();
  save();
}
// 枠がいっぱいのときに来た泡：手放す泡を選んで入れかえる／見送る
function mvSwap(id, k) {
  const nb = S.mv.pend[k];
  if (!nb || !S.mv.bubbles.some(x => x.id === id)) return;
  S.mv.pend.splice(k, 1);
  const wasSel = S.mv.sel === id;
  mvReleaseCore(S.mv.bubbles.find(x => x.id === id));
  S.mv.bubbles.push(nb);
  if (wasSel || !mvSel()) S.mv.sel = nb.id;
  save();
}
function mvDecline(k) { S.mv.pend.splice(k, 1); save(); }
const mvShort = b => b.lam < 0;
// セーブを読んだとき：形がおかしいところを直す
function mvSanitize(d) {
  const m = Object.assign(freshMv(), isPlainObj(d) ? d : {});
  const num = (x, def) => Number.isFinite(+x) ? +x : def;
  const fixB = b => {
    if (!isPlainObj(b)) return null;
    const o = Object.assign({ id: 0, lam: 0.5, age: 0, life: 3600, fed: 0, acc: 0, kd: 0, star: 1, ext: 0, nx: MV_PERIOD }, b);
    ["rg", "rs", "bg", "bs"].forEach(k => delete o[k]); // p47 の見えない定数（p48 でなくした）
    o.star = mvStar(o);
    return o;
  };
  m.bubbles = (Array.isArray(m.bubbles) ? m.bubbles : []).map(fixB).filter(Boolean);
  m.pend = (Array.isArray(m.pend) ? m.pend : []).map(fixB).filter(Boolean);
  ["slots", "sel", "frac", "de", "deTotal", "born", "nextId", "autoT", "pops", "flow", "flowId", "fastNext", "natT"].forEach(k => { m[k] = num(m[k], freshMv()[k]); });
  m.natT = Math.min(MV_NAT_SEC, Math.max(0, m.natT));
  m.slots = Math.min(MV_SLOTS_MAX, Math.max(MV_SLOTS, Math.round(m.slots)));
  m.nextId = Math.max(m.nextId, 1 + Math.max(0, ...m.bubbles.map(b => b.id), ...m.pend.map(b => b.id)));
  m.de = Math.max(0, m.de);
  return m;
}
const GACHA_COST = 1;            // ガチャ1回に使う宇宙の種
const PITY = 10;                 // この回数のうちにエピックが出なければ、10回目はエピック確定
const LAW_MAX = 5;               // カードの最大レベル（ダブるとレベルが上がる）
const RARITY = {
  c: { name: L("コモン", "Common"), weight: 65 },
  r: { name: L("レア", "Rare"), weight: 27 },
  e: { name: L("エピック", "Epic"), weight: 8 },
  f: { name: L("合成", "Fused"), weight: 0 }, // 合成でしか手に入らない（ガチャには出ない）
};
// good / bad は説明文。効果そのものは下の law〜 関数で計算する
const LAWS = [
  { id: "dense",  rar: "c", name: L("濃い塵", "Dense Dust"), good: lv => L(`塵の産出 ×${1 + lv}`, `Dust production ×${1 + lv}`) },
  { id: "spin",   rar: "c", name: L("回る円盤", "Spinning Disks"), good: lv => L(`1刻が短くなる（円盤の回転 ×${(1 + 0.2 * lv).toFixed(1)}）。流れ星も少し早く来る`, `Shorter ticks (disk spin ×${(1 + 0.2 * lv).toFixed(1)}). Shooting stars come a little sooner too`) },
  { id: "meteor", rar: "c", name: L("流れ星の夜", "Night of Shooting Stars"), good: lv => L(`流れ星が出る間隔 ×${Math.pow(0.85, lv).toFixed(2)}`, `Time between shooting stars ×${Math.pow(0.85, lv).toFixed(2)}`) },
  { id: "cheap",  rar: "c", name: L("安い星", "Cheap Stars"), good: lv => L(`値上がり幅 −${5 * lv}%`, `Price growth −${5 * lv}%`) },
  { id: "heavy",  rar: "r", name: L("重い宇宙", "Heavy Universe"), good: lv => L(`節目の倍率 ×${(1.2 + 0.1 * lv).toFixed(1)}`, `Milestone multiplier ×${(1.2 + 0.1 * lv).toFixed(1)}`), bad: L("値上がり幅 +30%", "Price growth +30%") },
  { id: "light",  rar: "r", name: L("速い光", "Fast Light"), good: lv => L(`惑星・恒星・銀河の産出 ×${2 + lv}`, `Planet, star & galaxy production ×${2 + lv}`), bad: L("岩の産出 ×0.5", "Rock production ×0.5") },
  { id: "cold",   rar: "r", name: L("冷えた宇宙", "Cold Universe"), good: lv => L(`1刻が短くなる（円盤の回転 ×${(2 + 0.5 * lv).toFixed(1)}）`, `Shorter ticks (disk spin ×${(2 + 0.5 * lv).toFixed(1)})`), bad: L("星屑ショップで残光が買えない", "No Afterglow in the Stardust shop") },
  { id: "young",  rar: "e", name: L("若い宇宙", "Young Universe"), good: lv => L(`超新星の星屑 ×${2 + lv}`, `Supernova stardust ×${2 + lv}`), bad: L("超新星に必要な恒星 ×10", "Stars needed for a supernova ×10") },
  { id: "swell",  rar: "e", name: L("膨らむ宇宙", "Swelling Universe"), good: lv => L(`ブラックホールの質量 +${lv}`, `Black hole mass +${lv}`), bad: L("ブラックホールに必要な星屑 ×2", "Stardust needed for a black hole ×2") },
  { id: "silent", rar: "e", name: L("静かな宇宙", "Silent Universe"), good: lv => L(`塵の産出 ×${5 + 2 * lv}`, `Dust production ×${5 + 2 * lv}`), bad: L(`自動形成が${SILENT_AUTO_SEC}秒に1回になる`, `Auto-form only runs once every ${SILENT_AUTO_SEC} seconds`) },
  // ここから下はバージョン6で追加（直列・部品・周期の節目・星雲・彗星につながるカード）
  { id: "near",     rar: "c", name: L("近い節目", "Near Milestones"), good: lv => L(`周期の節目に必要な星屑 ×${Math.pow(0.8, lv).toFixed(2)}`, `Stardust needed for cycle milestones ×${Math.pow(0.8, lv).toFixed(2)}`) },
  { id: "bright",   rar: "c", name: L("明るい星雲", "Bright Nebula"), good: lv => L(`星雲の産出 ×${1 + lv}`, `Nebula production ×${1 + lv}`) },
  { id: "longal",   rar: "c", name: L("長い直列", "Long Alignment"), good: lv => L(`直列が続く時間 +${lv}刻`, `Alignments last +${lv} ticks`) },
  { id: "sync",     rar: "r", name: L("そろう軌道", "Synced Orbits"), good: lv => L(`直列のときの倍率 ×3 → ×${4 + lv}`, `Alignment multiplier ×3 → ×${4 + lv}`), bad: L("円盤の1回転ごとの効果 ×0.7", "Disk effect per turn ×0.7") },
  { id: "cometu",   rar: "r", name: L("彗星の宇宙", "Comet Universe"), good: lv => L(`彗星になる確率 ${Math.round(COMET_CHANCE * 100)}% → ${40 + 10 * lv}%`, `Comet chance ${Math.round(COMET_CHANCE * 100)}% → ${40 + 10 * lv}%`), bad: L("流れ星が出る間隔 ×1.5", "Time between shooting stars ×1.5") },
  { id: "earlyneb", rar: "r", name: L("早い星雲", "Early Nebula"), good: lv => L(`星雲が周期の最初から出てくる。星雲の産出 ×${(1 + 0.5 * (lv - 1)).toFixed(1)}`, `Nebulas appear from the start of each cycle. Nebula production ×${(1 + 0.5 * (lv - 1)).toFixed(1)}`), bad: L("ブラックホールに必要な星屑 ×1.5", "Stardust needed for a black hole ×1.5") },
  { id: "alignu",   rar: "e", name: L("直列の宇宙", "Aligned Universe"), good: lv => L(`直列中に起こした超新星の星屑 ×${2 + lv}`, `Stardust from supernovas during alignments ×${2 + lv}`), bad: L("直列していないとき、円盤の効果がない", "Disks do nothing outside alignments") },
  { id: "remnant",  rar: "e", name: L("なごりの宇宙", "Lingering Universe"), good: lv => L(`超新星爆発を起こしても、岩と惑星が${5 + 5 * lv}%残る`, `${5 + 5 * lv}% of your rocks and planets remain after a supernova`), bad: L("超新星の星屑 ×0.5", "Supernova stardust ×0.5") },
];
const lawById = id => LAWS.find(l => l.id === id);
// 装備している法則のレベル（装備していなければ0）
const law = id => { if (!(S.laws || []).includes(id)) return 0; const lv = cardLv(id); return lv > 0 ? lv + darkLaw() : 0; }; // 法則を強める（暗黒物質）で小数のレベルが足される
const lawSlots = () => 2 + (S.crunches >= 3 ? 1 : 0) + (S.crunches >= 5 ? 1 : 0);
const lawRock   = () => (law("dense") ? 1 + law("dense") : 1) * (law("light") ? 0.5 : 1) * (law("silent") ? 5 + 2 * law("silent") : 1) * glowCloud()
  * (law("f_hush") ? (5 + 2 * law("f_hush")) * (1 + law("f_hush")) : 1); // 静かな塵（p37）
// 光る塵雲：塵の産出 ×(1+Lv)×log10(星雲+1)。星雲が少ないうちも損をしないように、log の部分は最低 ×1
const glowCloud = () => law("f_glow") ? (1 + law("f_glow")) * Math.max(1, Math.log10((S.amt[4] || 0) + 1)) : 1;
const lawUpper  = () => law("light") ? 2 + law("light") : 1;
const lawMs     = () => (law("heavy") ? 1.2 + 0.1 * law("heavy") : 1) * (law("f_scale") ? 1.2 + 0.1 * law("f_scale") : 1) * (law("f_well") ? 1.2 + 0.1 * law("f_well") : 1);
const lawGrowth = () => (law("cheap") ? 1 - 0.05 * law("cheap") : 1) * (law("heavy") ? 1.3 : 1) * scaleGrowth() * (law("f_path") ? 1 - 0.05 * law("f_path") : 1);
const lawSpin   = () => (law("spin") ? 1 + 0.2 * law("spin") : 1) * (law("cold") ? 2 + 0.5 * law("cold") : 1) * (law("f_frost") ? (1 + 0.2 * law("f_frost")) * (2 + 0.5 * law("f_frost")) : 1);
const lawSnGain = () => (law("young") ? 2 + law("young") : 1) * (law("remnant") ? 0.5 : 1)
  * (law("alignu") && aligned() ? 2 + law("alignu") : 1) * (law("f_lens") && aligned() ? 2 + law("f_lens") : 1) * cycleSn();
// めぐる宇宙：このブラックホール周期で起こした超新星1回ごとに +5%（上限あり）
const cycleSn = () => law("f_cycle") ? 1 + Math.min(0.05 * (S.bhNovas || 0), (50 + 25 * law("f_cycle")) / 100) : 1;
const snReq     = () => SN_REQ_BASE * (law("young") ? 10 : 1);
const bhReqMult = () => (law("swell") ? 2 : 1) * (law("earlyneb") ? 1.5 : 1);
// ブラックホールに必要な星屑は、起こすたびに倍になる（100 → 200 → 400 → 800、そこから先は800のまま）。
// ビッグクランチで回数が0に戻るので、また100から。
// 周期の後半で星屑が一気に増えるので、要求が低いままだと「届いたらすぐ起こす」が損な選択になるため
const BH_REQ_STEPS = 3;
const FIRST_BH_REQ = 30;     // 最初のブラックホール（宇宙ごと）だけは軽く。序盤のつかみなので
const FIRST_BH_MASS = 2;    // 最初のブラックホールでもらえる質量の最低保証（中間の円盤がすぐ買えるように）
const bhReq     = () => ((S.blackholes || 0) === 0 ? FIRST_BH_REQ : BH_REQ_BASE * Math.pow(2, Math.min(S.blackholes, BH_REQ_STEPS))) * bhReqMult();
const lawMassBonus = () => law("swell") + law("f_well");
const lawStarGap = () => (law("meteor") ? Math.pow(0.85, law("meteor")) : 1) * (law("spin") ? Math.pow(0.93, law("spin")) : 1) * (law("cometu") ? 1.5 : 1) * (law("f_vortex") ? 0.85 : 1) * (law("f_trail") ? Math.pow(0.85, law("f_trail")) : 1);
const lawNebula = () => (law("bright") ? 1 + law("bright") : 1) * (law("earlyneb") ? 1 + 0.5 * (law("earlyneb") - 1) : 1) * (law("f_bloom") ? 3 + law("f_bloom") : 1);
const lawMsFrac = () => (law("near") ? Math.pow(0.8, law("near")) : 1) * (law("f_path") ? Math.pow(0.8, law("f_path")) : 1);
const lawLap = () => law("sync") ? 0.7 : 1;
const cometChance = () => Math.min(1, (law("cometu") ? 0.4 + 0.1 * law("cometu") : COMET_CHANCE) + (law("f_rain") ? 0.2 : 0));
const lawNoAuto  = () => law("silent") > 0; // 静かな宇宙（16-2から：自動形成は止まらず、ゆっくりになる）
// ===== 合成（暗黒側の2つ目のタブ） =====
// 1回の周回で塵が FUSE_REQ に届くと、暗黒タブに「合成の解放」が並ぶ（暗黒物質で買う。買ったらずっと残る）。
// レシピの2枚を組み込んだ宇宙で、1回の周回の塵が goal に届くと「達成」。達成したら暗黒物質を払って合成できる。
// 合成すると、その組み合わせでしか手に入らない新しい法則カードができる（元の2枚は残る。悪い効果はなし）。
// 合成カードのレベルは、材料の2枚のうち低いほうのレベル。材料のカードと同時には組み込めない。
// 見つけていないレシピは「？？？」とヒントの一文だけ。材料のカードを組み込んだ宇宙を作ると、そのカードが鍵だとわかる
const FUSE_REQ = 1e60;
const FUSE_OPEN_COST = 6e5;     // 合成の解放（暗黒物質）。p35 で 3000 → 60万（仮）
// 合成の値段（暗黒物質）はレシピごと。目標が高いレシピほど高い（p31。前は「合成した回数」で ×4 ずつ上がっていて、8レシピだと最後が8000万を超えた）
const FUSES = [
  { id: "f_vortex", cost: 1e6, a: "spin", b: "meteor", goal: 1e70, name: L("流星の渦", "Meteor Vortex"),
    hint: L("回るものと、降ってくるもの。", "Things that spin, and things that fall."),
    good: lv => L(`流れ星を拾うたびに、降着円盤が${2 + 2 * lv}刻ぶん進む。流れ星が出る間隔 ×0.85`, `Each shooting star you catch moves the accretion disks forward ${2 + 2 * lv} ticks. Time between shooting stars ×0.85`) },
  { id: "f_path", cost: 3e6, a: "near", b: "cheap", goal: 1e80, name: L("近道", "Shortcut"),
    hint: L("近いなら、安くつく。", "If it's close, it's cheap."),
    good: lv => L(`値上がり幅 −${5 * lv}%。周期の節目に必要な星屑 ×${Math.pow(0.8, lv).toFixed(2)}`, `Price growth −${5 * lv}%. Stardust needed for cycle milestones ×${Math.pow(0.8, lv).toFixed(2)}`) },
  { id: "f_trail", cost: 4e6, a: "longal", b: "meteor", goal: 1e85, name: L("尾を引く星", "Trailing Stars"),
    hint: L("長く続くものと、すぐ消えるもの。", "Things that last, and things that vanish at once."),
    good: lv => L(`流れ星が出る間隔 ×${Math.pow(0.85, lv).toFixed(2)}。直列が続く時間 +${lv}刻`, `Time between shooting stars ×${Math.pow(0.85, lv).toFixed(2)}. Alignments last +${lv} ticks`) },
  { id: "f_scale", cost: 6e6, a: "cheap", b: "heavy", goal: 1e90, name: L("釣り合う天秤", "Balanced Scales"),
    hint: L("重さの代償は、安さで払える。", "The price of weight can be paid in cheapness."),
    good: lv => L(`節目の倍率 ×${(1.2 + 0.1 * lv).toFixed(1)}。越えた節目1つごとに値上がり幅 −1%（最大 −${5 + 5 * lv}%）`, `Milestone multiplier ×${(1.2 + 0.1 * lv).toFixed(1)}. Price growth −1% for each milestone passed (up to −${5 + 5 * lv}%)`) },
  { id: "f_frost", cost: 1.5e7, a: "cold", b: "spin", goal: 1e100, name: L("凍る円盤", "Frozen Disks"),
    hint: L("冷えるほど、よく回る。", "The colder it gets, the faster it spins."),
    good: lv => L(`1刻が短くなる（円盤の回転 ×${((1 + 0.2 * lv) * (2 + 0.5 * lv)).toFixed(1)}）。残光は買える`, `Shorter ticks (disk spin ×${((1 + 0.2 * lv) * (2 + 0.5 * lv)).toFixed(1)}). Afterglow can still be bought`) },
  { id: "f_birth", cost: 4e7, a: "young", b: "light", goal: 1e110, name: L("星の産声", "First Cry of Stars"),
    hint: L("若い宇宙では、光も急いで生まれてくる。", "In a young universe, even light hurries to be born."),
    good: lv => L(`超新星爆発のあと${30 + 10 * lv}秒間、物質（岩〜星雲）の産出 ×${4 + lv}`, `For ${30 + 10 * lv} seconds after a supernova, matter (rocks to nebulas) production ×${4 + lv}`) },
  // ここから下はp30で追加（f_path・f_trail・f_frost・f_hush・f_well・f_lens は p37 で追加）
  { id: "f_hush", cost: 8e7, a: "silent", b: "dense", goal: 1e115, name: L("静かな塵", "Hushed Dust"),
    hint: L("音のない宇宙に、塵は降り積もる。", "In a soundless universe, dust piles up."),
    good: lv => L(`塵の産出 ×${(5 + 2 * lv) * (1 + lv)}。自動形成はふつうに動く`, `Dust production ×${(5 + 2 * lv) * (1 + lv)}. Auto-form runs as usual`) },
  { id: "f_glow", cost: 1.2e8, a: "dense", b: "bright", goal: 1e120, name: L("光る塵雲", "Glowing Dust Cloud"),
    hint: L("塵と星雲は、もとをたどれば同じもの。", "Dust and nebulas are, at their root, the same thing."),
    good: lv => L(`塵の産出 ×${1 + lv}。さらに星雲の数で ×log10(星雲+1)（最低 ×1）`, `Dust production ×${1 + lv}, and ×log10(nebulas+1) more (at least ×1)`) },
  { id: "f_rain", cost: 2e8, a: "cometu", b: "meteor", goal: 1e125, name: L("彗星の雨", "Comet Rain"),
    hint: L("流れ星の夜に、彗星はよく似合う。", "Comets suit a night of shooting stars."),
    good: lv => L(`彗星になる確率 +20%。彗星をつかまえると、星屑 ×2 と流星群の両方が起きる`, `Comet chance +20%. Catching a comet gives both stardust ×2 and a meteor shower`) },
  { id: "f_cycle", cost: 4.5e8, a: "young", b: "remnant", goal: 1e130, name: L("めぐる宇宙", "Cycling Universe"),
    hint: L("生まれたばかりの宇宙と、終わりを惜しむ宇宙。", "A newborn universe, and one reluctant to end."),
    good: lv => L(`ブラックホールの周期の中で超新星を起こすたびに、次からの超新星の星屑 +5%（最大 +${50 + 25 * lv}%。ブラックホールで0に戻る）`, `Each supernova in a black hole cycle gives +5% stardust to the following ones (up to +${50 + 25 * lv}%. Resets on a black hole)`) },
  { id: "f_well", cost: 7e8, a: "swell", b: "heavy", goal: 1e135, name: L("重力の井戸", "Gravity Well"),
    hint: L("膨らんだぶんだけ、重くなる。", "It grows heavier as it swells."),
    good: lv => L(`ブラックホールの質量 +${lv}。節目の倍率 ×${(1.2 + 0.1 * lv).toFixed(1)}`, `Black hole mass +${lv}. Milestone multiplier ×${(1.2 + 0.1 * lv).toFixed(1)}`) },
  { id: "f_grand", cost: 1e9, a: "longal", b: "sync", goal: 1e140, name: L("大直列", "Grand Alignment"),
    hint: L("長く、そしてぴたりとそろう。", "Long, and perfectly in line."),
    good: lv => L(`直列のあいだ、1刻ごとに直列の倍率 +${0.5 + 0.25 * lv}（直列が終わると戻る）`, `During an alignment, the alignment multiplier rises +${0.5 + 0.25 * lv} each tick (back to normal when it ends)`) },
  { id: "f_lens", cost: 1.6e9, a: "alignu", b: "sync", goal: 1e145, name: L("重なる軌道", "Overlapping Orbits"),
    hint: L("すべてが一列に並ぶ、そのときだけ。", "Only at the moment everything lines up."),
    good: lv => L(`直列のときの倍率 ×3 → ×${4 + lv}。直列中に起こした超新星の星屑 ×${2 + lv}。直列していないときも円盤は効く`, `Alignment multiplier ×3 → ×${4 + lv}. Stardust from supernovas during alignments ×${2 + lv}. Disks still work outside alignments`) },
  { id: "f_bloom", cost: 2.4e9, a: "earlyneb", b: "bright", goal: 1e150, name: L("早咲きの星雲", "Early-Blooming Nebula"),
    hint: L("星雲は、待たずに咲く。", "Nebulas bloom without waiting."),
    good: lv => L(`星雲の産出 ×${3 + lv}。星雲の値上がり幅 −20%`, `Nebula production ×${3 + lv}. Nebula price growth −20%`) },
];
FUSES.forEach(f => LAWS.push({ id: f.id, rar: "f", name: f.name, good: f.good }));
const fuseOf = id => FUSES.find(f => f.id === id);
// 持っているカードのレベル（合成カードは材料の低いほう。合成していなければ0）
const cardLv = id => {
  const c = S.cards || {}, f = fuseOf(id);
  if (!f) return c[id] || 0;
  return (S.fused || []).includes(id) ? Math.min(c[f.a] || 0, c[f.b] || 0) : 0;
};
// 一緒に組み込めないカード（合成カードとその材料）。あれば、そのカードのid
const fuseConflict = (id, d) => {
  const f = fuseOf(id);
  if (f) return d.find(x => x === f.a || x === f.b) || null;
  return d.find(x => { const g = fuseOf(x); return g && (g.a === id || g.b === id); }) || null;
};
const fuseCost = id => (fuseOf(id) || {}).cost || 5000;
// 釣り合う天秤：越えた節目（全部の段の合計）1つごとに値上がり幅 −1%
const msTotal = () => S.bought.reduce((t, b) => t + msInfo(b).n, 0);
const scaleGrowth = () => law("f_scale") ? 1 - Math.min(0.01 * msTotal(), (5 + 5 * law("f_scale")) / 100) : 1;
// 星の産声：超新星爆発のあとしばらく、物質の産出が上がる
const birthMult = () => S.birthLeft > 0 && law("f_birth") ? 4 + law("f_birth") : 1;
// 流星の渦：流れ星を拾うと円盤が進む
function vortexKick() {
  const v = law("f_vortex");
  if (!v || !(S.blackholes > 0)) return;
  advanceRings((2 + 2 * v) * KOKU_SEC / lawSpin(), true);
}
// 毎フレーム：合成の解放・鍵・達成を確かめる
function checkFuse() {
  if (!S.fuseSeen && S.runPeak >= FUSE_REQ && darkOpen()) {
    S.fuseSeen = true;
    toastWhenFree(L(`暗黒タブに「合成の解放」が並んだ（暗黒物質${fmt(FUSE_OPEN_COST)}）`, `"Unlock Fusion" is now on the Dark tab (${fmt(FUSE_OPEN_COST)} dark matter)`), 6000);
  }
  if (!S.fuseOpen) return;
  for (const f of FUSES) {
    if (S.fused.includes(f.id)) continue;
    const clue = S.fuseClue[f.id] || (S.fuseClue[f.id] = []);
    for (const m of [f.a, f.b]) if (S.laws.includes(m) && !clue.includes(m)) clue.push(m);
    if (!S.fuseDone[f.id] && S.laws.includes(f.a) && S.laws.includes(f.b) && S.runPeak >= f.goal) {
      S.fuseDone[f.id] = 1;
      toastWhenFree(L(`合成の目標に届いた！ 合成タブで「${f.name}」を作れる`, `Fusion goal reached! You can make "${f.name}" on the Fusion tab`), 6000);
    }
  }
}
function buyFuseOpen() {
  if (!S.fuseSeen || S.fuseOpen || S.dm < FUSE_OPEN_COST) return;
  S.dm -= FUSE_OPEN_COST;
  S.fuseOpen = true;
  sfx("shop");
  toast(L("合成のタブが開いた！ 暗黒側のタブを見てみよう", "The Fusion tab is open! Check the dark side tabs"));
  save();
}
function doFuse(id) {
  const f = fuseOf(id), c = fuseCost(id);
  if (!f || !S.fuseDone[id] || S.fused.includes(id) || S.dm < c) return;
  S.dm -= c;
  S.fused.push(id);
  sfx("pull", "e");
  toast(L(`合成！「${f.name}」ができた。ビッグクランチタブの法則に並んでいるよ`, `Fused! "${f.name}" is ready. You'll find it with your laws on the Big Crunch tab`));
  save();
}
// ===== 暗黒タブ（2回目のビッグクランチから） =====
// 物質を代償にして（払った物質は消える）「構造」を作る。構造は毎秒、暗黒物質を生む。
// 構造は超新星爆発で消える（粘るほど貯まる）。暗黒物質と、暗黒物質で買った強化は、ビッグクランチでも消えない（次の層まで）。
// 構造には相性のいい強化があって、その構造をたくさん持っているほど、その強化がよく効く。
// at = 何回目のビッグクランチから作れるか / from = 代償にする物質（TIERS の何番目か）
// base・r = n個目の値段は base × r^n（代償の物質の個数）/ dm = 1つが毎秒生む暗黒物質
const DARK_AT = 2;
const DARK_R = 1.1;      // 構造の値段は1つごとに ×1.1（p35）
const NEST_C = 0.01;     // 入れ子：上の構造1つごとに、すぐ下の構造の効果 +1%（その上の構造で強まる）
const DARK = [
  // at の回数のビッグクランチのあと、質量ショップに「暗黒の解放」が並ぶ（mass の質量で買う。買ったらずっと残る）
  // 上り幅を小さめにして、粘っている間はこまめに作れるようにしている（そのぶん1つが生む暗黒物質は少なめ）
  // p35 入れ子：暗黒物質を生むのは小惑星帯だけ。惑星系は小惑星帯を、星団は惑星系を、銀河団は星団を強める（掛け算で重なる）。
  // 値段の上り幅は全部 DARK_R（前は 4・4・2・1.2 で、数百個で止まっていた）。synR は前の上り幅（相性の強さを前と同じに保つため）
  { id: "belt",     name: L("小惑星帯", "Asteroid Belt"), from: 0, base: 1e9,  r: DARK_R, synR: 4, dm: 0.01, up: "dAlign", at: 2, mass: 8 },
  { id: "system",   name: L("惑星系", "Planetary System"), from: 1, base: 1e6,  r: DARK_R, synR: 4, up: "dDisk",  at: 3, mass: 10 },
  { id: "cluster",  name: L("星団", "Star Cluster"), from: 2, base: 3000, r: DARK_R, synR: 2, up: "dGrav",  at: 4, mass: 12 },
  { id: "gcluster", name: L("銀河団", "Galaxy Cluster"), from: 3, base: 20,   r: DARK_R, up: null,     at: 5, mass: 15 },
];
const DARK_SYN = 0.08;   // 相性のいい構造1つごとに、強化の効果 +8%
const DUP_BASE = 5;       // 暗黒物質の強化の最初の値段（p35：入れ子で暗黒物質が桁で増えるので、値段の伸びを大きくした。数字は仮）
const DUP_R = 1.88;       // 1レベル上げるごとに値段 ×1.88（前は ×1.35）
const DUP_CROSS = 1.086;  // ほかの強化を1レベル上げるごとに、この強化の値段 ×1.086（前は ×1.04）
const DARK_REFUND = 0.8; // 振り直すと、使った暗黒物質のこの割合が戻る
// per = 1レベルあたりの効果（相性の構造で増える）
const DUPGRADES = [
  { id: "dGrav",  name: L("重力を強める", "Stronger Gravity"), desc: L("節目1つごとの倍率に掛かる", "Multiplies the per-milestone multiplier"), per: 0.01,
    eff: v => `×${(1 + v).toFixed(3)}` },
  { id: "dDisk",  name: L("円盤を重くする", "Heavier Disks"), desc: L("降着円盤の1回転ごとの効果に掛かる", "Multiplies the effect of each accretion disk turn"), per: 0.05,
    eff: v => `×${(1 + v).toFixed(2)}` },
  { id: "dAlign", name: L("直列を強める", "Stronger Alignment"), desc: L("直列のときの倍率に足される", "Adds to the alignment multiplier"), per: 0.1,
    eff: v => `+${v.toFixed(2)}` },
  { id: "dLaw",   name: L("法則を強める", "Stronger Laws"), desc: L("組み込んでいる法則カードのレベルに足される（小数のレベルも効く。相性の構造はなし）", "Adds to the level of your equipped law cards (fractional levels count; no paired structure)"), per: 0.03,
    eff: v => `Lv +${v.toFixed(1)}` },
  // p31：暗黒物質そのものを増やす強化（前は構造を増やすしか手がなかった）
  { id: "dDark",  name: L("暗黒を濃くする", "Denser Darkness"), desc: L("暗黒物質の産出に掛かる（相性の構造はなし）", "Multiplies dark matter production (no paired structure)"), per: 0.1,
    eff: v => `×${(1 + v).toFixed(1)}` },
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
  id: darkUnlockId(k), name: L(`暗黒の解放：${d.name}`, `Unlock Dark: ${d.name}`), max: 1, dark: true,
  desc: L(`${k === 0 ? "「暗黒」タブが開いて、" : "暗黒タブで"}構造「${d.name}」（${TIERS[d.from].name}を代償に作る）が作れるようになる。ビッグクランチでも消えない${k === 0 ? "。中間・外側の円盤もビッグクランチで残るようになる（部品は買い直し）" : ""}`, `${k === 0 ? "Opens the Dark tab and lets" : "Lets"} you build the structure "${d.name}" (paid with ${plural(TIERS[d.from].name).toLowerCase()}). Kept through Big Crunches${k === 0 ? ". Your middle and outer disks also stay through Big Crunches (parts must be bought again)" : ""}`),
  needs: k > 0 ? darkUnlockId(k - 1) : undefined, unlock: () => darkShown(k),
  cost: () => d.mass, effect: lv => lv ? L("解放済み", "Unlocked") : L("まだ", "Not yet"),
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
const darkCrunchMultFor = n => Math.sqrt(Math.max(1, (n || 0) - 1)); // ビッグクランチ n 回の暗黒物質の倍率
const darkCrunchMult = () => darkCrunchMultFor(S.crunches);
// 入れ子の倍率（p35）：nestMult(k, dk) は構造 k が下の構造に掛ける倍率。銀河団から順に 1 + NEST_C × 個数 × （上の倍率）
const nestMult = (k, dk = S.dkN || []) => { let m = 1; for (let j = DARK.length - 1; j >= k; j--) m = 1 + NEST_C * (dk[j] || 0) * m; return m; };
const dmBaseFor = dk => (dk[0] || 0) * DARK[0].dm * nestMult(1, dk); // 倍率（クランチ・強化）の前
const dmBase = () => dmBaseFor(S.dkN || []);
const darkDense = () => 1 + dupVal("dDark"); // 暗黒を濃くする
const dmMults = () => darkCrunchMult() * darkDense() * inflDmMult() * recMult();
const dmRate = () => darkOpen() ? dmBase() * dmMults() : 0; // モノポール2段目で ×2
const dupSynK = id => DARK.findIndex(d => d.up === id);
// 相性は10個（p38 までは25個）までは1つ +8%。そこから先はゆっくり増える（何百個も作ると重力が節目の数だけ掛け算されて爆発したため。15-1）
// p39：入れ子で構造が何千個も作れるようになり、√でもまた重力が爆発した（Yaira の y14、1e300 の手前で物質5段の倍率が ×1e57）。
// 全部の相性を同じルールで、√ → 対数に（Yaira の案2）。DARK_SYN_SOFT 個のところで√と同じ傾き（SYN_LOG_K）から始まって、だんだん平らになる。上限はない
const DARK_SYN_SOFT = 25;  // p39 で 25 → 10 にしたが、ロボットで前半が遅くなり、運が悪いと 1e300 に届かなくなった → p40 で 25 に戻した（対数はそのまま。y14 で 1e300 の手前 ×1e44）
const SYN_LOG_K = 0.5;
const synCount = n => n <= DARK_SYN_SOFT ? n : DARK_SYN_SOFT * (1 + SYN_LOG_K * Math.log(n / DARK_SYN_SOFT));
// 相性は「前の値段の上り幅で数えたら何個ぶんか」に直して数える（p35：値段が安くなって個数が増えても、相性の強さは前と同じ）
const synEq = k => dkN(k) * Math.log(DARK_R) / Math.log(DARK[k].synR);
const synPer = k => DARK_SYN * Math.log(DARK_R) / Math.log(DARK[k].synR); // 1つあたり（DARK_SYN_SOFT 個ぶんまで）
const synSoftN = k => Math.round(DARK_SYN_SOFT * Math.log(DARK[k].synR) / Math.log(DARK_R));
const dupSyn = id => { const k = dupSynK(id); return k < 0 ? 1 : 1 + (DARK_SYN + inflSyn()) * synCount(synEq(k)); }; // モノポール4段目で +4%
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
  toast(L(`強化を振り直した。暗黒物質 +${fmt(back)} が戻った`, `Upgrades reset. +${fmt(back)} dark matter returned`));
  save();
}

// ビッグクランチの回数でもらえるマイルストーン
const CRUNCH_MILESTONES = [
  { at: 1, text: L("法則カードとガチャが解放。法則の枠 2つ", "Unlocks law cards and card draws. 2 law slots") },
  { at: 1, text: L("2回目のビッグクランチから、自動化（自動形成・自動超新星・自動形成の記憶）が消えなくなる", "From your 2nd Big Crunch on, automation (Auto-form, Auto-supernova, Auto-form memory) is kept") },
  { at: 3, text: L("法則の枠 +1（3つ）", "+1 law slot (3)") },
  { at: 5, text: L("法則の枠 +1（4つ）", "+1 law slot (4)") },
  // 暗黒タブ（構造の種類が回数で増える）
  ...DARK.map(d => ({ at: d.at, text: L(`質量ショップに「暗黒の解放：${d.name}」が並ぶ（質量${d.mass}）${d.at === DARK_AT ? "。買うと「暗黒」タブが開き、ビッグクランチしても中間・外側の円盤が残るようになる" : ""}`, `"Unlock Dark: ${d.name}" appears in the Mass shop (${d.mass} mass)${d.at === DARK_AT ? ". Buying it opens the Dark tab, and your middle and outer disks stay through Big Crunches" : ""}`) })),
  { at: 3, text: L("ビッグクランチの回数が増えるほど、暗黒物質がたくさん生まれる", "More Big Crunches mean more dark matter") },
].sort((a, b) => a.at - b.at);

// ===== 星屑ショップ =====
// cost(lv) = 次のレベルの値段、max = 最大レベル（なしなら無限）
const UPGRADES = [
  { id: "glow",     name: L("岩の輝き", "Rock Glow"), desc: L("岩が産出する塵が増える", "Rocks produce more dust"),
    cost: lv => Math.ceil(Math.pow(1.7, lv)),     effect: lv => L(`塵の産出 ×${1 + lv}`, `Dust production ×${1 + lv}`) },
  { id: "gravity",  name: L("重力", "Gravity"), desc: L("節目の倍率が強くなる", "Makes milestone multipliers stronger"),
    cost: lv => Math.ceil(2 * Math.pow(1.7, lv)), effect: lv => L(`節目1つごと ×${milestoneMultAt(lv).toFixed(2)}`, `×${milestoneMultAt(lv).toFixed(2)} per milestone`) },
  { id: "afterglow", name: L("残光", "Afterglow"), desc: L(`超新星の直後、塵の産出が一時的に跳ね上がる。前の周回の長さの1/3だけ続く（最大${AFTERGLOW_TIME}秒）`, `Right after a supernova, dust production spikes for a while. Lasts 1/3 of your previous run (up to ${AFTERGLOW_TIME} sec)`), max: 5,
    cost: lv => 1 + lv,               effect: lv => lv === 0 ? L("なし", "None") : L(`直後の塵の産出 ×${afterglowPeakAt(lv)}`, `Dust production right after ×${afterglowPeakAt(lv)}`) },
  { id: "compress", name: L("圧縮", "Compression"), desc: L("物質（岩〜星雲）は1個形成するごとに値段が上がっていく。その上がり方がゆるやかになる", "Matter (rocks to nebulas) gets pricier with each one you form. This makes the price climb more slowly"), max: 5,
    cost: lv => 5 * Math.pow(2, lv),  effect: lv => L(`物質の値上がり幅 −${Math.round((1 - Math.pow(COMPRESS_RATE, lv)) * 100)}%（岩なら1個ごとに ×${(1 + (TIERS[0].r - 1) * Math.pow(COMPRESS_RATE, lv)).toFixed(3)}）`, `Matter price growth −${Math.round((1 - Math.pow(COMPRESS_RATE, lv)) * 100)}% (rocks: ×${(1 + (TIERS[0].r - 1) * Math.pow(COMPRESS_RATE, lv)).toFixed(3)} per rock)`) },
  // 星雲を一度でも出すと、Lv5（星雲も自動で形成）まで上げられるようになる
  { id: "auto",     name: L("自動形成", "Auto-form"), desc: L("下の段から順に、自動で形成してくれるようになる", "Automatically forms matter, starting from the lowest tier"), get max() { return S && S.nebulaSeen ? 5 : 4; },
    cost: lv => Math.pow(2, lv),      effect: lv => lv === 0 ? L("なし", "None") : TIERS.slice(0, lv).map(t => t.name).join(L("・", ", ")) },
  { id: "memory",   name: L("恒星の記憶", "Stellar Memory"), desc: L("超新星でもらえる星屑が増える。端数は確率で+1", "More stardust from supernovas. Fractions have a chance to round up"), max: 3,
    cost: lv => [20, 50, 120][lv],    effect: lv => L(`獲得する星屑 ×${memMultAt(lv)}`, `Stardust gained ×${memMultAt(lv)}`) },
];
// 平坦性3段目（インフレーション）：星屑ショップの値段 −20%（端数は切り上げ）
UPGRADES.forEach(u => {
  const base = u.cost;
  u.cost = lv => { const c = base(lv); const cut = inflShopCut(); return typeof c === "number" && cut < 1 ? Math.max(1, Math.ceil(c * cut)) : c; };
});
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
const HIST_MAX = { nova: 10, bh: 5, crunch: 5, infl: 5 };
const freshHist = () => ({ nova: [], bh: [], crunch: [], infl: [] });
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
    alignStart: 0,      // 今の直列が始まった刻（大直列で使う）
    alignCount: 0,      // このブラックホール周期で起きた直列の回数
    equip: [null, null, null], // 円盤に付けている部品
    bhNovas: 0,         // 今のブラックホール周期で起こした超新星の回数
    newSeen: {},        // 「NEW」を見たことがある、遊び方が変わる強化
    hintsShown: {},     // 止まってそうなときの1行のお知らせを出したもの
    tut: -1,            // 最初のチュートリアルの何ステップ目か。-1 は出さない（終わった・前から遊んでいる）。はじめて遊ぶときだけ load・wipe で 0 にする
    dkN: [0, 0, 0, 0],  // 暗黒タブの構造の数（小惑星帯・惑星系・星団・銀河団）。超新星爆発で消える
    dm: 0,              // 手持ちの暗黒物質（ビッグクランチでも消えない）
    dmTotal: 0,         // これまでに生まれた暗黒物質の合計
    dup: freshDup(),    // 暗黒物質の強化（ビッグクランチでも消えない）
    dmSpent: 0,         // 強化に使った暗黒物質（振り直しで8割戻る）
    dupV2: true,        // 暗黒物質の強化が値上げ（最初の値段 50→200）されてからのセーブか
    dupV3: true,        // 暗黒物質の強化を「安く・小さく・たくさん」にしてからのセーブか（p25）
    fuseSeen: false,    // 合成の解放が暗黒タブに並んだ（1回の周回で塵が FUSE_REQ に届いた）
    fuseOpen: false,    // 合成の解放を買った（合成タブが開く）
    fused: [],          // 合成したカード
    fuseDone: {},       // 目標に届いたレシピ { id: 1 }
    fuseClue: {},       // わかった鍵（材料のカード） { id: [材料のid] }
    birthLeft: 0,       // 星の産声の残り秒数
    inflations: 0,      // インフレーションを起こした回数（p34）
    dmMade: 0,          // このインフレーションの間に生まれた暗黒物質の合計（p45。インフラトンの量はこれで決まる。強化に使っても減らない）
    mv: freshMv(),        // マルチバース（p47。どのリセットでも消えない）
    dkRec: 0,           // 暗黒の記録：このインフレーションの間に、超新星を起こしたときの構造の暗黒物質/秒（倍率の前）の最高（p36）
    inflDust: 0,        // この宇宙（前のインフレーションから）で1回の周回の塵が1e300に届いたか（p34-9）
    inflTime: -1,       // 前のインフレーションからの経過秒数（p34-5）。-1 はまだ数えていない（最初の tick で遊んだ時間の合計から始める）
    infl: 0,            // 手持ちのインフラトン（e-fold）
    inflTotal: 0,       // これまでに手に入れたインフラトン
    iup: freshIup(),    // 3つの問題の強化（系統ごとの段数）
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
const mult = i => msMult(i) * glowMult(i) * afterglowMult(i) * diskMult(i) * windMult(i) * lawMult(i) * obsMult(i) * birthMult() * inflProd(i) * mvProd(i); // 地平線（インフレーション）・塵の泡（マルチバース）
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
  ["stardust", "stardustTotal", "cycleStardust", "mass", "massTotal", "seeds", "runPeak", "runTime", "runBestRate", "runJumpRate", "dm", "dmTotal", "dmSpent", "infl", "inflTotal", "dkRec", "dmMade"]
    .forEach(k => { S[k] = c(S[k]); });
  S.rings = (S.rings || [0, 0, 0]).map(x => safeNum(x));
  if (S.mv) { S.mv.de = safeNum(S.mv.de); S.mv.deTotal = safeNum(S.mv.deTotal); }
  if (hit && !capWarned) {
    capWarned = true;
    toast(L("数字が上限（1e300）に届いたので、そこで止めています", "Numbers hit the cap (1e300), so they stop there"));
  }
}

const rateOf = i => {
  if (!(S.amt[i] > 0)) return 0;                      // 0 × ∞ = NaN を避ける
  return Math.min(NUM_CAP, S.amt[i] * TIERS[i].prod * Math.min(NUM_CAP, mult(i))); // その段が毎秒生む量
};
// 圧縮で値上がり幅（r − 1）が1レベルごとに10%ずつ縮む
const rOf = i => 1 + (TIERS[i].r - 1) * Math.pow(COMPRESS_RATE, lvl("compress")) * lawGrowth() * (i === 4 && law("f_bloom") ? 0.8 : 1) * inflGrowth(); // 早咲きの星雲・平坦性（インフレーション）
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
const snExpected = () => snBase() * memMultAt(lvl("memory")) * ringMult(2) * lawSnGain() * mvMult("nova");   // 端数込みの獲得量
const snGain = () => Math.max(snBase() > 0 ? 1 : 0, Math.floor(snExpected())); // 最低保証の獲得量（届いていれば最低1）
// 表示用：端数があるときは「3〜4」のように幅で出す
const snGainText = () => {
  const x = snExpected(), lo = Math.floor(x), hi = Math.ceil(x);
  return fmt(lo) === fmt(hi) ? fmt(lo) : L(`${fmt(lo)}〜${fmt(hi)}`, `${fmt(lo)}–${fmt(hi)}`); // 大きい数で「6.68e3〜6.68e3」にならないように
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
  if (S.birthLeft > 0) S.birthLeft = Math.max(0, S.birthLeft - dt);
  if (S.dust > S.runPeak) S.runPeak = S.dust;
  if (S.runPeak >= INFL_DUST && !S.inflDust) S.inflDust = 1; // インフレーションの塵の条件（p34-9）
  S.runTime += dt;
  S.bhTime += dt;
  S.crunchTime += dt;
  if (!(S.inflTime >= 0)) S.inflTime = (S.stats.play || 0) + (S.stats.away || 0); // 1回目は遊び始めてからの時間
  S.inflTime += dt;
  const rate = runRate();
  if (rate > S.runBestRate) S.runBestRate = rate;
  const base = snBase();
  if (base > S.runLastBase) { S.runLastBase = base; S.runJumpRate = rate; }
  advanceRings(dt, !offlineRunning);
  const dr = dmRate();
  if (dr > 0) { const made = dr * dt, poured = mvPour(made); S.dm += made - poured; S.dmTotal += made; S.dmMade += made; } // p47：蛇口のぶんは泡へ（インフラトンは注ぐ前の合計で数える）
  mvTick(dt);
  autoBuy(dt); // 留守中の計算でも自動形成が動く
  checkFuse();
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
const META_KEYS = ["tut", "newSeen", "hintsShown", "obs", "firstPullDone", "nebulaSeen", "helpSeen", "equip", "hist", "stats", "crunchTime", "seenVersion", "lawDraft", "chooseOnCrunch", "starsCaught", "costV3", "flashOn", "seeds", "cards", "laws", "crunches", "crunchSeen", "pity", "lastPull", "windBoost", "notation", "speed", "last", "mass", "massTotal", "blackholes", "bhSeen", "mup", "autoNovaOn", "autoNovaAt", "hintOn", "supernovas", "stardustTotal", "memV2", "compV2", "autoLost", "dm", "dmTotal", "dup", "dmSpent", "fuseSeen", "fuseOpen", "fused", "fuseDone", "fuseClue", "inflations", "infl", "inflTotal", "iup", "inflTime", "inflDust", "dkRec", "dmMade", "mv"];
function keepMeta() { const k = {}; META_KEYS.forEach(key => k[key] = S[key]); return k; }

// silent: 留守中の計算など、何も出さない / auto: 自動超新星（フラッシュとお知らせは出さず、保存はいつものタイミングで）
function supernova(silent, auto) {
  if (snGain() <= 0) return;
  if (auto && !silent) noteFastNova(); // 絵を落ち着かせるかどうかの記録（超新星の直前の宇宙を覚えておく）
  const fx = !silent && !auto && resetFx("nova"); // 演出（p52）：手で起こした超新星だけ
  if (auto && !silent) autoNovaFx();
  let g = rollGain();
  if (S.cometBoost > 0 && g > 0) { g *= 2; S.cometBoost--; }
  // 残光の長さは、終わった周回の長さで決まる（周回が短いほど、残光も短い）
  const glowLen = Math.min(AFTERGLOW_TIME, S.runTime * AFTERGLOW_RATIO);
  const sg = safeNum(g);
  const rec = recNow(), recOld = recMult(); // 暗黒の記録（構造が消える前に数える）
  const recUp = rec > (S.dkRec || 0);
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
    ? L(`はじめての超新星！ 星屑 +${fmt(g)}。下の星屑ショップで強化を買おう`, `Your first supernova! +${fmt(g)} stardust. Buy upgrades in the Stardust shop below`)
    : L(`超新星！ 星屑 +${fmt(g)}`, `Supernova! +${fmt(g)} stardust`) + (recUp && recMultFor(rec) > recOld ? L(`・暗黒物質 ×${recFmt(recOld)} → ×${recFmt(recMultFor(rec))}（宇宙の網が広がった）`, ` · Dark matter ×${recFmt(recOld)} → ×${recFmt(recMultFor(rec))} (the Cosmic Web grew)`) : ""));
  const keep = Object.assign(keepMeta(), {
    stardust: S.stardust + g, stardustTotal: S.stardustTotal + g, supernovas: S.supernovas + 1,
    cycleStardust: S.cycleStardust + g, bhNotified: S.bhNotified, bhTime: S.bhTime, bhNovas: S.bhNovas + 1, cycleMsSeen: S.cycleMsSeen, cometBoost: S.cometBoost, koku: S.koku, ringPause: S.ringPause, alignLeft: S.alignLeft, alignStart: S.alignStart, alignCount: S.alignCount, rings: S.rings, up: S.up, autoOn: S.autoOn, novaSeen: true,
  });
  const prevAmt = S.amt.slice(), prevDk = S.dkN.slice();
  S = Object.assign(freshState(), keep);
  if (inflKeepDark()) S.dkN = prevDk.map(n => Math.floor(n * inflKeepDark())); // モノポール3段目
  if (recUp) S.dkRec = rec;
  S.afterglow = glowLen;
  S.afterglowMax = glowLen;
  if (law("f_birth")) S.birthLeft = 30 + 10 * law("f_birth"); // 星の産声
  // なごりの宇宙：岩と惑星の一部が残る（買った数は0に戻るので、値段は安いまま）。
  // 恒星・銀河まで残すと、超新星のすぐあとにまた超新星を起こせて連鎖してしまうので（17-1）、岩と惑星だけ
  if (law("remnant")) {
    const keepRate = (5 + 5 * law("remnant")) / 100;
    for (let i = 0; i < 2; i++) S.amt[i] = Math.max(S.amt[i], Math.floor(prevAmt[i] * keepRate));
  }
  reheat(); // 再加熱（インフレーション）
  if (!silent && !auto) { if (!fx) flash(); save(); }
}

// 1分あたりに稼げる星屑（今超新星したら）
const runRate = () => S.runTime > 0 && snGain() > 0 ? snExpected() / S.runTime * 60 : 0;
// 獲得量は恒星10倍ごとに+1なので、効率は「+1されるたびに跳ねて、次の+1まで下がる」をくり返す。
// 最後に+1されたときの効率が、それまでの最高に届かなかったら、粘るほど損している合図
// ヒントはブラックホールを作ったあと、設定でONのときだけ（最初は自分でタイミングを決めてほしいので）
const hintActive = () => S.blackholes > 0 && S.hintOn !== false;
const pastPeak = () => S.runLastBase >= 2 && S.runJumpRate < S.runBestRate * 0.98;
const fmtTime = sec => L(`${Math.floor(sec / 60)}分${String(Math.floor(sec % 60)).padStart(2, "0")}秒`, `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`);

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
  const fx = resetFx("bh"); // 演出（p52）：吸い込まれる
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
  reheat(); inflStartStardust(); // 再加熱・星屑を持って始まる（インフレーション）
  const msg = S.blackholes === ODD_UNLOCK_BH ? L(`ブラックホール！ 質量 +${fmt(g)}。質量ショップに上級の部品「はみ出し歯車」が出てきた`, `Black hole! +${fmt(g)} mass. The advanced part "Odd Gear" is now in the Mass shop`) : L(`ブラックホール！ 質量 +${fmt(g)}`, `Black hole! +${fmt(g)} mass`);
  // 自動形成が消えたときの1行は見落とされないように、説明カードなどが閉じてから出す（最初のブラックホールでは説明カードが出るため）
  if (autoLost > 0) toastWhenFree(`${msg}\n` + L("自動形成もリセットされた。星屑ショップで買い直せるよ", "Auto-form was reset too. You can buy it again in the Stardust shop"), 6000);
  else toast(msg);
  if (!fx) flash(true);
  save();
  buildTiers();
}

// ビッグクランチで消えないもの（設定・記録・法則カードまわり）
const CRUNCH_KEYS = ["tut", "obs", "firstPullDone", "nebulaSeen", "helpSeen", "hist", "stats", "seenVersion", "chooseOnCrunch", "starsCaught", "costV3", "flashOn", "notation", "speed", "last", "hintOn", "supernovas", "stardustTotal", "memV2", "compV2",
  "seeds", "cards", "laws", "pity", "lastPull", "autoNovaOn", "autoNovaAt", "autoOn", "windBoost", "newSeen", "hintsShown", "dm", "dmTotal", "dup", "dmSpent", "fuseSeen", "fuseOpen", "fused", "fuseDone", "fuseClue", "inflations", "infl", "inflTotal", "iup", "inflTime", "inflDust", "dkRec", "dmMade", "mv"];
// ビッグクランチと「法則を変えて作り直す」で共通の、宇宙のリセット
const keepAutomationNow = () => S.crunches >= 1;
const keepRingsNow = () => mlvl(DARK_UNLOCK_IDS[0]) > 0; // 1回目のビッグクランチのあとからは、自動化が消えない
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
  // 暗黒の解放（小惑星帯）を買ったら、中間・外側の円盤も残る（部品は買い直し）。15-2
  if (keepRingsNow()) { mup.ring1 = mlvl("ring1"); mup.ring2 = mlvl("ring2"); }
  Object.assign(k, { crunches: S.crunches, crunchSeen: true, novaSeen: true, bhSeen: true, up, mup }, extra);
  S = Object.assign(freshState(), k);
  reheat(); inflStartStardust(); // 再加熱・星屑を持って始まる（インフレーション）
}
function bigCrunch() {
  const g = seedGainFor(S.runPeak);
  if (g <= 0 || !crunchMassOk()) return;
  const choose = S.chooseOnCrunch !== false;
  sfx("crunch");
  const fx = resetFx("crunch"); // 演出（p52）：1つの点につぶれて、また爆発する
  pushHist("crunch", { no: S.crunches + 1, t: Math.round(S.crunchTime), bhs: S.blackholes, g: safeNum(g) });
  markFirst("crunch");
  resetUniverse({ seeds: S.seeds + g, crunches: S.crunches + 1 });
  const newDark = DARK.find(d => d.at === S.crunches);
  if (newDark) toastWhenFree(L(`質量ショップに「暗黒の解放：${newDark.name}」が並んだ（質量${newDark.mass}）`, `"Unlock Dark: ${newDark.name}" is now in the Mass shop (${newDark.mass} mass)`), 6000);
  if (choose) { S.choosing = true; S.lawDraft = S.laws.slice(); }
  toast(L(`ビッグクランチ！ 宇宙の種 +${fmt(g)}`, `Big Crunch! +${fmt(g)} universe seeds`));
  if (!fx) flash(true);
  save();
  buildTiers();
  if (choose) {
    // 演出があるときは、法則を選ぶ画面を演出のあとにふわっと出す（画面はもう開いていて、押せる。見えるのが遅れるだけ）
    $("chooser").classList.toggle("fx-late", !!fx);
    openChooser();
  }
}
// インフレーション：ビッグクランチと同じリセット。暗黒物質の強化は残す（p34-2。強化の値段は指数で上がるので、
// 買い直しは暗黒物質10万くらい＝代金100万よりずっと軽く、リセットする意味が薄かった。「暗黒の記憶」もやめた）。
// 円盤はビッグクランチと同じ（小惑星帯の解放を買っていれば中間・外側の円盤が残る。Yaira「クランチの回数が残るなら円盤も残すべき」p34-1）。
// 残すもの：法則カード・合成・ビッグクランチの回数・暗黒の解放・宇宙の種・払った残りの暗黒物質・インフラトン（CRUNCH_KEYS）
function inflation() {
  if (!inflReady()) return;
  const g = inflGain(), paid = S.dmMade; // p45：履歴・トーストは「生まれた量」
  sfx("crunch");
  const fx = resetFx("infl"); // 演出（p52）：一気に膨らむ
  markFirst("infl");
  countStat("infl");
  // 時間の記録（p34-5）：前のインフレーションから（1回目は遊び始めてから）
  const t = Math.round(Math.max(0, S.inflTime || 0));
  pushHist("infl", { no: S.inflations + 1, t, dm: safeNum(paid), g });
  if (t > 0 && (!S.stats.best.inflCycle || t < S.stats.best.inflCycle)) S.stats.best.inflCycle = t;
  const mvPre = mvBeforeInfl(); // マルチバース（p47）：持ち越し・始まりが速い
  resetUniverse({ dm: 0, infl: Math.round((S.infl + g) * 100) / 100, inflTotal: Math.round((S.inflTotal + g) * 100) / 100, inflations: S.inflations + 1, inflTime: 0, inflDust: 0, dkRec: 0, dmMade: 0 });
  const mvMsg = mvAfterInfl(mvPre, g);
  toast(L(`インフレーション！ 暗黒物質 ${dmFmt(paid)} が宇宙を一気に膨らませた。インフラトン +${efFmt(g)} e-fold`, `Inflation! ${dmFmt(paid)} dark matter ballooned the universe in an instant. +${efFmt(g)} e-fold of inflaton`) + (mvMsg ? "\n" + mvMsg : ""));
  if (!fx) flash(true);
  save();
  buildTiers();
}
// 3つの問題の強化を1段買う
function buyInfl(id) {
  const lv = ilv(id), c = INFL_COSTS[lv];
  if (c === undefined || !inflCan(c)) return;
  S.infl = Math.max(0, Math.round((S.infl - c) * 100) / 100);
  S.iup[id] = lv + 1;
  sfx("shop");
  const line = INFL_LINES.find(l => l.id === id);
  if (lv + 1 === INFL_COSTS.length) {
    toast(inflSolvedAll()
      ? L("3つの問題を全部解いた！ インフレーションタブの一番下から、マルチバースを開ける", "All three problems solved! You can open the Multiverse at the bottom of the Inflation tab")
      : L(`${line.name}を解いた！`, `${line.name} solved!`));
    if (!inflSolvedAll()) sfx("pull", "e");
  }
  save();
}
// 下書きの法則で宇宙を作り直す（ビッグクランチと同じリセット、宇宙の種はもらえない）
function rebuildUniverse() {
  if (!draftChanged()) return;
  const laws = currentDraft().slice();
  const fx = resetFx("rebuild"); // 演出（p52）：ビッグクランチの小さい版
  resetUniverse({ laws, lawDraft: null });
  toast(L("新しい法則で宇宙を作り直した", "Rebuilt the universe with the new laws"));
  if (!fx) flash(true);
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
    h.textContent = L("進み具合に関わる変更があります", "Some changes affect your progress");
    box.appendChild(h);
    const ul = document.createElement("ul");
    ul.className = "notice-list reset";
    notes.forEach(t => { const li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
    box.appendChild(ul);
  }
  news.forEach(c => {
    const h = document.createElement("p");
    h.className = "notice-ver num";
    h.textContent = L(`バージョン ${c.v}（${c.date}）`, `Version ${c.v} (${c.date})`);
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
  else if (d.length < lawSlots() && cardLv(id) && !fuseConflict(id, d)) d.push(id);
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
    toast(L(`自動形成の記憶：ブラックホールで消えた自動形成が戻った（Lv${back}）`, `Auto-form memory: the auto-form you lost to the black hole is back (Lv${back})`));
  }
  if (u.dark && u.id !== DARK_UNLOCK_IDS[0]) toast(L(`暗黒タブで構造「${DARK[DARK_UNLOCK_IDS.indexOf(u.id)].name}」が作れるようになった`, `You can now build "${DARK[DARK_UNLOCK_IDS.indexOf(u.id)].name}" on the Dark tab`));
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
const autoActive = i => i < lvl("auto") && S.autoOn;
// 自動形成：解放された段を、上の段から順に買う。ただし1回の買い物は今の塵のAUTO_BUDGET以下だけ
let autoTimer = 0;
function autoBuy(dt) {
  const n = lvl("auto");
  if (n === 0 || !S.autoOn) return;
  autoTimer += dt;
  if (autoTimer < (lawNoAuto() ? SILENT_AUTO_SEC : 0.5)) return;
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
  // 999999 が「1000.00K」「10.00e5」にならないように、表示が繰り上がるときだけ次の桁にする（16-2）
  let e = Math.floor(Math.log10(n));
  if ((n / Math.pow(10, e)).toFixed(2) === "10.00") e++;
  let g = Math.floor(Math.floor(Math.log10(n)) / 3);
  if ((n / Math.pow(10, g * 3)).toFixed(2) === "1000.00") g++;
  if (S.notation === "suffix" && g < SUF.length) {
    return (n / Math.pow(10, g * 3)).toFixed(2) + SUF[g];
  }
  return (n / Math.pow(10, e)).toFixed(2) + "e" + e;
}

// 略記の何番目の単位か（fmt と同じ繰り上がり。1000未満は0）
function sufIndex(n) {
  if (!(n >= 1000) || !isFinite(n)) return 0;
  let g = Math.floor(Math.floor(Math.log10(n)) / 3);
  if ((n / Math.pow(10, g * 3)).toFixed(2) === "1000.00") g++;
  return g;
}
// 塵の下の「前の単位 › 今の単位 › 次の単位」（18-2）。今の単位がまん中に来るように帯をすべらせる。
// 略記を選んでいないとき・Dc を超えて指数で出ているときは出さない
const UL_LABELS = ["1", ...SUF.slice(1), "e36"];
let ulLastG = null;
function renderUnitLadder(n) {
  const box = $("unitLadder"), g = sufIndex(n);
  const show = S.notation === "suffix" && isFinite(n) && g < SUF.length;
  box.hidden = !show;
  if (!show) { ulLastG = null; return; }
  if (g === ulLastG) return;
  const strip = $("ulStrip");
  if (!strip.childElementCount) strip.innerHTML = UL_LABELS.map(u => `<span class="ul-cell">${u}</span>`).join("");
  const w = strip.firstElementChild.getBoundingClientRect().width || 38;
  const first = ulLastG === null; // 開いた直後・表示を切り替えた直後は、すべらせずにそのまま置く
  if (first) strip.style.transition = "none";
  strip.style.transform = `translateX(${(1 - g) * w}px)`;
  [...strip.children].forEach((c, k) => { c.classList.toggle("cur", k === g); c.classList.toggle("nx", k === g + 1); }); // 矢印は今の単位の前後だけ
  if (first) { void strip.offsetWidth; strip.style.transition = ""; }
  ulLastG = g;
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
    else tutStart(0); // はじめて遊ぶ：チュートリアルから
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
      S.iup = Object.assign(freshIup(), isPlainObj(d.iup) ? d.iup : {});
      S.mv = mvSanitize(d.mv);
      // p45：インフラトンは「生まれた暗黒物質の合計」で決まるようにした。前のセーブは合計がないので、今持っている量から数え始める（もらえる量は減らない）
      S.dmMade = Math.max(+S.dmMade || 0, +S.dm || 0);
      if (!(d.dupV2 && d.dupV3) && DUPGRADES.some(u => S.dup[u.id] > 0)) {
        // 暗黒物質の強化の値段と効果を変えたので、強化をLv0に戻して、使った暗黒物質を全部返す（試作版p22〜p24で買った分）
        const r = S.dmSpent || 0;
        S.dm += r;
        S.dmSpent = 0;
        S.dup = freshDup();
        migrationNotes.push(L(`暗黒物質の強化の値段が変わったため、強化をLv0に戻し、使った暗黒物質 ${dmFmt(r)} を全部返しました。`, `Dark matter upgrade prices changed, so they were reset to Lv0 and all ${dmFmt(r)} dark matter you spent was returned.`));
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
        if (refund > 0 || S.dust > 10) migrationNotes.push(L(`輝き・重力の値段が変わったため、輝き・重力をLv0に戻し、星屑 ${fmt(refund)} を払い戻しました。今の周回（塵と岩〜銀河）もやり直しになっています。`, `Glow and Gravity prices changed, so they were reset to Lv0 and ${fmt(refund)} stardust was refunded. Your current run (dust and rocks to galaxies) was restarted too.`));
        S.stardust += refund;
        S.up.glow = 0; S.up.gravity = 0;
        const f = freshState();
        ["dust", "amt", "bought", "runPeak", "runTime", "runBestRate", "runLastBase", "runJumpRate", "crunchNotified"].forEach(k => S[k] = f[k]);
        S.costV3 = true;
      }
      if (!Array.isArray(d.laws)) S.laws = [];
      if (!Array.isArray(d.fused)) S.fused = [];
      if (!isPlainObj(d.fuseDone)) S.fuseDone = {};
      if (!isPlainObj(d.fuseClue)) S.fuseClue = {};
      // 知らない法則（新しい版で足されたカードなど）は外す
      S.laws = S.laws.filter(id => lawById(id));
      if (S.lawDraft) S.lawDraft = S.lawDraft.filter(id => lawById(id));
      if (!Array.isArray(d.lawDraft)) S.lawDraft = null;
      if (!S.mup.autoNova && d.autoNovaAt === 5) S.autoNovaAt = 3; // 初期値を5→3に変えたので、まだ使っていない人は3に
      if (d.runTime === undefined) S.runTime = 0;
      if (!Array.isArray(d.rings)) S.rings = [0, 0, 0];
      if (!Array.isArray(d.equip)) S.equip = [null, null, null];
      if (!d.helpSeen) markKnownHelp();
      if (d.firstPullDone === undefined) S.firstPullDone = Object.keys(S.cards || {}).length > 0;
      // 円盤が刻になる前のセーブ：周回数はそのままだけど、1周ごとの効果が変わったことを知らせる
      if (d.koku === undefined && (d.blackholes > 0) && Array.isArray(d.rings) && d.rings.some(x => x > 0)) {
        migrationNotes.push(L("降着円盤の仕組みが変わりました（刻・直列・部品）。円盤の回転数はそのままですが、中間と外側の円盤の1回転ごとの効果が変わったので、円盤の倍率が少し下がることがあります。", "Accretion disks work differently now (ticks, alignments, parts). Your turns are kept, but the middle and outer disks give a different amount per turn, so disk multipliers may drop a little."));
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
          migrationNotes.push(L(`「円盤を加速」がなくなって部品に変わったので、加速に使った質量 ${fmt(r)} を返しました。`, `"Speed up disk" was replaced by parts, so the ${fmt(r)} mass you spent on it was refunded.`));
        }
      }
      if (d.cycleStardust === undefined) S.cycleStardust = S.stardustTotal; // ブラックホール追加前のセーブ
      if (!d.compV2 && S.up.compress > 0) { // 圧縮を値上げしたので、旧価格（1, 2, 3…）で払い戻してLv0に戻す
        let r = 0;
        for (let lv = 0; lv < Math.min(S.up.compress, 5); lv++) r += 1 + lv;
        S.stardust += r;
        migrationNotes.push(L(`圧縮の値段が変わったため、圧縮をLv0に戻し、星屑 ${fmt(r)} を払い戻しました。`, `Compression prices changed, so it was reset to Lv0 and ${fmt(r)} stardust was refunded.`));
        S.up.compress = 0;
      }
      if (!d.memV2 && S.up.memory > 0) {
        let r = 0;
        for (let lv = 0; lv < S.up.memory; lv++) r += 4 * Math.pow(4, lv);
        S.stardust += r;
        migrationNotes.push(L(`恒星の記憶の仕組みが変わったため、恒星の記憶をLv0に戻し、星屑 ${fmt(r)} を払い戻しました。`, `Stellar Memory works differently now, so it was reset to Lv0 and ${fmt(r)} stardust was refunded.`));
        S.up.memory = 0;
      }
      if (S.up.compress > 5) {
        let r = 0;
        for (let lv = 5; lv < S.up.compress; lv++) r += 3 * Math.pow(2, lv);
        S.stardust += r;
        migrationNotes.push(L(`圧縮の上限がLv5になったため、超えた分の星屑 ${fmt(r)} を払い戻しました。`, `Compression now caps at Lv5, so ${fmt(r)} stardust for the extra levels was refunded.`));
        S.up.compress = 5;
      }
      if (d.up && d.up.primal) { // 廃止した「原始の塵」の分は星屑で払い戻す
        let r = 0;
        for (let lv = 0; lv < d.up.primal; lv++) r += Math.pow(3, lv);
        S.stardust += r;
        migrationNotes.push(L(`「原始の塵」をなくしたため、星屑 ${fmt(r)} を払い戻しました。`, `"Primal Dust" was removed, so ${fmt(r)} stardust was refunded.`));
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
// ===== 書き出しを短くする（「COSMOS3:」から始まる。今の書き出しは下の COSMOS4 でさらに短くしたもの） =====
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
  "fuseSeen", "fuseOpen", "fused", "fuseDone", "fuseClue", "birthLeft", "f_vortex", "f_scale", "f_birth",
  "f_glow", "f_rain", "f_cycle", "f_grand", "f_bloom", "alignStart",
  "dDark", "tut",
  "inflations", "infl", "inflTotal", "iup", "hor", "flat", "mono", "inflTime",
  "inflDust", "dkRec", "dmMade",
  "f_path", "f_trail", "f_frost", "f_hush", "f_well", "f_lens",
  "mv", "open", "bubbles", "pend", "slots", "sel", "frac", "de", "deTotal", "born", "nextId", "autoT",
  "lam", "age", "life", "fed", "acc", "rg", "rs", "kd", "bg", "bs", "ext", "nx",
  "pops", "flow", "flowId", "fastNext", "natT",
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
// 書き出し（COSMOS4）。COSMOS3 の読み込み（unpackSave）は前の書き出しのために残してある
function packSave() {
  const t = JSON.parse(JSON.stringify(S));
  delete t.last; // 読み込んだときに今の時刻になる
  t.obs = Object.keys(t.obs || {}).filter(k => t.obs[k]); // 観測した日時は使っていないので、名前だけにする
  const f = JSON.parse(JSON.stringify(freshState())); f.obs = [];
  const d = saveDiff(t, f);
  d.seenVersion = S.seenVersion; // 省くと「読み込んだ版の数字」になって、お知らせが出なくなるので必ず書く
  if (d.obs) d.obs = d.obs.map(toCode).join(",");
  const json = JSON.stringify(rowsDelta(packRows(codeTree(d)), false), roundNum);
  const body = b32encode(deflateRaw(new TextEncoder().encode(json)));
  return SAVE_PREFIX4 + body + saveCheck(body);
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
// ===== COSMOS4（COSMOS3 をさらに短くしたもの） =====
// COSMOS3 との違い：
//  ① 項目名だけでなく、値の文字（カードの名前など）も SAVE_WORDS の記号にする
//     表にない文字はそのまま。たまたま記号と同じ形の文字・「~」で始まる文字だけ「~」を付ける
//  ② 履歴の番号（no）は、1つ目だけそのまま書いて、あとは前との差にする（10076,10075,10074 → 10076,1,1）
//  ③ LZW のかわりに deflate（zip と同じ縮め方）で縮める。下の deflateRaw / inflateRaw は外の道具を使わない自前のもの
//  base32・確かめ用の2文字は COSMOS3 と同じ（大文字・小文字や 0/O・1/l を取り違えても読める）
const SAVE_PREFIX4 = "COSMOS4:";
const valToCode = v => typeof v !== "string" ? v
  : WORD_TO_CODE.has(v) ? WORD_TO_CODE.get(v)
  : (CODE_TO_WORD.has(v) || v[0] === "~") ? "~" + v : v;
const valFromCode = v => typeof v !== "string" ? v
  : v[0] === "~" ? v.slice(1) : (CODE_TO_WORD.get(v) || v);
const codeTree = v => Array.isArray(v) ? v.map(codeTree)
  : isPlainObj(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [toCode(k), codeTree(x)])) : valToCode(v);
const decodeTree = v => Array.isArray(v) ? v.map(decodeTree)
  : isPlainObj(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [fromCode(k), decodeTree(x)])) : valFromCode(v);
// 履歴の番号の列を「前との差」にする／戻す（列の全部が整数のときだけ。読むときも同じ条件で戻す）
function rowsDelta(v, back) {
  if (Array.isArray(v)) { v.forEach(x => rowsDelta(x, back)); return v; }
  if (!isPlainObj(v)) return v;
  if (Array.isArray(v["@"]) && Array.isArray(v.r)) {
    const j = v["@"].indexOf(WORD_TO_CODE.get("no"));
    if (j >= 0 && v.r.every(row => Number.isInteger(row[j]))) {
      if (back) for (let i = 1; i < v.r.length; i++) v.r[i][j] = v.r[i - 1][j] - v.r[i][j];
      else for (let i = v.r.length - 1; i > 0; i--) v.r[i][j] = v.r[i - 1][j] - v.r[i][j];
    }
    v.r.forEach(row => rowsDelta(row, back));
    return v;
  }
  for (const k in v) rowsDelta(v[k], back);
  return v;
}

// --- deflate（生の deflate・RFC 1951） ---
const DF_LBASE = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];
const DF_LEXT = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
const DF_DBASE = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];
const DF_DEXT = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
const DF_CLORD = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
// 出てくる回数から、長さが limit 以下のハフマン符号の長さを作る
function dfLengths(freq, limit) {
  let f = freq.slice();
  for (;;) {
    const len = new Array(f.length).fill(0);
    const nodes = []; // [回数, 葉の番号 or -1, 子1, 子2]
    f.forEach((x, i) => { if (x > 0) nodes.push({ w: x, s: i }); });
    if (nodes.length === 0) return len;
    if (nodes.length === 1) { len[nodes[0].s] = 1; return len; }
    let q = nodes.slice().sort((a, b) => a.w - b.w);
    while (q.length > 1) {
      const a = q.shift(), b = q.shift();
      const n = { w: a.w + b.w, a, b };
      let i = 0; while (i < q.length && q[i].w <= n.w) i++;
      q.splice(i, 0, n);
    }
    let max = 0;
    const walk = (n, d) => { if (n.s !== undefined) { len[n.s] = d; if (d > max) max = d; } else { walk(n.a, d + 1); walk(n.b, d + 1); } };
    walk(q[0], 0);
    if (max <= limit) return len;
    f = f.map(x => x > 0 ? (x >> 1) + 1 : 0); // 長すぎたら回数をならしてやり直す
  }
}
// 長さから符号を作る（deflate は符号を逆向きに書くので、ひっくり返しておく）
function dfCodes(len) {
  const max = Math.max(0, ...len), count = new Array(max + 1).fill(0), next = new Array(max + 2).fill(0);
  for (const l of len) if (l) count[l]++;
  for (let b = 1, c = 0; b <= max; b++) { c = (c + count[b - 1]) << 1; next[b] = c; }
  return len.map(l => { if (!l) return 0; let c = next[l]++, r = 0; for (let i = 0; i < l; i++) { r = (r << 1) | (c & 1); c >>= 1; } return r; });
}
function deflateRaw(data) {
  const n = data.length, out = []; let acc = 0, nb = 0;
  const bits = (v, k) => { acc |= v << nb; nb += k; while (nb >= 8) { out.push(acc & 255); acc >>>= 8; nb -= 8; } };
  // 1. 前に出てきた同じ並びを探す（データが小さいので、前を全部見る）
  const head = new Map(), prev = new Int32Array(n).fill(-1);
  const key = i => data[i] | (data[i + 1] << 8) | (data[i + 2] << 16);
  let ins = 0; // ここより前の位置は登録済み
  const upTo = i => { for (; ins < i; ins++) if (ins + 2 < n) { const k = key(ins); prev[ins] = head.has(k) ? head.get(k) : -1; head.set(k, ins); } };
  const best = i => {
    upTo(i);
    let bl = 0, bd = 0;
    if (i + 2 >= n) return [0, 0];
    for (let p = head.has(key(i)) ? head.get(key(i)) : -1, tries = 0; p >= 0 && i - p <= 32768 && tries < 4096; p = prev[p], tries++) {
      let l = 0; while (l < 258 && i + l < n && data[p + l] === data[i + l]) l++;
      if (l > bl) { bl = l; bd = i - p; if (l === 258) break; }
    }
    return bl >= 3 ? [bl, bd] : [0, 0];
  };
  const syms = []; // [文字] か [長さ, 距離]
  for (let i = 0; i < n;) {
    const [l, d] = best(i);
    if (l && l < 32 && i + 1 < n && best(i + 1)[0] > l) { syms.push([data[i]]); i++; continue; } // 1つ先の方が長く取れるなら、今は1文字だけ
    if (l) { syms.push([l, d]); i += l; } else { syms.push([data[i]]); i++; }
  }
  // 2. 記号に直して回数を数える
  const lsym = l => { let s = 0; while (s < 28 && DF_LBASE[s + 1] <= l) s++; return s; };
  const dsym = d => { let s = 0; while (s < 29 && DF_DBASE[s + 1] <= d) s++; return s; };
  const lf = new Array(286).fill(0), df = new Array(30).fill(0);
  const coded = syms.map(s => {
    if (s.length === 1) { lf[s[0]]++; return s; }
    const a = lsym(s[0]), b = dsym(s[1]); lf[257 + a]++; df[b]++; return [s[0], s[1], a, b];
  });
  lf[256]++;
  if (!df.some(x => x)) df[0] = 1;
  const ll = dfLengths(lf, 15), dl = dfLengths(df, 15);
  if (ll.filter(x => x).length === 1) ll[ll[0] ? 1 : 0] = 1;
  const lc = dfCodes(ll), dc = dfCodes(dl);
  let hlit = 286; while (hlit > 257 && !ll[hlit - 1]) hlit--;
  let hdist = 30; while (hdist > 1 && !dl[hdist - 1]) hdist--;
  // 3. 符号の長さの表を、くり返しをまとめて書く（16・17・18）
  const all = ll.slice(0, hlit).concat(dl.slice(0, hdist)), rle = [];
  for (let i = 0; i < all.length;) {
    const v = all[i]; let r = 1; while (i + r < all.length && all[i + r] === v) r++;
    if (v === 0 && r >= 3) { const k = Math.min(r, 138); rle.push(k >= 11 ? [18, k - 11, 7] : [17, k - 3, 3]); i += k; }
    else if (v !== 0 && r >= 4) { rle.push([v]); const k = Math.min(r - 1, 6); rle.push([16, k - 3, 2]); i += 1 + k; }
    else { rle.push([v]); i++; }
  }
  const cf = new Array(19).fill(0); for (const x of rle) cf[x[0]]++;
  const cl = dfLengths(cf, 7), cc = dfCodes(cl);
  let hclen = 19; while (hclen > 4 && !cl[DF_CLORD[hclen - 1]]) hclen--;
  // 4. 書く（最後のブロック・動的ハフマン）
  bits(1, 1); bits(2, 2);
  bits(hlit - 257, 5); bits(hdist - 1, 5); bits(hclen - 4, 4);
  for (let i = 0; i < hclen; i++) bits(cl[DF_CLORD[i]], 3);
  for (const x of rle) { bits(cc[x[0]], cl[x[0]]); if (x.length > 1) bits(x[1], x[2]); }
  for (const s of coded) {
    if (s.length === 1) { bits(lc[s[0]], ll[s[0]]); continue; }
    const [l, d, a, b] = s;
    bits(lc[257 + a], ll[257 + a]); if (DF_LEXT[a]) bits(l - DF_LBASE[a], DF_LEXT[a]);
    bits(dc[b], dl[b]); if (DF_DEXT[b]) bits(d - DF_DBASE[b], DF_DEXT[b]);
  }
  bits(lc[256], ll[256]);
  if (nb > 0) out.push(acc & 255);
  return new Uint8Array(out);
}
function inflateRaw(src) {
  let pos = 0, acc = 0, nb = 0; const out = [];
  const bits = k => { while (nb < k) { if (pos >= src.length) throw new Error("inflate"); acc |= src[pos++] << nb; nb += 8; } const v = acc & ((1 << k) - 1); acc >>>= k; nb -= k; return v; };
  const table = len => { // 長さから「長さごとの数」と「並び」を作る（puff と同じ読み方）
    const count = new Array(16).fill(0), offs = new Array(16).fill(0), sym = [];
    for (const l of len) count[l]++;
    count[0] = 0; for (let i = 1; i < 16; i++) offs[i] = offs[i - 1] + count[i - 1];
    len.forEach((l, s) => { if (l) sym[offs[l]++] = s; });
    return { count, sym };
  };
  const decode = h => {
    let code = 0, first = 0, index = 0;
    for (let l = 1; l < 16; l++) {
      code |= bits(1); const c = h.count[l];
      if (code - c < first) return h.sym[index + (code - first)];
      index += c; first = (first + c) << 1; code <<= 1;
    }
    throw new Error("inflate");
  };
  let fixedL = null, fixedD = null, last = 0;
  do {
    last = bits(1); const type = bits(2);
    if (type === 0) {
      acc = 0; nb = 0;
      const len = src[pos] | (src[pos + 1] << 8); pos += 4;
      for (let i = 0; i < len; i++) out.push(src[pos++]);
      continue;
    }
    let L, D;
    if (type === 1) {
      if (!fixedL) {
        const l = []; for (let i = 0; i < 288; i++) l.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8);
        fixedL = table(l); fixedD = table(new Array(30).fill(5));
      }
      L = fixedL; D = fixedD;
    } else if (type === 2) {
      const hlit = bits(5) + 257, hdist = bits(5) + 1, hclen = bits(4) + 4;
      const cl = new Array(19).fill(0); for (let i = 0; i < hclen; i++) cl[DF_CLORD[i]] = bits(3);
      const C = table(cl), lens = [];
      while (lens.length < hlit + hdist) {
        const s = decode(C);
        if (s < 16) lens.push(s);
        else if (s === 16) { if (!lens.length) throw new Error("inflate"); const p = lens[lens.length - 1]; for (let r = 3 + bits(2); r > 0; r--) lens.push(p); }
        else for (let r = s === 17 ? 3 + bits(3) : 11 + bits(7); r > 0; r--) lens.push(0);
      }
      L = table(lens.slice(0, hlit)); D = table(lens.slice(hlit, hlit + hdist));
    } else throw new Error("inflate");
    for (;;) {
      const s = decode(L);
      if (s < 256) out.push(s);
      else if (s === 256) break;
      else {
        const a = s - 257; if (a >= 29) throw new Error("inflate");
        const l = DF_LBASE[a] + bits(DF_LEXT[a]);
        const b = decode(D); if (b >= 30) throw new Error("inflate");
        const d = DF_DBASE[b] + bits(DF_DEXT[b]);
        if (d > out.length) throw new Error("inflate");
        for (let i = 0; i < l; i++) out.push(out[out.length - d]);
      }
    }
  } while (!last);
  return new Uint8Array(out);
}
function unpackSave4(text) {
  const t = text.toLowerCase().replace(/o/g, "0").replace(/[il]/g, "1");
  const body = t.slice(0, -2);
  if (t.length < 3 || saveCheck(body) !== t.slice(-2)) throw new Error("check");
  const json = new TextDecoder().decode(inflateRaw(b32decode(body)));
  const d = decodeTree(unpackRows(rowsDelta(JSON.parse(json), true)));
  if (typeof d.obs === "string") {
    const now = Date.now(), o = {};
    for (const c of d.obs.split(",")) if (c) o[fromCode(c)] = now;
    d.obs = o;
  }
  return saveFill(JSON.parse(JSON.stringify(freshState())), d);
}
// 書き出した文字列（「COSMOS4:」などから全部）を読んで中身にする。時間は進めない
function readSaveText(text) {
  const t = text.replace(/\s+/g, "");
  const head = t.slice(0, 8).toUpperCase();
  if (head === SAVE_PREFIX4) return unpackSave4(t.slice(8));
  if (head === SAVE_PREFIX3) return unpackSave(t.slice(8));
  if (head === SAVE_PREFIX) return JSON.parse(new TextDecoder().decode(b32decode(t.slice(8))));
  if (head === OLD_PREFIX) {
    const body = t.slice(8);
    try {
      return JSON.parse(decodeURIComponent(escape(atob(body))));
    } catch (e) {
      // 前の形式は大文字・小文字の区別が必要。全部小文字（大文字）になっていたら直せない
      if (body === body.toLowerCase() || body === body.toUpperCase()) throw new Error("case");
      throw e;
    }
  }
  throw new Error("prefix");
}
function exportSave() {
  clampState();
  return packSave();
}
function importSave(text) {
  // 途中に改行や空白が入っても読めるようにする（readSaveText の中で取り除く）
  const d = readSaveText(text);
  if (typeof d !== "object" || !d || !Array.isArray(d.amt)) throw new Error("shape");
  applySave(d);
  S.last = Date.now(); // 別の端末の留守時間を二重に数えないように
}
async function wipe() {
  S = freshState();
  tutStart(0); // 最初からやり直すときも、チュートリアルから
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
  mvAway = mvOpen() ? { de: 0, gone: 0, up: 0, born: 0 } : null; // マルチバース：留守中に届いた暗黒エネルギー・つぶれた泡
  try { for (let k = 0; k < steps; k++) { tick(dt); autoNova(true); } } finally { var mvGot = mvAway; mvAway = null; }
  if (awayNova) {
    pushHist("nova", { no: S.supernovas, n: awayNova.n, t: Math.round(awayNova.t), g: awayNova.g, away: 1 });
    awayNova = null;
  }
  const gained = S.dust - before;
  const dmGot = S.dm - dmBefore;
  const dmLine = (dmGot > 0 ? "\n" + L(`暗黒物質 +${dmFmt(dmGot)}`, `+${dmFmt(dmGot)} dark matter`) : "")
    + (mvGot && (mvGot.de > 0 || mvGot.gone || mvGot.up || mvGot.born) ? "\n" + L(`暗黒エネルギー +${deFmt(mvGot.de)}`, `+${deFmt(mvGot.de)} dark energy`) + (mvGot.gone ? L(`（消えた泡 ${mvGot.gone}つ）`, ` (${mvGot.gone} ${mvGot.gone === 1 ? "bubble" : "bubbles"} faded)`) : "") + (mvGot.born ? L(`（生まれた泡 ${mvGot.born}つ）`, ` (${mvGot.born} ${mvGot.born === 1 ? "bubble" : "bubbles"} born)`) : "") + (mvGot.up ? L(`（★が上がった ${mvGot.up}回）`, ` (stars went up ${mvGot.up}×)`) : "") : "");
  if (S.supernovas > novasBefore) {
    toast(L(`留守中に超新星爆発が ${S.supernovas - novasBefore} 回起きた`, `${S.supernovas - novasBefore} supernovas happened while you were away`) + dmLine);
    return;
  }
  if (gained > 0) {
    const mins = sec >= 3600 ? (sec / 3600).toFixed(1) + L("時間", " h") : Math.max(1, Math.round(sec / 60)) + L("分", " min");
    toast(L(`留守中（${mins}）に塵が +${fmt(gained)}`, `While you were away (${mins}): +${fmt(gained)} dust`) + dmLine);
  }
}

// ===== UI =====
const $ = id => document.getElementById(id);

// ===== HTMLに書いてある文章の英語 =====
// 起動時に、文字の部分と aria-label などを、この表で置き換える（日本語のときは何もしない）
const HTML_EN = {
  "宇宙インクリメンタル（仮）": "Cosmic Incremental (working title)",
  "別のタブで開かれています": "Open in another tab",
  "セーブが上書きされないように、このタブは止めてあります。": "This tab is paused so your save doesn't get overwritten.",
  "このタブで遊ぶ": "Play in this tab",
  "アップデートのお知らせ": "What's new",
  "詳しく読む": "Read more",
  "手引きにもどる": "Back to the guide",
  "音を鳴らす？": "Turn on sound?",
  "超新星爆発や流れ星をつかまえたときなどに、効果音が鳴るよ。あとから設定タブでも変えられる。": "Sound effects play for supernovas, catching shooting stars, and more. You can change this later in Settings.",
  "鳴らす": "Sound on",
  "鳴らさない": "No sound",
  "ビッグクランチ": "Big Crunch",
  "新しい宇宙の法則を選ぶ": "Choose the laws of your new universe",
  "選んでいる間は、宇宙の時間は止まっている。": "Time in the universe is paused while you choose.",
  "0 宇宙の種": "0 universe seeds",
  "ガチャを引く": "Draw a card",
  "この宇宙の法則": "Laws of this universe",
  "合成のレシピ": "Fusion recipes",
  "この法則で宇宙を始める": "Start the universe with these laws",
  "前回と同じ法則で始める": "Start with the same laws as last time",
  "新しいバージョンがあります": "A new version is available",
  "更新する": "Update",
  "塵": "dust",
  "毎秒 0": "0 / sec",
  "このブラウザではセーブできていません。": "Your progress isn't being saved in this browser.",
  "閉じると進み具合が消えます。設定タブの「書き出す」で控えを取っておくか、別のブラウザで開いてね。": "It will be lost when you close the page. Make a backup with \"Export\" in Settings, or try another browser.",
  "書き出しへ": "Go to export",
  "タップ！": "Tap!",
  "物質": "Matter",
  "？？？": "???",
  "設定": "Settings",
  "まとめて作る": "Build all",
  "？": "?",
  "＋": "+",
  "自動形成 ON": "Auto-form ON",
  "まとめて形成": "Form all",
  "0 星屑": "0 stardust",
  "恒星を集めて起こすと、物質がリセットされて星屑が手に入る。星屑で強化を買おう。": "Collect stars to go supernova. Your matter resets and you get stardust. Spend it on upgrades.",
  "超新星爆発を起こすといいこと": "Why go supernova?",
  "超新星爆発を起こす": "Go supernova",
  "自動超新星": "Auto-supernova",
  "最近の超新星": "Recent supernovas",
  "星屑ショップ": "Stardust shop",
  "0 質量": "0 mass",
  "星屑を集めて作ると、星屑ショップまでリセットされて質量が手に入る。": "Collect stardust to create a black hole. Even the Stardust shop resets, and you get mass.",
  "ブラックホールを作る": "Create a black hole",
  "最近のブラックホール": "Recent black holes",
  "降着円盤": "Accretion disks",
  "部品を付け替える": "Change parts",
  "やめる": "Cancel",
  "これに付け替える": "Apply these parts",
  "質量ショップ": "Mass shop",
  "1回の周回で塵を大量に貯めて、質量を持っていると起こせる。全部リセットされて、宇宙の種が手に入る。": "Needs a huge amount of dust in a single run, plus mass in hand. Everything resets, and you get universe seeds.",
  "ビッグクランチを起こす": "Trigger the Big Crunch",
  "最近のビッグクランチ": "Recent Big Crunches",
  "最近のインフレーション": "Recent inflations",
  "マイルストーン": "Milestones",
  "ガチャ": "Card draw",
  "法則": "Laws",
  "カードを選ぶと次の宇宙の下書きになる。": "Picking cards drafts your next universe.",
  "この法則で宇宙を作り直す": "Rebuild the universe with these laws",
  "下書きを元に戻す": "Reset the draft",
  "宇宙の手引き": "Cosmic guide",
  "宇宙の記録": "Records",
  "宇宙の図鑑": "Cosmic catalog",
  "法則カード": "Law cards",
  "更新履歴": "Changelog",
  "画面の色": "Screen colors",
  "自動は端末の設定に合わせる。この端末だけの設定": "Auto follows your device. Saved on this device only",
  "ダーク": "Dark",
  "ライト": "Light",
  "自動": "Auto",
  "数字の表記": "Number format",
  "略記は K / M / B…、指数は 1.23e45": "Short is K / M / B…, scientific is 1.23e45",
  "一覧": "list",
  "略記": "Short",
  "指数": "Scientific",
  "文字の大きさ": "Text size",
  "画面の文字の大きさ。この端末だけの設定": "How big the text is. Saved on this device only",
  "小": "S",
  "中": "M",
  "大": "L",
  "特大": "XL",
  "演出の派手さ": "Effects",
  "リセットや流れ星の演出の大きさ。この端末だけの設定": "How big the effects for resets and shooting stars are. Saved on this device only",
  "控えめ": "Subtle",
  "ふつう": "Normal",
  "派手": "Wild",
  "効果音": "Sound effects",
  "超新星爆発や流れ星などで音を鳴らすか。この端末だけの設定": "Play sounds for supernovas, shooting stars, and so on. Saved on this device only",
  "音の大きさ": "Volume",
  "画面のフラッシュ": "Screen flash",
  "手で超新星爆発やビッグクランチを起こしたとき、ブラックホールを作ったときに画面を光らせるか。自動超新星では光らない": "Flash the screen when you trigger a supernova or Big Crunch yourself, or create a black hole. Auto-supernovas don't flash",
  "法則を選ぶ画面": "Law selection screen",
  "ビッグクランチのあとに、ガチャと法則を選ぶ画面を出すか。OFFなら前回と同じ法則でそのまま始まる": "Show the card draw and law selection screen after a Big Crunch. When OFF, the new universe starts with the same laws",
  "起こしどきのヒント": "Timing hint",
  "「粘るより超新星爆発を起こした方が速そう」を出すか。ブラックホールを作ると出るようになる": "Show \"Going supernova now looks faster than waiting\". Appears after your first black hole",
  "開発用スピード": "Dev speed",
  "バランス確認用。遊んでいる間だけ速くなる": "For balance testing. Only speeds up while the page is open",
  "セーブデータの書き出し・読み込み": "Export / import save",
  "「書き出す」で今のセーブが下の欄に出て、コピーされる。別の端末やページで欄に貼り付けて「読み込む」と続きから遊べる": "\"Export\" puts your save in the box below and copies it. Paste it on another device or page and press \"Import\" to continue from there",
  "書き出す": "Export",
  "読み込む": "Import",
  "セーブデータを消す": "Delete save data",
  "最初からやり直す": "Start over from the beginning",
  "消去": "Delete",
  "直列": "Alignment",
  "0 暗黒物質": "0 dark matter",
  "物質を代償にして構造を作ると、暗黒物質が生まれる。構造は超新星爆発で消えるけど、暗黒物質と強化はビッグクランチでも消えない。": "Pay with matter to build structures, and they produce dark matter. Supernovas clear structures, but dark matter and upgrades are kept even through Big Crunches.",
  "構造": "Structures",
  "暗黒物質の強化": "Dark matter upgrades",
  "上限なし。どれかを強化すると、ほかの強化の値段も少し上がる。": "No cap. Upgrading one makes the others a little pricier.",
  "強化を振り直す": "Respec upgrades",
  "暗黒物質の説明": "About dark matter",
  // aria-label など
  "今の宇宙の様子": "Your universe right now",
  "訪問者": "Visitor",
  "流れ星をつかまえる": "Catch the shooting star",
  "物質と節目の説明": "About matter and milestones",
  "超新星の説明": "About supernovas",
  "基準を下げる": "Lower the threshold",
  "基準を上げる": "Raise the threshold",
  "ブラックホールと降着円盤": "Black hole and accretion disks",
  "ブラックホールの説明": "About black holes",
  "周期の節目の説明": "About cycle milestones",
  "降着円盤の説明": "About accretion disks",
  "直列の説明": "About alignment",
  "部品の説明": "About parts",
  "ビッグクランチの説明": "About the Big Crunch",
  "法則カードの説明": "About law cards",
  "ここにセーブの文字列が出る／貼り付ける": "Your save text appears here / paste one here",
};
function applyHtmlLang() {
  if (!EN) return;
  document.documentElement.lang = "en";
  document.title = HTML_EN[document.title] || document.title;
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walk.nextNode()) nodes.push(walk.currentNode);
  for (const n of nodes) {
    const t = n.nodeValue.trim();
    if (t && HTML_EN[t] !== undefined) n.nodeValue = n.nodeValue.replace(t, HTML_EN[t]);
  }
  for (const a of ["aria-label", "title", "placeholder", "alt"]) {
    document.querySelectorAll(`[${a}]`).forEach(e => { const v = e.getAttribute(a); if (HTML_EN[v] !== undefined) e.setAttribute(a, HTML_EN[v]); });
  }
}
applyHtmlLang();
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
        <div class="tier-name"><span class="tname"></span><span class="mult num"></span><span class="auto-chip" hidden>${L("自動", "Auto")}</span></div>
        <div class="tier-info num info"></div>
        <div class="tier-progress"><span></span></div>
        <div class="tier-info num ms"></div>
      </div>
      <div class="tier-buttons">
        <button class="buy primary one"><span class="num">${L("1個", "×1")}</span><small class="num"></small></button>
        <button class="buy ten"><span class="num">${L("10個", "×10")}</span><small class="num"></small></button>
        <button class="buy max"><span class="num"></span><small class="num"></small></button>
      </div>`;
    row.querySelector(".one").addEventListener("click", () => { buy(i, 1); render(); });
    row.querySelector(".ten").addEventListener("click", () => { buy(i, 10); render(); });
    row.querySelector(".max").addEventListener("click", () => { buy(i, "max"); render(); });
    row.querySelector(".info").addEventListener("click", () => { if (unlocked(i)) tapNum(L(`持っている${t.name}`, `${t.name} you have`), Math.floor(S.amt[i])); });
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
// 手持ちの CHEAP_FRAC 以下で買えるものに「ほぼタダ」の印（p44。Yaira が暗黒物質をインフラトン用に貯めて、ほぼタダの強化を買っていなかった）
const CHEAP_FRAC = 0.01;
const CHEAP_TAG = `<span class="cheap-tag" hidden>${L("ほぼタダ", "Almost free")}</span>`;
const isCheap = (cost, have) => cost <= have * CHEAP_FRAC;
function buildShop() {
  const wrap = $("shop");
  wrap.innerHTML = "";
  shopEls.length = 0;
  UPGRADES.forEach(u => {
    const row = document.createElement("div");
    row.className = "up";
    row.innerHTML = `
      <div class="up-name">${u.name}<span class="lv num"></span>${CHEAP_TAG}</div>
      <div class="up-desc">${u.desc}</div>
      <div class="up-effect num"></div>
      <button class="buy sd"><span>${L("強化", "Buy")}</span><small class="num"></small></button>`;
    row.querySelector("button.buy").addEventListener("click", () => { buyUpgrade(u); render(); });
    wrap.appendChild(row);
    shopEls.push({ row, cheap: row.querySelector(".cheap-tag"), lv: row.querySelector(".lv"), effect: row.querySelector(".up-effect"), btn: row.querySelector("button.buy"), cost: row.querySelector("button.buy small") });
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
    if (blocked) el.effect.textContent = L("冷えた宇宙の法則で買えない", "Unavailable under the Cold Universe law");
    else el.effect.innerHTML = maxed ? `<b>${u.effect(lv)}</b>${L("（最大）", " (max)")}` : `${u.effect(lv)} → <b>${u.effect(lv + 1)}</b>`;
    const c = u.cost(lv);
    el.cost.textContent = L(`${fmt(c)} 星屑`, `${fmt(c)} stardust`);
    el.btn.disabled = blocked || maxed || S.stardust < c;
    el.cheap.hidden = el.btn.disabled || !isCheap(c, S.stardust);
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
      <button class="buy mass"><span>${u.dark ? L("解放", "Unlock") : L("強化", "Buy")}</span><small class="num"></small></button>`;
    // 説明の中に？ボタンがあるので、強化ボタンは .buy で探す
    row.querySelector("button.buy").addEventListener("click", () => { buyMassUpgrade(u); render(); });
    mw.appendChild(row);
    mshopEls.push({ row, lv: row.querySelector(".lv"), effect: row.querySelector(".up-effect"), btn: row.querySelector("button.buy"), cost: row.querySelector("button.buy small") });
  });
}
// ===== 暗黒タブの表示 =====
// 入れ子の倍率の表示（大きくなるので1000からは fmt）
const nestFmt = x => x < 1000 ? x.toFixed(x < 10 ? 2 : 1) : fmt(x);
function darkDescHtml(k) {
  const d = DARK[k], tn = TIERS[d.from].name, up = d.up ? DUPGRADES.find(u => u.id === d.up).name : null;
  const above = DARK[k + 1], below = DARK[k - 1];
  const main = k === 0
    ? L(`${tn}を代償に作る。1つで暗黒物質 毎秒 ${d.dm}。${above.name}で強まる`, `Paid with ${plural(tn).toLowerCase()}. Each makes ${d.dm} dark matter / sec. Boosted by ${plural(above.name)}`)
    : L(`${tn}を代償に作る。1つごとに${below.name}の効果 +${Math.round(NEST_C * 100)}%${above ? `。${above.name}で強まる` : ""}`, `Paid with ${plural(tn).toLowerCase()}. Each adds +${Math.round(NEST_C * 100)}% to ${plural(below.name)}${above ? `. Boosted by ${plural(above.name)}` : ""}`);
  const per = (synPer(k) + (inflSyn() ? inflSyn() * Math.log(DARK_R) / Math.log(d.synR || 2) : 0)) * 100;
  const syn = up
    ? L(`相性：<b>${up}</b>（1つごとに効果 +${per.toFixed(2)}%。${synSoftN(k)}個から先はゆっくり）`, `Pairs with: <b>${up}</b> (+${per.toFixed(2)}% effect each; slower past ${synSoftN(k)})`)
    : L("相性：なし（いちばん上の構造）", "Pairs with: none (the top structure)");
  return `${main}<br>${syn}`;
}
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
      <div class="up-desc">${darkDescHtml(k)}</div>
      <div class="up-effect num"></div>
      <div class="dk-btns">
        <button class="buy dk" data-n="1"><span>${L("1つ作る", "Build 1")}</span><small class="num"></small></button>
        <button class="buy dk" data-n="max"><span>${L("作れるだけ", "Build max")}</span><small class="num"></small></button>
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
      <div class="up-name">${u.name}<span class="lv num"></span>${CHEAP_TAG}</div>
      <div class="up-desc">${u.desc}</div>
      <div class="up-effect num"></div>
      <button class="buy dkm"><span>${L("強化", "Buy")}</span><small class="num"></small></button>`;
    row.querySelector("button.buy").addEventListener("click", () => { buyDup(u.id); render(); });
    uw.appendChild(row);
    dupEls.push({ row, cheap: row.querySelector(".cheap-tag"), lv: row.querySelector(".lv"), effect: row.querySelector(".up-effect"), btn: row.querySelector("button.buy"), cost: row.querySelector("button.buy small") });
  });
}
let respecArmedAt = -1e9; // 振り直しは2回押し（1回目で確認の文に変わる）
$("dkFuseBtn").addEventListener("click", () => { buyFuseOpen(); render(); });
// 構造をまとめて作る：解放してある構造を、それぞれ作れるだけ作る（構造ごとに代償の物質が違うので、順番は関係ない）
function buildDarkAll(silent) { // silent：マルチバースの「自動でまとめて作る」（音・お知らせ・保存なし）
  if (!darkOpen()) return 0;
  let n = 0;
  DARK.forEach((d, k) => {
    if (!darkUnlocked(k)) return;
    const m = darkMax(k);
    if (m <= 0) return;
    const c = darkBulk(k, m);
    if (!(S.amt[d.from] >= c)) return;
    S.amt[d.from] -= c;
    S.dkN[k] = dkN(k) + m;
    n += m;
  });
  if (n && !silent) { sfx("buy"); toast(L(`構造を${n}個まとめて作った`, `Built ${n} ${n === 1 ? "structure" : "structures"}`)); save(); }
  return n;
}
const canBuildDarkAny = () => DARK.some((d, k) => darkUnlocked(k) && darkMax(k) > 0);
$("dkBuildAll").addEventListener("click", () => { buildDarkAll(); render(); });
// ===== インフレーションタブ（p34） =====
let inflArmedAt = -1e9; // 起こすのは2回押し（1回目で確認の文に変わる）
const inflEls = {};
function buildInflUI() {
  const box = $("inBody");
  box.innerHTML = `
    <p class="sn-text">${L("宇宙の始まりの一瞬に、宇宙を一気に膨らませる。インフラトンで「3つの問題」を解いていくと、次の宇宙が楽になる。", "Inflate the universe in an instant, right at its very beginning. Spend inflaton to solve the \"three problems\" and make your next universes easier.")}<button class="help-q" data-help="inflation" aria-label="${L("インフレーションの説明", "About inflation")}">${L("？", "?")}</button></p>
    <div class="dk-fuse in-go">
      <div class="law-name">${L("インフレーションを起こす", "Trigger inflation")}</div>
      <div class="fuse-line" id="inDust"></div>
      <div class="fuse-line" id="inDm"></div>
      <div class="fuse-line" id="inGain"></div>
      <button class="action" id="inBtn" type="button"></button>
      <p class="tier-info" id="inKeep"></p>
    </div>
    <h2 class="shop-title">${L("3つの問題", "The three problems")}</h2>
    <p class="sn-text">${L("系統ごとに5段。1段買うと次の段が見える。5段目でその問題が解ける。", "Five steps per line. Buy a step to see the next. The 5th step solves that problem.")}</p>
    <div id="inLines"></div>
    <div class="dk-fuse in-limit"><div id="inLimit"></div><button class="action" id="mvOpenBtn" type="button" hidden></button></div>`;
  inflEls.lines = INFL_LINES.map(l => {
    const wrap = document.createElement("div");
    wrap.className = "in-line";
    wrap.innerHTML = `<div class="in-head"><span class="in-name">${l.name}</span><span class="in-sub">${l.sub}</span><span class="lv num"></span></div>
      <ul class="in-done"></ul>
      <div class="up in-next">
        <div class="up-name"></div>
        <div class="up-desc"></div>
        <button class="buy inm"><span>${L("買う", "Buy")}</span><small class="num"></small></button>
      </div>`;
    wrap.querySelector("button.buy").addEventListener("click", () => { buyInfl(l.id); render(); });
    $("inLines").appendChild(wrap);
    return { l, wrap, lv: wrap.querySelector(".lv"), done: wrap.querySelector(".in-done"), next: wrap.querySelector(".in-next"),
      nextName: wrap.querySelector(".in-next .up-name"), nextDesc: wrap.querySelector(".in-next .up-desc"),
      btn: wrap.querySelector("button.buy"), cost: wrap.querySelector("button.buy small"), shown: -1 };
  });
  $("mvOpenBtn").addEventListener("click", () => {
    mvOpenNow();
    render();
    if (mvOpen()) { const t = document.querySelector('.tab[data-tab="dark4"]'); if (t) t.click(); render(); }
  });
  $("inBtn").addEventListener("click", () => {
    if (!inflReady()) return;
    if (performance.now() - inflArmedAt < 4000) { inflArmedAt = -1e9; inflation(); }
    else inflArmedAt = performance.now();
    render();
  });
}
function renderInfl() {
  const tab = $("inflTab");
  const open = inflOpen();
  tab.textContent = open ? L("インフレーション", "Inflation") : L("？？？", "???");
  tab.classList.toggle("locked", !open);
  tab.classList.toggle("ready", inflReady() || INFL_LINES.some(l => ilv(l.id) < INFL_COSTS.length && inflCan(INFL_COSTS[ilv(l.id)])));
  if ($("panel-dark3").hidden) return;
  $("inAmount").textContent = L(`インフラトン ${efFmt(S.infl)} e-fold`, `${efFmt(S.infl)} e-fold of inflaton`);
  const dustOk = inflDustOk(), g = inflGain(), dmOk = g >= 1;
  $("inDust").textContent = (dustOk ? "✓ " : "") + (S.inflDust && S.runPeak < INFL_DUST
    ? L(`1回の周回で塵 ${fmt(INFL_DUST)}：この宇宙で届いた（次のインフレーションまで残る）`, `${fmt(INFL_DUST)} dust in a single run: reached in this universe (kept until your next inflation)`)
    : L(`1回の周回で塵 ${fmt(INFL_DUST)}：この周回の最高 ${fmt(S.runPeak)}`, `${fmt(INFL_DUST)} dust in a single run: best this run ${fmt(S.runPeak)}`));
  $("inDust").classList.toggle("ok", dustOk);
  $("inDm").textContent = (dmOk ? "✓ " : "") + (dmOk
    ? L(`このインフレーションで生まれた暗黒物質 ${dmFmt(S.dmMade)} がインフラトンに変わる（この2倍なら +${efFmt(inflGainFor(S.dmMade * 2))}。強化に使っても減らない）`, `The ${dmFmt(S.dmMade)} dark matter made since your last inflation turns into inflaton (twice as much would give +${efFmt(inflGainFor(S.dmMade * 2))}; spending it on upgrades doesn't lower this)`)
    : L(`生まれた暗黒物質 ${dmFmt(inflDmCost())} で 1 e-fold：このインフレーションで ${dmFmt(S.dmMade)}（強化に使っても減らない）`, `${dmFmt(inflDmCost())} dark matter made gives 1 e-fold: ${dmFmt(S.dmMade)} so far this inflation (spending it on upgrades doesn't lower this)`));
  $("inDm").classList.toggle("ok", dmOk);
  const n = (S.fused || []).length;
  const gm = inflGainMult();
  $("inGain").textContent = L(`もらえるインフラトン：+${efFmt(g)} e-fold（暗黒物質が16倍で2倍${gm > 1 ? `・倍率 ×${+gm.toFixed(2)}` : ""}）`, `Inflaton you'll get: +${efFmt(g)} e-fold (2× for 16× the dark matter${gm > 1 ? ` · ×${+gm.toFixed(2)}` : ""})`);
  const armed = performance.now() - inflArmedAt < 4000;
  const b = $("inBtn");
  b.disabled = !inflReady();
  b.classList.toggle("armed", armed && inflReady());
  b.textContent = armed && inflReady() ? L("もう一度押すと起こす", "Tap again to trigger") : L("インフレーションを起こす", "Trigger inflation");
  $("inKeep").textContent = L("残る：法則カード・合成・ビッグクランチの回数・暗黒の解放・暗黒物質の強化・宇宙の種・円盤（ビッグクランチと同じ）。リセット：物質〜質量・星屑・部品・暗黒の構造・暗黒物質（0に戻る。生まれた量がインフラトンに変わる）",
    "Kept: law cards, fusions, Big Crunch count, dark unlocks, dark matter upgrades, universe seeds, disks (same as a Big Crunch). Reset: matter through mass, stardust, parts, dark structures, dark matter (back to 0; the amount made turns into inflaton)");
  inflEls.lines.forEach(e => {
    const lv = ilv(e.l.id), max = INFL_COSTS.length;
    e.lv.textContent = lv >= max ? L(" 解いた！", " Solved!") : ` ${lv}/${max}`;
    e.wrap.classList.toggle("solved", lv >= max);
    if (e.shown !== lv) {
      e.shown = lv;
      e.done.innerHTML = "";
      e.l.steps.slice(0, lv).forEach(t => { const li = document.createElement("li"); li.textContent = "✓ " + t; e.done.appendChild(li); });
    }
    e.next.hidden = lv >= max;
    if (lv < max) {
      e.nextName.textContent = L(`${lv + 1}段目`, `Step ${lv + 1}`);
      e.nextDesc.textContent = e.l.steps[lv];
      e.cost.textContent = `${INFL_COSTS[lv]} e-fold`;
      e.btn.disabled = !inflCan(INFL_COSTS[lv]);
    }
  });
  const lim = $("inLimit");
  lim.textContent = !inflSolvedAll() ? L("3つの問題を全部解くと……？", "Solve all three problems and...?")
    : mvOpen() ? L("マルチバースは開いている（暗黒側の4つ目のタブ）", "The Multiverse is open (the 4th tab on the dark side)")
    : L("3つの問題を全部解いた。宇宙の外で、泡がふくらみはじめている……", "All three problems are solved. Beyond the universe, bubbles are starting to swell...");
  const mb = $("mvOpenBtn");
  mb.hidden = !inflSolvedAll() || mvOpen();
  mb.textContent = L("マルチバースを開く", "Open the Multiverse");
}
// ===== マルチバースタブ（p47・p48 で作り直し） =====
let mvRelArm = { id: 0, t: -1e9 }; // 手放すのは2回押し
let mvListKey = "", mvMoreId = 0;  // mvMoreId：くわしく開いている泡
function buildMvUI() {
  const box = $("mvBody");
  box.innerHTML = `
    <p class="sn-text mv-intro">${L("泡宇宙に暗黒物質を注ごう。注いでいる泡の効果が、この宇宙に効く。注ぐほど★が上がって強くなる。", "Pour dark matter into a bubble universe. The bubble you pour into lends its effect to this universe, and grows stronger as its stars go up.")}<button class="help-q" data-help="multiverse" aria-label="${L("マルチバースの説明", "About the Multiverse")}">${L("？", "?")}</button></p>
    <div class="dk-fuse mv-next" id="mvNext"><div class="mv-next-text" id="mvNextText"></div><div class="mv-bar star" id="mvNextBarBox"><i id="mvNextBar"></i></div></div>
    <div class="mv-frac"><span class="mv-frac-l">${L("注ぐ割合", "Pour")}</span><input type="range" id="mvFrac" min="0" max="${MV_FRAC_MAX * 100}" step="10" aria-label="${L("泡に注ぐ割合", "Share poured into the bubble")}"><span class="num" id="mvFracVal"></span></div>
    <p class="mv-frac-note" id="mvFracNote"></p>
    <div class="dk-fuse mv-pend" id="mvPend" hidden></div>
    <h2 class="shop-title">${L("泡宇宙", "Bubble universes")} <span class="mv-slots num" id="mvSlots"></span></h2>
    <p class="tier-info mv-nat" id="mvNat"></p>
    <div id="mvList"></div>
    <h2 class="shop-title">${L("この宇宙への効果", "Effects on this universe")}</h2>
    <div class="tier-info" id="mvEffects"></div>
    <h2 class="shop-title">${L("暗黒エネルギーで買う", "Spend dark energy")}</h2>
    <div class="up"><div class="up-name">${L("枠を増やす", "More slots")}</div><div class="up-desc" id="mvSlotDesc"></div>
      <button class="buy mvm" data-act="slot"><span>${L("買う", "Buy")}</span><small class="num" id="mvSlotCost"></small></button></div>
    <div class="up"><div class="up-name">${L("泡を生む", "Spawn a bubble")}</div><div class="up-desc" id="mvSpawnDesc"></div>
      <button class="buy mvm" data-act="spawn"><span>${L("買う", "Buy")}</span><small class="num" id="mvSpawnCost"></small></button></div>`;
  $("mvFrac").addEventListener("input", e => { S.mv.frac = Math.min(MV_FRAC_MAX, Math.max(0, +e.target.value / 100)); render(); });
  $("mvFrac").addEventListener("change", () => save());
  box.addEventListener("click", e => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) {
      const card = e.target.closest(".mv-b");
      if (card) { mvMoreId = mvMoreId === +card.dataset.id ? 0 : +card.dataset.id; render(); }
      return;
    }
    if (btn.disabled) return;
    const id = +btn.dataset.id, k = +btn.dataset.k, act = btn.dataset.act;
    if (act === "sel") { S.mv.sel = id; save(); }
    else if (act === "ext") mvBuyExt(id);
    else if (act === "pop") {
      if (mvRelArm.id === id && performance.now() - mvRelArm.t < 4000) { mvRelArm = { id: 0, t: -1e9 }; mvPop(id); }
      else mvRelArm = { id, t: performance.now() };
    }
    else if (act === "swap") mvSwap(id, k);
    else if (act === "decline") mvDecline(k);
    else if (act === "slot") mvBuySlot();
    else if (act === "spawn") mvBuySpawn();
    render();
  });
}
const mvLifeTag = b => mvShort(b) ? L("短命", "Short-lived") : L("長命", "Long-lived");
function mvCardHtml(b) {
  const k = mvKind(b), more = b.id === mvMoreId;
  return `<div class="mv-b ${mvShort(b) ? "neg" : "pos"}${b.id === S.mv.sel ? " sel" : ""}${more ? " more" : ""}" data-id="${b.id}">
    <div class="mv-orb" data-f="orb"></div>
    <div class="mv-info">
      <div class="mv-head"><b>${L(`泡 #${b.id}`, `Bubble #${b.id}`)}</b><span class="mv-kind">${MV_KIND_ICON[k]} ${MV_KIND_NAME[k]}</span><span class="mv-star" data-f="star"></span></div>
      <div class="mv-eff" data-f="eff"></div>
      <div class="mv-pop" data-f="pop"></div>
      <div class="mv-row"><span class="mv-bl">${L("次の★", "Next ★")}</span><div class="mv-bar star"><i data-f="starbar"></i></div><span class="mv-bv num" data-f="starleft"></span></div>
      <div class="mv-row"><span class="mv-bl">${mvLifeTag(b)}</span><div class="mv-bar life"><i data-f="lifebar"></i></div><span class="mv-bv num" data-f="life"></span></div>
      <div class="mv-btns"><button class="action mv-selbtn" data-act="sel" data-id="${b.id}" type="button"></button><button class="action mv-popbtn" data-act="pop" data-id="${b.id}" type="button"></button><span class="mv-hint">${more ? L("▲ とじる", "▲ Less") : L("▼ くわしく", "▼ More")}</span></div>
      ${more ? `<div class="mv-more">
        <div class="mv-line">Λ ${(b.lam < 0 ? "−" : "+") + Math.abs(b.lam).toFixed(2)}${L("：", ": ")}${mvShort(b) ? L("短命。暗黒エネルギーを多くためて、つぶれるときにまとめて届ける", "Short-lived. Stores lots of dark energy and sends it all when it collapses") : L(`長命。${MV_PERIOD / 60}分ごとに暗黒エネルギーを届ける`, `Long-lived. Sends dark energy every ${MV_PERIOD / 60} minutes`)}</div>
        <div class="mv-line" data-f="de"></div>
        <div class="mv-line" data-f="fed"></div>
        <div class="mv-btns">
          <button class="action" data-act="ext" data-id="${b.id}" type="button"></button>
        </div>
      </div>` : ""}
    </div>
  </div>`;
}
// 次の★まで、今の注ぎ方で何秒か（注いでいなければ Infinity）
function mvStarEta(b) {
  const ns = mvNextStar(b);
  if (!ns) return 0;
  const r = b.id === S.mv.sel ? mvPourRate() : 0;
  return r > 0 ? (ns[1] - b.fed) / r : Infinity;
}
const mvStarFrac = b => { const ns = mvNextStar(b); return ns ? Math.max(0, Math.min(1, (b.fed - ns[0]) / (ns[1] - ns[0]))) : 1; };
const mvNatLeft = () => Math.max(0, MV_NAT_SEC - (S.mv.natT || 0)); // 次の泡が自然に生まれるまで（秒）
// 次にやることを1行で
function mvNextLine() {
  const mv = S.mv, sel = mvSel();
  if (mv.pend.length) return { t: L("枠がいっぱいのところに新しい泡が来た。下で入れかえるか、見送ろう", "A new bubble arrived but your slots are full. Swap one out below, or let it go"), b: null };
  const soon = mv.bubbles.filter(b => mvShort(b) && b.life - b.age < 600).sort((a, c) => (a.life - a.age) - (c.life - c.age))[0];
  if (soon) return { t: L(`泡 #${soon.id} はあと${fmtDur(soon.life - soon.age)}で消える。割るなら今（${mvPopText(mvKind(soon), mvStar(soon))}）`, `Bubble #${soon.id} fades in ${fmtDur(soon.life - soon.age)}. Pop it now? (${mvPopText(mvKind(soon), mvStar(soon))})`), b: null };
  if (!mv.bubbles.length) return { t: L(`泡がない。あと${fmtDur(mvNatLeft())}で新しい泡が自然に生まれる（下の「泡を生む」でもすぐ生める）`, `No bubbles. A new one will be born on its own in ${fmtDur(mvNatLeft())} (or use "Spawn a bubble" below)`), b: null };
  if (!sel) return { t: L("泡の「ここに注ぐ」を押して、育てる泡を選ぼう", "Tap \"Pour here\" on a bubble to choose which one to grow"), b: null };
  if (mvFrac() <= 0) return { t: L(`泡 #${sel.id} を選んでいるけど、注ぐ割合が0％。つまみを右へ`, `Bubble #${sel.id} is selected, but you're pouring 0%. Slide the bar to the right`), b: null };
  const ns = mvNextStar(sel);
  if (!ns) {
    const other = mv.bubbles.find(b => mvStar(b) < 3);
    return { t: L(`泡 #${sel.id} は ★★★（いちばん上）。`, `Bubble #${sel.id} is at ★★★ (max). `) + (other ? L(`ほかの泡（#${other.id}）に注ごう`, `Pour into another bubble (#${other.id})`) : L("どの泡も★★★。次の泡が生まれるのを待とう", "Every bubble is maxed. Wait for new ones to be born")), b: null };
  }
  const eta = mvStarEta(sel), st = mvStar(sel) + 1;
  const lifeLeft = sel.life - sel.age;
  const warn = eta > lifeLeft ? L("（でも先に寿命が来そう）", " (but its life may run out first)") : "";
  return { t: L(`泡 #${sel.id} に注いでいる → ${mvStars(st)} まで あと${eta > 99 * 3600 ? "" : "約"}${mvEtaFmt(eta)}${warn}`, `Pouring into Bubble #${sel.id} → ${mvStars(st)} in ${eta > 99 * 3600 ? "" : "about "}${mvEtaFmt(eta)}${warn}`), b: sel };
}
function renderMv() {
  const tab = $("mvTab");
  const open = mvOpen();
  tab.textContent = open ? L("マルチバース", "Multiverse") : L("？？？", "???");
  tab.classList.toggle("locked", !open);
  tab.classList.toggle("ready", open && (S.mv.pend.length > 0 || !mvSel() || (S.mv.slots < MV_SLOTS_MAX && S.mv.de >= mvSlotCost()) || (!mvFull() && S.mv.de >= mvSpawnCost())));
  if (!open || $("panel-dark4").hidden) return;
  const mv = S.mv;
  const amt = $("mvAmount");
  amt.textContent = L(`${deFmt(mv.de)} 暗黒エネルギー`, `${deFmt(mv.de)} dark energy`);
  amt.classList.toggle("bump", performance.now() - mvBumpT < 900);
  // 次にやること
  const nx = mvNextLine();
  $("mvNextText").textContent = nx.t;
  $("mvNextBarBox").hidden = !nx.b;
  if (nx.b) $("mvNextBar").style.width = (mvStarFrac(nx.b) * 100).toFixed(1) + "%";
  // 蛇口
  const fr = $("mvFrac"), f = mvFrac();
  if (document.activeElement !== fr) fr.value = Math.round(f * 100);
  $("mvFracVal").textContent = `${Math.round(f * 100)}%`;
  $("mvFracNote").textContent = L(`生まれる暗黒物質のうち ${Math.round(f * 100)}％ が泡へ、残りが手持ちに。インフラトンは減らない。注ぐ先を変えると、効果は1分かけて満ちる`, `${Math.round(f * 100)}% of new dark matter goes to the bubble, the rest to you. Your inflaton isn't affected. After switching bubbles, the effect takes a minute to fill up`);
  // 泡の札（並び・開いている札が変わったときだけ作り直す）
  const pend = $("mvPend");
  pend.hidden = !mv.pend.length;
  const key = mv.bubbles.map(b => b.id).join(",") + "|" + mv.sel + "|" + mvMoreId + "|" + mv.pend.map(b => b.id).join(",") + "|" + LANG;
  if (key !== mvListKey) {
    mvListKey = key;
    $("mvList").innerHTML = mv.bubbles.length ? mv.bubbles.map(mvCardHtml).join("") : `<p class="hist-empty">${L("泡がない", "No bubbles")}</p>`;
    pend.innerHTML = mv.pend.length ? `<div class="law-name">${L("新しい泡が来た（枠がいっぱい）", "A new bubble arrived (slots full)")}</div>` +
      mv.pend.map((nb, k) => `<div class="mv-pend-row"><b>${L(`泡 #${nb.id}`, `Bubble #${nb.id}`)}</b>${L("：", ": ")}${MV_KIND_ICON[mvKind(nb)]} ${MV_KIND_NAME[mvKind(nb)]}${L("・", " · ")}${mvLifeTag(nb)}
        <div class="mv-btns">${mv.bubbles.map(b => `<button class="action" data-act="swap" data-id="${b.id}" data-k="${k}" type="button">${L(`#${b.id} と入れかえ`, `Swap with #${b.id}`)}</button>`).join("")}
        <button class="action" data-act="decline" data-k="${k}" type="button">${L("見送る", "Let it go")}</button></div></div>`).join("") +
      `<p class="tier-info">${L("見送ると、次のインフレーションで消える。枠が空けば自動で入る", "If you let it go, it disappears at your next inflation. It moves in on its own if a slot opens up")}</p>` : "";
  }
  $("mvSlots").textContent = `${mv.bubbles.length} / ${mv.slots}`;
  $("mvNat").textContent = mvFull() ? L("枠がいっぱいの間は、新しい泡は生まれない（枠が空くとまた生まれはじめる）", "No new bubbles are born while your slots are full (they start again once a slot opens)") : L(`次の泡が自然に生まれるまで あと${fmtDur(mvNatLeft())}（${MV_NAT_SEC / 60}分ごと）`, `Next bubble is born on its own in ${fmtDur(mvNatLeft())} (every ${MV_NAT_SEC / 60} min)`);
  const armed = performance.now() - mvRelArm.t < 4000;
  $("mvList").querySelectorAll(".mv-b").forEach(el => {
    const b = mv.bubbles.find(x => x.id === +el.dataset.id);
    if (!b) return;
    const q = n => el.querySelector(`[data-f="${n}"]`);
    const st = mvStar(b);
    q("orb").style.width = q("orb").style.height = (16 + st * 10) + "px";
    q("star").textContent = mvStars(st);
    const act = mvActive(), mine = act && act.b === b;
    q("eff").textContent = L("注いでいる間：", "While pouring: ") + mvKindText(mvKind(b), st) + (mine ? (act.f < 1 ? L(`（満ちるまで あと${Math.ceil((1 - act.f) * MV_RAMP)}秒）`, ` (full in ${Math.ceil((1 - act.f) * MV_RAMP)}s)`) : L("（効いている）", " (active)")) : "");
    el.classList.toggle("on", !!mine && act.f >= 1);
    q("pop").textContent = L("割ると：", "Pop it: ") + mvPopText(mvKind(b), st);
    el.querySelector(".mv-popbtn").textContent = armed && mvRelArm.id === b.id ? L("もう一度押すと割る", "Tap again to pop") : L("割る", "Pop");
    q("starbar").style.width = (mvStarFrac(b) * 100).toFixed(1) + "%";
    const eta = mvStarEta(b);
    q("starleft").textContent = !mvNextStar(b) ? L("最大", "Max") : eta === Infinity ? L("注いでいない", "Not pouring") : eta > 99 * 3600 ? mvEtaFmt(eta) : L(`約${mvEtaFmt(eta)}`, `~${mvEtaFmt(eta)}`);
    q("lifebar").style.width = (Math.max(0, 1 - b.age / b.life) * 100).toFixed(1) + "%";
    q("life").textContent = L(`あと${fmtDur(b.life - b.age)}`, `${fmtDur(b.life - b.age)} left`);
    const sb = el.querySelector(".mv-selbtn");
    sb.textContent = b.id === mv.sel ? L("注いでいる", "Pouring") : L("ここに注ぐ", "Pour here");
    sb.disabled = b.id === mv.sel;
    if (q("de")) {
      q("de").textContent = mvShort(b)
        ? L(`つぶれるときに +${deFmt(b.acc)} 暗黒エネルギー（今たまっている分。毎分 +${fmt(mvRate(b) * 60)}）`, `+${deFmt(b.acc)} dark energy when it collapses (stored so far; +${fmt(mvRate(b) * 60)} / min)`)
        : L(`次に届くまで ${fmtDur(b.nx - b.age)}（+${deFmt(b.acc)} 暗黒エネルギー。毎分 +${fmt(mvRate(b) * 60)}）`, `Next delivery in ${fmtDur(b.nx - b.age)} (+${deFmt(b.acc)} dark energy; +${fmt(mvRate(b) * 60)} / min)`);
      q("fed").textContent = L(`注いだ暗黒物質 ${dmFmt(b.fed)}`, `Dark matter poured ${dmFmt(b.fed)}`);
      const eb = el.querySelector('[data-act="ext"]');
      eb.textContent = L(`寿命 +${fmtDur(mvExtSec(b))}（${deFmt(mvExtCost(b))}）`, `Life +${fmtDur(mvExtSec(b))} (${deFmt(mvExtCost(b))})`);
      eb.disabled = mv.de < mvExtCost(b);
    }
  });
  $("mvSlotDesc").textContent = mv.slots >= MV_SLOTS_MAX ? L(`枠はいっぱいまで増やした（${MV_SLOTS_MAX}）`, `Slots are maxed (${MV_SLOTS_MAX})`) : L(`泡を持てる数 ${mv.slots} → ${mv.slots + 1}`, `Bubbles you can hold ${mv.slots} → ${mv.slots + 1}`);
  $("mvSlotCost").textContent = mv.slots >= MV_SLOTS_MAX ? "—" : deFmt(mvSlotCost());
  mvDisable("slot", mv.slots >= MV_SLOTS_MAX || mv.de < mvSlotCost());
  $("mvSpawnDesc").textContent = mvFull() ? L("枠が空いていないと生めない", "Needs a free slot") : L("新しい泡を1つ生む（効果の種類はランダム。値段はインフレーションで元に戻る）", "Spawn a new bubble (random effect; the price resets on inflation)");
  $("mvSpawnCost").textContent = deFmt(mvSpawnCost());
  mvDisable("spawn", mvFull() || mv.de < mvSpawnCost());
  const act = mvActive(), eff = [];
  if (act) eff.push(`${MV_KIND_ICON[act.k]} ${MV_KIND_NAME[act.k]} ${mvStars(act.t)}${L("：", ": ")}${mvKindText(act.k, act.t)}` + (act.f < 1 ? L(`（満ちるまで ${Math.round(act.f * 100)}％）`, ` (filling ${Math.round(act.f * 100)}%)`) : ""));
  if (S.mv.fastNext) eff.push(L(`次のインフレーションのあと、ブラックホール${MV_FAST[S.mv.fastNext]}回ぶん先から始まる（重さの泡を割った）`, `After your next inflation, start ${MV_FAST[S.mv.fastNext]} black ${MV_FAST[S.mv.fastNext] === 1 ? "hole" : "holes"} ahead (popped a mass bubble)`));
  $("mvEffects").innerHTML = eff.length ? eff.join("<br>") : L("今は何も効いていない（泡に注ぐと、その泡の効果が効く）", "Nothing active right now (pour into a bubble to use its effect)");
}
function mvDisable(act, d) { const b = $("mvBody").querySelector(`button[data-act="${act}"]`); if (b) b.disabled = d; }
// 合成タブ
function renderFuse() {
  const tab = $("fuseTab");
  tab.textContent = S.fuseOpen ? L("合成", "Fusion") : L("？？？", "???");
  tab.classList.toggle("locked", !S.fuseOpen);
  const can = S.fuseOpen && FUSES.some(f => S.fuseDone[f.id] && !S.fused.includes(f.id) && S.dm >= fuseCost(f.id));
  tab.classList.toggle("ready", can);
  if ($("panel-dark2").hidden) return;
  $("fuAmount").textContent = L(`${dmFmt(S.dm)} 暗黒物質`, `${dmFmt(S.dm)} dark matter`);
  $("fuIntro").textContent = L("レシピの2枚の法則カードを組み込んだ宇宙で、1回の周回の塵が目標に届くと、暗黒物質で新しい法則を合成できる。元の2枚は残る。合成したカードのレベルは材料の低いほうと同じで、材料のカードとは一緒に組み込めない。",
    "In a universe built with a recipe's two law cards, reach the dust goal in a single run, then spend dark matter to fuse a brand-new law. You keep both original cards. The fused card's level matches the lower of the two, and it can't be equipped together with them.");
  renderFuseList($("fuList"), false);
}
// 合成のレシピの一覧。inChooser＝ビッグクランチのあとの「法則を選ぶ画面」用（ボタンなし・まだ合成していないものだけ・選んでいる法則で2枚そろうか）
function renderFuseList(list, inChooser) {
  const draft = inChooser ? currentDraft() : S.laws;
  const rows = FUSES.filter(f => !inChooser || !S.fused.includes(f.id));
  const shown = f => (S.fuseClue[f.id] || []).length >= 2 && !S.fuseDone[f.id] && !S.fused.includes(f.id) && draft.includes(f.a) && draft.includes(f.b);
  // 中身が変わったときだけ作り直す（毎回作り直すと、指で押している間にボタンが入れ替わって押せなかった）
  const key = JSON.stringify([LANG, inChooser, draft, S.fused, S.fuseDone, S.fuseClue, rows.map(f => [Math.min(S.cards[f.a] || 0, S.cards[f.b] || 0), S.dm >= fuseCost(f.id), !inChooser && shown(f) ? fmt(S.runPeak) : 0])]);
  if (list.dataset.key === key) return;
  list.dataset.key = key;
  list.innerHTML = "";
  if (inChooser && !rows.length) {
    const p = document.createElement("p");
    p.className = "sn-text";
    p.textContent = L("合成できるものは全部合成した。", "You've fused every recipe.");
    list.appendChild(p);
  }
  rows.forEach(f => {
    const cost = fuseCost(f.id);
    const fused = S.fused.includes(f.id), done = !!S.fuseDone[f.id];
    const clue = S.fuseClue[f.id] || [];
    const lv = Math.min(S.cards[f.a] || 0, S.cards[f.b] || 0);
    const row = document.createElement("div");
    row.className = "law rar-f" + (fused ? " on" : "");
    const body = document.createElement("div");
    body.className = "law-body";
    const head = document.createElement("div");
    head.className = "law-head";
    const name = document.createElement("span");
    name.className = "law-name";
    name.textContent = fused || done ? f.name : L("？？？", "???");
    const meta = document.createElement("span");
    meta.className = "law-meta num";
    meta.textContent = fused ? L(`合成済み・Lv ${lv}`, `Fused · Lv ${lv}`) : done ? L("目標達成", "Goal reached") : "";
    head.append(name, meta);
    body.appendChild(head);
    const line = (cls, text) => { const e = document.createElement("div"); e.className = cls; e.textContent = text; body.appendChild(e); };
    if (fused || done) line("law-good num", `${L("＋", "+")} ${f.good(Math.max(1, lv))}`);
    if (!fused) {
      line("fuse-hint", L(`「${f.hint}」`, `"${f.hint}"`));
      const keys = [f.a, f.b].map(m => clue.includes(m) ? lawById(m).name : L("？？？", "???")).join(L(" ＋ ", " + "));
      line("fuse-line", L(`鍵：${keys}`, `Keys: ${keys}`) + (clue.length < 2 ? L("（鍵のカードを組み込んだ宇宙を作るとわかる）", " (found by building a universe with a key card)") : ""));
      if (clue.length >= 2 && !done) {
        const both = draft.includes(f.a) && draft.includes(f.b);
        line("fuse-line" + (both ? " ok" : ""), L(`目標：2枚を組み込んだ周回で塵 ${fmt(f.goal)}`, `Goal: ${fmt(f.goal)} dust in a run with both cards`) +
          (inChooser ? (both ? L("（選んでいる法則で2枚そろう）", " (both are in the laws you've picked)") : "")
          : both ? L(`（この周回の最高 ${fmt(S.runPeak)}）`, ` (best this run: ${fmt(S.runPeak)})`) : L("（今の宇宙には2枚そろっていない）", " (your current universe doesn't have both)")));
      }
    }
    row.appendChild(body);
    if (!fused && !inChooser) {
      const b = document.createElement("button");
      b.className = "buy law-btn dkm";
      b.innerHTML = `<span>${L("合成", "Fuse")}</span><small class="num">${L(`${dmFmt(cost)} 暗黒物質`, `${dmFmt(cost)} dark matter`)}</small>`;
      b.disabled = !done || S.dm < cost;
      b.addEventListener("click", () => { doFuse(f.id); render(); });
      row.appendChild(b);
    }
    list.appendChild(row);
  });
}
function renderDark() {
  const tab = $("darkTab");
  const open = darkOpen();
  tab.textContent = open ? L("暗黒", "Dark") : L("？？？", "???");
  tab.classList.toggle("locked", !open);
  // ほぼタダ（手持ちの1%以下）の強化があればタブに点（p44）
  tab.classList.toggle("ready", open && DUPGRADES.some(u => isCheap(dupCost(u.id), S.dm)));
  if ($("panel-dark").hidden) return;
  $("dkAmount").textContent = L(`${dmFmt(S.dm)} 暗黒物質`, `${dmFmt(S.dm)} dark matter`);
  const cm = darkCrunchMult();
  $("dkRate").textContent = L(`毎秒 +${dmFmt(dmRate())}`, `+${dmFmt(dmRate())} / sec`) + (mvSel() && mvFrac() > 0 ? L(`（うち${Math.round(mvFrac() * 100)}％は泡へ）`, ` (${Math.round(mvFrac() * 100)}% goes to a bubble)`) : "");
  // 内訳（p31）：構造ごとの量と、掛かっている倍率。何を増やせば暗黒物質が増えるかがわかるように
  const parts = dkN(0) > 0 ? [`${DARK[0].name} ${dmFmt(dkN(0) * DARK[0].dm)}`].concat(DARK.slice(1).map((d, j) => darkUnlocked(j + 1) && dkN(j + 1) > 0 ? `${d.name} ×${nestFmt(nestMult(j + 1))}` : null).filter(Boolean)) : [];
  const mults = [];
  if (cm > 1) mults.push(L(`ビッグクランチ ${S.crunches}回 ×${cm.toFixed(2)}`, `${S.crunches} Big Crunches ×${cm.toFixed(2)}`));
  if (darkDense() > 1) mults.push(L(`暗黒を濃くする ×${darkDense().toFixed(1)}`, `Denser Darkness ×${darkDense().toFixed(1)}`));
  if (inflDmMult() > 1) mults.push(L(`モノポール ×${inflDmMult()}`, `Monopole ×${inflDmMult()}`));
  if (recMult() > 1) mults.push(L(`宇宙の網 ×${recFmt(recMult())}`, `Cosmic Web ×${recFmt(recMult())}`));
  $("dkBreak").textContent = parts.length
    ? L(`内訳：${parts.join("・")}${mults.length ? `（${mults.join("、")}）` : ""}`, `Breakdown: ${parts.join(", ")}${mults.length ? ` (${mults.join(", ")})` : ""}`)
    : L("構造を作ると、暗黒物質が生まれはじめる", "Build structures to start making dark matter");
  $("dkBreakHint").textContent = L("増やすには：構造を増やす（値段は物質で払う。上の構造ほど下を大きく強める）、強化「暗黒を濃くする」、ビッグクランチの回数",
    "To raise it: build more structures (paid in matter; higher structures boost the ones below), the \"Denser Darkness\" upgrade, or more Big Crunches");
  // 自動超新星が低い段階だと、構造がすぐ消えてしまうことを知らせる
  const hint = $("dkHint");
  const lowNova = mlvl("autoNova") && S.autoNovaOn;
  hint.hidden = !lowNova;
  const fz = $("dkFuse");
  fz.hidden = !(S.fuseSeen && !S.fuseOpen);
  if (!fz.hidden) {
    $("dkFuseTitle").textContent = L("合成の解放", "Unlock Fusion");
    $("dkFuseText").textContent = L("暗黒側に新しいタブが開く。法則カードを2枚組み合わせて、新しい法則を作れるようになる。", "Opens a new tab on the dark side, where you can combine two law cards into a brand-new law.");
    $("dkFuseBtn").textContent = L(`解放する（暗黒物質 ${dmFmt(FUSE_OPEN_COST)}）`, `Unlock (${dmFmt(FUSE_OPEN_COST)} dark matter)`);
    $("dkFuseBtn").disabled = S.dm < FUSE_OPEN_COST;
  }
  if (lowNova) hint.textContent = L(`自動超新星がON（恒星 ${S.autoNovaAt} 段階目で起こす）。構造は超新星爆発で消えるので、たくさん作るなら超新星タブで段階を上げるかOFFにして粘ろう`, `Auto-supernova is ON (goes off at star stage ${S.autoNovaAt}). Supernovas clear structures, so to build lots, raise the stage or turn it off on the Supernova tab and make the run last`);
  DARK.forEach((d, k) => {
    const el = darkEls[k];
    const ok = darkUnlocked(k);
    el.row.classList.toggle("locked", !ok);
    el.lv.textContent = ok ? L(`${dkN(k)}個`, `×${dkN(k)}`) : "";
    if (!ok) {
      el.effect.textContent = darkShown(k) ? L(`ブラックホールタブの質量ショップで解放（質量${d.mass}）`, `Unlock it in the Mass shop on the Black Hole tab (${d.mass} mass)`) : L(`ビッグクランチ${d.at}回目のあと、質量ショップに並ぶ`, `Appears in the Mass shop after Big Crunch ${d.at}`);
      el.one.disabled = el.max.disabled = true;
      el.oneCost.textContent = el.maxCost.textContent = "—";
      return;
    }
    const tn = TIERS[d.from].name, have = S.amt[d.from], p = darkPrice(k), n = darkMax(k);
    el.effect.innerHTML = k === 0
      ? L(`持っている${tn} ${fmt(Math.floor(have))}・ 毎秒 +${dmFmt(dmRate())} 暗黒物質`, `${plural(tn)} owned ${fmt(Math.floor(have))} · +${dmFmt(dmRate())} dark matter / sec`)
      : L(`持っている${tn} ${fmt(Math.floor(have))}・ ${DARK[k - 1].name}の効果 ×${nestFmt(nestMult(k))}`, `${plural(tn)} owned ${fmt(Math.floor(have))} · ${plural(DARK[k - 1].name)} ×${nestFmt(nestMult(k))}`);
    el.oneCost.textContent = L(`${tn} ${fmt(p)}`, `${fmt(p)} ${plural(tn).toLowerCase()}`);
    el.one.disabled = !(have >= p);
    el.maxLabel.textContent = n > 0 ? L(`作れるだけ（${n}個）`, `Build max (×${n})`) : L("作れるだけ", "Build max");
    el.maxCost.textContent = n > 0 ? L(`${tn} ${fmt(darkBulk(k, n))}`, `${fmt(darkBulk(k, n))} ${plural(tn).toLowerCase()}`) : "—";
    el.max.disabled = n === 0;
  });
  DUPGRADES.forEach((u, k) => {
    const el = dupEls[k];
    const lv = dlvl(u.id), sk = dupSynK(u.id);
    el.lv.textContent = `Lv ${lv}`;
    const syn = sk >= 0 && dkN(sk) > 0 ? "<br>" + L(`${DARK[sk].name} ${dkN(sk)}個で効果 ×${dupSyn(u.id).toFixed(2)}`, `${DARK[sk].name} ×${dkN(sk)}: effect ×${dupSyn(u.id).toFixed(2)}`) : "";
    el.effect.innerHTML = `${u.eff(dupValAt(u.id, lv))} → <b>${u.eff(dupValAt(u.id, lv + 1))}</b>${syn}`;
    const c = dupCost(u.id);
    el.cost.textContent = L(`${dmFmt(c)} 暗黒物質`, `${dmFmt(c)} dark matter`);
    el.btn.disabled = S.dm < c;
    el.cheap.hidden = el.btn.disabled || !isCheap(c, S.dm);
  });
  $("dkBuildAll").disabled = !canBuildDarkAny();
  const rb = $("dkRespec");
  const armed = performance.now() - respecArmedAt < 4000;
  rb.disabled = !(S.dmSpent > 0);
  rb.textContent = armed ? L("もう一度押すと振り直す", "Press again to respec") : L("強化を振り直す", "Respec upgrades");
  rb.classList.toggle("armed", armed);
  $("dkRespecInfo").textContent = S.dmSpent > 0
    ? L(`全部 Lv0 に戻して、使った暗黒物質 ${dmFmt(S.dmSpent)} の8割（${dmFmt(S.dmSpent * DARK_REFUND)}）が戻る`, `Resets everything to Lv0 and returns 80% of the ${dmFmt(S.dmSpent)} dark matter spent (${dmFmt(S.dmSpent * DARK_REFUND)})`)
    : L("強化を買うと、あとから振り直せる（使った暗黒物質の8割が戻る）", "Once you buy upgrades, you can respec later (80% of the dark matter spent comes back)");
}

// ===== 直列の表示 =====
function showAlignBanner() {
  if (S.flashOn === false) return; // 演出オフの設定に従う
  const b = $("alignBanner");
  $("alignBannerSub").textContent = resoOn() ? L(`円盤の力 ×${+ALIGN_BASE().toFixed(2)}・共鳴 ×${+RESO_MULT().toFixed(2)}`, `Disk power ×${+ALIGN_BASE().toFixed(2)} · Resonance ×${+RESO_MULT().toFixed(2)}`) : L(`円盤の力 ×${+ALIGN_BASE().toFixed(2)}`, `Disk power ×${+ALIGN_BASE().toFixed(2)}`);
  b.classList.remove("show"); void b.offsetWidth; b.classList.add("show");
}
function renderAlignChip() {
  const cc = $("cometChip");
  cc.hidden = !(S.cometBoost > 0) && !shower;
  if (shower) cc.textContent = L(`流星群 ${showerLeft()}秒・${shower.caught}個`, `Meteor shower ${showerLeft()}s · ${shower.caught} caught`);
  else if (!cc.hidden) cc.textContent = L(`彗星 ×2 あと${S.cometBoost}回`, `Comet ×2, ${S.cometBoost} left`);
  const chip = $("alignChip");
  chip.hidden = !aligned();
  if (aligned()) chip.textContent = L(`直列中 ×${+alignMult().toFixed(2)}`, `Aligned ×${+alignMult().toFixed(2)}`);
}
function renderAlign() {
  const box = $("alignBox");
  const a = kokuToAlign();
  box.hidden = !S.blackholes;
  if (box.hidden) return;
  const bar = $("alignBar"), txt = $("alignText");
  box.classList.toggle("on", aligned());
  if (aligned()) {
    txt.innerHTML = L(`<b>直列中！</b> 円盤の上乗せ分が ×${+ALIGN_BASE().toFixed(2)}${resoOn() ? `（共鳴の石の円盤は ×${+RESO_MULT().toFixed(2)}）` : ""}`, `<b>Aligned!</b> Disk bonuses ×${+ALIGN_BASE().toFixed(2)}${resoOn() ? ` (×${+RESO_MULT().toFixed(2)} on the disk with the Resonance Stone)` : ""}`);
    bar.style.width = Math.min(100, S.alignLeft / alignLen() * 100) + "%";
  } else if (!a) {
    txt.textContent = L("円盤が2つ以上回ると、全部が同時に1回転し終わったときに「直列」が起きる", "With 2 or more disks spinning, an \"alignment\" happens when they all finish a turn at the same time");
    bar.style.width = "0";
  } else {
    txt.innerHTML = L(`次の直列まで（${a.every}刻ごと）`, `Until the next alignment (every ${a.every} ticks)`);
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
  if (changed) { sfx("equip"); toast(L("部品を付け替えた！ 付け替えた円盤は、区切りのいい刻から回り出す", "Parts changed! Changed disks start spinning again at the next clean tick")); save(); }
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
  $("partOpen").textContent = owned.length ? L("部品を付け替える", "Change parts") : L("部品を付け替える（質量ショップで部品を買うと使える）", "Change parts (buy parts in the Mass shop first)");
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
      const name = id ? partName(id) : L("なし", "None");
      return `<button class="chip${on ? " on" : ""}" data-i="${i}" data-id="${id || ""}">${name}</button>`;
    }).join("");
    const id = draftEquip[i];
    const p = periodWith(i, id), base = RINGS[i].koku;
    const lapGain = +(RINGS[i].per * lapValueWith(id)).toFixed(2);
    // 選んでいる部品の説明と、この円盤でどうなるか
    const what = id ? `<b>${partName(id)}</b>${L("：", ": ")}${partById(id).short}` : L("<b>部品なし</b>", "<b>No part</b>");
    const up = RINGS[i].per * ringLaps(i);
    const am = alignMultWith(i, draftEquip);
    const res = (stoppedWith(i, draftEquip)
      ? L(`→ この円盤は <b>止まる</b>（${RINGS[i].target} ×${(1 + up).toFixed(2)} のまま）`, `→ This disk <b>stops</b> (${RINGS[i].target} stays ×${(1 + up).toFixed(2)})`)
      : L(`→ この円盤は <b>${p}刻で1回転</b>${p !== base ? `（部品なしだと${base}刻）` : ""}、1回転ごとに${RINGS[i].target} <b>+${lapGain}</b>`, `→ This disk <b>turns every ${p} ticks</b>${p !== base ? ` (${base} without a part)` : ""}, each turn gives ${RINGS[i].target} <b>+${lapGain}</b>`))
      + L(`<br>→ 今の回転数だと、直列のとき <b>×${(1 + up).toFixed(2)} → ×${(1 + up * am).toFixed(2)}</b>${draftEquip[i] === "p_reso" ? "（共鳴）" : ""}`, `<br>→ At current turns, during an alignment <b>×${(1 + up).toFixed(2)} → ×${(1 + up * am).toFixed(2)}</b>${draftEquip[i] === "p_reso" ? " (resonance)" : ""}`);
    return `<div class="pe-row"><div class="pe-name">${RINGS[i].name}<span class="pe-per num">${L(`${p}刻で1回転`, `1 turn / ${p} ticks`)}</span></div><div class="chips">${opts}</div>`
      + `<p class="pe-what">${what}<br>${res}</p></div>`;
  }).join("");
  // 直列の間隔の比較
  const nowL = alignEvery(alignRings().map(ringPeriodK));
  const newL = alignEvery(alignRingsWith(draftEquip).map(i => periodWith(i, draftEquip[i])));
  const cmp = !newL ? L("回っている円盤が2つ以上ないと直列は起きない", "Alignments need at least 2 spinning disks")
    : (nowL === newL ? L(`直列は <b>${newL}刻ごと</b>（今と同じ）`, `Alignment <b>every ${newL} ticks</b> (same as now)`)
    : L(`直列は ${nowL}刻ごと → <b>${newL}刻ごと</b>${newL < nowL ? "（増える）" : "（減る）"}`, `Alignment every ${nowL} ticks → <b>every ${newL} ticks</b>${newL < nowL ? " (more often)" : " (less often)"}`))
      + L(`<br><span class="pe-sub">直列している時間：だいたい ${Math.round(Math.min(alignLen(), newL / 2) / newL * 100)}%</span>`, `<br><span class="pe-sub">Time spent aligned: about ${Math.round(Math.min(alignLen(), newL / 2) / newL * 100)}%</span>`);
  // 刻の表（各円盤が1周し終わる刻に印、全部そろう刻はピンク）
  const cols = Math.max(12, Math.min(48, newL || 24));
  let grid = `<div class="pe-grid" style="grid-template-columns: 64px repeat(${cols}, minmax(0, 1fr))">`;
  act.forEach(i => {
    const p = periodWith(i, draftEquip[i]), st = stoppedWith(i, draftEquip);
    grid += `<span class="pe-gl">${RINGS[i].name.replace(L("の円盤", " disk"), "")}${st ? L("（止）", " (stop)") : ""}</span>`;
    for (let t = 1; t <= cols; t++) {
      const hit = !st && t % p === 0, al = !st && newL && t % newL === 0;
      grid += `<span class="pe-c${hit ? (al ? " al" : " hit") : ""}"></span>`;
    }
  });
  grid += `<span></span>`;
  for (let t = 1; t <= cols; t++) grid += `<span class="pe-n num">${t % 6 === 0 ? t : ""}</span>`;
  grid += `</div>`;
  const changedN = act.filter(i => draftEquip[i] !== S.equip[i]).length;
  const list = `<details class="pe-list"><summary>${L("持っている部品の効果", "Your parts")}</summary><ul>${owned.map(p => `<li><b>${partName(p.id)}</b>${L("：", ": ")}${p.short}${L(`（${p.eff(mlvl(p.id))}）`, ` (${p.eff(mlvl(p.id))})`)}</li>`).join("")}</ul><button class="action pe-help" data-help="parts">${L("部品のくわしい説明", "More about parts")}</button></details>`;
  $("peBody").innerHTML = list + rows + `<p class="pe-cmp">${cmp}</p>` + grid
    + `<p class="pe-note">${cols < newL ? L(`表は最初の${cols}刻だけ。`, `The table shows the first ${cols} ticks only. `) : ""}${L("紫は1回転し終わる刻、ピンクは全部そろう刻（直列）。", "Purple marks a finished turn, pink marks when all disks line up (alignment). ")}`
    + (changedN ? L(`付け替えた円盤（${changedN}つ）は、区切りのいい刻まで止まって回り直す。回りかけの1回転はなくなる。`, `Changed disks (${changedN}) stop until the next clean tick, then start over. Any turn in progress is lost.`) : "") + `</p>`;
  $("peBody").querySelectorAll(".chip").forEach(b => b.onclick = () => setDraft(+b.dataset.i, b.dataset.id || null));
  $("partApply").disabled = changedN === 0;
}

let pullAnimAt = 0;
function renderCrunch() {
  if (S.blackholes >= 3 || S.crunches > 0) S.crunchSeen = true;
  const tab = $("crunchTab");
  tab.textContent = S.crunchSeen ? L("ビッグクランチ", "Big Crunch") : L("？？？", "???");
  tab.classList.toggle("locked", !S.crunchSeen);
  const ready = crunchReady();
  if (ready && !S.crunchNotified) {
    S.crunchNotified = true;
    toast(L(`ビッグクランチを起こせるようになった！（宇宙の種 +${seedGainFor(S.runPeak)}）`, `You can trigger the Big Crunch! (+${seedGainFor(S.runPeak)} universe seeds)`));
  }
  tab.classList.toggle("ready", ready);
  if ($("panel-crunch").hidden) return;

  $("crSeeds").textContent = L(`${fmt(S.seeds)} 宇宙の種`, `${fmt(S.seeds)} universe seeds`);
  const lg = S.runPeak > 1 ? Math.log10(S.runPeak) : 0;
  $("crBar").style.width = Math.min(100, lg / Math.log10(CRUNCH_REQ) * 100) + "%";
  const g = seedGainFor(S.runPeak);
  $("crProgress").textContent = (g > 0 ? "✓ " : "") + (g > 0
    ? L(`この周回の塵の最高 ${fmt(S.runPeak)}。種がもう1つ増えるまで 塵 ${fmt(Math.pow(10, 50 + 10 * (g - 2)))}`, `Most dust this run ${fmt(S.runPeak)}. One more seed at ${fmt(Math.pow(10, 50 + 10 * (g - 2)))} dust`)
    : L(`この周回の塵の最高 ${fmt(S.runPeak)} / ${fmt(CRUNCH_REQ)}`, `Most dust this run ${fmt(S.runPeak)} / ${fmt(CRUNCH_REQ)}`));
  $("crMassBar").style.width = Math.min(100, S.mass / crunchMass() * 100) + "%";
  $("crMass").textContent = (crunchMassOk() ? "✓ " : "") + L(`持っている質量 ${fmt(S.mass)} / ${crunchMass()}（質量ショップで使うと減る）`, `Mass in hand ${fmt(S.mass)} / ${crunchMass()} (spending it in the Mass shop lowers it)`);
  const btn = $("crBtn");
  btn.disabled = !crunchReady();
  if (!crunchArmed) btn.textContent = g > 0 ? L(`ビッグクランチを起こす（宇宙の種 +${fmt(g)}）`, `Trigger the Big Crunch (+${fmt(g)} universe seeds)`) : L("ビッグクランチを起こす", "Trigger the Big Crunch");

  $("crMilestones").innerHTML = "";
  CRUNCH_MILESTONES.forEach(m => {
    const li = document.createElement("li");
    li.className = S.crunches >= m.at ? "done" : "";
    li.textContent = L(`${m.at}回：${m.text}`, `${m.at}: ${m.text}`);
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
    $("rebuildLoss").textContent = L(`作り直すと、物質・星屑・星屑ショップ・質量・質量ショップ・円盤がリセットされる（宇宙の種はもらえない）。自動化は${keepAutomationNow() ? "残る" : "消える"}。${keepRingsNow() ? "中間・外側の円盤は残る。" : ""}`, `Rebuilding resets matter, stardust, the Stardust shop, mass, the Mass shop, and the disks (you get no universe seeds). Automation is ${keepAutomationNow() ? "kept" : "lost"}.${keepRingsNow() ? " Your middle and outer disks are kept." : ""}`);
    if (!rebuildArmed) $("rebuildBtn").textContent = L("この法則で宇宙を作り直す", "Rebuild the universe with these laws");
  }
}

function renderGacha(btn, pityEl, resultEl) {
  btn.disabled = S.seeds < GACHA_COST;
  btn.textContent = S.seeds < GACHA_COST ? L("宇宙の種がない（ビッグクランチでもらえる）", "No universe seeds (you get them from Big Crunches)") : L(`ガチャを引く（宇宙の種 ${GACHA_COST}・残り ${fmt(S.seeds)}）`, `Draw a card (${GACHA_COST} seed · ${fmt(S.seeds)} left)`);
  const left = PITY - S.pity;
  pityEl.textContent = L(`あと ${left} 回のうちにエピックが出なければ、${left}回目はエピック確定`, left === 1 ? "Your next draw is a guaranteed Epic" : `If no Epic shows up in the next ${left} draws, the last of them is a guaranteed Epic`);
  if (S.lastPull) {
    const l = lawById(S.lastPull.id);
    const label = S.lastPull.result === "new" ? "NEW!" : S.lastPull.result === "up" ? `Lv ${S.lastPull.lv - 1} → ${S.lastPull.lv}` : L("最大レベルなので種を返した", "Already max level, seed refunded");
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
    ? L(`この宇宙の法則（${draft.length} / ${lawSlots()}）`, `Laws of this universe (${draft.length} / ${lawSlots()})`)
    : L(`法則（${draft.length} / ${lawSlots()}）`, `Laws (${draft.length} / ${lawSlots()})`);
  const owned = LAWS.filter(l => cardLv(l.id));
  // 中身が変わったときだけ作り直す（毎回作り直すと、指で押している間にボタンが入れ替わって押せなかった）
  const key = JSON.stringify([LANG, inChooser, draft, S.laws, lawSlots(), owned.map(l => l.id + ":" + cardLv(l.id))]);
  if (list.dataset.key === key) return;
  list.dataset.key = key;
  list.innerHTML = "";
  if (owned.length === 0) {
    const p = document.createElement("p");
    p.className = "sn-text";
    p.textContent = L("まだ法則カードを持っていない。宇宙の種でガチャを引こう。", "You have no law cards yet. Spend universe seeds to draw some.");
    list.appendChild(p);
  }
  owned.forEach(l => {
    const on = draft.includes(l.id);
    const active = !inChooser && S.laws.includes(l.id);
    const row = document.createElement("div");
    row.className = `law rar-${l.rar}` + (on ? " on" : "");
    const body = lawCardBody(l, cardLv(l.id), null);
    const cf = !on && fuseConflict(l.id, draft);
    if (cf) {
      const note = document.createElement("div");
      note.className = "law-note";
      note.textContent = L(`「${lawById(cf).name}」と一緒には選べない`, `Can't be picked together with "${lawById(cf).name}"`);
      body.appendChild(note);
    }
    if (active) {
      const tag = document.createElement("span");
      tag.className = "law-now";
      tag.textContent = L("今の宇宙", "Current");
      body.querySelector(".law-head").appendChild(tag);
    }
    row.appendChild(body);
    const b = document.createElement("button");
    b.className = "buy law-btn";
    b.textContent = on ? L("外す", "Remove") : L("選ぶ", "Pick");
    b.disabled = !on && (draft.length >= lawSlots() || !!cf);
    b.addEventListener("click", () => { toggleLaw(l.id); render(); if (S.choosing) renderChooser(); });
    row.appendChild(b);
    list.appendChild(row);
  });
}
function draftDiffText() {
  const d = currentDraft();
  const add = d.filter(id => !S.laws.includes(id)).map(id => `${L("＋", "+")} ${lawById(id).name}`);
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
  $("chooser").classList.remove("fx-late");
  document.body.classList.remove("choosing");
}
function renderChooser() {
  if (!S.choosing) return;
  $("chSeeds").textContent = L(`${fmt(S.seeds)} 宇宙の種`, `${fmt(S.seeds)} universe seeds`);
  renderGacha($("chPull"), $("chPity"), $("chResult"));
  renderLawList($("chList"), $("chSlots"), true);
  $("chFuse").hidden = !S.fuseOpen; // 合成のレシピも見られるように（どの法則を選ぶか決めるときに要る）
  if (S.fuseOpen) renderFuseList($("chFuList"), true);
  const prev = S.laws.length ? S.laws.map(id => lawById(id).name).join(L("・", ", ")) : L("法則なし", "no laws");
  $("chSame").textContent = L(`前回と同じ法則で始める（${prev}）`, `Start with the same laws as last time (${prev})`);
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
  meta.textContent = label && label !== "NEW!" ? `${RARITY[l.rar].name} ${L("・", "·")} ${label}` : `${RARITY[l.rar].name} ${L("・", "·")} Lv ${lv}` + (label ? ` ${L("・", "·")} ${label}` : "");
  head.append(name, meta);
  const good = document.createElement("div");
  good.className = "law-good num";
  good.textContent = `${L("＋", "+")} ${l.good(lv)}`;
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
  tab.textContent = S.bhSeen ? L("ブラックホール", "Black Hole") : L("？？？", "???");
  tab.classList.toggle("locked", !S.bhSeen);
  // ブラックホールを作れるようになったら知らせる（周期ごとに1回）。起こせる間はタブに印を付ける
  const ready = massGainFor(S.cycleStardust) > 0;
  if (ready && !S.bhNotified) {
    S.bhNotified = true;
    toast(L(`ブラックホールを作れるようになった！（質量 +${fmt(massGainFor(S.cycleStardust))}）`, `You can create a black hole! (+${fmt(massGainFor(S.cycleStardust))} mass)`));
  }
  tab.classList.toggle("ready", ready);
  if ($("panel-bh").hidden) return;

  $("bhMass").textContent = L(`${fmt(S.mass)} 質量`, `${fmt(S.mass)} mass`);
  $("bhBar").style.width = Math.min(100, S.cycleStardust / bhReq() * 100) + "%";
  renderCycleMs();
  const g = massGainFor(S.cycleStardust);
  $("bhProgress").textContent = g > 0
    ? L(`この周期で手に入れた星屑 ${fmt(S.cycleStardust)}。質量がもう1つ増えるまで あと ${fmt(Math.ceil(massNextAt(g) - S.cycleStardust))}`, `Stardust gained this cycle ${fmt(S.cycleStardust)}. ${fmt(Math.ceil(massNextAt(g) - S.cycleStardust))} more for +1 mass`)
    : L(`この周期で手に入れた星屑 ${fmt(S.cycleStardust)} / ${bhReq()}`, `Stardust gained this cycle ${fmt(S.cycleStardust)} / ${bhReq()}`);
  const btn = $("bhBtn");
  btn.disabled = g === 0;
  btn.textContent = g > 0 ? L(`ブラックホールを作る（質量 +${fmt(g)}）`, `Create a black hole (+${fmt(g)} mass)`) : L("ブラックホールを作る", "Create a black hole");

  RINGS.forEach((r, i) => {
    const el = ringEls[i];
    const on = ringActive(i);
    el.row.classList.toggle("locked", !on);
    if (!on) {
      const how = i === 0 ? L("ブラックホールを作るとできる", "Appears when you create a black hole") : L("質量ショップで解放", "Unlock in the Mass shop");
      el.effect.textContent = L(`${how}。${r.koku}刻で1回転し、1回転ごとに${r.target}が +${r.per}倍`, `${how}. Turns once every ${r.koku} ticks, each turn gives +${r.per}× ${r.target}`);
      el.laps.textContent = "";
      el.bar.style.width = "0";
      return;
    }
    const pk = ringPeriodK(i), part = S.equip[i];
    const stopped = stoppedWith(i, S.equip);
    const paused = !stopped && S.koku < S.ringPause[i];
    el.effect.innerHTML = (stopped
      ? L(`${r.target} <b>×${ringMult(i).toFixed(2)}</b>（止まっている。直列のときに強くなる）`, `${r.target} <b>×${ringMult(i).toFixed(2)}</b> (stopped; powers up during alignments)`)
      : L(`${r.target} <b>×${ringMult(i).toFixed(2)}</b>（${pk}刻で1回転、1回転ごとに +${+(r.per * darkDisk() * lapValueWith(part)).toFixed(2)}）`, `${r.target} <b>×${ringMult(i).toFixed(2)}</b> (1 turn / ${pk} ticks, +${+(r.per * darkDisk() * lapValueWith(part)).toFixed(2)} per turn)`))
      + `<br><span class="part-tag">${part ? L("部品：", "Part: ") + partName(part) : L("部品なし", "No part")}${paused ? L("・付け替え中（もうすぐ回り出す）", " · changing (starts spinning soon)") : ""}</span>`;
    el.laps.textContent = L(`${ringLaps(i)} 回転`, `${ringLaps(i)} turns`);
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
    el.effect.innerHTML = maxed ? `<b>${u.effect(lv)}</b>${u.max > 1 ? L("（最大）", " (max)") : ""}` : `${u.effect(lv)} → <b>${u.effect(lv + 1)}</b>`;
    if (u.id === "keepAuto" && !maxed && S.autoLost > lvl("auto")) el.effect.innerHTML += L(`<br>今買うと、消えた自動形成もLv${S.autoLost}に戻る`, `<br>Buying it now also restores your lost Auto-form to Lv${S.autoLost}`);
    const c = u.cost(lv);
    el.cost.textContent = L(`${fmt(c)} 質量`, `${fmt(c)} mass`);
    el.btn.disabled = maxed || S.mass < c;
  });
}

// 一度も超新星爆発を起こしていない人向けの説明（超新星タブの上）
let firstNovaToasted = false;
function renderFirstNova() {
  const box = $("firstNova");
  box.hidden = true; // p33：説明が重なりすぎていたので出さない（チュートリアルと「？」の説明で伝える）。中身は残しておく
  box.hidden = box.hidden || S.supernovas > 0;
  if (box.hidden || $("panel-nova").hidden) return;
  const g = snGain();
  const items = [];
  items.push(L("<b>星屑とショップの強化は消えない。</b>次の周回は強化が付いた状態で始まるから、今の周回より速く進む", "<b>Stardust and shop upgrades are kept.</b> Your next run starts with those upgrades, so it goes faster than this one"));
  if (g > 0) {
    const can = UPGRADES.filter(u => !upgradeBlocked(u) && u.cost(lvl(u.id)) <= S.stardust + g)
      .map(u => L(`${u.name}（${fmt(u.cost(lvl(u.id)))}星屑：${u.effect(lvl(u.id) + 1)}）`, `${u.name} (${fmt(u.cost(lvl(u.id)))} stardust: ${u.effect(lvl(u.id) + 1)})`));
    items.push(L(`今起こすと<b>星屑 +${snGainText()}</b>。それで買えるもの：${can.length ? can.join("、") : "まだない"}`, `Going now gives <b>+${snGainText()} stardust</b>. You could buy: ${can.length ? can.join(", ") : "nothing yet"}`));
  } else {
    items.push(L(`恒星を ${fmt(snReq())} 集めると起こせる`, `Possible once you have ${fmt(snReq())} stars`));
  }
  items.push(L("星屑は恒星が10倍になるごとに1つずつしか増えない。<b>長く粘るより、早めに起こして強化を重ねたほうが速い</b>", "Stardust only goes up by 1 each time your stars grow ×10. <b>Going early and stacking upgrades beats waiting a long time</b>"));
  $("firstNovaList").innerHTML = items.map(t => `<li>${t}</li>`).join("");
}

function goalText() {
  if (S.bought[0] === 0) return L(`まずは<strong>岩</strong>を1つ形成しよう（${fmt(price(0))} 塵）`, `First, form a <strong>rock</strong> (${fmt(price(0))} dust)`);
  for (let i = 1; i < TIERS.length; i++) {
    if (!tierShown(i)) break;
    if (S.bought[i] === 0) {
      return S.dust >= price(i)
        ? L(`<strong>${TIERS[i].name}</strong>が形成できるようになった`, `You can now form a <strong>${TIERS[i].name.toLowerCase()}</strong>`)
    : L(`<strong>${TIERS[i].name}</strong>まで あと ${fmt(price(i) - S.dust)} 塵`, `${fmt(price(i) - S.dust)} more dust to your first <strong>${TIERS[i].name.toLowerCase()}</strong>`);
    }
  }
  const g = snGain();
  if (g === 0) return L(`超新星まで 恒星あと <strong>${fmt(snReq() - S.amt[2])}</strong>`, `<strong>${fmt(snReq() - S.amt[2])}</strong> more stars to a supernova`);
  // 一度も超新星爆発を起こしていない人には、起こすと何がいいのかを伝える
  if (S.supernovas === 0) return L(`<strong>超新星</strong>で星屑 +${snGainText()} → 強化を買うと次の周回が速くなる`, `A <strong>supernova</strong> gives +${snGainText()} stardust → upgrades make your next run faster`);
  if (hintActive() && pastPeak()) return L(`粘るより<strong>超新星爆発を起こした方が速そう</strong>（星屑 +${snGainText()}）`, `<strong>Going supernova now looks faster</strong> than waiting (+${snGainText()} stardust)`);
  return L(`超新星爆発を起こすと 星屑 <strong>+${snGainText()}</strong>`, `Go supernova for <strong>+${snGainText()}</strong> stardust`);
}

// ===== 説明（？・手引き・解説カード） =====
// 画面には一言だけ置いて、詳しい説明は「？」から開く。新しい仕組みが初めて出たときだけ、解説カードを1回出す。
// unlock：手引きに出てくる条件（まだなら「？？？」）／trigger：解説カードを出す条件（初めて満たしたときに1回だけ）
const HELP = [
  { id: "matter", title: L("物質と節目", "Matter and milestones"),
    unlock: () => true,
    trigger: () => S.supernovas === 0 && S.stardustTotal === 0,
    card: L("塵を使って物質を形成することができます。岩を形成することで塵の産出速度を上げることができます。塵を使って上位の物質を形成することで下位の物質を自動で産出できます。また、同じ物質を決まった数形成するごとに節目を超え、その物質の産出速度が2倍ずつ増えていきます。", "You can spend dust to form matter. Forming rocks speeds up your dust production. Forming higher tiers of matter with dust makes them produce the tier below automatically. Each time you form a set number of the same matter you pass a milestone, and that matter's production doubles."),
    body: L(`
<p><b>物質の産出</b><br>岩は塵を、惑星は岩を、恒星は惑星を、銀河は恒星を、毎秒産出します。つまり、上位の物質が多ければ多いほど、塵の産出量が増えていきます。</p>
<p><b>値段</b><br>物質の値段は形成するたびに少しずつ上がっていきます。</p>
<p><b>節目</b><br>同じ物質を10個、35個、85個…とそろえるたび、その物質の産出量が2倍ずつ増えていきます。節目の間隔はだんだん広がっていきます。</p>
<p><b>まとめて形成</b><br>一番安いものから順番に塵がなくなるまで自動で形成することができます。</p>`, `
<p><b>Matter production</b><br>Every second, rocks produce dust, planets produce rocks, stars produce planets, and galaxies produce stars. In other words, the more upper-tier matter you have, the more dust you make.</p>
<p><b>Prices</b><br>Matter gets a little more expensive every time you form it.</p>
<p><b>Milestones</b><br>Every time you reach 10, 35, 85… of the same matter, its production doubles. Milestones get further apart as you go.</p>
<p><b>Form all</b><br>Automatically forms things in order, cheapest first, until your dust runs out.</p>`) },
  { id: "nova", title: L("超新星と星屑", "Supernovas and stardust"),
    unlock: () => S.novaSeen,
    // p33：説明カードは自動では出さない（「？」でいつでも読める）
    card: L("恒星を500個集めると超新星爆発を起こすことができます。超新星爆発を起こすと塵と物質をすべて失う代わりに、星屑が手に入ります。星屑は、強化を買うのに使用できます。強化を買うことで次の周回が速くなります。", "Collect 500 stars and you can go supernova. Going supernova loses all your dust and matter, but you get stardust in return. Stardust is used to buy upgrades, and upgrades make your next run faster."),
    body: L(`
<p><b>超新星爆発を起こすと</b><br>塵と物質をすべて失う代わりに星屑を手に入れることができます。超新星爆発を起こしても、これまでの星屑と星屑ショップでの強化は残ります。</p>
<p><b>もらえる星屑の数</b><br>超新星爆発を起こすと基本は1つの星屑がもらえます。さらに、恒星を余剰に貯めることで10倍になるごとに1つずつ増えていきます（恒星5000個で星屑2つ、恒星5万個で3つ…）。超新星タブの「毎分 ◯ 星屑」の数字が下がり始めたら起こした方がいいです。</p>`, `
<p><b>When you go supernova</b><br>You lose all your dust and matter, but get stardust instead. The stardust you already have and your Stardust shop upgrades are kept.</p>
<p><b>Stardust you get</b><br>A supernova gives 1 stardust to start with. Save up extra stars and you get 1 more each time they grow ×10 (2 stardust at 5,000 stars, 3 at 50,000…). When the "◯ stardust per minute" number on the Supernova tab starts dropping, it's a good time to go.</p>`) },
  { id: "star", title: L("流れ星", "Shooting stars"),
    unlock: () => (S.starsCaught || 0) > 0,
    body: L(`
<p>ゲームを開いている間、宇宙に時々流れ星が横切ることがあります。タップすると以下の効果のうちどれか一つが発生します。</p>
<p>・追い風：${WIND_TIME}秒間、塵の産出 ×${WIND_MULT}<br>・塵の雨：60秒分の塵がもらえる<br>・軌道の加速：降着円盤がそれぞれ3回転進む（ブラックホールのあと）</p>
<p>ブラックホールの周期を進めることで流れ星に変化が訪れるかも…？</p>`, `
<p>While the game is open, shooting stars sometimes cross the universe. Tap one and one of these happens:</p>
<p>· Tailwind: dust production ×${WIND_MULT} for ${WIND_TIME} seconds<br>· Dust shower: get 60 seconds' worth of dust<br>· Orbit boost: each accretion disk moves forward 3 turns (after black holes)</p>
<p>As your black hole cycles go on, the shooting stars might change…?</p>`) },
  { id: "bh", title: L("ブラックホールと質量", "Black holes and mass"),
    unlock: () => S.bhSeen || S.blackholes > 0,
    trigger: () => S.blackholes > 0 || S.crunches > 0 || massGainFor(S.cycleStardust) > 0,
    card: L("星屑を集めることでブラックホールを作ることができます。塵と物質に加え、星屑と星屑ショップでの強化も失いますが、質量が手に入ります。質量は、質量ショップでの強化に使用できます。", "Collect stardust and you can create a black hole. On top of your dust and matter, you lose your stardust and Stardust shop upgrades, but you get mass. Mass is spent on upgrades in the Mass shop."),
    body: L(`
<p><b>ブラックホールを作ると</b><br>塵と物質、星屑と星屑ショップでの強化をすべて失いますが、質量が手に入ります。これまでの質量と質量ショップでの強化は残ります。</p>
<p><b>周期</b><br>ブラックホールから次のブラックホールまでの間を「周期」と呼びます。周期の途中には節目があり、周期の節目を超えるとその周期の間新しい要素が解放されます。</p>
<p><b>ブラックホール作成条件</b><br>この周期で手に入れた星屑の合計（使った分も含む）が決まった量に届くことでブラックホールを作れるようになります。1回目は30個ですが、回数が増えるごとに多くなります。</p>
<p><b>もらえる質量の数</b><br>この周期で手に入れた星屑の合計（使った分も含む）で決まります。${noteQ("mass")}基本は合計が2倍になるごとにもらえる質量が1ずつ増えていきます。</p>`, `
<p><b>When you create a black hole</b><br>You lose all your dust and matter, stardust and Stardust shop upgrades, but you get mass. The mass you already have and your Mass shop upgrades are kept.</p>
<p><b>Cycles</b><br>The time from one black hole to the next is called a "cycle". Each cycle has milestones along the way, and passing one unlocks something new for the rest of that cycle.</p>
<p><b>Requirement</b><br>You can create a black hole once the total stardust you gained this cycle (including what you spent) reaches a set amount. It's 30 the first time and goes up with each one.</p>
<p><b>Mass you get</b><br>Depends on the total stardust you gained this cycle (including what you spent).${noteQ("mass")} Basically, each time that total doubles, you get 1 more mass.</p>`) },
  { id: "disks", title: L("降着円盤と刻", "Accretion disks and ticks"),
    unlock: () => S.blackholes > 0 || S.crunches > 0,
    trigger: () => S.blackholes > 0 || S.crunches > 0,
    card: L("降着円盤が解放されました。円盤はブラックホールの周りをまわっており、1回転するごとに効果が強くなっていきます。回転数はブラックホールで0に戻ります。", "Accretion disks are unlocked. The disks circle the black hole, and each turn makes their effect stronger. Turns reset to 0 with a black hole."),
    body: L(`
<p><b>円盤</b><br>円盤は3種類あります。内側が塵を産出、中間が惑星・恒星・銀河を産出、外側が超新星爆発で得られる星屑の数を増やします。1回転するごとに効果の倍率が上がっていきます。中間と外側は質量ショップで買うことができます。</p>
<p><b>刻</b><br>円盤の1回転の時間は「刻」で数えます。基本、内側が2刻、中間が6刻、外側が24刻で1回転します。</p>
<p><b>回転数</b><br>ブラックホールを作ると回転数は0に戻ります。</p>`, `
<p><b>Disks</b><br>There are 3 disks. The inner one boosts dust production, the middle one boosts planet, star & galaxy production, and the outer one raises the stardust you get from supernovas. Each turn raises the multiplier. The middle and outer disks can be bought in the Mass shop.</p>
<p><b>Ticks</b><br>A disk's turn is measured in "ticks". Normally the inner disk turns every 2 ticks, the middle every 6, and the outer every 24.</p>
<p><b>Turns</b><br>Turns reset to 0 when you create a black hole.</p>`) },
  { id: "align", title: L("直列", "Alignment"),
    unlock: () => S.blackholes > 0 && mlvl("ring1") > 0,
    trigger: () => (S.alignCount || 0) > 0,
    card: L("直列が起きました！回っている円盤がすべて同時に1回転し終えると「直列」状態になります。直列が起きるとしばらくの間、円盤の効果の上乗せ分が3倍になります。（上乗せ分とは現在の倍率から1を引いた分です）", "Alignment! When every spinning disk finishes a turn at the same time, they go into \"alignment\". For a while, the bonus part of each disk's effect is ×3. (The bonus part is the current multiplier minus 1.)"),
    body: L(`
<p><b>条件</b><br>2つ以上の円盤が回っているときに、回っている円盤すべてが同時に1回転し終えると直列は発生します。ブラックホールタブの「次の直列まで」のゲージで次の直列発生までの時間が分かります。</p>
<p><b>効果</b><br>6刻の間、円盤の効果の上乗せ分が3倍になります。なお、直列の間隔が12刻以下の場合、6刻ではなく直列の間隔の半分の長さになります。</p>`, `
<p><b>When it happens</b><br>When 2 or more disks are spinning and all of them finish a turn at the same time, an alignment happens. The "Until the next alignment" gauge on the Black Hole tab shows how long until the next one.</p>
<p><b>Effect</b><br>For 6 ticks, the bonus part of each disk's effect is ×3. If alignments come every 12 ticks or less, it lasts half the time between alignments instead of 6 ticks.</p>`) },
  { id: "parts", title: L("部品", "Parts"),
    unlock: () => S.blackholes > 0,
    trigger: () => PARTS.some(p => mlvl(p.id) > 0),
    card: L("部品を手に入れました！円盤に付けることで回る速さや強さが変わります。「部品を付け替える」から付けることができます。", "You got a part! Putting it on a disk changes how fast it spins and how strong it is. You can attach it from \"Change parts\"."),
    body: L(`
<p><b>部品の付け方</b><br>円盤1つにつき部品は1つ付けることができます。同じ部品を複数の円盤に付けることはできません。なお、付け替えた際、円盤は0刻に戻り、区切りの良い刻に再度動き出します。</p>
<p><b>部品「加速の軸」</b><br>1回転にかかる時間が半分になりますが、1回転するごとに強くなる効果が少なくなります。（つまり直列が発生しやすくなります）</p>
<p><b>部品「重り」</b><br>1回転するのに2倍の時間がかかるようになりますが、1回転するごとに強くなる効果の量が増えます。</p>
<p><b>部品「共鳴の石」</b><br>この部品を付けた円盤は回らなくなりますが、直列の時の円盤の効果の上乗せ分が3倍ではなく5倍になります。（止まった円盤は直列の判定から外れます）</p>
<p><b>部品「はみ出し歯車」（上級部品）</b><br>1回転するのにかかる時間が1刻長くなりますが、回転数が2倍たまるようになります。</p>`, `
<p><b>Attaching parts</b><br>Each disk can hold one part. The same part can't go on more than one disk. When you change a disk's part, it goes back to tick 0 and starts again at the next clean tick.</p>
<p><b>Part: Swift Axle</b><br>Halves the time per turn, but each turn adds less strength. (So alignments happen more easily.)</p>
<p><b>Part: Weight</b><br>Each turn takes twice as long, but adds more strength.</p>
<p><b>Part: Resonance Stone</b><br>The disk with this part stops spinning, but during alignments its bonus is ×5 instead of ×3. (A stopped disk doesn't count toward alignments.)</p>
<p><b>Part: Odd Gear (advanced)</b><br>Each turn takes 1 tick longer, but builds up 2× the turns.</p>`) },
  { id: "cycle", title: L("周期の節目", "Cycle milestones"),
    unlock: () => S.blackholes > 0,
    trigger: () => msCount() > 0,
    card: L("周期の節目を迎えました！この周期で集めた星屑が増えるとその周期の間新しい要素が増えます。", "You reached a cycle milestone! As the stardust you collect this cycle grows, new things appear for the rest of the cycle."),
    body: L(`
<p>この周期で集めた星屑の数が、ブラックホールを作る条件の一定の割合（1/64 など）を超えると、その周期の間新しい要素が解放されます。</p>
<p>・1/64：流れ星が来る頻度が2倍になる<br>・1/16：銀河を産出する5つ目の物質「星雲」が形成できるようになる。一度解放すると自動形成レベル5まで上げられるようになる。<br>・1/4：彗星が降ってくるようになる。${noteQ("comet")}</p>
<p>次の節目は、ブラックホールタブのゲージの下に書かれています。</p>`, `
<p>When the stardust you collected this cycle passes a certain share (like 1/64) of the black hole requirement, something new unlocks for the rest of the cycle.</p>
<p>· 1/64: shooting stars come twice as often<br>· 1/16: you can form a 5th matter, "Nebula", which produces galaxies. Once unlocked, Auto-form can be raised up to level 5.<br>· 1/4: comets start to fall.${noteQ("comet")}</p>
<p>The next milestone is written under the gauge on the Black Hole tab.</p>`) },
  { id: "crunch", title: L("ビッグクランチ", "Big Crunch"),
    unlock: () => S.crunchSeen,
    trigger: () => S.crunchSeen,
    card: L("育てた宇宙を一点に潰して作り直すことができます。条件は「一回の周回で塵が1e50に届くこと」と「質量を一定量持っていること」の2つです。行うと宇宙の種が手に入ります。", "You can crush the universe you've grown into a single point and rebuild it. There are 2 requirements: reach 1e50 dust in a single run, and have a set amount of mass in hand. Doing it gives you universe seeds."),
    get body() { return L(`
<p><b>ビッグクランチを起こすと</b><br>物質、星屑、質量、星屑ショップ・質量ショップ、降着円盤がすべてリセットされる代わりに、宇宙の種が手に入ります。</p>
<p><b>条件1：一度の周回で塵1e50個に届く</b><br>超新星爆発や、ブラックホールを起こさずに貯める必要があります。塵が100億倍（1e10倍）になるごとにもらえる種の数が1ずつ増えます。</p>
<p><b>条件2：質量を${crunchMass()}持っている</b><br>質量ショップで使うと条件から遠のいてしまいますので、どこかで使わないで貯め始める判断が必要になります。</p>`, `
<p><b>When you Big Crunch</b><br>Matter, stardust, mass, the Stardust and Mass shops, and accretion disks all reset, and in return you get universe seeds.</p>
<p><b>Requirement 1: reach 1e50 dust in a single run</b><br>You have to save it up without a supernova or black hole in between. Every time your dust grows ×10 billion (×1e10), you get 1 more seed.</p>
<p><b>Requirement 2: have ${crunchMass()} mass</b><br>Spending mass in the Mass shop moves you away from this, so at some point you'll need to decide to stop spending and start saving.</p>`); } },
  { id: "dark", title: L("暗黒物質", "Dark matter"),
    unlock: () => darkOpen(),
    trigger: () => darkOpen() && !S.choosing,
    card: L("暗黒タブが解放されました！物質で「構造」を作ることができます。構造は「暗黒物質」を産出します。暗黒物質はビッグクランチをしても消えません。しかし、構造は超新星爆発で消えてしまいます。\nヒント：超新星の強化をある程度まで行った後に構造をたくさん作ると、暗黒物質をためやすいです。", "The Dark tab is unlocked! You can build \"structures\" with matter. Structures produce \"dark matter\". Dark matter isn't lost even in a Big Crunch, but structures disappear with a supernova.\nTip: build lots of structures after you've upgraded a fair way with stardust, and dark matter is easier to save up."),
    get body() { return L(`
<p><b>構造</b><br>物質（岩・惑星・恒星・銀河）を払うことで構造を作ることができます。物質を払っても形成した数が消えるわけではないので、物質の値段や節目は変わりません。構造は、1つ作るごとに値段が上がっていきます。なお、超新星爆発を起こすと構造は失われます。</p>
<p><b>構造の解放</b><br>ビッグクランチを行った回数に応じて、ブラックホールタブの質量ショップに「暗黒の解放」シリーズが並びます。それを購入することで、その構造がつくれるようになります。なお、この強化はビッグクランチで消えません。<br>${DARK.map(d => `${d.name}：ビッグクランチ${d.at}回目から・質量${d.mass}`).join("<br>")}</p>
<p><b>暗黒物質</b><br>小惑星帯は毎秒暗黒物質を産出します。惑星系・星団・銀河団は暗黒物質の産出量を増やします（惑星系は小惑星帯を、星団は惑星系を、銀河団は星団を、1つごとに +${Math.round(NEST_C * 100)}% 強めます）。また、ビッグクランチの回数が増えるごとにも暗黒物質の産出量が増えます。${noteQ("dark")}</p>
<p><b>強化</b><br>暗黒物質を使うことで強化を購入することができます。強化に上限はありません。強化の値段は強化するごとに上がっていきます。また、どれかを強化するとほかの強化も少しずつ値段が上がっていきます。<br>一部の強化は相性の良い構造を買うごとに効果が${Math.round(DARK_SYN * 100)}％上昇します。なお、この効果上昇は${DARK_SYN_SOFT}個から先は上がり幅がゆっくりになります。</p>
<p><b>振り直し</b><br>強化はリセットして振り直すことができます。その際これまでに強化に使用した暗黒物質の8割が戻ってきます。</p>`, `
<p><b>Structures</b><br>You can build structures by paying matter (rocks, planets, stars, galaxies). Paying matter doesn't take away the number you formed, so matter prices and milestones don't change. Each structure you build makes the next one cost more. Structures are lost when you go supernova.</p>
<p><b>Unlocking structures</b><br>Depending on how many Big Crunches you've done, "Unlock Dark" items appear in the Mass shop on the Black Hole tab. Buying one lets you build that structure. These are kept through Big Crunches.<br>${DARK.map(d => `${d.name}: from Big Crunch ${d.at}, ${d.mass} mass`).join("<br>")}</p>
<p><b>Dark matter</b><br>Asteroid belts produce dark matter every second. Planetary systems, star clusters and galaxy clusters raise that production (systems boost belts, clusters boost systems, and galaxy clusters boost star clusters, +${Math.round(NEST_C * 100)}% each). More Big Crunches also raise dark matter production.${noteQ("dark")}</p>
<p><b>Upgrades</b><br>You can buy upgrades with dark matter. There's no cap. Each upgrade gets pricier as you level it, and leveling any upgrade makes the others a little pricier too.<br>Some upgrades get +${Math.round(DARK_SYN * 100)}% stronger for each structure they pair well with. Past ${DARK_SYN_SOFT} of a structure, that boost grows more slowly.</p>
<p><b>Respec</b><br>You can reset your upgrades and pick again. You get back 80% of the dark matter you spent on them.</p>`); } },
  { id: "inflation", title: L("インフレーション", "Inflation"),
    unlock: () => inflOpen(),
    trigger: () => inflOpen() && !S.choosing,
    card: L("暗黒側に「インフレーション」タブが開きました！1回の周回で塵を1e250まで貯めると、暗黒物質をインフラトンに変換することができます。インフラトンで次の宇宙を楽にする強化を買うことができます。", "The Inflation tab is open on the dark side! Once you save up 1e250 dust in a single run, you can turn dark matter into inflaton. Inflaton buys upgrades that make your next universes easier."),
    get body() { return L(`
<p><b>起こす条件</b><br>・1回の周回で塵${fmt(INFL_DUST)}に届いていること（一度届いたら次のインフレーションまで残ります）<br>・このインフレーションの間に生まれた暗黒物質が${fmt(inflDmCost())}以上であること</p>
<p><b>宇宙の網</b><br>インフレーションタブが解放されてからは、超新星爆発を起こすたびに、その周回で構造がどこまで育ったかが「宇宙の網」に刻まれます。このインフレーションの間で一番広く張った網によって、暗黒物質の産出の倍率が決まります（構造の力が4倍になると、倍率は2倍になります）。網は前より広く張れたときしか広がらないので、構造をしっかり育ててから超新星爆発を起こすことが大切です。暗黒物質の伸びが悪いと感じたら、網を広げてから出直してみましょう。</p>
<p><b>インフレーションを起こすと</b><br>ビッグクランチと同じように宇宙が作り直されます（降着円盤もビッグクランチと同じ扱いです）。法則カード・合成・ビッグクランチの回数・暗黒の解放・暗黒物質の強化・宇宙の種は残りますが、持っている暗黒物質は0に戻ります。また、宇宙の網も0に戻ります。</p>
<p><b>インフラトン</b><br>インフラトンは「e-fold」という単位で数えます。もらえる量は、前のインフレーションから（初めてならこれまでに）生まれた暗黒物質の合計で決まります。暗黒物質を強化に使ってももらえる量は減らないので、暗黒物質は気にせず強化に使って大丈夫です。<br>生まれた暗黒物質が16倍になるごとに、もらえる量が2倍になります（${fmt(INFL_DM)}で1、${fmt(INFL_DM * 16)}で2、${fmt(INFL_DM * 81)}で3。その間は1.37のように小数でもらえます）。また、合成が${INFL_FUSES}つを超えた分だけ、1つごとにもらえる量が${Math.round(INFL_FUSE_BONUS * 100)}％増えます。<br>塵の条件に届いたあとも待てば少しずつ増えますが、待てば待つほど効率は悪くなります。</p>`, `
<p><b>Requirements</b><br>· Reach ${fmt(INFL_DUST)} dust in a single run (once reached, it stays met until your next inflation)<br>· Make at least ${fmt(inflDmCost())} dark matter during this inflation</p>
<p><b>Cosmic Web</b><br>Once the Inflation tab is unlocked, each supernova weaves how far your structures grew that run into the "Cosmic Web". The widest web you've woven during this inflation sets your dark matter production multiplier (4× the structure power gives 2× the multiplier). The web only grows when you beat your widest one, so grow your structures well before you go supernova. If your dark matter feels slow, widen the web and start the run over.</p>
<p><b>When you inflate</b><br>The universe is rebuilt just like a Big Crunch (accretion disks follow the Big Crunch rules too). Law cards, fusions, your Big Crunch count, dark unlocks, dark matter upgrades and universe seeds are kept, but the dark matter you hold goes back to 0, and so does the Cosmic Web.</p>
<p><b>Inflaton</b><br>Inflaton is counted in "e-folds". How much you get depends on the total dark matter made since your last inflation (or ever, the first time). Spending dark matter on upgrades doesn't lower it, so feel free to spend.<br>Each time the dark matter made grows 16×, you get twice as much (${fmt(INFL_DM)} gives 1, ${fmt(INFL_DM * 16)} gives 2, ${fmt(INFL_DM * 81)} gives 3, with fractions like 1.37 in between). Each fusion past ${INFL_FUSES} also gives ${Math.round(INFL_FUSE_BONUS * 100)}% more.<br>Waiting after you reach the dust requirement earns a little more, but the longer you wait, the less it pays off.</p>`); } },
  { id: "multiverse", title: L("マルチバース", "Multiverse"),
    unlock: () => mvOpen(),
    trigger: () => mvOpen() && !S.choosing,
    card: L("マルチバースが開きました！暗黒物質を注いでいる泡の効果が、この宇宙に効きます。注ぐほど泡の★が上がって強くなります。まずは泡の「ここに注ぐ」を押してみよう。", "The Multiverse is open! The bubble you pour dark matter into lends its effect to this universe, and grows stronger as its stars go up. Start by tapping \"Pour here\" on a bubble."),
    get body() { return L(`
<p><b>やること</b><br>泡を1つ選んで、暗黒物質を注ぎます。<b>注いでいる泡の効果だけが</b>、この宇宙に効きます。注ぐ先を変えると、効果は${MV_RAMP}秒かけて満ちます。注いだ量で泡の★が上がり（★1→★2→★3）、効果が強くなります。</p>
<p><b>泡の効果</b><br>泡は生まれたときから種類が決まっています。<br>・構造の泡：暗黒の構造を自動でまとめて作る（★1 ${MV_BUILD_SEC[1]}秒／★2 ${MV_BUILD_SEC[2]}秒／★3 ${MV_BUILD_SEC[3]}秒ごと）<br>・塵の泡：塵の産出 ×${MV_DUST.slice(1).join("／×")}<br>・超新星の泡：超新星でもらえる星屑 ×${MV_NOVA.slice(1).join("／×")}<br>・重さの泡：ブラックホールの質量 +${MV_MASS.slice(1).join("／+")}<br>今やっていることに合わせて、注ぐ先を選びましょう。</p>
<p><b>割る</b><br>泡は「割る」こともできます。割った泡は消えますが、その場で大きい効果が1回だけ出て、たまっている暗黒エネルギーも全部届きます（★が多いほど強い）。<br>・構造の泡：構造がタダで増える<br>・塵の泡：次のブラックホールに近づく<br>・超新星の泡：星屑がすぐ入る<br>・重さの泡：次のインフレーションのあと、ブラックホール何回ぶんか先から始まる<br>残して注ぐ先に使うか、今の一発に使うかを選べます。短命の泡は、寿命が来る前に割るのがおすすめです。</p>
<p><b>注ぐ割合</b><br>毎秒生まれる暗黒物質のうち、決めた割合が選んだ泡に流れて、残りが手持ちになります。インフラトンは注ぐ前の合計で数えるので、注いでもインフレーションは遅くなりません。</p>
<p><b>泡の寿命</b><br>短命の泡（30〜90分）は、つぶれるときに暗黒エネルギーをまとめて届けます。長命の泡（4〜24時間）は、${MV_PERIOD / 60}分ごとに届けます。寿命が来た泡は消えて、枠が空きます。</p>
<p><b>泡が生まれるとき</b><br>枠に空きがあると、${MV_NAT_SEC / 60}分ごとに泡が1つ自然に生まれます（枠がいっぱいの間は止まります）。インフレーションでもらった e-fold 1 につき、泡が1つ生まれます。泡は最初${MV_SLOTS}つまで持てます。枠がいっぱいのときに来た泡は、入れかえるか見送るかを選べます。泡と暗黒エネルギーはどのリセットでも消えず、留守中も育ちます。</p>
<p><b>暗黒エネルギー</b><br>泡が届けてくれる新しい通貨です。枠を増やす・泡を生む・泡の寿命をのばす、に使えます（寿命は、泡を押すと開く「くわしく」から）。「泡を生む」は買うたびに値段が上がりますが、インフレーションで元に戻ります。</p>`, `
<p><b>What to do</b><br>Pick a bubble and pour dark matter into it. <b>Only the bubble you're pouring into</b> lends its effect to this universe. After you switch bubbles, the effect takes ${MV_RAMP}s to fill up. The more you pour, the more stars it gets (★1→★2→★3), and the stronger the effect.</p>
<p><b>Bubble effects</b><br>Each bubble's type is decided when it's born.<br>· Structure bubble: builds dark structures for you (★1 every ${MV_BUILD_SEC[1]}s / ★2 ${MV_BUILD_SEC[2]}s / ★3 ${MV_BUILD_SEC[3]}s)<br>· Dust bubble: dust production ×${MV_DUST.slice(1).join(" / ×")}<br>· Supernova bubble: supernova stardust ×${MV_NOVA.slice(1).join(" / ×")}<br>· Mass bubble: black hole mass +${MV_MASS.slice(1).join(" / +")}<br>Pick the bubble that fits what you're doing right now.</p>
<p><b>Popping</b><br>You can also pop a bubble. It disappears, but gives a big one-time boost right away and sends all its stored dark energy (more stars, bigger boost).<br>· Structure bubble: free structures<br>· Dust bubble: a jump toward your next black hole<br>· Supernova bubble: stardust right now<br>· Mass bubble: start a few black holes ahead after your next inflation<br>Keep a bubble to pour into, or spend it on a boost now. Short-lived bubbles are best popped before their life runs out.</p>
<p><b>Pour share</b><br>A share you choose of the dark matter made each second flows into the selected bubble; the rest is yours. Inflaton counts the total before pouring, so pouring never slows your inflations.</p>
<p><b>Bubble life</b><br>Short-lived bubbles (30–90 min) send all their dark energy at once when they collapse. Long-lived bubbles (4–24 h) send it every ${MV_PERIOD / 60} minutes. When a bubble's life runs out it fades and frees its slot.</p>
<p><b>New bubbles</b><br>While you have a free slot, a bubble is born on its own every ${MV_NAT_SEC / 60} minutes (this pauses while your slots are full). Each e-fold you get from inflation also gives birth to one bubble. You can hold ${MV_SLOTS} at first. If one arrives while your slots are full, you can swap one out or let it go. Bubbles and dark energy survive every reset and keep growing while you're away.</p>
<p><b>Dark energy</b><br>A new currency your bubbles send you. Spend it on more slots, spawning bubbles, and extending a bubble's life (life is under "More" when you tap a bubble). Spawning gets pricier each time, but the price resets on inflation.</p>`); } },
  { id: "laws", title: L("法則カードとガチャ", "Law cards and card draws"),
    unlock: () => S.crunches > 0,
    trigger: () => S.crunches > 0 && !S.choosing,
    card: L("宇宙の種で法則ガチャを引くと、法則カードが出ます。法則カードをセットすると次の宇宙のルールが変わります。", "Spend universe seeds on law draws to get law cards. Setting law cards changes the rules of your next universe."),
    body: L(`
<p><b>法則ガチャ</b><br>宇宙の種${GACHA_COST}個で1回法則ガチャを回すことができます。最初の1回目はレア以上確定、${PITY}回のうちにエピックが出なければ${PITY}回目はエピック確定です。同じ法則カードが出るとレベルが最大${LAW_MAX}まで上がります。</p>
<p><b>法則の枠</b><br>法則カードは解放された枠の数までしかセットすることができません。枠の数はビッグクランチを起こした回数で増えます。</p>
<p><b>法則カードの付け替え</b><br>法則カードを選ぶと下書き状態になります。「この法則で宇宙を作り直す」を押すとビッグクランチを起こしたときと同じように宇宙が作りなおされ、その法則カードが適用されます。なお、法則カードのレベルは即時反映されます。</p>`, `
<p><b>Law draws</b><br>Each law draw costs ${GACHA_COST} universe seed. Your first draw is guaranteed Rare or better, and if no Epic shows up in ${PITY} draws, the ${PITY}th is a guaranteed Epic. Drawing a law card you already have raises its level, up to ${LAW_MAX}.</p>
<p><b>Law slots</b><br>You can only set as many law cards as you have unlocked slots. You get more slots with more Big Crunches.</p>
<p><b>Changing law cards</b><br>Picking law cards puts them in a draft. Press "Rebuild the universe with these laws" and the universe is rebuilt just like a Big Crunch, with those law cards applied. Law card levels apply right away.</p>`) },
  { id: "obs", title: L("観測と図鑑", "Observing and the catalog"),
    unlock: () => S.bought[1] > 0 || S.supernovas > 0,
    trigger: () => S.bought[1] > 0 || S.supernovas > 0,
    card: L("宇宙の絵に照準が出ているときタップするとそれを「観測」することができます。観測すると図鑑に記録されて塵の産出が少し上がります。", "When a target shows up in the universe picture, tap it to \"observe\" it. Observed things go into the catalog and slightly raise dust production."),
    body: L(`
<p><b>観測</b><br>まだ観測したことがない天体が見えていると、そこに照準が出ます。それをタップすると図鑑に記録されます。また、流れ星なども捕まえると記録されます。</p>
<p><b>図鑑</b><br>設定の中の「宇宙の図鑑」でこれまで観測した天体の一覧を見ることができます。図鑑に記録されている天体の数に応じて塵の産出が${Math.round(OBS_BONUS * 100)}％ずつ増えます。</p>`, `
<p><b>Observing</b><br>When a body you've never observed is visible, a target appears on it. Tap it to record it in the catalog. Shooting stars and the like are recorded when you catch them too.</p>
<p><b>Catalog</b><br>"Cosmic catalog" in Settings lists everything you've observed. Each recorded body raises dust production by ${Math.round(OBS_BONUS * 100)}%.</p>`) },
  { id: "numbers", title: L("数字の読み方", "Reading numbers"),
    unlock: () => true,
    // 表は SUF（略記の一覧）から作るので、略記を増やしたら自動で表も増える
    get body() {
      const rows = SUF.slice(1).map((u, g) => `<tr><td class="num">1.00${u}</td><td class="num">1.00e${(g + 1) * 3}</td></tr>`).join("");
      return numFocusHtml() + L(`
<p>数字の表記の仕方は設定タブで<b>略記</b>（1.23M など）か<b>指数</b>（1.23e6 など）を選ぶことができます。</p>
<table class="num-table"><thead><tr><th>略記</th><th>指数で書くと</th></tr></thead><tbody>${rows}</tbody></table>
<p><b>指数表記の読み方</b><br>指数表記の数は、e の前の数の小数点を、e の後ろの数字の分だけ右にずらした大きさです（1.23e45 なら46桁の数）。</p>
<p>K（千）・M（百万）・B（十億）・T（兆）から先は、0が3つずつ増えていきます。</p>
<p>なお、Dc を超えると、略記を選んでいても指数で表示されるようになります。</p>
<p>画面左上の塵の数や、物質の「〇個持っている」をタップすると数字の見方が分かります。</p>`, `
<p>In Settings you can choose <b>short</b> (like 1.23M) or <b>scientific</b> (like 1.23e6) for how numbers are written.</p>
<table class="num-table"><thead><tr><th>Short</th><th>Scientific</th></tr></thead><tbody>${rows}</tbody></table>
<p><b>Reading scientific numbers</b><br>Take the number before the e and move its decimal point right by the number after the e (1.23e45 is a 46-digit number).</p>
<p>After K (thousand), M (million), B (billion), and T (trillion), each step adds 3 more zeros.</p>
<p>Past Dc, numbers are shown in scientific format even if you picked short.</p>
<p>Tap the dust amount at the top left, or the "You have" line of any matter, to see how to read that number.</p>`);
    } },
  { id: "offline", title: L("留守中", "While you're away"),
    unlock: () => true,
    body: L(`
<p>ゲームを閉じている間も最大で24時間分までゲームを開いている間と同じようにゲームは進行します。</p>`, `
<p>While the game is closed, it keeps going just as if it were open, for up to 24 hours.</p>`) },
  { id: "save", title: L("セーブ", "Saving"),
    unlock: () => true,
    body: L(`
<p>セーブデータはこのブラウザに保存されています。別の端末に移すときなどは、設定タブの「書き出す」ボタンを押してください。</p>`, `
<p>Your save data is stored in this browser. To move it to another device, press the "Export" button in Settings.</p>`) },
];
const helpById = id => HELP.find(h => h.id === id);
let helpQueue = [], helpOpen = null;
// 数字をタップしたとき：ヘルプ「数字の読み方」を開いて、いちばん上にその数字の読み方を出す（16-2）
let numFocus = null;
// 数の読み方：日本語は4桁ごと（万・億・兆…）、英語は3桁ごと（thousand, million…）
const NUM_UNITS = () => L(
  { step: 4, names: ["", "万", "億", "兆", "京", "垓", "秭", "穣", "溝", "澗", "正", "載", "極", "恒河沙", "阿僧祇", "那由他", "不可思議", "無量大数"], sep: "" },
  { step: 3, names: ["", "thousand", "million", "billion", "trillion", "quadrillion", "quintillion", "sextillion", "septillion", "octillion", "nonillion", "decillion"], sep: " " });
// 10の何乗か（1e30 ちょうどで 29 になってしまう誤差を直す）
function exp10(n) { let e = Math.floor(Math.log10(n)); if ((n / Math.pow(10, e)).toFixed(2) === "10.00") e++; return e; }
// 今の言語での読み方（大きすぎて名前がないときは null）
function numWords(n) {
  if (!(n >= 1) || !isFinite(n)) return { word: fmt(n), zeros: 0 };
  const e = exp10(n), u = NUM_UNITS(), g = Math.floor(e / u.step);
  const word = g < u.names.length ? `${(n / Math.pow(10, g * u.step)).toFixed(g ? 2 : 0).replace(/\.?0+$/, "")}${g ? u.sep + u.names[g] : ""}` : null;
  return { word, zeros: e };
}
function numShortSci(n) {
  if (!(n >= 1000) || !isFinite(n)) return { short: fmt(n), sci: fmt(n) };
  const e = exp10(n), g = Math.floor(e / 3);
  const keep = S.notation; S.notation = "suffix"; const short = fmt(n); S.notation = "sci"; const sci = fmt(n); S.notation = keep;
  return { short: /e/.test(short) ? null : short, sci };
}
function numFocusHtml() {
  if (!numFocus) return "";
  const { label, value } = numFocus, w = numWords(value), ss = numShortSci(value);
  const parts = [ss.short, ss.sci].filter((x, k, a) => x && a.indexOf(x) === k);
  return L(`<p class="num-focus"><b>${label}</b><br>${parts.join(" ＝ ")}${w.word ? ` ＝ 約${w.word}` : ""}${w.zeros >= 3 ? `（1のあとに0が${w.zeros}個くらい）` : ""}</p>`,
    `<p class="num-focus"><b>${label}</b><br>${parts.join(" = ")}${w.word ? ` = about ${w.word}` : ""}${w.zeros >= 3 ? ` (a 1 followed by about ${w.zeros} zeros)` : ""}</p>`);
}
function tapNum(label, value) {
  numFocus = { label, value };
  helpFromGuide = false;
  openHelp("numbers");
  numFocus = null;
}
// ===== 手引きの中の「？」：詳しい表などを、手引きの上に別のポップアップで出す（p33） =====
// 手引きの文章に noteQ("id") を書くと「？」が出る。書き直しの表では【？質量の表】のように書いてもらう
const NOTES = {
  mass: {
    title: () => L("もらえる質量の表", "Mass table"),
    body: () => {
      const bonus = lawMassBonus(), m = bhReqMult();
      const rows = [];
      for (let g = 1; g <= 15; g++) rows.push(g);
      rows.push(20, 25, 30);
      const sdFor = g => massBase() * Math.pow(2, g - bonus); // 質量 g になる星屑
      const now = S.cycleStardust || 0, gNow = massGainFor(now);
      const reqRows = [[L("1回目", "1st"), FIRST_BH_REQ * m, L(`（最低 ${FIRST_BH_MASS + bonus}）`, ` (at least ${FIRST_BH_MASS + bonus})`)]];
      for (let n = 1; n <= BH_REQ_STEPS; n++) reqRows.push([n < BH_REQ_STEPS ? L(`${n + 1}回目`, `${n + 1}${n === 1 ? "nd" : "rd"}`) : L(`${n + 1}回目から`, `${n + 1}th on`), BH_REQ_BASE * Math.pow(2, n) * m, ""]);
      return L(`<p>この周期で手に入れた星屑の合計が2倍になるごとに、質量が+1。${bonus || m > 1 ? "（今付けている法則カードの効果を入れた数字）" : ""}</p>
${S.bhSeen ? `<p class="num-focus"><b>今の周期</b><br>星屑 ${fmt(now)} → 質量 ${gNow > 0 ? fmt(gNow) : "まだ作れない"}</p>` : ""}
<table class="num-table"><thead><tr><th>この周期の星屑</th><th>もらえる質量</th></tr></thead><tbody>${rows.filter(g => sdFor(g) > 0 && g - bonus >= 1).map(g => `<tr><td class="num">${fmt(sdFor(g))} 以上</td><td class="num">${g}</td></tr>`).join("")}</tbody></table>
<p><b>作れる条件</b>（その宇宙で何回目のブラックホールか）</p>
<table class="num-table"><thead><tr><th>回数</th><th>必要な星屑</th></tr></thead><tbody>${reqRows.map(r => `<tr><td>${r[0]}</td><td class="num">${fmt(r[1])}${r[2]}</td></tr>`).join("")}</tbody></table>`,
      `<p>Each time the total stardust you gained this cycle doubles, you get +1 mass.${bonus || m > 1 ? " (Numbers include your current law cards.)" : ""}</p>
${S.bhSeen ? `<p class="num-focus"><b>This cycle</b><br>Stardust ${fmt(now)} → ${gNow > 0 ? `${fmt(gNow)} mass` : "not ready yet"}</p>` : ""}
<table class="num-table"><thead><tr><th>Stardust this cycle</th><th>Mass</th></tr></thead><tbody>${rows.filter(g => sdFor(g) > 0 && g - bonus >= 1).map(g => `<tr><td class="num">${fmt(sdFor(g))}+</td><td class="num">${g}</td></tr>`).join("")}</tbody></table>
<p><b>When you can make one</b> (which black hole in this universe)</p>
<table class="num-table"><thead><tr><th>Black hole</th><th>Stardust needed</th></tr></thead><tbody>${reqRows.map(r => `<tr><td>${r[0]}</td><td class="num">${fmt(r[1])}${r[2]}</td></tr>`).join("")}</tbody></table>`);
    },
  },
  // 彗星（周期の節目 1/4 の「？」から）
  comet: {
    title: () => L("彗星", "Comets"),
    body: () => L(`<p>彗星は流れ星の${Math.round(cometChance() * 100)}％で降ってきます。捕まえると以下の効果のうちどちらかが発生します。</p>
<p>・次の${COMET_NOVAS}回の超新星爆発で得られる星屑の量が2倍になる<br>・${SHOWER_TIME}秒の間、流れ星がたくさん降ってくる流星群が発生する（流星群の流れ星は、捕まえると必ず塵の産出${SHOWER_REWARD}秒分がもらえます）</p>`,
      `<p>${Math.round(cometChance() * 100)}% of shooting stars fall as comets. Catch one and one of these happens:</p>
<p>· Stardust from your next ${COMET_NOVAS} supernovas is doubled<br>· A ${SHOWER_TIME}-second meteor shower, with lots of shooting stars (each one you catch always gives ${SHOWER_REWARD} seconds of dust production)</p>`),
  },
  // 暗黒物質（ビッグクランチの回数ごとの倍率の表）
  dark: {
    title: () => L("ビッグクランチの回数と暗黒物質", "Big Crunches and dark matter"),
    body: () => {
      const rows = [2, 3, 5, 10, 17, 26, 37, 50].map(n => `<tr><td class="num">${fmt(n)}</td><td class="num">×${darkCrunchMultFor(n).toFixed(2)}</td></tr>`).join("");
      const now = S.crunches || 0;
      return L(`<p>ビッグクランチの回数が増えるほど、暗黒物質の産出量が増えます。</p>
<table class="num-table"><thead><tr><th>ビッグクランチの回数</th><th>暗黒物質の倍率</th></tr></thead><tbody>${rows}</tbody></table>
<p>（今は ${fmt(now)}回で ×${darkCrunchMult().toFixed(2)}）</p>`,
        `<p>The more Big Crunches you do, the more dark matter you produce.</p>
<table class="num-table"><thead><tr><th>Big Crunches</th><th>Dark matter multiplier</th></tr></thead><tbody>${rows}</tbody></table>
<p>(Now ×${darkCrunchMult().toFixed(2)} at ${fmt(now)})</p>`);
    },
  },
};
function openNote(id) {
  const n = NOTES[id];
  if (!n) return;
  $("noteTitle").textContent = n.title();
  $("noteBody").innerHTML = n.body();
  $("noteClose").textContent = L("閉じる", "Close");
  $("noteModal").hidden = false;
}
// 超新星の「？」の上に、今起こしたときの星屑の内訳を出す（数字をタップしたときと同じ箱）
function snBreakHtml() {
  const base = snBase();
  if (!base) return L(`<p class="num-focus"><b>今起こしたときの星屑</b><br>まだ起こせない（恒星 ${fmt(snReq())} 個で段階1）</p>`,
    `<p class="num-focus"><b>Stardust if you go now</b><br>Not yet (stage 1 at ${fmt(snReq())} stars)</p>`);
  const nm = id => (lawById(id) || FUSES.find(x => x.id === id) || { name: id }).name;
  const parts = [L(`段階 ${base}（恒星 ${fmt(Math.floor(S.amt[2]))}）`, `stage ${base} (${fmt(Math.floor(S.amt[2]))} stars)`)];
  const mem = memMultAt(lvl("memory"));
  if (mem !== 1) parts.push(L(`恒星の記憶 ×${+mem.toFixed(2)}`, `Stellar Memory ×${+mem.toFixed(2)}`));
  const rm = ringMult(2);
  if (rm !== 1) parts.push(`${RINGS[2].name} ×${fmt(rm, true)}`);
  const lw = [];
  if (law("young")) lw.push(`${nm("young")} ×${+(2 + law("young")).toFixed(2)}`);
  if (law("remnant")) lw.push(`${nm("remnant")} ×0.5`);
  if (law("alignu") && aligned()) lw.push(`${nm("alignu")} ×${+(2 + law("alignu")).toFixed(2)}`);
  if (cycleSn() !== 1) lw.push(`${nm("f_cycle")} ×${+cycleSn().toFixed(2)}`);
  if (lw.length) parts.push(L(`法則 ×${+lawSnGain().toFixed(2)}（${lw.join("・")}）`, `laws ×${+lawSnGain().toFixed(2)} (${lw.join(", ")})`));
  const comet = S.cometBoost > 0 ? L(`<br>彗星 ×2（あと${S.cometBoost}回）`, `<br>Comet ×2 (${S.cometBoost} left)`) : "";
  return L(`<p class="num-focus"><b>今起こしたときの星屑 +${snGainText()}</b><br>内訳 ${parts.join(" × ")}${comet}</p>`,
    `<p class="num-focus"><b>Stardust if you go now: +${snGainText()}</b><br>${parts.join(" × ")}${comet}</p>`);
}
function openHelp(id, asCard) {
  const h = helpById(id);
  if (!h) return;
  helpOpen = id;
  $("helpTitle").textContent = h.title;
  $("helpCard").hidden = !asCard;
  $("helpCard").textContent = asCard ? h.card : "";
  $("helpBody").innerHTML = (id === "nova" && S.novaSeen ? snBreakHtml() : "") + h.body;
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
  if (tutOn()) return; // チュートリアルの間は、説明カードは後回し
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
  $("helpTitle").textContent = L("宇宙の手引き", "Cosmic guide");
  $("helpCard").hidden = true;
  $("helpMore").hidden = true;
  $("helpBack").hidden = true;
  $("helpBody").hidden = false;
  $("helpBody").innerHTML = `<div class="guide-list">${HELP.map(h => h.unlock()
    ? `<button class="guide-item" data-help="${h.id}" data-from-guide="1">${h.title}</button>`
    : `<button class="guide-item locked" disabled>${L("？？？", "???")}</button>`).join("")}</div>`;
  $("helpModal").hidden = false;
}
// 設定タブの「宇宙の記録」
function openStats() {
  helpOpen = "stats";
  $("helpTitle").textContent = L("宇宙の記録", "Records");
  $("helpCard").hidden = true;
  $("helpMore").hidden = true;
  $("helpBack").hidden = true;
  $("helpBody").hidden = false;
  const st = S.stats, tot = st.total || {}, best = st.best || {};
  const row = (k, v) => `<tr><th>${k}</th><td class="num">${v}</td></tr>`;
  const firstText = f => !f ? L("まだ", "Not yet") : f.old ? L("記録なし", "Not recorded") : `${fmtDur(f.play + f.away)}<br><span class="stat-sub">${L("うち開いていた", "open for")} ${fmtDur(f.play)}</span>`;
  // まだ出てきていないものは名前も数字も「？？？」（ネタバレしない）
  const seen = { bh: S.bhSeen || S.blackholes > 0 || S.crunches > 0, crunch: S.crunchSeen || S.crunches > 0,
    align: (tot.aligns || 0) > 0 || S.crunches > 0, gacha: S.crunches > 0, infl: inflOpen() };
  const srow = (ok, k, v) => ok ? row(k, v) : row(L("？？？", "???"), L("？？？", "???"));
  $("helpBody").innerHTML = `
<h3 class="stat-h">${L("遊んだ時間", "Time played")}</h3>
<table class="stat-t">${row(L("開いていた時間", "Time open"), fmtDur(st.play))}${row(L("閉じていた時間（留守中）", "Time closed (away)"), fmtDur(st.away))}${row(L("合計", "Total"), fmtDur(st.play + st.away))}</table>
<h3 class="stat-h">${L("回数", "Counts")}</h3>
<table class="stat-t">${row(L("超新星", "Supernovas"), fmt(S.supernovas))}${srow(seen.bh, L("ブラックホール", "Black holes"), fmt(tot.bh || 0))}${srow(seen.crunch, L("ビッグクランチ", "Big Crunches"), fmt(S.crunches || 0))}${srow(seen.align, L("直列", "Alignments"), fmt(tot.aligns || 0))}${row(L("流れ星をつかまえた", "Shooting stars caught"), fmt(S.starsCaught || 0))}${srow(seen.gacha, L("ガチャ", "Card draws"), fmt(tot.pulls || 0))}${seen.infl ? row(L("インフレーション", "Inflations"), fmt(S.inflations || 0)) : ""}</table>
<h3 class="stat-h">${L("初めて届いたとき", "First reached")}<span class="stat-sub">${L("（遊び始めてから）", " (since you started)")}</span></h3>
<table class="stat-t">${row(L("超新星", "Supernova"), firstText(st.first.nova))}${srow(seen.bh, L("ブラックホール", "Black hole"), firstText(st.first.bh))}${srow(seen.crunch, L("ビッグクランチ", "Big Crunch"), firstText(st.first.crunch))}${seen.infl ? row(L("インフレーション", "Inflation"), firstText(st.first.infl)) : ""}</table>
<h3 class="stat-h">${L("一番の記録", "Best records")}</h3>
<table class="stat-t">${row(L("超新星の毎分の星屑", "Supernova stardust per minute"), best.novaRate ? fmt(best.novaRate) : L("まだ", "Not yet"))}${srow(seen.bh, L("一番短いブラックホール周期", "Shortest black hole cycle"), best.bhCycle ? fmtDur(best.bhCycle) : L("まだ", "Not yet"))}${seen.infl ? row(L("一番短いインフレーション", "Shortest inflation"), best.inflCycle ? fmtDur(best.inflCycle) : L("まだ", "Not yet")) + row(L("今の宇宙（前のインフレーションから）", "This universe (since the last inflation)"), fmtDur(Math.max(0, S.inflTime || 0))) : ""}</table>
<p class="stat-note">${L("遊んだ時間と「初めて届いたとき」はバージョン4から、そのほかの回数と一番の記録はバージョン6から数えている。「記録なし」は記録を始める前に届いていたもの。「？？？」はまだ出てきていないもの。", "Time played and \"first reached\" are counted from version 4; other counts and best records from version 6. \"Not recorded\" means you got there before recording started. \"???\" means it hasn't appeared yet.")}</p>`;
  $("helpModal").hidden = false;
}

// ===== 更新履歴 =====
// 今までの更新を全部見られる（お知らせは新しいものしか出ないので）。バージョンを上げない小さな直しは fixes に
function openHistory() {
  helpOpen = "history";
  $("helpTitle").textContent = L("更新履歴", "Changelog");
  $("helpCard").hidden = true;
  $("helpMore").hidden = true;
  $("helpBack").hidden = true;
  $("helpBody").hidden = false;
  const esc = t => t.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  const li = list => `<ul class="notice-list">${list.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
  $("helpBody").innerHTML = `<p class="stat-note history-now">${L("いまのバージョン：", "Current version: ")}${GAME_VERSION}</p>` + CHANGELOG.map(c =>
    `<p class="notice-ver num">${L(`バージョン ${c.v}（${c.date}）`, `Version ${c.v} (${c.date})`)}${c.v === GAME_VERSION ? `<span class="tag">${L("いま", "now")}</span>` : ""}</p>${li(c.items)}` +
    (c.fixes && c.fixes.length ? `<p class="history-fix">${L("小さな直し", "Small fixes")}</p>${li(c.fixes)}` : "")).join("");
  $("helpModal").hidden = false;
  $("helpBody").scrollTop = 0;
}

// ===== 履歴の表示 =====
const fmtDur = sec => {
  sec = Math.max(0, Math.round(sec));
  if (sec < 60) return L(`${sec}秒`, `${sec}s`);
  if (sec < 3600) return fmtTime(sec);
  return L(`${Math.floor(sec / 3600)}時間${String(Math.floor(sec % 3600 / 60)).padStart(2, "0")}分`, `${Math.floor(sec / 3600)}h ${String(Math.floor(sec % 3600 / 60)).padStart(2, "0")}m`);
};
const HIST_EMPTY = { nova: L("まだ記録がない。次の超新星から記録される", "Nothing yet. Recording starts with your next supernova"), bh: L("まだ記録がない。次のブラックホールから記録される", "Nothing yet. Recording starts with your next black hole"), crunch: L("まだ記録がない。次のビッグクランチから記録される", "Nothing yet. Recording starts with your next Big Crunch"), infl: L("まだ記録がない。次のインフレーションから記録される（1回目は遊び始めてからの時間）", "Nothing yet. Recording starts with your next inflation (the first one counts from when you started playing)") };
function histTable(kind) {
  const list = S.hist[kind] || [];
  if (!list.length) return `<p class="hist-empty">${HIST_EMPTY[kind]}</p>`;
  const tr = (cells, cls) => `<tr${cls ? ` class="${cls}"` : ""}>${cells.map(c => `<td>${c}</td>`).join("")}</tr>`;
  let head, rows, foot = "";
  if (kind === "nova") {
    const perMin = e => e.t > 0 ? e.g / e.t * 60 : 0;
    const normal = list.filter(e => !e.away);
    const best = normal.length >= 2 ? Math.max(...normal.map(perMin)) : -1;
    head = [L("回", "#"), L("時間", "Time"), L("星屑", "Stardust"), L("毎分", "/min")];
    rows = list.map(e => e.away
      ? tr([L(`留守中<span class="tag">${e.n}回</span>`, `Away<span class="tag">×${e.n}</span>`), L(`平均 ${fmtDur(e.t / e.n)}`, `avg ${fmtDur(e.t / e.n)}`), `+${fmt(e.g)}`, perMin(e).toFixed(2)])
      : tr([`${L(`${e.no}回目`, `#${e.no}`)}${e.auto ? `<span class="tag">${L("自動", "auto")}</span>` : ""}`, fmtDur(e.t), `+${fmt(e.g)}`, perMin(e).toFixed(2)],
           perMin(e) === best ? "best" : ""));
    if (normal.length >= 2) {
      const t = normal.reduce((a, e) => a + e.t, 0), g = normal.reduce((a, e) => a + e.g, 0);
      foot = L(`留守中を除いた${normal.length}回の平均：${fmtDur(t / normal.length)}・毎分 ${(g / t * 60).toFixed(2)} 星屑。太字は毎分が一番よかった回`, `Average of ${normal.length} (excluding away): ${fmtDur(t / normal.length)} · ${(g / t * 60).toFixed(2)} stardust/min. Bold is the best per-minute run`);
    }
  } else if (kind === "bh") {
    head = [L("回", "#"), L("時間", "Time"), L("超新星", "Novas"), L("質量", "Mass")];
    rows = list.map(e => tr([L(`${e.no}回目`, `#${e.no}`), fmtDur(e.t), L(`${e.novas}回`, `${e.novas}`), `+${fmt(e.g)}`]));
  } else if (kind === "infl") {
    head = [L("回", "#"), L("時間", "Time"), L("暗黒物質", "Dark matter"), L("インフラトン", "Inflaton")];
    rows = list.map(e => tr([L(`${e.no}回目`, `#${e.no}`), fmtDur(e.t), `−${fmt(e.dm)}`, `+${efFmt(e.g)}`]));
    // 平均は2回目から（1回目は遊び始めてからの時間なので混ぜない）
    const later = list.filter(e => e.no > 1), avg = later.length ? later.reduce((a, e) => a + e.t, 0) / later.length : 0;
    foot = later.length >= 2
      ? L(`2回目からの${later.length}回の平均：${fmtDur(avg)}。時間は前のインフレーションから（1回目は遊び始めてから）`, `Average of ${later.length} (from the 2nd on): ${fmtDur(avg)}. Time counts from the previous inflation (the first from when you started playing)`)
      : L("時間は前のインフレーションから（1回目は遊び始めてから）", "Time counts from the previous inflation (the first from when you started playing)");
  } else {
    head = [L("回", "#"), L("時間", "Time"), L("ブラックホール", "Black holes"), L("宇宙の種", "Seeds")];
    rows = list.map(e => tr([L(`${e.no}回目`, `#${e.no}`), fmtDur(e.t), L(`${e.bhs}回`, `${e.bhs}`), `+${fmt(e.g)}`]));
  }
  return `<table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>`
    + (foot ? `<p class="hist-foot">${foot}</p>` : "");
}
const histShown = { nova: -1, bh: -1, crunch: -1, infl: -1 };
function renderHist(force) {
  ["nova", "bh", "crunch", "infl"].forEach(k => {
    const d = $(k + "Hist");
    if (!d || !d.open) return;
    if (!force && histShown[k] === histVer) return;
    histShown[k] = histVer;
    $(k + "HistBody").innerHTML = histTable(k);
  });
}
["nova", "bh", "crunch", "infl"].forEach(k => $(k + "Hist").addEventListener("toggle", () => renderHist(true)));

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
    : next ? L(`次の節目：<b>${next.name}</b>（この周期の星屑 ${fmt(Math.ceil(bhReq() * next.frac))}）`, `Next milestone: <b>${next.name}</b> (at ${fmt(Math.ceil(bhReq() * next.frac))} stardust this cycle)`)
    : L(`節目はぜんぶ出ている：${CYCLE_MS.map(m => m.name).join("・")}`, `All milestones reached: ${CYCLE_MS.map(m => m.name).join(", ")}`);
}

// 節目に届いたら知らせる（超新星で星屑が入ったときに届く）
function checkCycleMs() {
  if (!S.nebulaSeen && msOn("nebula")) {
    S.nebulaSeen = true;
    buildShop(); // 自動形成の上限が変わるので作り直す
    toast(L("5つ目の物質「星雲」が出てきた。星屑ショップの自動形成がLv5まで上げられるようになった（星雲も自動で形成）", "A 5th matter, \"Nebula\", appeared. Auto-form in the Stardust shop can now go up to Lv5 (forms nebulas too)"));
    if (S.cycleMsSeen < 2) S.cycleMsSeen = 2; // 同じ節目のお知らせを重ねて出さない
    return;
  }
  const n = msCount();
  if (n > (S.cycleMsSeen || 0)) {
    const m = CYCLE_MS[n - 1];
    S.cycleMsSeen = n;
    toast(L(`周期の節目！ ${m.desc}`, `Cycle milestone! ${m.desc}`));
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
  renderUnitLadder(S.dust);
  $("lawBookBtn").hidden = !(S.crunches > 0 || Object.keys(S.cards || {}).length > 0);
  const ag = afterglowMult(0);
  const extras = [];
  if (ag > 1) extras.push(L(`残光 ×${ag.toFixed(1)} あと${Math.ceil(S.afterglow)}秒`, `afterglow ×${ag.toFixed(1)}, ${Math.ceil(S.afterglow)}s left`));
  if (S.windBoost > 0) extras.push(L(`追い風 ×${WIND_MULT} あと${Math.ceil(S.windBoost)}秒`, `tailwind ×${WIND_MULT}, ${Math.ceil(S.windBoost)}s left`));
  $("rate").textContent = L(`毎秒 ${fmt(dustPerSec(), true)}`, `${fmt(dustPerSec(), true)} / sec`) + (extras.length ? L(`（${extras.join("、")}）`, ` (${extras.join(", ")})`) : "");
  const sd = $("sdChip");
  sd.hidden = S.stardust === 0;
  sd.textContent = L(`星屑 ${fmt(S.stardust)}`, `${fmt(S.stardust)} stardust`);
  const mc = $("massChip");
  mc.hidden = S.massTotal === 0;
  mc.textContent = L(`質量 ${fmt(S.mass)}`, `${fmt(S.mass)} mass`);
  const dc = $("dmChip");
  dc.hidden = !darkOpen();
  dc.textContent = L(`暗黒物質 ${dmFmt(S.dm)}`, `${dmFmt(S.dm)} dark matter`);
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
      el.name.textContent = L("？？？", "???");
      el.mult.textContent = "";
      el.info.textContent = L(`${TIERS[i - 1].name}を1つ形成すると解放`, `Unlocks when you form a ${TIERS[i - 1].name.toLowerCase()}`);
      el.ms.textContent = "";
      el.bar.style.width = "0";
      return;
    }
    const b = S.bought[i];
    const perSec = rateOf(i);
    el.name.textContent = t.name;
    el.mult.textContent = `×${fmt(mult(i), true)}`;
    el.info.textContent = L(`${fmt(Math.floor(S.amt[i]))} 個 持っている`, `You have ${fmt(Math.floor(S.amt[i]))}`); // 内部は小数、表示は切り捨て
    if (S.amt[i] >= 1) {
      el.flowText.textContent = L(`${t.name}が${t.makes}を産出している`, `${plural(t.name)} are producing ${t.makes}`);
      el.flowRate.textContent = L(`毎秒 +${fmt(perSec, true)}`, `+${fmt(perSec, true)} / sec`);
    } else {
      el.flowText.textContent = L(`${t.name}を形成すると、${t.makes}が自動で増えていく`, `Form a ${t.name.toLowerCase()} and ${t.makes} grow on their own`);
      el.flowRate.textContent = "";
    }
    const m = msInfo(b);
    el.bar.style.width = ((b - m.prev) / (m.next - m.prev) * 100) + "%";
    const parts = [L(`節目 ×${fmt(msMult(i), true)}`, `milestones ×${fmt(msMult(i), true)}`)];
    if (glowMult(i) > 1) parts.push(L(`輝き ×${glowMult(i)}`, `glow ×${glowMult(i)}`));
    if (afterglowMult(i) > 1) parts.push(L(`残光 ×${afterglowMult(i).toFixed(1)}`, `afterglow ×${afterglowMult(i).toFixed(1)}`));
    el.ms.textContent = L(`${b} / ${m.next} 個で次の節目（×${milestoneMult().toFixed(2)}）・ 内訳 ${parts.join(" × ")}`, `${b} / ${m.next} to next milestone (×${milestoneMult().toFixed(2)}) · ${parts.join(" × ")}`);
    const p = price(i);
    el.oneCost.textContent = L(`${fmt(p)} 塵`, `${fmt(p)} dust`);
    el.one.disabled = S.dust < p;
    const c10 = bulkCost(i, 10);
    el.tenCost.textContent = L(`${fmt(c10)} 塵`, `${fmt(c10)} dust`);
    el.ten.disabled = S.dust < c10;
    const n = maxAffordable(i);
    el.maxLabel.textContent = n > 0 ? L(`最大 ${n}個`, `Max ×${n}`) : L("最大", "Max");
    el.maxCost.textContent = n > 0 ? L(`${fmt(bulkCost(i, n))} 塵`, `${fmt(bulkCost(i, n))} dust`) : "—";
    el.max.disabled = n === 0;
  });

  // 超新星タブ：恒星を初めて買うか、一度でも超新星爆発を起こしたら解放
  if (S.bought[2] > 0 || S.supernovas > 0) S.novaSeen = true;
  const novaTab = $("novaTab");
  novaTab.textContent = S.novaSeen ? L("超新星", "Supernova") : L("？？？", "???");
  novaTab.classList.toggle("locked", !S.novaSeen);
  // 最初の1回だけ：起こせるようになったら知らせて、タブに印を付ける
  const firstReady = S.supernovas === 0 && snGain() > 0;
  novaTab.classList.toggle("ready", firstReady);
  // p33：お知らせは出さない（タブの印と、チュートリアルで知らせる）
  renderFirstNova();

  $("snStardust").textContent = L(`${fmt(S.stardust)} 星屑`, `${fmt(S.stardust)} stardust`);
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
    ? L(`恒星 ${fmt(S.amt[2])}。星屑がもう1段階増えるまで 恒星 ${fmt(Math.ceil(snReq() * Math.pow(SN_GAIN_SCALE, snBase()) - S.amt[2]))}`, `Stars ${fmt(S.amt[2])}. ${fmt(Math.ceil(snReq() * Math.pow(SN_GAIN_SCALE, snBase()) - S.amt[2]))} more stars for the next stardust step`)
    : L(`恒星 ${fmt(S.amt[2])} / ${fmt(snReq())}`, `Stars ${fmt(S.amt[2])} / ${fmt(snReq())}`);
  const btn = $("novaBtn");
  btn.disabled = g === 0;
  btn.textContent = g > 0 ? L(`超新星爆発を起こす（星屑 +${snGainText()}）`, `Go supernova (+${snGainText()} stardust)`) : L("超新星爆発を起こす", "Go supernova");
  const hi = Math.ceil(snExpected());
  const rb = $("rateBox");
  rb.classList.toggle("idle", g === 0);
  if (g === 0) {
    rb.classList.remove("peak");
    $("rateMain").textContent = L(`この周回 ${fmtTime(S.runTime)}`, `This run ${fmtTime(S.runTime)}`);
    $("rateSub").textContent = L("起こせるようになると毎分の星屑が出る", "Stardust/min shows once you can go");
  } else {
    const peak = hintActive() && pastPeak();
    rb.classList.toggle("peak", peak);
    $("rateMain").textContent = L(`この周回 ${fmtTime(S.runTime)} ・ 毎分 ${runRate().toFixed(2)} 星屑`, `This run ${fmtTime(S.runTime)} · ${runRate().toFixed(2)} stardust/min`);
    $("rateSub").textContent = peak
      ? L(`最高は毎分 ${S.runBestRate.toFixed(2)}。粘るより起こした方が速そう`, `Best was ${S.runBestRate.toFixed(2)}/min. Going now looks faster than waiting`)
      : L(`この周回の最高 毎分 ${S.runBestRate.toFixed(2)}`, `Best this run ${S.runBestRate.toFixed(2)}/min`);
  }
  // まだ1回も起こしていないときは、その星屑で買える強化も出す（前の「いいこと」の箱から移した）
  const canBuy = g > 0 && S.supernovas === 0 ? UPGRADES.filter(u => !upgradeBlocked(u) && u.cost(lvl(u.id)) <= S.stardust + g).map(u => u.name) : [];
  $("snPreview").textContent = g > 0
    ? L(`手持ちの星屑 ${fmt(S.stardust)} → ${g === hi ? fmt(S.stardust + g) : `${fmt(S.stardust + g)}〜${fmt(S.stardust + hi)}`}`, `Stardust ${fmt(S.stardust)} → ${g === hi ? fmt(S.stardust + g) : `${fmt(S.stardust + g)}–${fmt(S.stardust + hi)}`}`)
      + (canBuy.length ? L(`（買える強化：${canBuy.join("、")}）`, ` (you could buy: ${canBuy.join(", ")})`) : "")
      + recPreview()
    : "\u00a0"; // 空でも1行分の高さを残す
  renderShop();
  renderBH();
  renderCrunch();
  renderDark();
  renderFuse();
  renderInfl();
  renderMv();
  renderTabGroup();
  // 自動超新星の設定
  const an = $("autoNovaRow");
  an.hidden = !mlvl("autoNova");
  $("autoNovaDesc").textContent = L(`恒星が ${S.autoNovaAt} 段階目（${fmt(snReq() * Math.pow(SN_GAIN_SCALE, S.autoNovaAt - 1))}個）に届いたら自動で起こす`, `Goes off automatically when stars reach stage ${S.autoNovaAt} (${fmt(snReq() * Math.pow(SN_GAIN_SCALE, S.autoNovaAt - 1))})`);
  $("anToggle").textContent = S.autoNovaOn ? "ON" : "OFF";
  $("anToggle").setAttribute("aria-pressed", S.autoNovaOn);
  const ab = $("autoBtn");
  ab.hidden = lvl("auto") === 0;
  ab.textContent = (S.autoOn ? L("自動形成 ON", "Auto-form ON") : L("自動形成 OFF", "Auto-form OFF")) + (S.autoOn && lawNoAuto() ? L(`（静かな宇宙：${SILENT_AUTO_SEC}秒ごと）`, ` (Silent Universe: every ${SILENT_AUTO_SEC}s)`) : "");
  ab.classList.toggle("on", S.autoOn);
  ab.setAttribute("aria-pressed", S.autoOn);
}

// まだ開いていないタブを押したときの一言
function lockedTabText(k) {
  // 名前は出さず、開き方だけ（何が出てくるかは開いてからのお楽しみ）
  if (k === "nova") return L("？？？：恒星を1つ形成すると開く", "???: opens when you form a star");
  if (k === "bh") return L(`？？？：超新星爆発で星屑を${fmt(Math.ceil(bhReq() / 2))}集めると開く`, `???: opens when you collect ${fmt(Math.ceil(bhReq() / 2))} stardust from supernovas`);
  if (k === "crunch") return S.bhSeen ? L("？？？：ブラックホールを3回作ると開く", "???: opens after 3 black holes") : L("？？？：まだずっと先", "???: still a long way off");
  if (k === "dark2" && S.fuseSeen) return L(`？？？：暗黒タブで開ける（暗黒物質${fmt(FUSE_OPEN_COST)}）`, `???: unlock it on the Dark tab (${fmt(FUSE_OPEN_COST)} dark matter)`);
  if (k === "dark3" && S.fuseOpen) return L(`？？？：合成を${INFL_FUSES}つ済ませると開く（今 ${(S.fused || []).length}つ）`, `???: opens after ${INFL_FUSES} fusions (you have ${(S.fused || []).length})`);
  if (k === "dark4" && inflOpen()) return L("？？？：インフレーションの3つの問題を全部解くと開く", "???: opens once you solve all three inflation problems");
  if (/^dark\d$/.test(k)) return L("？？？：まだずっと先", "???: still a long way off");
  if (k === "dark") return darkShown(0) ? L(`？？？：ブラックホールタブの質量ショップで開ける（質量${DARK[0].mass}）`, `???: unlock it in the Mass shop on the Black Hole tab (${DARK[0].mass} mass)`) : L("？？？：ビッグクランチを2回起こすと、開き方がわかる", "???: trigger 2 Big Crunches to find out how to open this");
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
  const curTab = document.querySelector('.tab[aria-selected="true"]');
  if (curTab && curTab.dataset.group === g) revealTab(curTab); else if (tabsBarEl().scrollTo) tabsBarEl().scrollTo({ left: 0 }); // jsdom（テスト）には scrollTo がない
}
function renderTabGroup() {
  const sw = $("tabSwitch");
  // 切り替えは、質量ショップに「暗黒の解放」が並んでから（2回目のビッグクランチのあと）。それより前に出すと、開けるタブが1つもない暗黒側に行けてしまう。16-1
  sw.hidden = !(darkShown(0) || darkOpen());
  if (sw.hidden && tabGroup !== "matter") { tabGroup = "matter"; }
  document.querySelectorAll(".tab[data-group]").forEach(t => {
    const own = t.dataset.group === (sw.hidden ? "matter" : tabGroup);
    // 暗黒側のタブは、切り替えが出るまで出さない
    t.hidden = !own || (t.dataset.group === "dark" && sw.hidden);
  });
  const other = tabGroup === "matter" ? "dark" : "matter";
  sw.textContent = other === "dark" ? L("暗黒 ▸", "Dark ▸") : L("◂ 物質", "◂ Matter");
  sw.setAttribute("aria-label", other === "dark" ? L("暗黒側のタブに切り替える", "Switch to the dark side tabs") : L("物質側のタブに切り替える", "Switch to the matter side tabs"));
  sw.classList.toggle("to-dark", other === "dark");
  // 見ていない側のタブに「起こせる」「NEW」の印があれば、切り替えボタンにも出す
  const others = [...document.querySelectorAll(`.tab[data-group="${other}"]`)];
  sw.classList.toggle("ready", others.some(t => t.classList.contains("ready")));
  sw.classList.toggle("has-new", others.some(t => t.classList.contains("has-new")));
  $("tabArrowL").firstElementChild.setAttribute("aria-label", L("左のタブを見る", "Show tabs on the left"));
  $("tabArrowR").firstElementChild.setAttribute("aria-label", L("右のタブを見る", "Show tabs on the right"));
  syncTabArrows();
}
$("tabSwitch").addEventListener("click", () => { showTabGroup(tabGroup === "matter" ? "dark" : "matter"); render(); });

// タブ切り替え
document.querySelectorAll(".tab[data-tab]").forEach(tab => {
  tab.addEventListener("click", () => {
    // まだ開いていないタブ：名前は見せて、押すと行き方だけ教える（中身はお楽しみ）
    if (tab.classList.contains("locked")) { toast(lockedTabText(tab.dataset.tab)); return; }
    newViewing.clear(); // 別のタブに移ったら、見たNEWの印は消す
    document.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t === tab ? "true" : "false"));
    ["matter", "nova", "bh", "crunch", "dark", "dark2", "dark3", "dark4", "settings"].forEach(k => $("panel-" + k).hidden = k !== tab.dataset.tab);
    if (tab.dataset.group) lastTab[tab.dataset.group] = tab.dataset.tab;
    revealTab(tab, true); // 帯の端で半分隠れていたタブを押したら、その左右も見えるように寄せる（17-6）
    if (tab.dataset.tab === "bh") resizeBH();
    syncSettings();
    // 下までスクロールしてから切り替えたときは、新しいタブを一番上から見せる
    const target = $("tabsAnchor").getBoundingClientRect().top + window.scrollY - topHeight();
    if (window.scrollY > target) window.scrollTo({ top: Math.max(0, target) });
  });
});
// ===== タブの帯の矢印（17-6） =====
// スマホでタブが帯に入りきらないとき、左右の端に矢印を出す（スクロールバーは消してあるので、横に流せることに気づきにくい）。
// 張り付いている切り替え・歯車の下に隠れる範囲も数えて、選んだタブとその隣が見えるように帯を寄せる
function tabsBarEl() { return document.querySelector(".tabs"); } // 起動の途中でも呼べるように関数で
function tabStickyW() {
  const tabsBar = tabsBarEl();
  let l = 0, r = 0;
  const sw = $("tabSwitch"), gear = document.querySelector(".tab-settings");
  if (gear && !gear.hidden) r += gear.offsetWidth;
  if (!sw.hidden) { const w = sw.offsetWidth + 10; if (tabsBar.classList.contains("side-dark")) l += w; else r += w; }
  return { l, r };
}
function syncTabArrows() {
  const tabsBar = tabsBarEl();
  const { l, r } = tabStickyW();
  const max = tabsBar.scrollWidth - tabsBar.clientWidth;
  const al = $("tabArrowL"), ar = $("tabArrowR");
  const hl = !(max > 2 && tabsBar.scrollLeft > 2), hr = !(max > 2 && tabsBar.scrollLeft < max - 2);
  if (al.hidden !== hl) al.hidden = hl;
  if (ar.hidden !== hr) ar.hidden = hr;
  if (al.style.left !== l + "px") al.style.left = l + "px";
  if (ar.style.right !== r + "px") ar.style.right = r + "px";
}
function revealTab(tab, smooth) {
  const tabsBar = tabsBarEl();
  if (!tab || tab.hidden || !tab.dataset.group) return;
  const { l, r } = tabStickyW();
  const pad = 40; // 隣のタブが少し見えるくらい
  const left = tab.offsetLeft, right = left + tab.offsetWidth;
  const viewL = tabsBar.scrollLeft + l, viewR = tabsBar.scrollLeft + tabsBar.clientWidth - r;
  let to = null;
  if (left - pad < viewL) to = left - pad - l;
  else if (right + pad > viewR) to = right + pad - tabsBar.clientWidth + r;
  if (to !== null && tabsBar.scrollTo) tabsBar.scrollTo({ left: Math.max(0, to), behavior: smooth ? "smooth" : "auto" });
}
function scrollTabs(dir) {
  const tabsBar = tabsBarEl();
  const { l, r } = tabStickyW();
  if (tabsBar.scrollBy) tabsBar.scrollBy({ left: dir * Math.max(60, (tabsBar.clientWidth - l - r) * 0.7), behavior: "smooth" });
}
$("tabArrowL").firstElementChild.addEventListener("click", () => scrollTabs(-1));
$("tabArrowR").firstElementChild.addEventListener("click", () => scrollTabs(1));
tabsBarEl().addEventListener("scroll", syncTabArrows, { passive: true });
window.addEventListener("resize", () => { syncTabArrows(); revealTab(document.querySelector('.tab[aria-selected="true"]')); });

// 塵の表示の高さを測って、タブが止まる位置（--top-h）に使う
const topHeight = () => document.querySelector(".top").getBoundingClientRect().height;
function syncTopHeight() { document.documentElement.style.setProperty("--top-h", topHeight() + "px"); }
syncTopHeight();
window.addEventListener("resize", syncTopHeight);
if (window.ResizeObserver) new ResizeObserver(syncTopHeight).observe(document.querySelector(".top"));

$("buyMax").addEventListener("click", () => { buyMax(); render(); });
$("dust").addEventListener("click", () => tapNum(L("今の塵", "Dust now"), S.dust));
$("unitLadder").addEventListener("click", () => tapNum(L("今の塵", "Dust now"), S.dust));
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
    $("crBtn").textContent = L("もう一度押すとビッグクランチ（全部リセット）", "Press again for the Big Crunch (resets everything)");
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
    $("rebuildBtn").textContent = L("もう一度押すと作り直す（全部リセット）", "Press again to rebuild (resets everything)");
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

// 画面の色（19-1）。最初の色は index.html の先頭の小さいスクリプトが決める（はじめての人はダーク、セーブがある人は自動）。
// セーブには入れず、この端末だけの設定。本編と試作版で同じ設定を使う
const THEME_KEY = "cosmos-theme";
let theme = window.cosmosTheme || "auto";
function applyTheme() {
  if (theme === "auto") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}
// 文字の大きさ（18-2）。CSS の font-size はすべて var(--fs) を掛けてあるので、ここを変えるだけで全部の文字が変わる。
// セーブには入れず、この端末だけの設定（効果音と同じ）
const FONT_KEY = "cosmos-fontsize";
const FONT_SIZES = ["0.9", "1", "1.15", "1.3"];
let fontSize = "1";
try { const v = localStorage.getItem(FONT_KEY); if (FONT_SIZES.includes(v)) fontSize = v; } catch (e) {}
function applyFontSize() {
  document.documentElement.style.setProperty("--fs", fontSize);
  ulLastG = null; // 略記の並びの幅が変わるので置き直す
}
applyFontSize();
// 演出の派手さ（p52-1）：low 控えめ・normal ふつう・high 派手（最初は派手）。この端末だけの設定（文字の大きさと同じ）
const FX_KEY = "cosmos-fx";
const FX_LEVELS = { low: 0.5, normal: 1, high: 2.2 };
let fxLevel = "high";
try { const v = localStorage.getItem(FX_KEY); if (FX_LEVELS[v]) fxLevel = v; } catch (e) {}
function syncSettings() {
  document.querySelectorAll("#fontSeg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === fontSize));
  document.querySelectorAll("#fxSeg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === fxLevel));
  document.querySelectorAll("#themeSeg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === theme));
  document.querySelectorAll("#notationSeg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === S.notation));
  document.querySelectorAll("#speedSeg button").forEach(b => b.setAttribute("aria-pressed", Number(b.dataset.v) === S.speed));
  document.querySelectorAll("#hintSeg button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.v === "on") === S.hintOn));
  document.querySelectorAll("#flashSeg button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.v === "on") === (S.flashOn !== false)));
  document.querySelectorAll("#chooseSeg button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.v === "on") === (S.chooseOnCrunch !== false)));
  document.querySelectorAll("#soundSeg button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.v === "on") === !!sound.on));
  $("soundVol").value = Math.round(sound.vol * 100);
  $("soundVolRow").hidden = !sound.on;
}
document.querySelectorAll("#themeSeg button").forEach(b => b.addEventListener("click", () => {
  theme = b.dataset.v;
  try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  applyTheme(); syncSettings(); render();
}));
document.querySelectorAll("#notationSeg button").forEach(b => b.addEventListener("click", () => { S.notation = b.dataset.v; syncSettings(); render(); }));
document.querySelectorAll("#fxSeg button").forEach(b => b.addEventListener("click", () => {
  fxLevel = b.dataset.v;
  try { localStorage.setItem(FX_KEY, fxLevel); } catch (e) {}
  syncSettings();
}));
document.querySelectorAll("#fontSeg button").forEach(b => b.addEventListener("click", () => {
  fontSize = b.dataset.v;
  try { localStorage.setItem(FONT_KEY, fontSize); } catch (e) {}
  applyFontSize(); syncSettings(); render(); resize();
}));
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
  const fallback = () => { box.focus(); box.select(); toast(L("書き出しました。欄の文字を長押ししてコピーしてね", "Exported. Long-press the text in the box to copy it")); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(box.value).then(() => toast(L("書き出してコピーしました", "Exported and copied")), fallback);
  } else fallback();
});
let importArmed = false;
$("importBtn").addEventListener("click", () => {
  const box = $("saveText");
  if (!box.value.trim()) { toast(L("先に欄にセーブの文字列を貼り付けてね", "Paste your save text into the box first")); return; }
  if (!importArmed) {
    importArmed = true;
    $("importBtn").textContent = L("今のセーブを上書きして読み込む", "Overwrite your current save and import");
    setTimeout(() => { importArmed = false; $("importBtn").textContent = L("読み込む", "Import"); }, 4000);
    return;
  }
  importArmed = false;
  $("importBtn").textContent = L("読み込む", "Import");
  try {
    importSave(box.value);
    shownStage = currentStage();
    buildTiers();
    syncSettings();
    save();
    render();
    box.value = "";
    toast(L(`読み込みました（星屑 ${fmt(S.stardust)}、超新星 ${S.supernovas}回）`, `Imported (${fmt(S.stardust)} stardust, ${S.supernovas} supernovas)`));
    if (migrationNotes.length) showUpdateNotice();
  } catch (e) {
    if (e && e.message === "check") toast(L("読み込めませんでした。文字列の一部が欠けたり変わったりしているみたい。元のゲームで「書き出す」の文字列を全部コピーし直して、貼り付けてね", "Could not import. Part of the text seems to be missing or changed. Copy the whole \"Export\" text from the original game again and paste it"));
    else if (e && e.message === "case") toast(L("読み込めませんでした。文字の大文字・小文字が変わってしまっているみたい。元のゲームで「書き出す」をやり直して、新しい文字列を貼り付けてね", "Could not import. Upper/lowercase letters seem to have changed. Export again in the original game and paste the new text"));
    else toast(L("読み込めませんでした。「COSMOS」から始まる文字列を全部貼り付けてね", "Could not import. Paste the whole text, starting with \"COSMOS\""));
  }
});

let wipeArmed = false;
$("wipe").addEventListener("click", async () => {
  if (!wipeArmed) {
    wipeArmed = true;
    $("wipe").textContent = L("もう一度押すと消去", "Press again to delete");
    setTimeout(() => { wipeArmed = false; $("wipe").textContent = L("消去", "Delete"); }, 3000);
    return;
  }
  wipeArmed = false;
  $("wipe").textContent = L("消去", "Delete");
  await wipe();
  render();
  toast(L("セーブデータを消去しました", "Save data deleted"));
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
    text: L("星屑ショップの「自動形成」で、物質を自動で形成できるようになるよ", "Tip: \"Auto-form\" in the Stardust shop forms matter for you") },
  { id: "autoNova", when: () => S.blackholes >= 1 && !mlvl("autoNova") && S.mass >= 2 && S.bhNovas >= 30,
    text: L("質量ショップの「自動超新星」で、超新星爆発を自動で起こせるようになるよ", "Tip: \"Auto-supernova\" in the Mass shop goes supernova for you") },
  { id: "ring1", when: () => S.blackholes >= 2 && !mlvl("ring1") && S.mass >= 2,
    text: L("質量ショップの「中間の円盤」で、2つ目の円盤が作れるよ。\n円盤がそろって同時に1回転すると「直列」が起きる", "Tip: \"Middle disk\" in the Mass shop adds a 2nd disk.\nWhen disks finish a turn together, an \"alignment\" happens") },
];

// ===== 最初のチュートリアル（やりながら覚えるガイド） =====
// 押してほしいところだけを明るくして、1行の吹き出しを出す。やってみたら次へ進む。いつでもスキップできる
// 文章は仮（Yaira が書き直す予定）
const tutOn = () => S && S.tut >= 0 && S.tut < TUT.length;
let tutBase = null, tutShownStep = -1, tutNovas = 0, tutWaitDismissed = false; // tutWaitDismissed：「待とう」を次へで消した（押せるようになったらまた出す） // tutNovas：チュートリアルを始めたときの超新星の回数
const TUT = [
  { target: () => $("dust"), next: true,
    text: () => L("最初の岩が「塵」を産出している。上の塵が毎秒増えていく。", "Your first rock is producing dust. The dust at the top goes up every second.") },
  { target: () => tierEls[0] && tierEls[0].one,
    wait: () => S.dust < price(0),
    text: () => S.dust < price(0)
      ? L(`塵が${fmt(price(0))}たまったら、岩をもう1つ形成しよう。`, `Once you have ${fmt(price(0))} dust, form another rock.`)
      : L("岩を形成しよう。岩が多いほど、塵が速く増える。", "Form a rock. More rocks, faster dust."),
    base: () => ({ n: S.bought[0] }), done: b => S.bought[0] >= b.n + 2 },
  // 惑星・恒星は「待とう」を出さない（そこまで待たないといけないのか、と感じさせないように）。形成できるようになったら出る
  { target: () => tierEls[1] && tierEls[1].one,
    wait: () => S.dust < price(1), quietWait: true,
    text: () => L("惑星を形成しよう。惑星は岩を産出する。", "Form a planet. Planets produce rocks."),
    base: () => ({ n: S.bought[1] }), done: b => S.bought[1] > b.n },
  { target: () => tierEls[0] && tierEls[0].ms, next: true,
    text: () => L("同じ物質を10個そろえると「節目」。その物質の産出が2倍になる。", "Get 10 of the same matter for a milestone: its production doubles.") },
  { target: () => $("buyMax"), next: true,
    text: () => L("「まとめて形成」は、一番安いものから1つずつ、塵がなくなるまで形成する。", "\"Form all\" forms the cheapest thing, one at a time, until your dust runs out.") },
  { target: () => tierEls[2] && tierEls[2].one,
    wait: () => !unlocked(2) || S.dust < price(2), quietWait: true,
    text: () => L("恒星を形成しよう。恒星を形成すると、新しいタブが開く。", "Form a star. Forming one opens a new tab."),
    base: () => ({ n: S.bought[2] }), done: b => S.bought[2] > b.n },
  { target: () => $("novaTab"),
    text: () => L("「超新星」のタブが開いた。のぞいてみよう。", "The Supernova tab is open. Take a look."),
    done: () => !$("panel-nova").hidden },
  // ここから先は、超新星を起こしても終わらない（novaOk）
  { target: () => $("novaBtn"), novaOk: true,
    wait: () => snGain() <= 0, quietWait: true,
    text: () => L("超新星爆発を起こすと、物質はリセット。かわりに星屑がもらえる。起こしてみよう。", "A supernova resets your matter, but gives you stardust. Try it."),
    base: () => ({ n: S.supernovas }), done: b => S.supernovas > b.n },
  { target: () => $("shop") && $("shop").firstElementChild, novaOk: true, next: true,
    text: () => L("星屑で強化を買おう。強化は消えないから、次の周回はもっと速く進む。", "Spend stardust on upgrades. Upgrades stay, so your next run goes faster."),
    base: () => ({ n: UPGRADES.reduce((a, u) => a + lvl(u.id), 0) }), done: b => UPGRADES.reduce((a, u) => a + lvl(u.id), 0) > b.n },
  { target: () => document.querySelector('.tab[data-tab="settings"]'), next: true, last: true, novaOk: true,
    text: () => L("わからなくなったら、設定タブの「宇宙の手引き」でいつでも見返せる。", "If you get lost, \"Guide to the cosmos\" on the Settings tab explains everything.") },
];
function tutStart(step) {
  S.tut = step || 0;
  tutNovas = S.supernovas;
  tutShownStep = -1;
  if (!S.helpSeen) S.helpSeen = {};
  S.helpSeen.matter = 1; // 「物質と節目」のカードはチュートリアルで伝えるので出さない
}
function tutAdvance() {
  S.tut++;
  if (S.tut >= TUT.length) { S.tut = -1; save(); }
}
function tutRender() {
  const spot = $("tutSpot"), bub = $("tutBubble");
  // ほかの画面（説明・音の確認・お知らせ・試作版の画面など）が出ている間は待つ
  const blocked = !tutOn() || S.choosing || offlineRunning || [...document.querySelectorAll(".update-notice, #helpModal")].some(el => !el.hidden);
  if (blocked) { spot.hidden = true; bub.hidden = true; return; }
  // 超新星を起こしたら、もう遊び方はわかっているので終わり（吹き出しを放っておかれても、ほかのお知らせが止まったままにならないように）
  const st = TUT[S.tut];
  if (S.supernovas > tutNovas && !st.novaOk) { S.tut = -1; save(); spot.hidden = true; bub.hidden = true; return; }
  if (tutShownStep !== S.tut) {
    tutShownStep = S.tut;
    tutWaitDismissed = false;
    tutBase = st.base ? st.base() : {};
    const t0 = st.target();
    if (t0 && t0.scrollIntoView && t0.getBoundingClientRect().height) t0.scrollIntoView({ block: "center", behavior: "smooth" });
  }
  if (st.done && st.done(tutBase)) { tutAdvance(); tutRender(); return; }
  // 待っている間：「次へ」で消せる。消したら、押せるようになるまで出さない
  const waiting = !!(st.wait && st.wait());
  if (waiting && (tutWaitDismissed || st.quietWait)) { spot.hidden = true; bub.hidden = true; return; }
  const t = st.target();
  const r = t && t.getBoundingClientRect();
  const visible = r && r.width > 0 && r.height > 0;
  $("tutText").textContent = st.text();
  $("tutNext").hidden = !st.next && !waiting;
  $("tutNext").textContent = st.last ? L("はじめる", "Let's go") : L("次へ", "Next");
  $("tutSkip").hidden = !!st.last;
  $("tutSkip").textContent = L("スキップ", "Skip");
  bub.hidden = false;
  const pad = 6;
  if (visible) {
    spot.hidden = false;
    spot.classList.toggle("nodim", waiting);
    Object.assign(spot.style, { left: (r.left - pad) + "px", top: (r.top - pad) + "px", width: (r.width + pad * 2) + "px", height: (r.height + pad * 2) + "px" });
  } else spot.hidden = true;
  // 吹き出しは、明るくしたところの下（入らなければ上）。見えないときは画面の下
  const bw = Math.min(320, window.innerWidth * 0.9), bh = bub.offsetHeight || 80;
  let left, top;
  if (visible) {
    left = Math.max(8, Math.min(window.innerWidth - bw - 8, r.left + r.width / 2 - bw / 2));
    top = r.bottom + pad + 10;
    if (top + bh > window.innerHeight - 8) top = Math.max(8, r.top - pad - 10 - bh);
  } else {
    left = (window.innerWidth - bw) / 2;
    top = window.innerHeight - bh - 24;
  }
  Object.assign(bub.style, { left: left + "px", top: top + "px", width: bw + "px" });
}
$("tutNext").addEventListener("click", () => {
  const st = TUT[S.tut];
  if (st && st.wait && st.wait()) tutWaitDismissed = true; // 待っている間の「次へ」は、いったん消すだけ
  else tutAdvance();
  tutRender();
});
$("tutSkip").addEventListener("click", () => { S.tut = -1; save(); tutRender(); });

function checkStuckHints() {
  if (offlineRunning || pendingToast || tutOn()) return;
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
  tap:        () => tone(note(7 + Math.floor(Math.random() * 5)), { dur: 0.12, vol: 0.05 }), // 宇宙をタップしたとき（高いドレミソラから1つ・小さめ）
  equip:      () => { noise({ f: 3000, high: true, dur: 0.04, vol: 0.12 }); tone(1500, { t0: 0.03, dur: 0.04, type: "square", vol: 0.04 }); },
};
// 同じ音が続けて鳴りすぎないように、音ごとに最短の間隔を決める（ミリ秒）
const SFX_GAP = { tap: 50, buy: 45, milestone: 120, novaAuto: 1500, starAppear: 500, showerCatch: 60, align: 1000 };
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
  { id: "rock",     name: L("岩", "Rock"),               desc: L("塵が集まってできたかたまり", "A clump made from gathered dust"),                       where: "center", on: () => shownStage === 1 },
  { id: "bigrock",  name: L("大きな岩", "Big rock"),         desc: L("岩の節目を3つ越えると、岩が大きく育つ", "Pass 3 rock milestones and the rock grows big"),           where: "center", on: () => shownStage === 1 && msN(0) >= 3 },
  { id: "planet",   name: L("惑星", "Planet"),             desc: L("岩が集まってできた星", "A world made from gathered rocks"),                             where: "center", on: () => shownStage === 2 },
  { id: "moon",     name: L("衛星", "Moon"),             desc: L("惑星のまわりを回る小さな星。惑星の節目で増える", "A small body circling the planet. More appear with planet milestones"),   where: "center", on: () => shownStage === 2 && msN(1) >= 1 },
  { id: "ring",     name: L("惑星の輪", "Planetary ring"),         desc: L("惑星の節目を2つ越えるとできる", "Forms after 2 planet milestones"),                   where: "center", on: () => shownStage === 2 && msN(1) >= 2 },
  { id: "moons4",   name: L("4つの衛星", "Four moons"),        desc: L("惑星の節目を4つ越えると、衛星が4つそろう", "Pass 4 planet milestones to gather four moons"),         where: "center", on: () => shownStage === 2 && msN(1) >= 4 },
  { id: "star",     name: L("恒星", "Star"),             desc: L("自分で光る星。まわりを惑星が回る", "A body that shines on its own, with planets circling it"),                 where: "center", on: () => shownStage === 3 },
  { id: "orbits3",  name: L("3つの軌道", "Three orbits"),        desc: L("惑星を20個形成すると、恒星のまわりの軌道が3つになる", "Form 20 planets and the star gets 3 orbits"), where: "center", on: () => shownStage === 3 && S.bought[1] >= 20 },
  { id: "orbits6",  name: L("6つの軌道", "Six orbits"),        desc: L("惑星を50個形成すると、軌道が6つになる", "Form 50 planets and there are 6 orbits"),            where: "center", on: () => shownStage === 3 && S.bought[1] >= 50 },
  { id: "galaxy",   name: L("銀河", "Galaxy"),             desc: L("たくさんの恒星が渦を巻いて集まったもの", "Countless stars gathered in a swirl"),           where: "center", on: () => shownStage === 4 },
  { id: "arms4",    name: L("4本腕の銀河", "Four-armed galaxy"),      desc: L("銀河の節目を2つ越えると、渦の腕が4本になる", "Pass 2 galaxy milestones and the spiral gets 4 arms"),       where: "center", on: () => shownStage === 4 && msN(3) >= 2 },
  { id: "sparkle",  name: L("瞬く星", "Twinkling stars"),           desc: L("恒星の節目を越えると、銀河の中で星が瞬く", "Pass star milestones and stars twinkle inside the galaxy"),         where: "center", on: () => shownStage === 4 && msN(2) >= 1 },
  { id: "nebula",   name: L("星雲", "Nebula"),             desc: L("銀河の奥に広がる、色のついたガスの雲", "A colorful cloud of gas spreading deep in the galaxy"),             where: "any",    on: () => shownStage === 4 && S.bought[4] > 0 },
  { id: "nebula5",  name: L("五色の星雲", "Five-color nebula"),       desc: L("星雲の節目を4つ越えると、雲が5色になる", "Pass 4 nebula milestones and the cloud turns 5 colors"),           where: "any",    on: () => shownStage === 4 && msN(4) >= 4 },
  { id: "remnant",  name: L("超新星爆発の名残", "Supernova remnant"), desc: L("集まるとブラックホールになる", "When enough gathers, it becomes a black hole"),                     where: "remnant", on: () => remnantShown() },
  { id: "remnant2", name: L("脈打つ名残", "Pulsing remnant"),       desc: L("ブラックホールを作れるくらい名残が集まった", "Enough remnant has gathered to make a black hole"),       where: "remnant", on: () => remnantShown() && remnantProgress() >= 1 },
  { id: "shooting", name: L("流れ星", "Shooting star"),           desc: L("ときどき宇宙を横切る。つかまえるといいことがある", "Crosses the universe now and then. Catch it for something nice"), where: null },
  { id: "comet",    name: L("彗星", "Comet"),             desc: L("周期の節目のあと、ときどき流れ星の代わりに来る", "After a cycle milestone, sometimes comes instead of a shooting star"),   where: null },
  { id: "shower",   name: L("流星群", "Meteor shower"),           desc: L("彗星が残したちりから生まれる、たくさんの流れ星", "Lots of shooting stars born from dust a comet left behind"),   where: null },
  { id: "probe_ast",  name: L("小惑星探査機", "Asteroid probe"), desc: L("岩のまわりをうろうろして、かけらを持ち帰ろうとしている（モデルは「はやぶさ」）", "Hovering around the rocks, hoping to bring a fragment home (modeled on Hayabusa)"), where: null },
  { id: "probe_deep", name: L("外宇宙探査機", "Deep space probe"), desc: L("大きなアンテナで、ずっと遠くへ旅を続けている（モデルは「ボイジャー」）", "Traveling ever farther with its big antenna (modeled on Voyager)"),         where: null },
  { id: "telescope",  name: L("宇宙望遠鏡", "Space telescope"),   desc: L("宇宙に浮かんで、遠くの銀河をじっと見ている（モデルは「ハッブル」）", "Floating in space, gazing at distant galaxies (modeled on Hubble)"),           where: null },
  { id: "ufo",        name: L("UFO", "UFO"),          desc: L("……見間違いではないはず", "...It was definitely not a trick of the eye"),                                                    where: null },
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
  if (!pick) sfx("tap"); // 新しく記録したときは図鑑の音が鳴るので、それ以外のとき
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
      ? L(`超新星爆発の名残が集まっている。この周期で星屑をあと ${fmt(need)} 集めると、ブラックホールを作れる`, `The supernova remnant is gathering. Collect ${fmt(need)} more stardust this cycle to create a black hole`)
      : L("名残が十分に集まった。ブラックホールタブで、ブラックホールを作れる", "Enough remnant has gathered. You can create a black hole on the Black Hole tab"));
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
  ctx.fillText(L(`観測できる天体：${n}`, `Observable: ${n}`), W - 10, H - 34);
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
  ufo:        { stage: 0, dur: 14000, lines: L(["UFOに手を振ったら、振り返してくれた気がする", "UFOは塵を少しだけ吸い込んで、どこかへ行ってしまった", "UFOがこちらを観測していた……？", "UFOのライトが3回点滅した。何かの合図かもしれない"], ["You waved at the UFO, and it seemed to wave back", "The UFO sucked up a little dust and flew off somewhere", "Was the UFO observing us...?", "The UFO flashed its lights 3 times. Maybe it was a signal"]) },
  probe_ast:  { stage: 1, dur: 18000, lines: L(["小惑星探査機が、岩のかけらをそっと拾っていった", "小惑星探査機が、こちらにカメラを向けた"], ["The asteroid probe gently picked up a rock fragment", "The asteroid probe pointed its camera this way"]) },
  probe_deep: { stage: 3, dur: 16000, lines: L(["外宇宙探査機が、遠くへ向かって飛んでいく。旅の無事を祈った", "外宇宙探査機のアンテナが、ふるさとの方を向いた"], ["The deep space probe flies off into the distance. You wished it a safe journey", "The deep space probe turned its antenna toward home"]) },
  telescope:  { stage: 4, dur: 20000, lines: L(["宇宙望遠鏡が、銀河の写真を1枚撮った", "宇宙望遠鏡が、こちらの宇宙を記録している"], ["The space telescope took a photo of a galaxy", "The space telescope is recording our universe"]) },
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
  $("helpTitle").textContent = L(`宇宙の図鑑（${obsCount()} / ${OBS.length}）`, `Cosmic catalog (${obsCount()} / ${OBS.length})`);
  const bonus = `<p class="stat-note" style="margin-top:0">${L(`<b>記録するごとに塵の産出 +${Math.round(OBS_BONUS * 100)}%</b>（今は +${Math.round(OBS_BONUS * 100 * obsCount())}%）`, `<b>+${Math.round(OBS_BONUS * 100)}% dust production per entry</b> (now +${Math.round(OBS_BONUS * 100 * obsCount())}%)`)}</p>`;
  $("helpCard").hidden = true; $("helpMore").hidden = true; $("helpBack").hidden = true;
  $("helpBody").hidden = false;
  $("helpBody").innerHTML = bonus + `<p class="stat-note" style="margin-top:0">${L("宇宙の絵で照準が出ている天体をタップすると観測できる。流れ星や彗星は、つかまえると記録される。記録した天体を押すと、絵が見られる。", "Tap a body with a target in the universe picture to observe it. Shooting stars and comets are recorded when you catch them. Tap a recorded body to see its picture.")}</p>
<div class="obs-list">${OBS.map(o => obsHas(o.id)
    ? `<button class="obs-item" data-obs="${o.id}"><b>${o.name}</b><span>${o.desc}</span></button>`
    : `<div class="obs-item locked"><b>${L("？？？", "???")}</b></div>`).join("")}</div>`;
  $("helpModal").hidden = false;
}
$("obsBtn").addEventListener("click", openObsBook);
// ===== 法則カードの一覧（設定タブから・18-2） =====
// 持っているカードは今のレベルの効果、まだのカードは「？？？」（ネタバレしない）。合成カードは合成したら出る
function openLawBook() {
  helpOpen = "laws";
  const owned = LAWS.filter(l => cardLv(l.id) > 0).length;
  $("helpTitle").textContent = L(`法則カード（${owned} / ${LAWS.length}）`, `Law cards (${owned} / ${LAWS.length})`);
  $("helpCard").hidden = true; $("helpMore").hidden = true; $("helpBack").hidden = true;
  const body = $("helpBody");
  body.hidden = false;
  body.innerHTML = `<p class="stat-note" style="margin-top:0">${L("ビッグクランチでもらえる宇宙の種でガチャを引くと手に入る。同じカードが出るとレベルが上がる（最大Lv " + LAW_MAX + "）。合成カードは暗黒側の合成で作る。", "Get them by spending universe seeds (from Big Crunches) on the gacha. Duplicates raise the level (up to Lv " + LAW_MAX + "). Fused cards are made with Fusion on the dark side.")}</p>`;
  for (const rar of Object.keys(RARITY)) {
    const ls = LAWS.filter(l => l.rar === rar);
    if (!ls.length) continue;
    const h = document.createElement("p");
    h.className = "law-book-h";
    const have = ls.filter(l => cardLv(l.id) > 0).length;
    h.textContent = L(`${RARITY[rar].name}（${have} / ${ls.length}）`, `${RARITY[rar].name} (${have} / ${ls.length})`);
    body.append(h);
    for (const l of ls) {
      const lv = cardLv(l.id), row = document.createElement("div");
      if (lv > 0) {
        row.className = `law rar-${l.rar}` + ((S.laws || []).includes(l.id) ? " on" : "");
        const b = lawCardBody(l, lv);
        if ((S.laws || []).includes(l.id)) {
          const n = document.createElement("div");
          n.className = "law-note";
          n.textContent = L("今の宇宙に組み込んでいる", "Equipped in this universe");
          b.append(n);
        }
        row.append(b);
      } else {
        row.className = `law rar-${l.rar} locked`;
        row.innerHTML = `<div class="law-body"><div class="law-head"><span class="law-name">${L("？？？", "???")}</span><span class="law-meta">${RARITY[l.rar].name}</span></div></div>`;
      }
      body.append(row);
    }
  }
  $("helpModal").hidden = false;
}
$("lawBookBtn").addEventListener("click", openLawBook);
$("helpBody").addEventListener("click", e => {
  const b = e.target.closest("[data-obs]");
  if (b) showObs(b.dataset.obs, { fresh: false });
  const n = e.target.closest("[data-note]");
  if (n) openNote(n.dataset.note);
});
$("noteClose").addEventListener("click", () => { $("noteModal").hidden = true; });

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
  $("obsEyebrow").textContent = fresh ? L("図鑑に記録した！", "Added to the catalog!") : L("宇宙の図鑑", "Cosmic catalog");
  if (fresh) sfx("discover");
  $("obsName").textContent = o.name;
  $("obsDesc").textContent = o.desc;
  $("obsLine").hidden = !line;
  $("obsLine").textContent = line || "";
  $("obsCount").textContent = fresh
    ? L(`${obsCount()} / ${OBS.length}　塵の産出 +${Math.round(OBS_BONUS * 100 * obsCount())}%`, `${obsCount()} / ${OBS.length}  dust production +${Math.round(OBS_BONUS * 100 * obsCount())}%`)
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

// ===== 演出（p52） =====
// リセット（超新星・ブラックホール・ビッグクランチ・インフレーション・作り直し）と流れ星を捕まえたときの演出。
// ・宇宙の絵（cv）：リセットの直前の絵を1枚の画像に撮っておき（fxShot）、それを縮める・回す・膨らませる。そのあと新しい宇宙が育つ
// ・画面全体の重ね絵（#fx）：飛び散る粒・増えたもの（星屑・質量・塵）の表示へ飛んでいく粒・衝撃波の輪
// ・背景の星（3つの層）：近い層ほど大きく動くので奥行きが出る。カメラが引くと星が中心に集まり、寄ると広がる
// 明るさ（白く光る）ではなく形と動きで見せる。「動きを減らす」設定の端末では出さない（いつものフラッシュも出ない）。
// 自動超新星は、続いているとき（落ち着かせるモード）は何も出さず、間があいたときだけ小さな輪
const fxCv = $("fx"), fctx = fxCv.getContext("2d");
let FW = 0, FH = 0, fxDirty = false;
function resizeFx() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  FW = window.innerWidth; FH = window.innerHeight;
  fxCv.width = FW * dpr; fxCv.height = FH * dpr;
  fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeFx();
window.addEventListener("resize", resizeFx);
const fxK = () => FX_LEVELS[fxLevel];
const fxWild = () => fxLevel === "high";
const fxOn = () => !reduceMotion;
const FX_DUR = { nova: 1500, bh: 1900, crunch: 2300, infl: 2000, rebuild: 1500 };
let sceneFx = null;          // { type, start, dur, shot, power, done:{} }
let shakeAt = -1e9, shakeAmp = 0;
const parts = [], fxRings = [];
const ease = { out: p => 1 - Math.pow(1 - p, 3), in: p => p * p * p, inOut: p => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2 };
const clamp01 = x => Math.max(0, Math.min(1, x));
const seg = (p, a, b) => clamp01((p - a) / (b - a)); // p が a〜b のどこにいるか（0〜1）
const INF_COLOR = "#ffb38a";
// 宇宙の絵のまん中（画面の座標）
function uniCenter() {
  const r = cv.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 - 10, R: Math.min(r.width, r.height) * 0.46, vis: r.width > 0 && r.bottom > 0 && r.top < FH };
}
function elCenter(el) {
  if (!el || el.hidden) return null;
  const r = el.getBoundingClientRect();
  return r.width > 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2, el } : null;
}
function shake(amp) {
  if (!fxOn() || fxLevel === "low") return;
  amp *= fxWild() ? 1.8 : 1;
  shakeAt = performance.now(); shakeAmp = Math.max(amp, shakeAmp * 0.5);
  // 派手のときは、宇宙の絵だけでなく上の数字の表示もいっしょに揺らす
  if (fxWild()) { const h = document.querySelector("header.top"); if (h) { h.classList.remove("fx-quake"); void h.offsetWidth; h.classList.add("fx-quake"); } }
}
// 粒を飛ばす。o：n（数）・speed・colors・size・life（秒）・drag・grav・to（向かう先 {x,y}）・delay（秒）・streak（尾の長さ）・inward（外から中心へ）
function burst(x, y, o = {}) {
  if (!fxOn()) return;
  const K = o.fixed ? 1 : fxK(), now = performance.now();
  const n = Math.max(1, Math.round((o.n || 20) * K));
  const spK = o.fixed ? 1 : 0.75 + 0.25 * K;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, sp = (o.speed || 200) * spK * (0.35 + Math.random() * 0.65);
    const p = { x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, born: now + (o.delay || 0) * 1000 + (o.stagger || 0) * 1000 * Math.random(),
      life: (o.life || 1) * (0.6 + Math.random() * 0.5), size: (o.size || 2) * (0.6 + Math.random() * 0.8),
      color: (o.colors || ["#fff"])[i % (o.colors || ["#fff"]).length], drag: o.drag ?? 2.2, grav: o.grav || 0, streak: o.streak || 0, to: o.to || null,
      kind: o.kind || "dot", rot: Math.random() * 6.3, vr: (Math.random() - 0.5) * 14, tw: o.twinkle ? Math.random() * 10 : -1 };
    if (o.inward) { // 外の輪から中心へ吸い込まれる
      const rr = o.inward * (0.9 + Math.random() * 0.7);
      p.x = x + Math.cos(a) * rr; p.y = y + Math.sin(a) * rr * 0.75; p.to = { x, y, pull: o.pull || 900 };
      p.vx = -Math.sin(a) * sp * 0.6; p.vy = Math.cos(a) * sp * 0.45; // 渦を巻くように横向きの速さ
    }
    parts.push(p);
  }
  if (parts.length > 1400) parts.splice(0, parts.length - 1400);
}
// 増えたものの表示へ飛んでいく粒（はじめに少し散ってから吸い寄せられる）
function flyTo(x, y, target, o = {}) {
  if (!fxOn() || !target) return;
  burst(x, y, Object.assign({ n: 10, speed: 160, life: 1.3, drag: 1.5, size: 2.4, streak: 0.03 }, o, { to: { x: target.x, y: target.y, pull: o.pull || 1600, home: true, el: target.el } }));
}
// 粒が届いた表示をぽんと弾ませる
const bumpAt = new Map();
function bump(el) {
  if (!el) return;
  const now = performance.now();
  if (now - (bumpAt.get(el) || 0) < 110) return;
  bumpAt.set(el, now);
  el.classList.remove("fx-bump"); void el.offsetWidth; el.classList.add("fx-bump");
}
function fxRing(x, y, o = {}) {
  if (!fxOn()) return;
  const K = fxK();
  fxRings.push({ x, y, r0: o.r0 || 4, r1: (o.r1 || 120) * (0.85 + 0.15 * K), born: performance.now() + (o.delay || 0) * 1000, life: o.life || 0.8, color: o.color || "#fff", width: (o.width || 3) * Math.sqrt(K), squash: o.squash ?? 0.7 });
}
// 重ね絵を描く（毎フレーム。何もないときは消すだけ）
let fxLast = 0;
function drawFx(now) {
  const dt = Math.min(0.05, (now - (fxLast || now)) / 1000); fxLast = now;
  if (!parts.length && !fxRings.length) { if (fxDirty) { fctx.clearRect(0, 0, FW, FH); fxDirty = false; } return; }
  fctx.clearRect(0, 0, FW, FH); fxDirty = true;
  fctx.globalCompositeOperation = isDark() ? "lighter" : "source-over";
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    if (now < p.born) continue;
    const age = (now - p.born) / 1000;
    if (age > p.life) { parts.splice(i, 1); continue; }
    if (p.to) {
      const dx = p.to.x - p.x, dy = p.to.y - p.y, d = Math.hypot(dx, dy) || 1;
      const k = p.to.home ? Math.min(1, age / (p.life * 0.35)) : 1; // 飛んでいく粒は、最初は散ってから
      p.vx += dx / d * p.to.pull * k * dt; p.vy += dy / d * p.to.pull * k * dt;
      if (d < 10) { if (p.to.home) bump(p.to.el); parts.splice(i, 1); continue; }
    }
    p.vx *= Math.exp(-p.drag * dt); p.vy *= Math.exp(-p.drag * dt); p.vy += p.grav * dt;
    p.x += p.vx * dt; p.y += p.vy * dt;
    const a = 1 - age / p.life;
    fctx.globalAlpha = Math.min(1, a * 1.6) * (p.tw >= 0 ? 0.55 + 0.45 * Math.sin(now / 60 + p.tw) : 1);
    if (p.kind === "puff") { // ふわっと広がる色の雲
      const r = p.size * (1 + 2.5 * age / p.life), g = fctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      g.addColorStop(0, p.color); g.addColorStop(1, "rgba(0,0,0,0)");
      fctx.globalAlpha = 0.32 * a; fctx.fillStyle = g; fctx.beginPath(); fctx.arc(p.x, p.y, r, 0, Math.PI * 2); fctx.fill();
    } else if (p.kind === "shard") { // くるくる回る破片
      p.rot += p.vr * dt;
      const z = p.size * 2.2;
      fctx.fillStyle = p.color; fctx.save(); fctx.translate(p.x, p.y); fctx.rotate(p.rot);
      fctx.beginPath(); fctx.moveTo(z, 0); fctx.lineTo(-z * 0.6, z * 0.5); fctx.lineTo(-z * 0.4, -z * 0.6); fctx.closePath(); fctx.fill(); fctx.restore();
    } else if (p.streak) {
      fctx.strokeStyle = p.color; fctx.lineWidth = p.size; fctx.lineCap = "round";
      fctx.beginPath(); fctx.moveTo(p.x - p.vx * p.streak, p.y - p.vy * p.streak); fctx.lineTo(p.x, p.y); fctx.stroke();
    } else {
      fctx.fillStyle = p.color;
      fctx.beginPath(); fctx.arc(p.x, p.y, p.size * (0.5 + 0.5 * a), 0, Math.PI * 2); fctx.fill();
    }
  }
  for (let i = fxRings.length - 1; i >= 0; i--) {
    const r = fxRings[i];
    if (now < r.born) continue;
    const q = (now - r.born) / 1000 / r.life;
    if (q >= 1) { fxRings.splice(i, 1); continue; }
    const rr = r.r0 + (r.r1 - r.r0) * ease.out(q);
    fctx.globalAlpha = (1 - q) * 0.9;
    fctx.strokeStyle = r.color; fctx.lineWidth = r.width * (1 - q * 0.6);
    fctx.beginPath(); fctx.ellipse(r.x, r.y, rr, rr * r.squash, 0, 0, Math.PI * 2); fctx.stroke();
  }
  fctx.globalAlpha = 1; fctx.globalCompositeOperation = "source-over";
}
// 背景の星：3つの層。cam が 1 より大きいと寄る（星が外へ広がる）、小さいと引く（中心に集まる）。warp で尾を引く
const bgStars = [[46, 0.25, 0.8], [30, 0.55, 1.1], [16, 1, 1.6]].flatMap(([n, d, s]) => Array.from({ length: n }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, d, s, ph: Math.random() * 10 })));
function drawBgStars(t, cam, warp) {
  const cx = W / 2, cy = H / 2 - 10, span = Math.max(W, H) * 0.62;
  ctx.fillStyle = ctx.strokeStyle = colors["--speck"];
  for (const s of bgStars) {
    const z = Math.pow(cam, s.d); // 近い層ほどカメラの動きを強く受ける
    let x = ((s.x + t * 0.004 * s.d + 1) % 2 + 2) % 2 - 1; // ゆっくり横に流れる
    const px = cx + x * span * z, py = cy + s.y * span * 0.75 * z;
    if (px < -20 || px > W + 20 || py < -20 || py > H + 20) continue;
    ctx.globalAlpha = (0.12 + 0.25 * s.d) * (0.7 + 0.3 * Math.sin(t * 1.1 + s.ph));
    if (warp > 0.02) {
      const k = 1 - 1 / (1 + warp * s.d * 3);
      ctx.lineWidth = s.s; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - (px - cx) * k, py - (py - cy) * k); ctx.stroke();
    } else ctx.fillRect(px, py, s.s, s.s);
  }
  ctx.globalAlpha = 1;
}
// 今の宇宙の絵を1枚の画像に撮る（星雲もいっしょに）
function fxShot(now) {
  const c = document.createElement("canvas"); c.width = cv.width; c.height = cv.height;
  const g = c.getContext("2d");
  if (nebShown) { g.globalAlpha = Number(getComputedStyle(nebCv).opacity) || 0; g.drawImage(nebCv, 0, 0, c.width, c.height); g.globalAlpha = 1; }
  g.setTransform(cv.width / (W || 1), 0, 0, cv.height / (H || 1), 0, 0);
  const keepCtx = ctx, keepS = S, calm = calmNow(now);
  ctx = g;
  if (calm) S = Object.assign({}, S, calmSnap);
  try { drawScene(now / 1000, shownStage, 1, Math.min(W, H) * 0.46, now, false); } finally { ctx = keepCtx; S = keepS; }
  return c;
}
// リセットの演出を始める（リセットする前に呼ぶ）。始めたら true（呼んだ側はいつものフラッシュを出さない）
function resetFx(type) {
  if (!fxOn() || !W) return false;
  const now = performance.now();
  sceneFx = { type, start: now, dur: FX_DUR[type], shot: fxShot(now), power: Math.max(1, calmNow(now) ? currentStage() : shownStage), done: {} };
  hideNebula();
  return true;
}
const fxColors = () => [colors["--star"], colors["--accent"], colors["--planet"], colors["--rock"]].filter(Boolean);
// 重ね絵の粒・輪は、演出の決まった時点で1回だけ出す
function fxOnce(fx, key, at, p, f) { if (p >= at && !fx.done[key]) { fx.done[key] = true; f(); } }
function fxSpawns(fx, p) {
  const c = uniCenter(); if (!c.vis) return;
  const pw = fx.power, cols = fxColors();
  if (fxWild()) fxWildSpawns(fx, p, c, pw, cols);
  if (fx.type === "nova") {
    fxOnce(fx, "boom", 0.12, p, () => {
      burst(c.x, c.y, { n: 24 + 10 * pw, speed: 260 + 60 * pw, life: 1.1, size: 2.4, colors: cols, streak: 0.05, drag: 2 });
      fxRing(c.x, c.y, { r1: c.R * (1.2 + 0.15 * pw), color: colors["--accent"], width: 3, life: 0.9 });
      fxRing(c.x, c.y, { r1: c.R * (0.8 + 0.1 * pw), color: colors["--star"], width: 2, life: 0.7, delay: 0.08 });
      shake(3 + pw);
    });
    fxOnce(fx, "gain", 0.3, p, () => flyTo(c.x, c.y, elCenter($("sdChip")), { n: 8 + 2 * pw, colors: [colors["--accent"]] }));
  } else if (fx.type === "bh") {
    fxOnce(fx, "pull", 0, p, () => burst(c.x, c.y, { n: 40 + 10 * pw, inward: c.R * 1.25, pull: 1100, speed: 140, life: 1.25, size: 1.8, colors: cols, streak: 0.04, drag: 0.6, stagger: 0.35 }));
    fxOnce(fx, "pulse", 0.7, p, () => {
      fxRing(c.x, c.y, { r0: 6, r1: c.R * 1.5, color: colors["--bh-core"] || colors["--accent"], width: 5, life: 1 });
      fxRing(c.x, c.y, { r0: 4, r1: c.R * 1.1, color: colors["--accent"], width: 2, life: 0.8, delay: 0.06 });
      shake(4);
    });
    fxOnce(fx, "gain", 0.78, p, () => flyTo(c.x, c.y, elCenter($("massChip")), { n: 10, colors: [colors["--planet"] || colors["--accent"]] }));
  } else if (fx.type === "crunch" || fx.type === "rebuild") {
    const big = fx.type === "crunch";
    fxOnce(fx, "pull", 0, p, () => burst(c.x, c.y, { n: big ? 70 : 35, inward: Math.max(c.R * 1.6, 160), pull: 2600, speed: 60, life: 0.9, size: 1.6, colors: cols, streak: 0.06, drag: 0.3, stagger: 0.25 }));
    fxOnce(fx, "bang", 0.55, p, () => {
      burst(c.x, c.y, { n: big ? 140 : 60, speed: big ? 520 : 360, life: big ? 1.6 : 1.1, size: 2.4, colors: cols, streak: 0.05, drag: 1.6 });
      fxRing(c.x, c.y, { r1: c.R * (big ? 2.4 : 1.6), color: colors["--accent"], width: 4, life: 1.1 });
      fxRing(c.x, c.y, { r1: c.R * (big ? 1.7 : 1.1), color: colors["--star"], width: 3, life: 0.9, delay: 0.07 });
      if (big) fxRing(c.x, c.y, { r1: c.R * 1.1, color: colors["--planet"] || colors["--accent"], width: 2, life: 0.8, delay: 0.15 });
      shake(big ? 8 : 4);
    });
  } else if (fx.type === "infl") {
    fxOnce(fx, "rush", 0.05, p, () => burst(c.x, c.y, { n: 90, speed: 900, life: 0.9, size: 1.6, colors: [INF_COLOR, colors["--star"]], streak: 0.07, drag: 0.2, stagger: 0.4 }));
    fxOnce(fx, "glow", 0.45, p, () => { fxRing(c.x, c.y, { r1: Math.max(FW, FH), color: INF_COLOR, width: 10, life: 1.1, squash: 0.85 }); shake(3); });
  }
}
// 派手のときだけ足すもの：回る破片・色の雲・あとに残るきらきら・画面いっぱいの衝撃波
function fxWildSpawns(fx, p, c, pw, cols) {
  const screenR = Math.hypot(FW, FH);
  const embers = (n, sp) => burst(c.x, c.y, { n, speed: sp, life: 2.6, size: 1.6, colors: cols, drag: 1.2, grav: 40, twinkle: true, fixed: true });
  const shards = (n, sp) => burst(c.x, c.y, { n, speed: sp, life: 1.6, size: 2.4, colors: cols, drag: 1.4, kind: "shard", fixed: true });
  const puffs = (n, r) => burst(c.x, c.y, { n, speed: 70, life: 1.8, size: r, colors: cols, drag: 1.2, kind: "puff", fixed: true });
  if (fx.type === "nova") {
    fxOnce(fx, "w1", 0.12, p, () => { shards(14 + 4 * pw, 420); puffs(5, c.R * 0.35); fxRing(c.x, c.y, { r1: screenR * 0.6, color: colors["--star"], width: 2, life: 1.1, squash: 0.8, delay: 0.05 }); });
    fxOnce(fx, "w2", 0.3, p, () => embers(30 + 8 * pw, 220));
  } else if (fx.type === "bh") {
    fxOnce(fx, "w0", 0, p, () => burst(c.x, c.y, { n: 60, inward: c.R * 2, pull: 1400, speed: 200, life: 1.3, size: 1.4, colors: cols, streak: 0.05, drag: 0.5, stagger: 0.5, fixed: true }));
    fxOnce(fx, "w1", 0.7, p, () => { shards(16, 380); fxRing(c.x, c.y, { r0: 10, r1: screenR * 0.7, color: colors["--accent"], width: 3, life: 1.2, squash: 0.8 }); });
    fxOnce(fx, "w2", 0.76, p, () => embers(40, 200));
  } else if (fx.type === "crunch" || fx.type === "rebuild") {
    const big = fx.type === "crunch";
    fxOnce(fx, "w1", 0.55, p, () => {
      shards(big ? 40 : 18, big ? 650 : 420); puffs(big ? 9 : 4, c.R * 0.5);
      fxRing(c.x, c.y, { r1: screenR, color: colors["--accent"], width: 4, life: 1.4, squash: 0.85 });
      if (big) for (let k = 1; k <= 3; k++) fxRing(c.x, c.y, { r1: c.R * (1 + 0.6 * k), color: cols[k % cols.length], width: 3, life: 1, delay: 0.12 * k });
    });
    fxOnce(fx, "w2", 0.62, p, () => embers(big ? 90 : 40, big ? 380 : 260));
  } else if (fx.type === "infl") {
    fxOnce(fx, "w1", 0.2, p, () => burst(c.x, c.y, { n: 120, speed: 1400, life: 0.8, size: 1.4, colors: [INF_COLOR, colors["--star"], "#fff3c4"], streak: 0.09, drag: 0.1, stagger: 0.5, fixed: true }));
    fxOnce(fx, "w2", 0.5, p, () => { puffs(8, c.R * 0.6); fxRing(c.x, c.y, { r1: screenR, color: INF_COLOR, width: 6, life: 1.3, squash: 0.9, delay: 0.1 }); embers(50, 300); });
  }
}
// 光の筋（中心から放射状に回る）。派手のときの超新星・インフレーション
function drawRays(cx, cy, len, n, rot, color, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.globalAlpha = a; ctx.fillStyle = color;
  for (let k = 0; k < n; k++) {
    ctx.rotate(Math.PI * 2 / n);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len, -len * 0.045); ctx.lineTo(len, len * 0.045); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// 宇宙の絵の上のリセットの演出。描いたら true
function drawResetFx(now, t, R) {
  const fx = sceneFx;
  if (!fx) return false;
  const p = (now - fx.start) / fx.dur;
  if (p >= 1) { sceneFx = null; zoomStart = -1e9; return false; }
  fxSpawns(fx, p);
  const cx = W / 2, cy = H / 2 - 10;
  // 撮っておいた絵を描く（s：大きさ・rot：回転・a：濃さ）
  const shot = (s, rot, a) => {
    if (a <= 0.01 || s <= 0.005) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(s, s); ctx.translate(-cx, -cy);
    ctx.drawImage(fx.shot, 0, 0, W, H); ctx.restore();
  };
  // 新しい宇宙が育つ（from の大きさから1へ）
  const grow = (q, from) => {
    if (q <= 0) return;
    const real = currentStage(); shownStage = real;
    drawScene(t, real, from + (1 - from) * ease.out(q), R, now, false);
  };
  const disc = (r, fill, a = 1) => { if (r <= 0) return; ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; };
  const core = (r, color, a) => { // 光の玉（まわりがふわっと消える）
    if (r <= 0 || a <= 0) return;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, color); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  };
  let cam = 1, warp = 0;
  if (fx.type === "nova") {
    const pull = ease.inOut(seg(p, 0.15, 0.75));
    cam = 1 - 0.45 * pull + 0.45 * ease.out(seg(p, 0.55, 1));
    drawBgStars(t, cam, 0);
    shot(1 + 0.05 * seg(p, 0, 0.15) - 0.85 * pull, 0.15 * pull, 1 - seg(p, 0.2, 0.7));
    core(R * (0.1 + 0.35 * ease.out(seg(p, 0, 0.15))) * (1 - seg(p, 0.15, 0.45)), colors["--star"], 0.9);
    if (fxWild()) drawRays(cx, cy, R * (0.6 + 1.6 * ease.out(seg(p, 0.1, 0.5))), 14, p * 1.5, colors["--star"], 0.35 * Math.sin(Math.PI * seg(p, 0.1, 0.6)));
    grow(seg(p, 0.55, 1), 0.25);
  } else if (fx.type === "bh") {
    const q = seg(p, 0, 0.72);
    cam = 1 - 0.3 * ease.in(q) + 0.3 * ease.out(seg(p, 0.75, 1));
    drawBgStars(t, cam, 0);
    shot(1 - 0.95 * ease.in(q), 3 * q * q, 1 - 0.7 * q);
    const dr = R * 0.2 * ease.out(seg(p, 0, 0.5)) * (1 - ease.in(seg(p, 0.72, 0.95)));
    if (dr > 0) {
      ctx.strokeStyle = colors["--accent"]; ctx.lineWidth = 2; ctx.globalAlpha = 0.8;
      ctx.beginPath(); ctx.ellipse(cx, cy, dr * 1.9, dr * 0.55, -0.2, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
      disc(dr, colors["--bh-core"] || "#000");
      // 派手のとき：まわりに光の輪（重力レンズ）と、上下に吹き出すジェット
      if (fxWild()) {
        ctx.strokeStyle = colors["--star"]; ctx.lineWidth = 2.5; ctx.globalAlpha = 0.7;
        ctx.beginPath(); ctx.arc(cx, cy, dr * 1.25, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
        const j = Math.sin(Math.PI * seg(p, 0.55, 0.95));
        if (j > 0.01) for (const dir of [-1, 1]) {
          const len = R * 1.6 * j, g = ctx.createLinearGradient(cx, cy, cx, cy + dir * len);
          g.addColorStop(0, colors["--accent"]); g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.globalAlpha = 0.85; ctx.fillStyle = g;
          ctx.beginPath(); ctx.moveTo(cx - dr * 0.25, cy); ctx.lineTo(cx - dr * 0.08 - len * 0.05, cy + dir * len); ctx.lineTo(cx + dr * 0.08 + len * 0.05, cy + dir * len); ctx.lineTo(cx + dr * 0.25, cy); ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    }
    grow(seg(p, 0.75, 1), 0.2);
  } else if (fx.type === "crunch" || fx.type === "rebuild") {
    const q = seg(p, 0, 0.45);
    cam = p < 0.55 ? 1 - 0.75 * ease.in(q) : 0.25 + 1.05 * ease.out(seg(p, 0.55, 0.75)) - 0.3 * seg(p, 0.75, 1);
    warp = p < 0.55 ? 0 : 1.5 * (1 - seg(p, 0.55, 0.8));
    drawBgStars(t, cam, warp);
    shot(1 - 0.98 * ease.in(q), 1.2 * q * q, 1 - 0.6 * q);
    if (p >= 0.42 && p < 0.58) disc(2.5 + 3 * Math.abs(Math.sin(now / 45)), colors["--star"]); // 1つの点にまとまる
    core(R * 0.9 * ease.out(seg(p, 0.55, 0.7)), colors["--star"], 0.6 * (1 - seg(p, 0.6, 0.9)));
    if (fxWild()) drawRays(cx, cy, Math.max(W, H) * ease.out(seg(p, 0.55, 0.8)), 24, p * 1.2, colors["--accent"], 0.4 * (1 - seg(p, 0.6, 0.95)) * (p >= 0.55 ? 1 : 0));
    grow(seg(p, 0.6, 1), 0.1);
  } else if (fx.type === "infl") {
    const q = seg(p, 0, 0.5);
    cam = 1 + 5 * ease.in(q);
    if (p > 0.5) cam = 0.6 + 0.4 * ease.out(seg(p, 0.55, 1));
    warp = p < 0.5 ? 2 * q : 0;
    drawBgStars(t, cam, warp);
    shot(1 + 7 * ease.in(q), 0, 1 - q);
    core(Math.max(W, H) * (0.4 + 0.5 * seg(p, 0.35, 0.75)), INF_COLOR, 0.5 * Math.sin(Math.PI * seg(p, 0.35, 0.75))); // 膨らんだ熱がふわっと広がる
    if (fxWild()) drawRays(cx, cy, Math.max(W, H), 20, -p * 2, INF_COLOR, 0.4 * Math.sin(Math.PI * seg(p, 0.05, 0.6)));
    grow(seg(p, 0.55, 1), 0.55);
  }
  if (p > 0.7) drawRemnant(t, Math.min(W, H) * 0.46);
  return true;
}
// 自動超新星（続いていないとき）：小さな輪だけ
function autoNovaFx() {
  if (!fxOn() || calmNow(performance.now())) return;
  const c = uniCenter(); if (!c.vis) return;
  fxRing(c.x, c.y, { r1: c.R * 0.7, color: colors["--accent"], width: 2, life: 0.7 });
}
// 流れ星・彗星・流星群をつかまえたとき：はじけて、塵の表示へ飛んでいく
function catchFx(el, kind) {
  const p = elCenter(el); if (!p) return;
  const tgt = elCenter($("dust"));
  if (fxWild() && kind !== "shower") { // 派手のとき：回る破片ときらきらを足す
    burst(p.x, p.y, { n: kind === "comet" ? 16 : 10, speed: 300, life: 1.2, size: 2, colors: [colors["--star"], colors["--accent"], "#9fd8ff"], drag: 1.6, kind: "shard", fixed: true });
    burst(p.x, p.y, { n: kind === "comet" ? 30 : 16, speed: 160, life: 2, size: 1.4, colors: [colors["--star"], colors["--accent"]], drag: 1.2, grav: 50, twinkle: true, fixed: true });
  }
  if (kind === "comet") {
    burst(p.x, p.y, { n: 34, speed: 280, life: 1, size: 2.2, colors: [colors["--accent"], colors["--star"], "#9fd8ff"], streak: 0.04 });
    fxRing(p.x, p.y, { r1: 70, color: "#9fd8ff", width: 3, life: 0.7, squash: 1 });
    fxRing(p.x, p.y, { r1: 45, color: colors["--accent"], width: 2, life: 0.6, squash: 1, delay: 0.08 });
    flyTo(p.x, p.y, elCenter($("sdChip")) || tgt, { n: 12, colors: ["#9fd8ff", colors["--accent"]] });
  } else if (kind === "shower") {
    burst(p.x, p.y, { n: 8, speed: 150, life: 0.6, size: 1.6, colors: [colors["--star"], colors["--accent"]] });
    flyTo(p.x, p.y, tgt, { n: 3, colors: [colors["--star"]], life: 1 });
  } else {
    burst(p.x, p.y, { n: 18, speed: 210, life: 0.8, size: 2, colors: [colors["--star"], colors["--accent"]], streak: 0.03 });
    fxRing(p.x, p.y, { r1: 50, color: colors["--star"], width: 2, life: 0.6, squash: 1 });
    flyTo(p.x, p.y, tgt, { n: 8, colors: [colors["--star"]] });
  }
}

// 自動超新星が短い間隔で続くと、宇宙の絵が「空っぽ→岩→惑星→恒星→銀河」を数秒おきにくり返してチカチカするので（18-2）、
// その間は絵を落ち着かせる：超新星の直前の宇宙をそのまま描き、寄る動き・弾み・節目の波紋を止める。
// 間隔が CALM_GAP_MS より長くなるか、自動超新星が止まって CALM_GAP_MS たてば、いつもの絵に戻る
const CALM_GAP_MS = 10000;
let fastNovaT0 = -1e9, fastNovaT1 = -1e9, calmSnap = null;
function noteFastNova() {
  fastNovaT0 = fastNovaT1; fastNovaT1 = performance.now();
  calmSnap = { amt: S.amt.slice(), bought: S.bought.slice() };
}
const calmNow = now => !!calmSnap && fastNovaT1 - fastNovaT0 < CALM_GAP_MS && now - fastNovaT1 < CALM_GAP_MS;
function drawUniverse(now) {
  if (!calmNow(now)) { drawUniverseAt(now, false); return; }
  const keep = S;
  S = Object.assign({}, S, calmSnap);
  try { drawUniverseAt(now, true); } finally { S = keep; }
}
function drawUniverseAt(now, calm) {
  const t = now / 1000;
  ctx.clearRect(0, 0, W, H);
  // 画面の揺れ（演出・p52）
  const sh = shakeAmp * Math.exp(-(now - shakeAt) / 180);
  ctx.save();
  if (sh > 0.3) ctx.translate((Math.random() - 0.5) * 2 * sh, (Math.random() - 0.5) * 2 * sh);
  try { drawUniverseIn(now, calm, t); } finally { ctx.restore(); }
}
function drawUniverseIn(now, calm, t) {
  // リセットの演出の間は、そちらを描く（p52）
  if (sceneFx && drawResetFx(now, t, Math.min(W, H) * 0.46)) return;
  const real = currentStage();
  if (calm) shownStage = real;
  while (shownStage !== real) {
    // 超新星で戻るとき・最初に表示するときは、すぐ切り替える
    if (real < shownStage || shownStage === 0) { shownStage = real; obsHoldLeft = null; break; }
    if (obsWaiting(now)) break; // 絵だけ止めて待つ
    shownStage++; zoomStart = now; obsHoldLeft = null;
  }
  const stage = shownStage;
  // 新しい段に入ったとき、寄った状態から引いていく
  let zoom = 1;
  if (!reduceMotion && !calm) {
    const p = Math.min(1, (now - zoomStart) / 1600);
    zoom = 1 + 1.4 * Math.pow(1 - p, 3);
    // 買ったときに少し弾む
    zoom *= 1 + 0.035 * Math.exp(-(now - pulseAt) / 140);
  }
  const R = Math.min(W, H) * 0.46;
  drawBgStars(t, zoom, 0); // 背景の星（新しい段に寄るときは、近い星ほど大きく広がる）
  // 星雲：銀河の奥に色つきのガスの雲。星雲を増やすほど大きく濃く、節目ごとに色が増える
  if (stage === 4 && S.bought[4] > 0) drawNebula(t, R, zoom, now); else hideNebula();
  drawScene(t, stage, zoom, R, now, !calm);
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
  if (ringActive(i)) return L(`${r.name}：${r.koku}刻で1回転、回転数 ${fmt(ringLaps(i))}。1回転ごとに${r.target}が +${r.per}倍`, `${r.name}: 1 turn / ${r.koku} ticks, ${fmt(ringLaps(i))} turns. Each turn gives +${r.per}× ${r.target}`);
  const u = MUPGRADES.find(x => x.id === "ring" + i);
  const need = u.needs && !mlvl(u.needs) ? L(`（先に${MUPGRADES.find(x => x.id === u.needs).name}が必要）`, ` (needs ${MUPGRADES.find(x => x.id === u.needs).name} first)`) : "";
  return L(`${r.name}：まだない。質量ショップで作れる（質量${u.cost(0)}）${need}\n円盤が全部そろって同時に1回転すると「直列」が起きる`, `${r.name}: not built yet. Get it in the Mass shop (${u.cost(0)} mass)${need}\nWhen all disks finish a turn together, an "alignment" happens`);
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
    if (!S.starsCaught) toast(L("流れ星が来た！ タップするといいことがある", "A shooting star! Tap it for something nice"));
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
  catchFx(el, wasComet ? "comet" : "star"); // 演出（p52）
  sfx(wasComet ? "comet" : "catch");
  star = null;
  el.hidden = true;
  scheduleStar(performance.now());
  vortexKick();
  S.starsCaught = (S.starsCaught || 0) + 1;
  const newShooting = obsRecord("shooting");
  if (wasComet) {
    const newComet = obsRecord("comet");
    // 彗星は2つのうちどちらか：星屑×2か、流星群（本物の流星群も、彗星が残したちりから生まれる）
    if (law("f_rain")) {
      // 彗星の雨：星屑 ×2 と流星群の両方
      S.cometBoost = (S.cometBoost || 0) + COMET_NOVAS;
      startShower(L(`彗星をつかまえた！ 超新星の星屑 ×2 があと${S.cometBoost}回、そして流星群が始まった`, `Caught a comet! Supernova stardust ×2 for the next ${S.cometBoost}, and a meteor shower has begun`));
    } else if (Math.random() < 0.5) {
      S.cometBoost = (S.cometBoost || 0) + COMET_NOVAS; // 残っている分に足す
      toast(L(`彗星をつかまえた！ 超新星で手に入る星屑 ×2 が、あと${S.cometBoost}回`, `Caught a comet! Stardust from supernovas ×2 for the next ${S.cometBoost}`));
    } else startShower();
    // 図鑑の絵は、流星群が始まったら終わってから出す（流れ星をつかまえるじゃまにならないように）
    if (newShooting) queueObs("shooting");
    if (newComet) queueObs("comet");
    render();
    return;
  }
  const rewards = [
    () => { S.windBoost = WIND_TIME; return L(`追い風！ ${WIND_TIME}秒間、塵の産出 ×${WIND_MULT}`, `Tailwind! Dust production ×${WIND_MULT} for ${WIND_TIME} seconds`); },
    () => { const g = dustPerSec() * 60; S.dust += g; return L(`塵の雨！ 塵 +${fmt(g)}（60秒分）`, `Dust shower! +${fmt(g)} dust (60 seconds)`); },
  ];
  if (S.blackholes > 0) rewards.push(() => {
    for (let k = 0; k < RINGS.length; k++) if (ringActive(k)) S.rings[k] += 3 * lapValueWith(S.equip[k]);
    return L("軌道の加速！ 降着円盤がそれぞれ3回転進んだ", "Orbit boost! Each accretion disk moved forward 3 turns");
  });
  const msg = rewards[Math.floor(Math.random() * rewards.length)]();
  toast(L(`流れ星をつかまえた！ ${msg}`, `Caught a shooting star! ${msg}`));
  if (newShooting) queueObs("shooting");
  render();
}

// ===== 流星群（彗星のあと、しばらく流れ星がたくさん流れる） =====
let shower = null;             // { until, next, caught, gained, items: [{el, start, pt, dur}] }
function startShower(msg) {
  const now = performance.now();
  shower = { until: now + SHOWER_TIME * 1000, next: now + 300, caught: 0, gained: 0, items: [] };
  sfx("showerStart");
  toast(msg || L(`彗星をつかまえた！ 流星群が始まった。${SHOWER_TIME}秒のあいだ、流れ星をたくさんつかまえよう`, `Caught a comet! A meteor shower has begun. Catch as many shooting stars as you can for ${SHOWER_TIME} seconds`));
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
    el.setAttribute("aria-label", L("流れ星をつかまえる", "Catch the shooting star"));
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
    toast(shower.caught ? L(`流星群が終わった！ ${shower.caught}個つかまえて、塵 +${fmt(shower.gained)}`, `The meteor shower is over! You caught ${shower.caught}: +${fmt(shower.gained)} dust`) : L("流星群が終わった", "The meteor shower is over"));
    shower = null;
    flushObs();
  }
}
function catchShowerStar(it) {
  if (it.gone || !shower) return;
  it.gone = true;
  catchFx(it.el, "shower"); // 演出（p52）
  it.el.classList.add("caught");
  setTimeout(() => it.el.remove(), 250);
  const g = dustPerSec() * SHOWER_REWARD;
  S.dust += g;
  shower.caught++; shower.gained += g;
  vortexKick();
  sfx("showerCatch", shower.caught);
  if (obsRecord("shower")) queueObs("shower"); // 流星群が終わってから出す
  S.starsCaught = (S.starsCaught || 0) + 1;
}
const showerLeft = () => shower ? Math.max(0, Math.ceil((shower.until - performance.now()) / 1000)) : 0;

// ===== ゲームループ =====
let lastUI = 0, lastSave = 0;
function loop(now) {
  if (!tabActive) { requestAnimationFrame(loop); return; }
  if (S.choosing) { S.last = Date.now(); if (sceneFx || parts.length) { drawUniverse(now); drawFx(now); } requestAnimationFrame(loop); return; } // 法則を選んでいる間は時間を止める（演出だけは最後まで）
  const wall = Date.now();
  const gap = (wall - S.last) / 1000;
  if (gap > 5) applyOffline(gap);          // 裏に回っていた分は留守中扱い
  else if (gap > 0) { S.stats.play += gap; tick(gap * S.speed); autoNova(false); }
  S.last = wall;

  drawUniverse(now);
  drawFx(now);
  updateStar(now);
  updateShower(now);
  updateVisitor(now);
  if (!$("panel-bh").hidden) drawBH(now);
  if (now - lastUI > 100) { render(); tutRender(); lastUI = now; }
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
  buildInflUI();
  buildMvUI();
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
