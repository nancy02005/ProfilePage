import { todayISO } from './dates.js'

export const LIMITS = {
  titleMin: 3,
  titleMax: 80,
  descriptionMax: 300,
  estimateMin: 0.5,
  estimateMax: 100,
  maxTags: 5,
  tagMax: 20
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const TAG_PATTERN = /^[a-z0-9][a-z0-9-]*$/

export const EMPTY_FORM = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: '',
  estimate: '',
  tags: '',
  remind: false,
  reminderEmail: ''
}

// "Design, API ,design" -> ['design', 'api']  (lower-cased, trimmed, de-duplicated)
export function parseTags(input) {
  const seen = new Set()
  return input
    .split(',')
    .map((tag) => tag.trim().toLowerCase())
    .filter((tag) => {
      if (!tag || seen.has(tag)) return false
      seen.add(tag)
      return true
    })
}

/**
 * Validates the whole form and returns an object of { field: message }.
 * An empty object means the form is valid.
 *
 * context:
 *  - tasks:    existing tasks (for the duplicate-title rule)
 *  - original: the task being edited, if any
 *  - today:    injectable for tests
 */
export function validateTask(values, { tasks = [], original = null, today = todayISO() } = {}) {
  const errors = {}
  const title = values.title.trim()

  // Title: required, length range, unique among other open tasks
  if (!title) {
    errors.title = 'Title is required.'
  } else if (title.length < LIMITS.titleMin) {
    errors.title = `Title must be at least ${LIMITS.titleMin} characters.`
  } else if (title.length > LIMITS.titleMax) {
    errors.title = `Title must be ${LIMITS.titleMax} characters or fewer.`
  } else if (
    tasks.some(
      (t) =>
        t.id !== original?.id &&
        t.status !== 'done' &&
        t.title.trim().toLowerCase() === title.toLowerCase()
    )
  ) {
    errors.title = 'An open task with this title already exists.'
  }

  if (values.description.length > LIMITS.descriptionMax) {
    errors.description = `Description must be ${LIMITS.descriptionMax} characters or fewer.`
  }

  // Due date: not in the past (unless an edit leaves an old date untouched)
  const dateUnchanged = original && original.dueDate === values.dueDate
  if (values.dueDate && values.dueDate < today && !dateUnchanged && values.status !== 'done') {
    errors.dueDate = 'Due date cannot be in the past.'
  }

  // Cross-field: high priority open tasks need a deadline
  if (values.priority === 'high' && values.status !== 'done' && !values.dueDate) {
    errors.dueDate = 'High priority tasks need a due date.'
  }

  // Estimate: optional number within a range, half-hour steps
  if (values.estimate !== '') {
    const n = Number(values.estimate)
    if (Number.isNaN(n)) {
      errors.estimate = 'Estimate must be a number.'
    } else if (n < LIMITS.estimateMin || n > LIMITS.estimateMax) {
      errors.estimate = `Estimate must be between ${LIMITS.estimateMin} and ${LIMITS.estimateMax} hours.`
    } else if (!Number.isInteger(n * 2)) {
      errors.estimate = 'Estimate must be in steps of 0.5 hours.'
    }
  }

  // Tags: max count, max length, allowed characters
  const tags = parseTags(values.tags)
  if (tags.length > LIMITS.maxTags) {
    errors.tags = `Use at most ${LIMITS.maxTags} tags.`
  } else {
    const tooLong = tags.find((t) => t.length > LIMITS.tagMax)
    const invalid = tags.find((t) => !TAG_PATTERN.test(t))
    if (tooLong) {
      errors.tags = `Tag "${tooLong}" is longer than ${LIMITS.tagMax} characters.`
    } else if (invalid) {
      errors.tags = `Tag "${invalid}" may only contain letters, numbers and hyphens.`
    }
  }

  // Conditional fields: a reminder needs a due date and a valid email
  if (values.remind) {
    if (!values.dueDate) {
      errors.remind = 'Set a due date to enable a reminder.'
    }
    if (!values.reminderEmail.trim()) {
      errors.reminderEmail = 'Enter an email address for the reminder.'
    } else if (!EMAIL_PATTERN.test(values.reminderEmail.trim())) {
      errors.reminderEmail = 'Enter a valid email address.'
    }
  }

  return errors
}

export function toFormValues(task) {
  return {
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate,
    estimate: task.estimate === null ? '' : String(task.estimate),
    tags: task.tags.join(', '),
    remind: task.remind,
    reminderEmail: task.reminderEmail
  }
}

export function toTaskFields(values) {
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    status: values.status,
    priority: values.priority,
    dueDate: values.dueDate,
    estimate: values.estimate === '' ? null : Number(values.estimate),
    tags: parseTags(values.tags),
    remind: values.remind,
    reminderEmail: values.remind ? values.reminderEmail.trim() : ''
  }
}
