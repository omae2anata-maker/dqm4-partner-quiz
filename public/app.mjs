import { heroes, questions, sources, verification } from './quiz.mjs'
import { diagnose } from './score.mjs'

const app = document.querySelector('#app')
const intro = app.firstElementChild
const panel = document.createElement('section')
app.append(panel)

let heroId
let answers = []
let step = -1

function focusHeading() {
  const heading = panel.querySelector('h2')
  heading.tabIndex = -1
  heading.focus()
}

function render(moveFocus = true) {
  intro.hidden = step !== -1
  panel.className = 'panel'
  if (step === -1) {
    panel.innerHTML = `
      <h2>どちらの主人公で始める？</h2>
      <p class="muted">選ぶと、相棒を見つける7つの質問が始まります。</p>
      <div class="hero-options">${heroes.map(hero => `
        <button class="choice" data-hero="${hero.id}">
          <span class="mark" aria-hidden="true">${hero.mark}</span>
          <span>${hero.name}<small>${hero.note}</small></span>
          ${hero.id === heroId ? '<span class="selected">選択中</span>' : ''}
        </button>`).join('')}</div>`
  } else if (step < questions.length) {
    const question = questions[step]
    const remaining = questions.length - step - 1
    panel.innerHTML = `
      <div class="progress-label" id="progress-label"><span>${step + 1} / ${questions.length} 問</span><span>${remaining ? `この質問のあと ${remaining} 問` : '最後の質問'}</span></div>
      <progress aria-labelledby="progress-label" max="${questions.length}" value="${step + 1}"></progress>
      <h2>${question.title}</h2>
      <div class="choices" role="group" aria-label="回答の選択肢">
        ${question.options.map(([label], index) => `
          <button class="choice" data-answer="${index}" aria-pressed="${index === answers[step]}">
            <span>${label}</span><span class="selected">${index === answers[step] ? '選択中' : ''}</span>
          </button>`).join('')}
      </div>
      <div class="nav">
        <button class="secondary" data-action="back">戻る</button>
        <button class="primary" data-action="next" ${answers[step] === undefined ? 'disabled' : ''}>${remaining ? '次へ' : '結果を見る'}</button>
      </div>`
  } else {
    renderResult(diagnose(heroId, answers))
  }
  if (moveFocus) focusHeading()
}

function xPostUrl({style, tactic, groups}) {
  const text = ['DQM4 相棒診断', style[0],
    ...groups.map(({hero, first}) => `${hero.name}編の相棒　${first.name}`),
    `好きな戦法　${tactic[0]}`, '#DQM4'].join('\n')
  const url = new URL('https://x.com/intent/tweet')
  url.searchParams.set('text', text)
  // A loopback address is only useful on the device running the quiz.
  if (location.protocol === 'https:' && location.hostname !== 'localhost' &&
      !['127.0.0.1', '[::1]'].includes(location.hostname)) {
    url.searchParams.set('url', new URL('.', location.href).href)
  }
  return url.href
}

function renderResult(result) {
  const {style, tactic, groups} = result
  panel.innerHTML = `
    <header class="panel result-head">
      <p class="eyebrow">あなたの冒険スタイル</p>
      <h2>${style[0]}</h2>
      <p>${style[1]}</p>
    </header>
    <section class="panel">
      <h3>相性のよい最初の相棒</h3>
      ${groups.map(({hero, first, next, reasons}, index) => `
        <article class="result-group">
          <span class="muted">${hero.name}編${groups.length > 1 && index === 0 ? ' · いちばん相性のよい候補' : ''}</span>
          <h3>${first.name}</h3>
          <p>${reasons.length ? `「${reasons.join('」「')}」という答えから、${first.theme}が合いそうです。` : `${first.theme}を候補に挙げました。`}</p>
          <p class="muted">次点　${next.map(monster => monster.name).join('、')}</p>
          <details>
            <summary>体験版の初期スキルと回答例</summary>
            <p>${first.name}の初期スキル　${first.skill}</p>
            <p>わたぼうの質問に順番に答えるときの一例です。</p>
            <ul>${[first, ...next].map(monster => `<li>${monster.name}　${monster.route}</li>`).join('')}</ul>
          </details>
        </article>`).join('')}
      <p class="muted">${verification.editorial}</p>
    </section>
    <section class="panel">
      <h3>好きな戦法は「${tactic[0]}」</h3>
      <p>${tactic[1]}</p>
      <h3>序盤の遊び方</h3>
      <p>${style[2]}</p>
    </section>
    <section class="panel">
      <div class="actions">
        <button class="primary" data-action="save">結果を画像で保存</button>
        <details class="share-options">
          <summary class="secondary">結果を共有</summary>
          <div class="choices">
            <a class="secondary share-link" href="${xPostUrl(result)}" target="_blank" rel="noopener noreferrer">Xに投稿する</a>
            <button class="secondary" data-action="share">画像を共有</button>
            <p class="muted">Xにカードを添えるときは、保存した画像を投稿画面で追加してください。</p>
          </div>
        </details>
        <button class="secondary" data-action="copy">結果テキストをコピー</button>
        <button class="secondary" data-action="invite">診断ページを友だちに送る</button>
        <button class="secondary" data-action="back">回答を見直す</button>
        <button class="secondary" data-action="reset">もう一度診断</button>
      </div>
      <p class="status" role="status" aria-live="polite"></p>
      <textarea class="copy-area" aria-label="手動コピー用テキスト" readonly hidden></textarea>
    </section>
    <details class="panel">
      <summary>ゲーム情報の出典と確認状況</summary>
      <p>${verification.checked} 照合。 ${verification.demo} ${verification.retail}</p>
      <ul>${sources.map(([title, url]) => `<li><a href="${url}">${title}</a></li>`).join('')}</ul>
    </details>
    <div class="panel">
      <a class="secondary video-link" href="https://youtu.be/QxAlvtcSpN4" target="_blank" rel="noopener noreferrer">診断ツールの紹介動画を見る</a>
    </div>`
  panel.className = 'result'
}

