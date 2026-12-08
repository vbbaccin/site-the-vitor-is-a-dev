import { useEffect, useState } from 'react'

interface UseTypewriterProps {
  text: string
  speed?: number
  delay?: number
  enabled?: boolean
}

export function useTypewriter({
  text,
  speed = 30,
  delay = 0,
  enabled = true,
}: UseTypewriterProps) {
  const [displayText, setDisplayText] = useState(() => (enabled ? '' : text))
  const [isComplete, setIsComplete] = useState(() => !enabled)

  useEffect(() => {
    if (!enabled) {
      return
    }

    let timeoutId: ReturnType<typeof setTimeout> | undefined
    let charIndex = 0

    const typeChar = () => {
      if (charIndex < text.length) {
        setDisplayText(text.slice(0, charIndex + 1))
        charIndex += 1
        timeoutId = setTimeout(typeChar, speed)
      } else {
        setIsComplete(true)
      }
    }

    timeoutId = setTimeout(() => {
      setDisplayText('')
      setIsComplete(false)
      typeChar()
    }, delay)

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [delay, enabled, speed, text])

  const reset = () => {
    setDisplayText(enabled ? '' : text)
    setIsComplete(!enabled)
  }

  return { displayText, isComplete, reset }
}
