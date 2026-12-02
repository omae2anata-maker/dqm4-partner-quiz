import { heroes, questions, styles, tactics, monsters } from './quiz.mjs'

function ranked(items, score) {
  return items.map((item, order) => ({item, order, points: score(item)}))
    .sort((a, b) => b.points - a.points || a.order - b.order)
}

export function diagnose(heroId, answers) {
  if (!heroes.some(hero => hero.id === heroId) || answers.length !== questions.length) return null
  const choices = questions.map((question, index) => question.options[answers[index]])
  if (choices.some(choice => !choice)) return null

  const points = {}
  for (const [, weights] of choices) {
    for (const [key, value] of Object.entries(weights)) points[key] = (points[key] ?? 0) + value
  }
  const style = styles[ranked(Object.keys(styles), key => points[key] ?? 0)[0].item]
  const tactic = tactics[ranked(Object.keys(tactics), key => points[key] ?? 0)[0].item]
  const contribution = (monster, weights) => 2 * (weights[monster.id] ?? 0) +
    monster.tags.reduce((sum, tag) => sum + (weights[tag] ?? 0), 0)
  const groups = heroes.slice(0, 2).filter(hero => heroId === 'both' || hero.id === heroId)
    .map(hero => {
      const [first, ...rest] = ranked(monsters.filter(monster => monster.hero === hero.id),
        monster => contribution(monster, points))
      const reasons = ranked(choices, ([, weights]) => contribution(first.item, weights))
        .filter(choice => choice.points > 0).slice(0, 2).map(choice => choice.item[0])
      return {hero, first: first.item, next: rest.slice(0, heroId === 'both' ? 1 : 2).map(entry => entry.item),
        reasons, points: first.points}
    })
  return {style, tactic, groups: ranked(groups, group => group.points).map(entry => entry.item)}
}