function cardBlob({style, tactic, groups}) {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 900
  const ctx = canvas.getContext('2d')
  if (!ctx) return Promise.reject(new Error('Canvas unavailable'))
  ctx.fillStyle = '#102b27'
  ctx.fillRect(0, 0, 1200, 900)
  ctx.strokeStyle = '#ac8a4e'
  ctx.lineWidth = 2
  ctx.strokeRect(36, 36, 1128, 828)
  function line(message, y, size, color = '#fff') {
    ctx.font = `bold ${size}px -apple-system, "Hiragino Sans", "Yu Gothic", sans-serif`
    ctx.fillStyle = color
    ctx.fillText(message, 90, y, 1020)
  }
  line('DQM4  相棒と冒険スタイル診断', 128, 34, '#f2c477')
  line(style[0], 242, 66)
  for (const [index, group] of groups.entries()) {
    const y = 345 + index * 150
    line(`${group.hero.name}編の相棒`, y, 32, '#f2c477')
    line(group.first.name, y + 68, 53)
  }
  line(`好きな戦法　${tactic[0]}`, 685, 40)
  line('非公式ファンツール', 808, 27, '#d9e5dd')
  return new Promise((resolve, reject) => canvas.toBlob(blob => {
    if (blob) resolve(blob)
    else reject(new Error('PNG unavailable'))
  }, 'image/png'))
}

function status(message) {
  const node = panel.querySelector('.status')
  if (node) node.textContent = message
}

async function copyText(value) {
  const area = panel.querySelector('.copy-area')
  try {
    await navigator.clipboard.writeText(value)
    status('コピーしました。')
  } catch {
    if (!area?.isConnected) return
    area.hidden = false
    area.value = value
    area.focus()
    area.select()
    status('下の欄からコピーできます。')
  }
}

async function exportResult(action, button) {
  const result = diagnose(heroId, answers)
  const {style, tactic, groups} = result
  const page = new URL('.', location.href).href
  const message = [style[0], ...groups.map(group => `${group.hero.name}編　${group.first.name}`),
    `好きな戦法　${tactic[0]}`, style[2], page].join('\n')
  button.disabled = true
  try {
    if (action === 'copy') await copyText(message)
    else if (action === 'invite') {
      if (navigator.share) await navigator.share({title:document.title, url:page})
      else await copyText(page)
    } else {
      const blob = await cardBlob(result)
      const file = new File([blob], 'dqm4-partner.png', {type:'image/png'})
      if (action === 'share' && navigator.share && navigator.canShare?.({files:[file]})) {
        await navigator.share({title:document.title, files:[file]})
      } else {
        const url = URL.createObjectURL(blob)
        const link = Object.assign(document.createElement('a'), {href:url, download:file.name})
        document.body.append(link)
        link.click()
        link.remove()
        setTimeout(() => URL.revokeObjectURL(url), 30000)
        status(action === 'share' ? '共有用の画像をダウンロードしました。' : '画像をダウンロードしました。')
      }
    }
  } catch (error) {
    if (error.name !== 'AbortError') {
      status(action === 'invite' ? '共有できませんでした。ページURLをコピーできます。' :
        '画像の保存・共有ができませんでした。「結果テキストをコピー」をお試しください。')
      if (action === 'invite') await copyText(page)
    }
  } finally {
    button.disabled = false
  }
}

panel.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button) return
  const {hero, answer, action} = button.dataset
  if (hero) {
    heroId = hero
    step = 0
  } else if (answer !== undefined) {
    answers[step] = Number(answer)
    for (const option of panel.querySelectorAll('[data-answer]')) {
      const selected = option === button
      option.setAttribute('aria-pressed', String(selected))
      option.querySelector('.selected').textContent = selected ? '選択中' : ''
    }
    panel.querySelector('[data-action="next"]').disabled = false
    return
  } else if (action === 'next') {
    if (answers[step] === undefined) return
    step++
  } else if (action === 'back') {
    step--
  } else if (action === 'reset') {
    answers = []
    heroId = undefined
    step = -1
  } else {
    void exportResult(action, button)
    return
  }
  render()
})

render(false)
