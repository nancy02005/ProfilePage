import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import useDebounce from './useDebounce.js'
import useLocalStorage from './useLocalStorage.js'

describe('useDebounce', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('only updates after the delay and restarts on each change', () => {
    const { result, rerender } = renderHook(({ v }) => useDebounce(v, 300), {
      initialProps: { v: 'a' }
    })
    expect(result.current).toBe('a')

    rerender({ v: 'ab' })
    act(() => vi.advanceTimersByTime(200))
    rerender({ v: 'abc' })
    act(() => vi.advanceTimersByTime(200))
    expect(result.current).toBe('a')

    act(() => vi.advanceTimersByTime(100))
    expect(result.current).toBe('abc')
  })
})

describe('useLocalStorage', () => {
  it('uses the initial value, persists updates and restores them', () => {
    const first = renderHook(() => useLocalStorage('k', 1))
    expect(first.result.current[0]).toBe(1)

    act(() => first.result.current[1](2))
    expect(JSON.parse(window.localStorage.getItem('k'))).toBe(2)

    first.unmount()
    const second = renderHook(() => useLocalStorage('k', 1))
    expect(second.result.current[0]).toBe(2)
  })

  it('falls back to the initial value when stored JSON is corrupt', () => {
    window.localStorage.setItem('bad', '{oops')
    const { result } = renderHook(() => useLocalStorage('bad', 'fallback'))
    expect(result.current[0]).toBe('fallback')
  })
})
