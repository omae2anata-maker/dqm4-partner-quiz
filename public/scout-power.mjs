import {model, buffs, debuffs, traits, calculateParty, relativeIndexes} from './scout-power-model.mjs'

const root = document.querySelector('#power-parties')
const format = new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 2})
const fmt = value => format.format(value)
const options = values => Object.entries(values).map(([key, item]) =>
  `<option value="${key}">${item.label}</option>`).join('')
const blank = value => value === null ? '—' : fmt(value)

function member(index) {
  return `<details class="scout-card power-member" data-member ${index === 0 ? 'open' : ''}>
    <summary>仲間${index + 1} <span data-member-summary></span></summary>
    <label>攻撃力<input data-attack type="number" min="0" max="${model.maxAttack}" step="1" inputmode="numeric"></label>
    <label>バフ1<select data-buff>${options(buffs)}</select></label>
    <label>バフ2<select data-buff>${options(buffs)}</select></label>
    <label>特性<select data-trait>${options(traits)}</select></label>
    <label hidden data-rocket>ロケットスタートの発動条件
      <select data-round><option value="early">1〜3ラウンド目</option><option value="late">4ラウンド目以降</option></select>
    </label>
    <label class="check" hidden data-spirit><input type="checkbox" data-low-hp>味方の残りHPが50%以下</label>
    <p class="muted" data-trait-note hidden></p>
    <p class="muted" data-member-result></p>
  </details>`
}

root.innerHTML = ['A', 'B'].map(name => `<section class="scout-card power-team" data-team aria-labelledby="power-team-${name}">
  <h3 id="power-team-${name}">編成${name}</h3>
  <div>${Array.from({length: 4}, (_, index) => member(index)).join('')}</div>
  <label>デバフ（基準相手の守備力低下）<select data-debuff>${options(debuffs)}</select></label>
  <div class="power-total" role="status" data-total></div>
</section>`).join('')

const teams = [...root.querySelectorAll('[data-team]')]
function readMember(card) {
  const attack = card.querySelector('[data-attack]')
  return {
    attack: attack.value && attack.validity.valid ? attack.valueAsNumber : null,
    buffs: [...card.querySelectorAll('[data-buff]')].map(select => select.value),
    trait: card.querySelector('[data-trait]').value,
    late: card.querySelector('[data-round]').value === 'late',
    lowHp: card.querySelector('[data-low-hp]').checked
  }
}

function update() {
  const parties = teams.map(team => {
    const cards = [...team.querySelectorAll('[data-member]')]
    const members = cards.map(readMember)
    const result = calculateParty(members, team.querySelector('[data-debuff]').value)
    cards.forEach((card, index) => {
      const {attack, trait} = members[index]
      const member = result.results[index]
      card.querySelector('[data-rocket]').hidden = trait !== 'rocket'
      card.querySelector('[data-spirit]').hidden = trait !== 'spirit'
      const note = card.querySelector('[data-trait-note]')
      note.hidden = !traits[trait].target
      note.textContent = traits[trait].target ? '対象サイズ・系統などを判定できないため、仮想ダメージには適用しません。' : ''
      card.querySelector('[data-member-summary]').textContent = member ? ` · 攻撃力 ${fmt(attack)}` : ''
      const input = card.querySelector('[data-attack]')
      card.querySelector('[data-member-result]').textContent = member ?
        `補正後攻撃力 ${fmt(member.attack)} ／ 仮想ダメージ ${blank(member.damage)}` :
        !input.validity.valid ? `攻撃力は0〜${fmt(model.maxAttack)}の整数を入力してください。` : ''
    })
    return result
  })
  const indexes = relativeIndexes(parties)
  teams.forEach((team, index) => {
    const {defense, total, index: finalIndex} = parties[index]
    const note = defense === undefined ? '選択したデバフの補正量が未確認のため、指数は計算できません。' :
      total === null ? '仲間の攻撃力を入力すると指数が表示されます。' :
      `基準守備力 ${model.defense} → ${fmt(defense)} ／ 仮想ダメージ ${fmt(total)}`
    team.querySelector('[data-total]').innerHTML =
      `<p>最終指数 <strong>${blank(finalIndex)}</strong></p><p class="muted">${note}</p>
       <p class="muted">編成間の相対指数（高い方を100） ${blank(indexes[index])}</p>`
  })
}

root.addEventListener('input', update)

document.querySelector('#power-method').innerHTML = `
  <p>各仲間の補正後攻撃力を使い、max(0, (攻撃力 × ${model.attackScale} − 補正後守備力) ÷ ${model.divisor}) に適用条件を満たす特性倍率を掛けます。
  最終指数は、補助効果を反映した仮想ダメージの合計を基準HPで割り、100を掛けた値です。編成間の相対指数では、高い方を100として比べます。</p>
  <p>攻撃力の一時効果は最大2段階として計算します。攻撃力アップ系を2つ選んだ場合は大きい方だけ適用します。表示攻撃力に含まれている分は追加しないでください。
  ルカニとルカナンの倍率はDQM3準拠の暫定値です。</p>`
update()
