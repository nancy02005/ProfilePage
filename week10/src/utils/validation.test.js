import { describe, expect, it } from 'vitest'
import { EMPTY_FORM, parseTags, validateTask } from './validation.js'

const today = '2026-06-15'
const valid = { ...EMPTY_FORM, title: 'Write report' }
const check = (overrides, ctx = {}) => validateTask({ ...valid, ...overrides }, { today, ...ctx })

describe('parseTags', () => {
  it('trims, lower-cases and de-duplicates', () => {
    expect(parseTags(' Design, API ,design,, ')).toEqual(['design', 'api'])
  })
})

describe('validateTask', () => {
  it('accepts a minimal valid task', () => {
    expect(check({})).toEqual({})
  })

  it('requires a title of 3-80 characters', () => {
    expect(check({ title: '   ' }).title).toMatch(/required/i)
    expect(check({ title: 'ab' }).title).toMatch(/at least 3/)
    expect(check({ title: 'x'.repeat(81) }).title).toMatch(/80/)
  })

  it('rejects a duplicate open title but ignores done tasks and the task being edited', () => {
    const tasks = [
      { id: '1', title: 'Write Report', status: 'todo' },
      { id: '2', title: 'Old thing', status: 'done' }
    ]
    expect(check({}, { tasks }).title).toMatch(/already exists/)
    expect(check({ title: 'old thing' }, { tasks })).toEqual({})
    expect(check({}, { tasks, original: tasks[0] })).toEqual({})
  })

  it('rejects past due dates, but allows an unchanged past date when editing', () => {
    expect(check({ dueDate: '2026-06-01' }).dueDate).toMatch(/past/)
    expect(check({ dueDate: today })).toEqual({})
    const original = { id: '1', title: 'Write report', dueDate: '2026-06-01' }
    expect(check({ dueDate: '2026-06-01' }, { original })).toEqual({})
  })

  it('requires a due date for open high-priority tasks only', () => {
    expect(check({ priority: 'high' }).dueDate).toMatch(/High priority/)
    expect(check({ priority: 'high', status: 'done' })).toEqual({})
    expect(check({ priority: 'high', dueDate: '2026-07-01' })).toEqual({})
  })

  it('validates the estimate range and step', () => {
    expect(check({ estimate: 'abc' }).estimate).toMatch(/number/)
    expect(check({ estimate: '0.25' }).estimate).toMatch(/between/)
    expect(check({ estimate: '101' }).estimate).toMatch(/between/)
    expect(check({ estimate: '1.3' }).estimate).toMatch(/0.5/)
    expect(check({ estimate: '2.5' })).toEqual({})
  })

  it('validates tags', () => {
    expect(check({ tags: 'a,b,c,d,e,f' }).tags).toMatch(/at most 5/)
    expect(check({ tags: 'x'.repeat(21) }).tags).toMatch(/longer than 20/)
    expect(check({ tags: 'bad tag!' }).tags).toMatch(/letters, numbers/)
    expect(check({ tags: 'ok, also-ok' })).toEqual({})
  })

  it('validates the reminder fields only when a reminder is requested', () => {
    expect(check({ reminderEmail: 'nonsense' })).toEqual({})

    const noDate = check({ remind: true, reminderEmail: 'a@b.co' })
    expect(noDate.remind).toMatch(/due date/)

    expect(check({ remind: true, dueDate: '2026-07-01' }).reminderEmail).toMatch(/Enter an email/)
    expect(check({ remind: true, dueDate: '2026-07-01', reminderEmail: 'nope' }).reminderEmail).toMatch(
      /valid email/
    )
    expect(check({ remind: true, dueDate: '2026-07-01', reminderEmail: 'me@example.com' })).toEqual({})
  })
})
