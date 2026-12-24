import test from 'node:test'
import assert from 'node:assert/strict'
import { applyVisits, blocks, fill } from './profile.mjs'

const from = (login, title, number = 1) => ({ number, title, author: { login, is_bot: false } })
const start = { weather: 'clear', guests: ['old'] }

test('applies visits in order and ignores ordinary issues', () => {
  const { state, handled } = applyVisits(start, [
    from('cy', 'Weather: Snow', 3),
    from('al', 'weather: rain', 1),
    from('bo', 'guestbook: sign', 2),
    from('di', 'Bug in the README', 4),
  ])
  assert.deepEqual(state, { weather: 'snow', guests: ['bo', 'old'] })
  assert.deepEqual(handled.map(([n]) => n), [1, 2, 3])
})

test('signing twice keeps one entry, newest first, capped', () => {
  const guests = Array.from({ length: 24 }, (_, i) => `g${i}`)
  const { state } = applyVisits({ ...start, guests }, [from('g5', 'guestbook: sign'), from('new', 'guestbook: sign', 2)])
  assert.equal(state.guests.length, 24)
  assert.deepEqual(state.guests.slice(0, 3), ['new', 'g5', 'g0'])
})

test('hostile input never reaches the page or the reply', () => {
  const evil = '"><img src=x>$(id)`id`\t\n'
  const { state, handled } = applyVisits(start, [
    from('al', `weather: ${evil}`),
    from(evil, 'guestbook: sign', 2),
    { number: 3, title: 'guestbook: sign', author: { login: 'app/x', is_bot: true } },
  ])
  assert.deepEqual(state, start)
  assert.ok(handled.every(([, reply]) => !/[<>$`\t\n]/.test(reply)))
})

test('fills blocks once, repeatably, and fails when a marker is missing', () => {
  const parts = blocks(start, { total: 4405 })
  const empty = Object.keys(parts).map((n) => `<!-- ${n}:start --><!-- ${n}:end -->`).join('\n')
  const once = fill(empty, parts)
  assert.equal(fill(once, parts), once)
  assert.match(once, /4,405/)
  assert.throws(() => fill('', parts), /no "city" block/)
})
