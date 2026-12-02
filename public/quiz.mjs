export const heroes = [
  {id:'bianca', name:'ビアンカ', note:'ビアンカ編の相棒を探す', mark:'☀'},
  {id:'flora', name:'フローラ', note:'フローラ編の相棒を探す', mark:'✿'},
  {id:'both', name:'まだ決めていない', note:'ふたりの候補をくらべる', mark:'✧'}
]

export const styles = {
  story: ['物語をたどる旅人', '物語の続きや、好きな仲間と過ごす時間を楽しむタイプ。', '気になる場所は地図に残し、まずはメインの行き先へ。迷ったら好きな仲間を軸に編成しよう。'],
  explore: ['寄り道好きの探検家', '道中の発見や、新しい仲間との出会いを楽しむタイプ。', '目的地までの道を少し外れて、見かけた仲間や気になる場所を記録してみよう。'],
  breed: ['ひらめきの配合研究家', '仲間の組み合わせを試し、自分だけの編成を育てるタイプ。', '配合を試せるようになったら、残したい仲間を先に決めて、小さな組み合わせから試そう。'],
  collect: ['出会いを集める収集家', '旅先で出会った仲間を少しずつ増やすのが好きなタイプ。', 'エリアごとに気になるモンスターを一体決め、道中の戦力と収集を両立しよう。'],
  train: ['じっくり育てる指揮官', 'お気に入りの仲間に役割を持たせて育てるタイプ。', '攻め役と立て直し役を一体ずつ決め、戦いながら足りない役割を見つけよう。'],
  duel: ['強敵に挑む戦術家', '強敵を相手に編成や手順を考えるのが好きなタイプ。', '苦戦した戦いを振り返り、行動順と立て直しの手段を一つずつ見直そう。']
}

export const tactics = {
  speed: ['速攻', '早めに動ける仲間を軸にし、手数で先に相手の数を減らそう。'],
  power: ['攻撃重視', '攻撃を集める相手を決め、主力が動きやすいよう残りの仲間で支えよう。'],
  guard: ['耐久', '守りを整えてから攻める流れを試し、長引いたときの手段も用意しよう。'],
  support: ['回復・補助', '立て直しを任せる仲間を決め、余裕のあるターンは攻めに回ろう。'],
  disrupt: ['状態異常・妨害', '妨害が通る相手を見極め、効きにくいときに使う攻撃手段も持とう。'],
  adapt: ['柔軟に対応', '攻めと立て直しの両方を編成に入れ、相手に合わせて役割を切り替えよう。']
}

export const questions = [
  {title:'旅が始まったら、まず何を楽しみたい？', options:[
    ['物語の続きを見たい',{story:4}], ['知らない場所を歩きたい',{explore:4}], ['仲間をたくさん集めたい',{collect:4}]]},
  {title:'仲間が増えてきたら、次にやりたいことは？', options:[
    ['意外な組み合わせを試す',{breed:4}], ['お気に入りをじっくり育てる',{train:4}], ['強敵や対戦に挑む',{duel:4}], ['一緒に先の景色を見にいく',{story:2,explore:2,collect:1}]]},
  {title:'戦いの初手。どんな一手が好き？', options:[
    ['素早く動いて先手を取る',{speed:4}], ['大きな一撃を狙う',{power:4}], ['守りを固めて様子を見る',{guard:4}], ['相手の動きを乱す',{disrupt:4}]]},
  {title:'ピンチになったら、どう立て直す？', options:[
    ['回復や補助で持ち直す',{support:5}], ['状況を見て攻め方を変える',{adapt:5}], ['守りながら次の好機を待つ',{guard:3}], ['相手が動く前に押し切る',{speed:2,power:2}]]},
  {title:'仲間を育てるなら、どんなペースが心地いい？', options:[
    ['使いやすい編成で気軽に進む',{story:2,candle:2,fondu:2}], ['いろいろ試して自分の型を見つける',{breed:2,nasu:2,tree:2}], ['時間をかけて理想の編成に近づける',{train:2,duel:2,baby:2,kids:2}]]},
  {title:'最初の相棒に惹かれるのはどんなとき？', options:[
    ['お茶目で、表情が気になる',{nasu:5,hat:5}], ['小さなドラゴンの姿に惹かれる',{hana:5,kids:5}], ['どこか不思議な雰囲気がある',{candle:5,fondu:5}], ['個性的で、旅の思い出に残りそう',{baby:5,tree:5}]]},
  {title:'冒険を振り返って、何が残ったらうれしい？', options:[
    ['思いがけない発見や出会い',{explore:3,collect:3,hana:1,tree:1}], ['迷わず進めた手応え',{story:3,candle:1,fondu:1}], ['好きな仲間との思い出',{story:2,train:3,nasu:1,hat:1}], ['手強い相手に勝った達成感',{duel:3,baby:1,kids:1}]]}
]

export const sources = [
  ['スクウェア・エニックスの体験版案内','https://www.jp.square-enix.com/topics/detail/4162/'],
  ['神ゲー攻略の初期候補一覧','https://kamigame.jp/monsters4/page/442158736308447126.html'],
  ['ゲームウィズの冒頭の回答手順','https://gamewith.jp/monsters4/563437'],
  ['共有資料の参照元（体験版の固有スキル表）','https://games.nen5tare.com/dqm4-demo-monster-seichodo-matome/']
]

export const verification = {
  checked: '2026-12-03',
  demo: '体験版時期の候補一覧を、冒頭の回答手順を掲載する別媒体と照合。',
  retail: '製品版の実機は未確認。',
  editorial: '相性は回答と本ツール独自のテーマから算出しています。'
}

export const monsters = [
  {id:'candle', skill:'レッドソード', hero:'bianca', name:'おばけキャンドル', tags:['story','power','speed'], route:'はい・はい・はい', theme:'不思議な相棒と物語を進める旅'},
  {id:'nasu', skill:'ダンサー', hero:'bianca', name:'ナスビナーラ', tags:['collect','adapt','support'], route:'はい・はい・いいえ', theme:'お茶目な相棒と出会いを集める旅'},
  {id:'baby', skill:'悪魔のささやき', hero:'bianca', name:'ベビーサタン', tags:['duel','disrupt','breed'], route:'いいえ・はい・はい', theme:'個性的な相棒と戦術を試す旅'},
  {id:'hana', skill:'光の心', hero:'bianca', name:'はなまきドラゴ', tags:['explore','guard','train'], route:'いいえ・はい・いいえ', theme:'小さなドラゴンと寄り道する旅'},
  {id:'fondu', skill:'イエローソード', hero:'flora', name:'フォンデュ', tags:['story','support','adapt'], route:'はい・はい・はい', theme:'不思議な相棒と歩調を合わせる旅'},
  {id:'hat', skill:'息吹', hero:'flora', name:'ビッグハット', tags:['collect','guard','train'], route:'はい・いいえ・はい', theme:'お茶目な相棒と仲間を増やす旅'},
  {id:'tree', skill:'ナチュラル', hero:'flora', name:'スライムツリー', tags:['explore','breed','disrupt'], route:'はい・はい・いいえ', theme:'個性的な相棒と発見を重ねる旅'},
  {id:'kids', skill:'ドラゴンソウル', hero:'flora', name:'ドラゴンキッズ', tags:['duel','power','speed'], route:'いいえ・はい・いいえ', theme:'小さなドラゴンと強敵に挑む旅'}
]
