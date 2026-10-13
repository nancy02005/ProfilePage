import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { PRIORITIES, STATUSES } from '../utils/constants.js'
import { todayISO } from '../utils/dates.js'
import {
  EMPTY_FORM,
  LIMITS,
  toFormValues,
  toTaskFields,
  validateTask
} from '../utils/validation.js'

function Field({ id, label, error, hint, children }) {
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ')
  return (
    <div className={`field${error ? ' field--invalid' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children({ id, 'aria-invalid': error ? 'true' : 'false', 'aria-describedby': describedBy || undefined })}
      {hint && (
        <p id={`${id}-hint`} className="field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default function TaskForm({ tasks, editingTask, onSubmit, onCancel }) {
  const [values, setValues] = useState(EMPTY_FORM)
  const [touched, setTouched] = useState({})
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const formRef = useRef(null)
  const titleRef = useRef(null)

  // Sync the form when a different task is picked for editing (or editing stops).
  // Keyed on the id, not the object, so an unrelated update to the same task
  // (e.g. a status change in the list) does not wipe what the user is typing.
  const editingId = editingTask?.id ?? null
  useEffect(() => {
    setValues(editingTask ? toFormValues(editingTask) : EMPTY_FORM)
    setTouched({})
    setSubmitAttempted(false)
    if (editingTask) titleRef.current?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingId])

  // Validation is derived data: recompute only when its inputs change.
  const errors = useMemo(
    () => validateTask(values, { tasks, original: editingTask, today: todayISO() }),
    [values, tasks, editingTask]
  )
  const errorCount = Object.keys(errors).length

  // Controlled inputs: one stable handler for every field.
  const handleChange = useCallback((event) => {
    const { name, type, value, checked } = event.target
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }, [])

  const handleBlur = useCallback((event) => {
    const { name } = event.target
    setTouched((prev) => (prev[name] ? prev : { ...prev, [name]: true }))
  }, [])

  // Show an error once its field (or a field it depends on) was touched,
  // or after the first submit attempt.
  const errorFor = (field, ...dependsOn) =>
    submitAttempted || touched[field] || dependsOn.some((d) => touched[d]) ? errors[field] : undefined

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitAttempted(true)

    const firstInvalid = Object.keys(errors)[0]
    if (firstInvalid) {
      formRef.current.elements[firstInvalid]?.focus()
      return
    }

    onSubmit(toTaskFields(values))
    if (!editingTask) {
      setValues(EMPTY_FORM)
      setTouched({})
      setSubmitAttempted(false)
      titleRef.current?.focus()
    }
  }

  const isEditing = Boolean(editingTask)
  const descriptionLeft = LIMITS.descriptionMax - values.description.length

  return (
    <form ref={formRef} className="card form" onSubmit={handleSubmit} noValidate aria-label="Task form">
      <h2>{isEditing ? 'Edit task' : 'New task'}</h2>

      <Field id="title" label="Title *" error={errorFor('title')}>
        {(props) => (
          <input
            {...props}
            ref={titleRef}
            name="title"
            type="text"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="What needs to be done?"
            autoComplete="off"
          />
        )}
      </Field>

      <Field
        id="description"
        label="Description"
        error={errorFor('description')}
        hint={`${descriptionLeft} characters left`}
      >
        {(props) => (
          <textarea
            {...props}
            name="description"
            rows={3}
            value={values.description}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        )}
      </Field>

      <div className="field-row">
        <Field id="status" label="Status">
          {(props) => (
            <select {...props} name="status" value={values.status} onChange={handleChange}>
              {STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field id="priority" label="Priority">
          {(props) => (
            <select
              {...props}
              name="priority"
              value={values.priority}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {PRIORITIES.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>

      <div className="field-row">
        <Field id="dueDate" label="Due date" error={errorFor('dueDate', 'priority', 'status')}>
          {(props) => (
            <input
              {...props}
              name="dueDate"
              type="date"
              value={values.dueDate}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}
        </Field>

        <Field id="estimate" label="Estimate (hours)" error={errorFor('estimate')}>
          {(props) => (
            <input
              {...props}
              name="estimate"
              type="text"
              inputMode="decimal"
              value={values.estimate}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. 2.5"
            />
          )}
        </Field>
      </div>

      <Field
        id="tags"
        label="Tags"
        error={errorFor('tags')}
        hint={`Comma separated, up to ${LIMITS.maxTags}`}
      >
        {(props) => (
          <input
            {...props}
            name="tags"
            type="text"
            value={values.tags}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="design, api, bug"
          />
        )}
      </Field>

      <div className={`field field--check${errorFor('remind', 'dueDate') ? ' field--invalid' : ''}`}>
        <label htmlFor="remind">
          <input
            id="remind"
            name="remind"
            type="checkbox"
            checked={values.remind}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          Email me a reminder
        </label>
        {errorFor('remind', 'dueDate') && (
          <p className="field__error" role="alert">
            {errors.remind}
          </p>
        )}
      </div>

      {values.remind && (
        <Field id="reminderEmail" label="Reminder email *" error={errorFor('reminderEmail')}>
          {(props) => (
            <input
              {...props}
              name="reminderEmail"
              type="email"
              value={values.reminderEmail}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="you@example.com"
            />
          )}
        </Field>
      )}

      {submitAttempted && errorCount > 0 && (
        <p className="form__summary" role="alert">
          Please fix {errorCount} {errorCount === 1 ? 'issue' : 'issues'} before saving.
        </p>
      )}

      <div className="form__actions">
        <button type="submit" className="btn btn--primary">
          {isEditing ? 'Save changes' : 'Add task'}
        </button>
        {isEditing && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
