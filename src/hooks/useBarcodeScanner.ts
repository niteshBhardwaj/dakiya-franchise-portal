import { useEffect, useCallback, useRef } from 'react'

interface UseBarcodeScennerOptions {
  onScan: (barcode: string) => void
  enabled?: boolean
  minLength?: number
}

export function useBarcodeScanner({ onScan, enabled = true, minLength = 4 }: UseBarcodeScennerOptions) {
  const bufferRef = useRef('')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const reset = useCallback(() => {
    bufferRef.current = ''
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      if (timerRef.current) clearTimeout(timerRef.current)

      if (e.key === 'Enter' && bufferRef.current.length >= minLength) {
        onScan(bufferRef.current)
        bufferRef.current = ''
        return
      }

      if (e.key.length === 1) {
        bufferRef.current += e.key
      }

      timerRef.current = setTimeout(() => {
        bufferRef.current = ''
      }, 100)
    }

    window.addEventListener('keydown', handler)
    return () => {
      window.removeEventListener('keydown', handler)
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [enabled, minLength, onScan])

  return { reset }
}
