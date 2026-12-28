import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

export function useSize(ref: RefObject<HTMLElement | null>) {
  const [size, setSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSize(entry.contentRect))
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [ref])

  return size
}
