import { useEffect, useState } from 'react'

// Returns `value` only after it has stopped changing for `delay` ms.
// The effect cleanup cancels the pending timer on every change/unmount.
export default function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
