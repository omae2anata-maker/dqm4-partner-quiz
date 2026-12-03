export const model = {
  version: '1.0',
  name: '過去作準拠の仮説',
  calibration: 'DQM4実測未校正',
  statLimit: 999999,
  source: 'https://kyokugen.info/dqm3/dqm3_scout.html'
}

export const emptyMember = () => ({name: '', attack: null, wisdom: null, participates: false})
export const emptyParty = () => ({
  name: '', members: Array.from({length: 4}, (_, i) => ({...emptyMember(), participates: i === 0}))
})
export const defaultConditions = () => ({
  target: '', hp: 100, owned: 0, meat: '', buff: '', debuff: '', progress: ''
})
export const conditionLabels = {
  target: '対象', hp: '残りHP率', owned: '同種の所持数', meat: '肉・アイテム',
  buff: '味方のバフ', debuff: '敵のデバフ', progress: 'マップ進行'
}

export function isNumber(value, max, integer = false) {
  return Number.isFinite(value) && value >= 0 && value <= max && (!integer || Number.isInteger(value))
}

export function evaluate(party, goal) {
  const members = party.members.map(({attack, wisdom, participates}) => {
    if (!isNumber(attack, model.statLimit, true) || !isNumber(wisdom, model.statLimit, true)) {
      return {value: null, adopted: '', contribution: participates ? null : 0}
    }
    const value = Math.max(attack, wisdom)
    const adopted = attack === wisdom ? '同値' : attack > wisdom ? '攻撃力' : 'かしこさ'
    return {value, adopted, contribution: participates ? value : 0}
  })
  const total = members.some(member => member.contribution === null) ? null :
    members.reduce((sum, member) => sum + member.contribution, 0)
  return {members, total, shortage: total === null || goal === null ? null : Math.max(0, goal - total)}
}

export const validText = (value, length = 120) => typeof value === 'string' && value.length <= length
export function validParty(party) {
  return validText(party?.name) && Array.isArray(party.members) && party.members.length === 4 &&
    party.members.every(member => validText(member?.name) && typeof member.participates === 'boolean' &&
      [member.attack, member.wisdom].every(value => value === null || isNumber(value, model.statLimit, true)))
}
export function validConditions(conditions) {
  return conditions && Object.entries(conditionLabels).every(([key]) => {
    const value = conditions[key]
    if (key === 'hp') return isNumber(value, 100)
    if (key === 'owned') return isNumber(value, model.statLimit, true)
    return validText(value)
  })
}

export function validRecord(record) {
  return validConditions(record?.conditions) && record.conditions.target.trim() !== '' &&
    validParty(record.party) && record.party.members.some(member => member.participates) &&
    evaluate(record.party, null).total !== null && isNumber(record.rate, 100) &&
    validText(record.notes, 1000) && validText(record.recordedAt, 40) &&
    /^\d{4}-\d{2}-\d{2}T/.test(record.recordedAt) && Number.isFinite(Date.parse(record.recordedAt))
}

export function differences(record, conditions, party) {
  const changes = Object.entries(conditionLabels)
    .filter(([key]) => record.conditions[key] !== conditions[key])
    .map(([, label]) => label)
  if (party.members.some((member, index) => {
    const previous = record.party.members[index]
    return member.participates !== previous.participates || (member.participates &&
      ['name', 'attack', 'wisdom'].some(key => member[key] !== previous[key]))
  })) changes.push('参加メンバー・能力値')
  return changes
}

export function measurements(records, conditions, party) {
  if (!conditions.target.trim() || !validConditions(conditions) || !validParty(party) ||
      evaluate(party, null).total === null) return []
  return records.filter(record => record.conditions.target === conditions.target)
    .map(record => ({record, changes: differences(record, conditions, party)}))
    .sort((a, b) => a.changes.length - b.changes.length ||
      Date.parse(b.record.recordedAt) - Date.parse(a.record.recordedAt))
}

export function recordsCsv(records) {
  const quote = value => {
    const text = String(value ?? '')
    const safe = typeof value === 'string' && /^(?:\s*[=+@-]|[\t\r\n])/.test(text) ? "'" + text : text
    return '"' + safe.replaceAll('"', '""') + '"'
  }
  const header = ['記録日時', ...Object.values(conditionLabels), '編成', 'メンバー（JSON）', 'ゲーム内表示率（%）', 'メモ']
  const rows = records.map(record => [
    record.recordedAt, ...Object.keys(conditionLabels).map(key => record.conditions[key]), record.party.name,
    JSON.stringify(record.party.members), record.rate, record.notes
  ])
  return '\uFEFF' + [header, ...rows].map(row => row.map(quote).join(',')).join('\r\n')
}
