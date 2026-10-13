import { addDaysISO } from './dates.js'

export function createSeedTasks(now = new Date()) {
  const base = now.getTime()
  const make = (n, fields) => ({
    id: `seed-${n}`,
    createdAt: base - n * 1000,
    description: '',
    estimate: null,
    tags: [],
    remind: false,
    reminderEmail: '',
    ...fields
  })

  return [
    make(1, {
      title: 'Draft project proposal',
      description: 'Outline goals, scope and timeline for the Q4 initiative.',
      status: 'in-progress',
      priority: 'high',
      dueDate: addDaysISO(2, now),
      estimate: 4,
      tags: ['planning', 'docs']
    }),
    make(2, {
      title: 'Review pull requests',
      status: 'todo',
      priority: 'medium',
      dueDate: addDaysISO(1, now),
      estimate: 1.5,
      tags: ['code-review']
    }),
    make(3, {
      title: 'Fix login redirect bug',
      description: 'Users land on a blank page after signing in from the pricing page.',
      status: 'todo',
      priority: 'high',
      dueDate: addDaysISO(-2, now),
      estimate: 3,
      tags: ['bug', 'auth']
    }),
    make(4, {
      title: 'Update onboarding docs',
      status: 'done',
      priority: 'low',
      dueDate: addDaysISO(-5, now),
      tags: ['docs']
    }),
    make(5, {
      title: 'Plan team offsite',
      description: 'Collect availability and shortlist venues.',
      status: 'todo',
      priority: 'low',
      dueDate: '',
      tags: ['planning']
    })
  ]
}
