// Keeps the profile current. Every run does the same three things:
//   1. applies visitors' open issues ("weather: rain", "guestbook: sign")
//   2. fetches the last year of contributions
//   3. redraws assets/ and the generated blocks in README.md
// Usage: node scripts/profile.mjs [--offline]
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const OWNER = 'iayusshh'
const REPO = `${OWNER}/${OWNER}`
const WEATHERS = ['clear', 'rain', 'snow', 'storm']
const THEMES = ['day', 'night']
const GUESTS_SHOWN = 24

const read = (path) => JSON.parse(readFileSync(path, 'utf8'))
const write = (path, value) => writeFileSync(path, JSON.stringify(value, null, 1) + '\n')
const gh = (...args) => JSON.parse(execFileSync('gh', args, { encoding: 'utf8' }))

// Titles and logins come from strangers: match them exactly, never pass them on.
export function applyVisits(state, issues) {
  let { weather, guests } = state
  const handled = []
  for (const { number, title, author } of [...issues].sort((a, b) => a.number - b.number)) {
    const [, kind, value] = /^(weather|guestbook): *(.*)$/i.exec(title.trim()) ?? []
    if (!kind) continue
    if (author.is_bot || !/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(author.login)) {
      handled.push([number, 'Only people can visit the city.'])
    } else if (kind.toLowerCase() === 'guestbook') {
      guests = [author.login, ...guests.filter((g) => g !== author.login)].slice(0, GUESTS_SHOWN)
      handled.push([number, `You're in the guestbook. Thanks for stopping by! See https://github.com/${OWNER}`])
    } else if (WEATHERS.includes(value.toLowerCase())) {
      weather = value.toLowerCase()
      handled.push([number, `Done: the city now has ${weather === 'clear' ? 'clear skies' : weather}. See https://github.com/${OWNER}`])
    } else {
      handled.push([number, `The city only knows these: ${WEATHERS.join(', ')}.`])
    }
  }
  return { state: { weather, guests }, handled }
}

function fetchContributions(previous) {
  const query = `{user(login:"${OWNER}"){contributionsCollection{contributionCalendar{
    totalContributions weeks{contributionDays{date contributionCount}}}}}}`
  const { totalContributions: total, weeks } = gh('api', 'graphql', '-f', `query=${query}`).data.user
    .contributionsCollection.contributionCalendar
  // Private work is counted only while the profile setting "Include private contributions"
  // is on. Losing half the total overnight means that broke, so keep the old city.
  if (total < previous.total / 2) throw new Error(`Total fell from ${previous.total} to ${total}`)
  return {
    total,
    weeks: weeks.map(({ contributionDays: d }) => ({
      start: d[0].date,
      days: d.map((day) => day.contributionCount),
    })),
  }
}

export const picture = (name, alt, attrs = '') =>
  `<picture><source media="(prefers-color-scheme: dark)" srcset="assets/${name}-night.svg">` +
  `<img src="assets/${name}-day.svg" alt="${alt}"${attrs && ' ' + attrs}></picture>`

const visit = (title) =>
  `https://github.com/${REPO}/issues/new?title=${encodeURIComponent(title)}` +
  `&body=${encodeURIComponent('Just press Create. The city updates itself in a minute or two.')}`

export function blocks({ weather, guests }, { total }) {
  const count = total.toLocaleString('en-US')
  return {
    city: `<a href="https://ayushh.runs-on.dev">${picture(
      `skyline-${weather}`,
      `Ayush Anand. Trading tools, web apps and automation. A pixel city drawn from ${count} GitHub contributions in the last year.`,
      'width="100%"',
    )}</a>`,
    caption: `${count} contributions in the last year. One building per week, one lit window per active day.`,
    weather: WEATHERS.map(
      (w) =>
        `<a href="${visit(`weather: ${w}`)}">${picture(`weather-${w}`, `Change the weather to ${w}`, 'height="44"')}</a>`,
    ).join(' '),
    guests: guests.length
      ? guests
          .map(
            (g) =>
              `<a href="https://github.com/${g}"><img src="https://github.com/${g}.png?size=80" width="40" height="40" alt="@${g}"></a>`,
          )
          .join('\n')
      : 'No one has signed yet. You could be first.',
    sign: `<a href="${visit('guestbook: sign')}">${picture('guestbook', 'Sign the guestbook', 'height="44"')}</a>`,
  }
}

export function fill(readme, parts) {
  for (const [name, html] of Object.entries(parts)) {
    const block = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`)
    if (!block.test(readme)) throw new Error(`README.md has no "${name}" block`)
    readme = readme.replace(block, (_, start, end) => `${start}\n${html}\n${end}`)
  }
  return readme
}

async function main() {
  const offline = process.argv.includes('--offline')
  let state = read('data/state.json')
  let contributions = read('data/contributions.json')

  if (!offline) {
    const issues = gh('issue', 'list', '-R', REPO, '--state', 'open', '--limit', '200', '--json', 'number,title,author')
    const result = applyVisits(state, issues)
    state = result.state
    // The workflow answers and closes these once the new city is pushed.
    if (process.env.HANDLED) writeFileSync(process.env.HANDLED, result.handled.map((h) => h.join('\t') + '\n').join(''))
    contributions = fetchContributions(contributions)
    write('data/state.json', state)
    write('data/contributions.json', contributions)
  }

  const art = await import('./art.mjs')
  mkdirSync('assets', { recursive: true })
  for (const theme of THEMES) {
    const save = (name, svg) => writeFileSync(`assets/${name}-${theme}.svg`, svg)
    for (const weather of WEATHERS) {
      save(`skyline-${weather}`, art.skyline({ contributions, theme, weather }))
      save(`weather-${weather}`, art.weatherButton({ weather, theme }))
    }
    for (const id of ['flowgamma', 'openinvestor']) save(id, art.project({ id, theme }))
    save('guestbook', art.guestbookButton({ theme }))
  }
  writeFileSync('README.md', fill(readFileSync('README.md', 'utf8'), blocks(state, contributions)))
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main()
