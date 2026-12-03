import {
  model, emptyParty, defaultConditions, conditionLabels, isNumber, evaluate,
  validParty, validRecord, measurements, recordsCsv
} from './scout-model.mjs'

const byId = id => document.getElementById(id)
const key = name => 'dqm4Scout.v1.' + name
const slotName = index => index === 0 ? '編成A' : '編成B'
const number = value => value === null ? '—' : value.toLocaleString('ja-JP')
const escape = value => String(value ?? '').replace(/[&<>"']/g, character =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[character]))
const modelLabel = `${model.name} · ${model.calibration} · v${model.version}`
const maxGoal = model.statLimit * 4

function load(storage, name, fallback, accepts) {
  try {
    const value = JSON.parse(window[storage].getItem(key(name)))
    return accepts(value) ? value : fallback
  } catch {
    return fallback
  }
}

function status(message) {
  byId('scout-status').textContent = message
}

function persist(name, value) {
  try {
    localStorage.setItem(key(name), JSON.stringify(value))
    return true
  } catch {
    status('保存できませんでした。ブラウザの保存設定や空き容量を確認してください。')
    return false
  }
}

const conditions = defaultConditions()
let parties = [emptyParty(), emptyParty()]
let saved = load('localStorage', 'parties', [], value => Array.isArray(value) &&
  value.every(party => validParty(party) && party.name.trim()))
let records = load('localStorage', 'records', [], value => Array.isArray(value) && value.every(validRecord))
let editing = null
let beforeEdit = null

function conditionField([id, label]) {
  if (id === 'hp' || id === 'owned') {
    const limit = id === 'hp' ? 100 : model.statLimit
    const step = id === 'hp' ? 'any' : 1
    return `<label>${label}${id === 'hp' ? '（%）' : ''}<input id="condition-${id}" type="number" min="0" max="${limit}" step="${step}" value="${conditions[id]}"></label>`
  }
  return `<label>${label}<input id="condition-${id}" maxlength="120" placeholder="${id === 'target' ? 'モンスター名' : 'なし／内容を入力'}"></label>`
}

function partyFields(index) {
  return `<fieldset>
    <legend>${slotName(index)}</legend>
    <label>編成名<input id="party-${index}-name" maxlength="120"></label>
    <div class="scout-actions"><button class="secondary" type="button" id="save-party-${index}">この編成を保存</button></div>
    <label>保存した編成<select id="load-party-${index}"></select></label>
    ${Array.from({length: 4}, (_, member) => {
      const id = `member-${index}-${member}`
      return `<fieldset class="member-grid"><legend>仲間 ${member + 1}</legend>
        <label>モンスター名（任意）<input id="${id}-name" maxlength="120"></label>
        <label class="check"><input id="${id}-participates" type="checkbox">スカウトに参加</label>
        <div class="scout-grid member-grid">
          <label>攻撃力<input id="${id}-attack" type="number" min="0" max="${model.statLimit}" step="1"></label>
          <label>かしこさ<input id="${id}-wisdom" type="number" min="0" max="${model.statLimit}" step="1"></label>
        </div>
        <p id="${id}-score" class="member-score muted"></p>
      </fieldset>`
    }).join('')}
  </fieldset>`
}

function readNumber(id) {
  const input = byId(id)
  return input.value === '' || !input.validity.valid ? null : input.valueAsNumber
}

function readParty(index) {
  return {
    name: byId(`party-${index}-name`).value.trim(),
    members: Array.from({length: 4}, (_, member) => {
      const id = `member-${index}-${member}`
      return {
        name: byId(id + '-name').value.trim(),
        attack: readNumber(id + '-attack'),
        wisdom: readNumber(id + '-wisdom'),
        participates: byId(id + '-participates').checked
      }
    })
  }
}

function fillParty(index, party) {
  byId(`party-${index}-name`).value = party.name
  party.members.forEach((member, position) => {
    const id = `member-${index}-${position}`
    for (const field of ['name', 'attack', 'wisdom']) byId(id + '-' + field).value = member[field] ?? ''
    byId(id + '-participates').checked = member.participates
  })
}

function readConditions() {
  return Object.fromEntries(Object.keys(conditions).map(id => [
    id, id === 'hp' || id === 'owned' ? readNumber('condition-' + id) : byId('condition-' + id).value.trim()
  ]))
}

function fillConditions(values) {
  for (const id of Object.keys(conditions)) byId('condition-' + id).value = values[id] ?? ''
}

function updateSaved() {
  for (let i = 0; i < 2; i++) {
    byId(`load-party-${i}`).innerHTML = '<option value="">編成を選ぶ</option>' +
      saved.map((party, index) => `<option value="${index}">${escape(party.name)}</option>`).join('')
  }
}

function saveParty(index) {
  const party = readParty(index)
  if (!party.name) return status('保存する編成に名前を付けてください。')
  if (!party.members.some(member => member.participates) || evaluate(party, null).total === null ||
      byId(`party-${index}-name`).closest('fieldset').querySelector('input:invalid')) {
    return status('参加枠を選び、攻撃力・かしこさを有効な範囲で入力してください。')
  }
  const next = [...saved.filter(item => item.name !== party.name), party]
  if (!persist('parties', next)) return
  saved = next
  updateSaved()
  status(`「${party.name}」を保存しました。`)
}

function matchMarkup(conditions, party) {
  const entries = measurements(records, conditions, party)
  if (!entries.length) return '<p class="muted">照合できる実測記録はありません。</p>'
  const exact = entries.filter(entry => entry.changes.length === 0)
  const shown = exact.length ? exact.slice(0, 3) : entries.slice(0, 3)
  return shown.map(({record, changes}) => `
    <p><span class="measurement">${changes.length ? '参考実測' : '記録項目が一致した実測'}</span>
    ${number(record.rate)}%<br><small>${changes.length ? '条件差　' + escape(changes.join('、')) : 'ゲーム内の表示率'} ／ ${escape(dateLabel(record.recordedAt))}</small></p>`).join('')
}

function update() {
  parties = [readParty(0), readParty(1)]
  const currentConditions = readConditions()
  const goal = readNumber('goal')
  const rateGoal = readNumber('rate-goal')
  byId('rate-goal-note').textContent = rateGoal === null ?
    '成功率からの逆算には、DQM4で検証した換算式が必要です。' :
    `目標 ${number(rateGoal)}% の必要値は未算出です。DQM4の換算式が未校正のため、目標スコアで比較できます。`

  byId('comparison').innerHTML = parties.map((party, index) => {
    const result = evaluate(party, goal)
    result.members.forEach(({value, adopted, contribution}, member) => {
      const text = value === null ? '攻撃力・かしこさを入力' : `有効値 ${number(value)}（${adopted}）`
      byId(`member-${index}-${member}-score`).textContent = `${text} · 寄与 ${number(contribution)}`
    })
    byId('record-party').options[index].textContent = party.name || slotName(index)
    const hasParticipants = party.members.some(member => member.participates)
    return `<article class="scout-card">
      <h3>${escape(party.name || slotName(index))}</h3>
      <p><span class="estimate">${model.calibration}</span></p>
      <p>スカウト力スコア <span class="score">${number(result.total)}</span></p>
      ${!hasParticipants ? '<p class="muted">参加枠を選ぶと、実測との照合ができます。</p>' : ''}
      ${result.total === null ? '<p class="muted">参加枠すべてに能力値を入力してください。</p>' : ''}
      ${goal === null ? '' : `<p>必要有効値の合計 ${number(goal)} ／ 不足 ${number(result.shortage)}</p>`}
      ${hasParticipants ? matchMarkup(currentConditions, party) : ''}
    </article>`
  }).join('')

  const draft = {
    parties, conditions: currentConditions, goal, rateGoal, slot: byId('record-party').value,
    rate: readNumber('record-rate'), notes: byId('record-notes').value
  }
  try {
    sessionStorage.setItem(key('draft'), JSON.stringify(draft))
  } catch {
    // The open page can still be used if browser storage is unavailable.
  }
}

const dateFormat = new Intl.DateTimeFormat('ja-JP', {dateStyle: 'short', timeStyle: 'short'})
const dateLabel = value => dateFormat.format(new Date(value))

function renderRecords() {
  const query = byId('search').value.trim().toLowerCase()
  const shown = records.map((record, index) => ({record, index})).filter(({record}) =>
    [record.conditions.target, record.party.name, record.notes].some(text => text.toLowerCase().includes(query)))
  byId('records').innerHTML = shown.length ? shown.map(({record, index}) => `
    <article class="scout-card">
      <h3>${escape(record.conditions.target)} · <span class="measurement">実測 ${number(record.rate)}%</span></h3>
      <p class="muted">${escape(dateLabel(record.recordedAt))} ／ ${escape(record.party.name || '編成名なし')}</p>
      <p>残りHP ${number(record.conditions.hp)}% ／ 同種 ${number(record.conditions.owned)}体</p>
      <details><summary>記録条件と編成</summary>
        <p>${['meat','buff','debuff','progress'].map(id => `${conditionLabels[id]}　${escape(record.conditions[id] || '未記入')}`).join('<br>')}</p>
        <ul>${record.party.members.map((member, i) => `<li>${escape(member.name || '仲間 ' + (i + 1))}　攻撃力 ${number(member.attack)} ／ かしこさ ${number(member.wisdom)} ／ ${member.participates ? '参加' : '不参加'}</li>`).join('')}</ul>
        ${record.notes ? `<p class="entry-notes">${escape(record.notes)}</p>` : ''}
      </details>
      <div class="scout-actions">
        <button class="secondary" type="button" data-edit="${index}">編集</button>
        <button class="secondary" type="button" data-delete="${index}">削除</button>
      </div>
    </article>`).join('') : '<p class="muted">表示できる実測記録はありません。</p>'
  byId('clear-records').disabled = records.length === 0
}

function resetEditor() {
  editing = null
  beforeEdit = null
  byId('record-rate').value = ''
  byId('record-notes').value = ''
  byId('save-record').textContent = '実測を記録'
  byId('cancel-edit').hidden = true
}

function saveRecord() {
  const record = {
    conditions: readConditions(),
    party: readParty(Number(byId('record-party').value)),
    rate: readNumber('record-rate'),
    notes: byId('record-notes').value,
    recordedAt: editing?.recordedAt ?? new Date().toISOString()
  }
  if (!validRecord(record)) {
    status('対象名、残りHP率、所持数、参加枠の能力値、ゲーム内表示率を確認してください。')
    return
  }
  const next = editing ? records.map(item => item === editing ? record : item) : [record, ...records]
  if (!persist('records', next)) return
  records = next
  status(editing ? '実測記録を更新しました。' : 'ゲーム内の表示率を記録しました。')
  resetEditor()
  renderRecords()
  update()
}

function editRecord(record) {
  beforeEdit ??= {
    conditions: readConditions(), parties: [readParty(0), readParty(1)],
    slot: byId('record-party').value, rate: byId('record-rate').value, notes: byId('record-notes').value
  }
  editing = record
  fillConditions(record.conditions)
  fillParty(Number(byId('record-party').value), record.party)
  byId('record-rate').value = record.rate
  byId('record-notes').value = record.notes
  byId('save-record').textContent = '編集を保存'
  byId('cancel-edit').hidden = false
  status('実測記録を編集中です。対象・編成・表示率を変更して保存できます。')
  byId('record-rate').focus()
  update()
}

function deleteRecords(next) {
  if (!persist('records', next)) return
  records = next
  if (editing && !records.includes(editing)) resetEditor()
  renderRecords()
  update()
  status('実測記録を削除しました。')
}

function download(contents, extension, type) {
  const url = URL.createObjectURL(new Blob([contents], {type}))
  const link = Object.assign(document.createElement('a'), {href: url, download: 'dqm4-scout.' + extension})
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}

async function importRecords(event) {
  const file = event.target.files[0]
  event.target.value = ''
  if (!file) return
  try {
    if (file.size > 5000000) throw new Error()
    const data = JSON.parse(await file.text())
    if (data?.version !== 1 || !Array.isArray(data.records) ||
        !data.records.length || !data.records.every(validRecord)) throw new Error()
    const incoming = data.records.map(({conditions, party, rate, notes, recordedAt}) => ({
      conditions: Object.fromEntries(Object.keys(conditionLabels).map(id => [id, conditions[id]])),
      party: {name: party.name, members: party.members.map(({name, attack, wisdom, participates}) =>
        ({name, attack, wisdom, participates}))},
      rate, notes, recordedAt
    }))
    const fingerprints = new Set(records.map(record => JSON.stringify(record)))
    const added = incoming.filter(record => {
      const fingerprint = JSON.stringify(record)
      if (fingerprints.has(fingerprint)) return false
      fingerprints.add(fingerprint)
      return true
    })
    const next = [...added, ...records]
    if (!persist('records', next)) return
    records = next
    renderRecords()
    update()
    status(`${added.length}件を追加しました。`)
  } catch {
    status('取り込めませんでした。このツールで出力した5MB以下のJSONを確認してください。')
  }
}

byId('model-label').textContent = modelLabel
byId('conditions').innerHTML = Object.entries(conditionLabels).map(conditionField).join('')
byId('parties').innerHTML = [0, 1].map(partyFields).join('')
byId('goal').max = maxGoal
const draft = load('sessionStorage', 'draft', null, value =>
  value?.parties?.length === 2 && value.parties.every(validParty))
if (draft) {
  const restored = Object.fromEntries(Object.entries(conditions).map(([id, fallback]) => {
    const value = draft.conditions?.[id]
    if (typeof fallback === 'string') return [id, typeof value === 'string' ? value.slice(0, 120) : fallback]
    const max = id === 'hp' ? 100 : model.statLimit
    return [id, isNumber(value, max, id === 'owned') || value === null ? value : fallback]
  }))
  fillConditions(restored)
  draft.parties.forEach((party, index) => fillParty(index, party))
  byId('goal').value = isNumber(draft.goal, maxGoal, true) ? draft.goal : ''
  byId('rate-goal').value = isNumber(draft.rateGoal, 100) ? draft.rateGoal : ''
  byId('record-party').value = draft.slot === '1' ? '1' : '0'
  byId('record-rate').value = isNumber(draft.rate, 100) ? draft.rate : ''
  byId('record-notes').value = typeof draft.notes === 'string' ? draft.notes.slice(0, 1000) : ''
} else {
  parties.forEach((party, index) => fillParty(index, party))
}
updateSaved()
renderRecords()
update()

document.querySelector('.scout').addEventListener('input', event => {
  if (event.target.id === 'search') renderRecords()
  else update()
})
for (let i = 0; i < 2; i++) {
  byId(`save-party-${i}`).addEventListener('click', () => saveParty(i))
  byId(`load-party-${i}`).addEventListener('change', event => {
    if (event.target.value === '') return
    fillParty(i, saved[Number(event.target.value)])
    event.target.value = ''
    update()
  })
}
byId('save-record').addEventListener('click', saveRecord)
byId('cancel-edit').addEventListener('click', () => {
  const previous = beforeEdit
  resetEditor()
  fillConditions(previous.conditions)
  previous.parties.forEach((party, index) => fillParty(index, party))
  byId('record-party').value = previous.slot
  byId('record-rate').value = previous.rate
  byId('record-notes').value = previous.notes
  update()
  status('記録の編集を取り消しました。')
})
byId('records').addEventListener('click', event => {
  const {edit, delete: remove} = event.target.dataset
  if (edit !== undefined) editRecord(records[Number(edit)])
  if (remove !== undefined && window.confirm('この実測記録を削除しますか？')) {
    deleteRecords(records.filter((_, index) => index !== Number(remove)))
  }
})
byId('clear-records').addEventListener('click', () => {
  if (window.confirm('このブラウザのスカウト実測記録をすべて削除しますか？')) deleteRecords([])
})
byId('export-json').addEventListener('click', () =>
  download(JSON.stringify({version: 1, records}, null, 2), 'json', 'application/json'))
byId('export-csv').addEventListener('click', () => download(recordsCsv(records), 'csv', 'text/csv;charset=utf-8'))
byId('import-json').addEventListener('click', () => byId('import-file').click())
byId('import-file').addEventListener('change', importRecords)
