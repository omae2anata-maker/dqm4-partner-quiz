export const model = {
  hp: 100, defense: 100, attackScale: 2, divisor: 4, maxStat: 999999,
  source: 'https://note.com/zeratinsensei2/n/nc7259aa35d79'
}

const attackBuffs = {
  none: {label: 'なし'},
  baishion: {label: 'バイシオン +1段階（DQM3準拠の仮定）', stages: 1},
  baikiruto: {label: 'バイキルト +2段階（DQM4ユーザー検証）', stages: 2},
  attack1: {label: '攻撃力アップ1 +32（入力値に未反映の場合）', bonus: 32},
  attack2: {label: '攻撃力アップ2 +48（入力値に未反映の場合）', bonus: 48},
  attack3: {label: '攻撃力アップ3 +80（入力値に未反映の場合）', bonus: 80},
  attack4: {label: '攻撃力アップ4 +200（入力値に未反映の場合）', bonus: 200}
}

const wisdomBuffs = {
  none: {label: 'なし'},
  intera: {label: 'インテラ +1段階（DQM3準拠の仮定）', stages: 1},
  inte: {label: 'インテ +2段階（DQM4ユーザー検証）', stages: 2},
  wisdom1: {label: 'かしこさアップ1 +52（入力値に未反映の場合）', bonus: 52},
  wisdom2: {label: 'かしこさアップ2 +96（入力値に未反映の場合）', bonus: 96},
  wisdom3: {label: 'かしこさアップ3 +160（入力値に未反映の場合）', bonus: 160},
  wisdom4: {label: 'かしこさアップ4 +400（入力値に未反映の場合）', bonus: 400}
}

export const stats = {
  attack: {label: '攻撃力', stages: [1, 1.25, 1.5], buffs: attackBuffs},
  wisdom: {label: '魔力（かしこさ）', stages: [1, 1.4, 1.8], buffs: wisdomBuffs}
}

export const debuffs = {
  none: {label: 'なし', defense: 100},
  rukanan: {label: 'ルカナン −1段階（暫定・守備力60）', defense: 60},
  rukani: {label: 'ルカニ −2段階（暫定・守備力20）', defense: 20},
  lick: {label: 'ひゃくれつなめ（成功時・守備力1）', defense: 1},
  split: {label: 'かぶとわり（補正量未確認）'},
  smallLick: {label: 'なめまわし（補正量未確認）'}
}

export const traits = {
  none: {label: 'なし'},
  rocket: {label: 'ロケットスタート（ユーザー検証値）', early: 1.2, late: 0.9},
  spirit: {label: 'とうそうほんのう（ユーザー検証値）', multiplier: 1.25},
  small: {label: 'スモールキラー（対象サイズが必要）', target: true},
  large: {label: 'ラージキラー（対象サイズが必要）', target: true},
  killer: {label: '超○○キラー（対象系統・倍率の確認が必要）', target: true}
}

export function calculateParty(members, debuff) {
  const defense = debuffs[debuff].defense
  const results = members.map(member => {
    if (!Number.isInteger(member.value) || member.value < 0 || member.value > model.maxStat) return null
    const {buffs, stages} = stats[member.stat]
    const selected = member.buffs.map(id => buffs[id])
    const stage = Math.min(stages.length - 1, selected.reduce((sum, buff) => sum + (buff.stages ?? 0), 0))
    const bonus = Math.max(0, ...selected.map(buff => buff.bonus ?? 0))
    const effective = (member.value + bonus) * stages[stage]
    const trait = traits[member.trait]
    const multiplier = member.trait === 'rocket' ? (member.late ? trait.late : trait.early) :
      member.trait === 'spirit' && member.lowHp ? trait.multiplier : 1
    const damage = defense === undefined ? null :
      Math.max(0, (model.attackScale * effective - defense) / model.divisor) * multiplier
    return {effective, damage}
  })
  const filled = results.filter(Boolean)
  const total = filled.length && defense !== undefined ?
    Math.round(filled.reduce((sum, member) => sum + member.damage, 0) * 10000) / 10000 : null
  const index = total === null ? null : total / model.hp * 100
  return {results, total, defense, index}
}

export function relativeIndexes(parties) {
  const highest = Math.max(0, ...parties.map(party => party.total ?? 0))
  return parties.map(party => party.total === null ? null : highest ? party.total / highest * 100 : 0)
}
