// 作業資料「スカウト補助技」A2:J24（特性は A20:I24）
export const reference = [
  {
    "name": "バイキルト",
    "category": "補助呪文",
    "target": "味方1体",
    "stage": "攻撃力 +2段階",
    "amount": "攻撃力×1.5（DQM4プレイヤー検証）",
    "duration": "2〜5ターン",
    "note": "段階・継続は技データ。倍率はプレイヤー検証値で公式確定ではない。",
    "sources": [
      "https://gameludens.com/dqm4/1478/"
    ],
    "skills": "ソーサラー3／騎士道30／アッパー50／火の心70／爆発の心70／ちからもち70／サポーター85／魔術100"
  },
  {
    "name": "バイシオン",
    "category": "補助呪文",
    "target": "味方全体",
    "stage": "攻撃力 +1段階",
    "amount": "倍率のDQM4実測値は未確認",
    "duration": "2〜5ターン",
    "note": "段階は技データ。単体/全体の使い分けに便利。",
    "sources": [
      "https://gameludens.com/dqm4/1479/"
    ],
    "skills": "火の極意80／爆発の極意80／アッパー100"
  },
  {
    "name": "インテ",
    "category": "補助呪文",
    "target": "味方1体",
    "stage": "賢さ +2段階",
    "amount": "賢さ×1.8（DQM4プレイヤー検証）",
    "duration": "4〜7ターン",
    "note": "段階・継続は技データ。倍率はプレイヤー検証値で公式確定ではない。",
    "sources": [
      "https://gameludens.com/dqm4/1490/"
    ],
    "skills": "アンチスペル20／アッパー30／サポーター70／光の心70"
  },
  {
    "name": "インテラ",
    "category": "補助呪文",
    "target": "味方全体",
    "stage": "賢さ +1段階",
    "amount": "倍率のDQM4実測値は未確認",
    "duration": "4〜7ターン",
    "note": "段階は技データ。複数の担当をまとめて強化。",
    "sources": [
      "https://gameludens.com/dqm4/1491/"
    ],
    "skills": "光の極意10"
  },
  {
    "name": "ルカニ",
    "category": "弱体特技",
    "target": "敵1体",
    "stage": "守備力 -2段階",
    "amount": "DQM4での守備力倍率は未確認",
    "duration": "4〜7ターン",
    "note": "段階・継続は技データ。成功率は耐性等の影響を受ける。",
    "sources": [
      "https://gameludens.com/dqm4/1484/"
    ],
    "skills": "ジャマー3／悪魔のささやき10／ダウナー10／カース10／スリラー30／火遊び50／魔術50／闇の心70"
  },
  {
    "name": "ルカナン",
    "category": "弱体特技",
    "target": "敵全体",
    "stage": "守備力 -1段階",
    "amount": "DQM4での守備力倍率は未確認",
    "duration": "4〜7ターン",
    "note": "段階・継続は技データ。",
    "sources": [
      "https://gameludens.com/dqm4/1485/"
    ],
    "skills": "闇の極意10／ダウナー70"
  },
  {
    "name": "かぶとわり",
    "category": "弱体特技",
    "target": "敵1体",
    "stage": "守備力低下（段階数未確認）",
    "amount": "発動率・守備力倍率とも未確認",
    "duration": "4〜7ターン（追加効果）",
    "note": "追加効果は確率発動。段階数はDQM4情報で確認できず。",
    "sources": [
      "https://gameludens.com/dqm4/1549/"
    ],
    "skills": "ちからもち3／バンデッド3／ウォリアー3／巨体3／いしあたま3／爆発の心10"
  },
  {
    "name": "なめまわし",
    "category": "弱体特技",
    "target": "敵1体",
    "stage": "守備力低下（段階数未確認）",
    "amount": "守備力倍率・継続ターン未確認",
    "duration": "行動妨害あり",
    "note": "守備力も下がるが効果量の数値は未確認。",
    "sources": [
      "https://gameludens.com/dqm4/1578/"
    ],
    "skills": "ヌメヌメ3／いたずら3／バンデッド10／スイート10／毒舌20／けもの道50"
  },
  {
    "name": "ひゃくれつなめ",
    "category": "弱体特技",
    "target": "敵1体",
    "stage": "守備力を1にする",
    "amount": "守備力=1（技の効果説明）",
    "duration": "継続ターン未確認",
    "note": "対象の守備力を1にするとの攻略情報。耐性・成功可否は別途。",
    "sources": [
      "https://gameludens.com/dqm4/1579/"
    ],
    "skills": "ダウナー100／ヌメヌメ100"
  },
  {
    "name": "たぎる",
    "category": "次撃強化",
    "target": "使用者",
    "stage": "次回攻撃を強化",
    "amount": "上昇倍率未確認",
    "duration": "次の攻撃まで",
    "note": "スカウトアタックに倍率が適用されるか、倍率ともに未検証。関連候補として記録。",
    "sources": [
      "https://gameludens.com/dqm4/1580/"
    ],
    "skills": "ちからもち30／アサシン30"
  },
  {
    "name": "攻撃力アップ1",
    "category": "能力値スキル",
    "target": "習得者",
    "stage": "攻撃力 +32",
    "amount": "+32",
    "duration": "常時",
    "note": "スキル習得による表示能力値の加算。スカウト時は攻撃力/賢さの高い側が参照される。",
    "sources": [
      "https://kamigame.jp/monsters4/page/441879920520481074.html"
    ],
    "skills": "攻撃力アップ1（SP85）※上位スキルは進化"
  },
  {
    "name": "攻撃力アップ2",
    "category": "能力値スキル",
    "target": "習得者",
    "stage": "攻撃力 +48",
    "amount": "+48",
    "duration": "常時",
    "note": "同上。",
    "sources": [
      "https://kamigame.jp/monsters4/page/441879920520481074.html"
    ],
    "skills": "攻撃力アップ2（SP200）※上位スキルは進化"
  },
  {
    "name": "攻撃力アップ3",
    "category": "能力値スキル",
    "target": "習得者",
    "stage": "攻撃力 +80",
    "amount": "+80",
    "duration": "常時",
    "note": "同上。",
    "sources": [
      "https://kamigame.jp/monsters4/page/441879920520481074.html"
    ],
    "skills": "攻撃力アップ3（SP200）※上位スキルは進化"
  },
  {
    "name": "攻撃力アップ4",
    "category": "能力値スキル",
    "target": "習得者",
    "stage": "攻撃力 +200",
    "amount": "+200",
    "duration": "常時",
    "note": "同上。",
    "sources": [
      "https://kamigame.jp/monsters4/page/441879920520481074.html"
    ],
    "skills": "攻撃力アップ4（SP200）"
  },
  {
    "name": "かしこさアップ1",
    "category": "能力値スキル",
    "target": "習得者",
    "stage": "賢さ +52",
    "amount": "+52",
    "duration": "常時",
    "note": "スカウトアタックでは攻撃力と賢さの高い側が参照される。",
    "sources": [
      "https://kamigame.jp/monsters4/page/441951530929637294.html"
    ],
    "skills": "かしこさアップ1（SP85）※上位スキルは進化"
  },
  {
    "name": "かしこさアップ2",
    "category": "能力値スキル",
    "target": "習得者",
    "stage": "賢さ +96",
    "amount": "+96",
    "duration": "常時",
    "note": "同上。",
    "sources": [
      "https://kamigame.jp/monsters4/page/441951530929637294.html"
    ],
    "skills": "かしこさアップ2（SP200）※上位スキルは進化"
  },
  {
    "name": "かしこさアップ3",
    "category": "能力値スキル",
    "target": "習得者",
    "stage": "賢さ +160",
    "amount": "+160",
    "duration": "常時",
    "note": "同上。",
    "sources": [
      "https://kamigame.jp/monsters4/page/441951530929637294.html"
    ],
    "skills": "かしこさアップ3（SP200）※上位スキルは進化"
  },
  {
    "name": "かしこさアップ4",
    "category": "能力値スキル",
    "target": "習得者",
    "stage": "賢さ +400",
    "amount": "+400",
    "duration": "常時",
    "note": "同上。",
    "sources": [
      "https://kamigame.jp/monsters4/page/441951530929637294.html"
    ],
    "skills": "かしこさアップ4（SP200）"
  },
  {
    "name": "ロケットスタート",
    "category": "スカウト寄与特性",
    "target": "コドラ、とさかへび、おおにわとり、ワンワンダック、スライムベス、ダッシュラン、オクトリーチ、ぬすっとウサギ、おばけヒトデ",
    "stage": "戦闘開始後1〜3ラウンド",
    "amount": "1〜3ラウンド目 1.2倍、4ラウンド目以降 0.9倍",
    "duration": "ラウンド経過で適用。フィールドスカウトへの適用は攻略情報に差あり",
    "note": "スカウト率にも補正が乗るとの攻略情報。倍率はプレイヤー検証値を含む。公式確定値ではない",
    "sources": [
      "https://gamewith.jp/monsters4/576200",
      "https://appmedia.jp/dqm4/80389396"
    ],
    "skills": ""
  },
  {
    "name": "とうそうほんのう",
    "category": "スカウト寄与特性",
    "target": "いたずらもぐら、いっかくうさぎ、おおねずみ、ワンワンダック、マグマスライム、ダッシュラン、ソルジャーブル",
    "stage": "自身のHPが最大値の50%以下",
    "amount": "1.25倍",
    "duration": "HP条件を満たしたスカウトアタック",
    "note": "スカウトアタック時にHP条件を満たせば寄与。倍率は攻略情報・プレイヤー検証に基づく。",
    "sources": [
      "https://gameludens.com/dqm4/668/",
      "https://appmedia.jp/dqm4/80389396"
    ],
    "skills": ""
  },
  {
    "name": "スモールキラー",
    "category": "スカウト寄与特性",
    "target": "スライムタワー、おおにわとり、いたずらもぐら、デンデン竜、さんぞくウルフ、あくまのツボ",
    "stage": "対象がSサイズ",
    "amount": "1.2倍",
    "duration": "対象サイズで適用",
    "note": "Sサイズ対象への与ダメージ上昇。スカウト率への寄与は攻略情報に記載。",
    "sources": [
      "https://gameludens.com/dqm4/634/",
      "https://appmedia.jp/dqm4/80382286"
    ],
    "skills": ""
  },
  {
    "name": "ラージキラー",
    "category": "スカウト寄与特性",
    "target": "スライム、ドラゴンキッズ、オニオーン、くしざしツインズ、ドラキー、スライムナイト、サボテンボール、どんぐりベビー、わかめ王子",
    "stage": "対象がLサイズ",
    "amount": "1.2倍",
    "duration": "対象サイズで適用",
    "note": "Lサイズ対象への与ダメージ上昇。スカウト率への寄与は攻略情報に記載。",
    "sources": [
      "https://gameludens.com/dqm4/635/",
      "https://appmedia.jp/dqm4/80382286"
    ],
    "skills": ""
  },
  {
    "name": "超○○キラー（超魔獣／超自然）",
    "category": "スカウト寄与特性",
    "target": "超魔獣キラー：いばらドラゴン／超自然キラー：おおねずみ、おばけヒトデ",
    "stage": "対象が該当系統",
    "amount": "個別倍率未確定。キラー系検証値は1.2〜3.0倍の範囲",
    "duration": "対象系統で適用",
    "note": "スカウト率への寄与は攻略情報に記載。個別倍率の対応表は未確認のため範囲表示。",
    "sources": [
      "https://note.com/zeratinsensei2/n/nc7259aa35d79",
      "https://appmedia.jp/dqm4/80382286"
    ],
    "skills": ""
  }
]
