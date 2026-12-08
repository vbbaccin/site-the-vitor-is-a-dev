import { useEffect, useState } from 'react'
import { useMousePosition } from '../hooks/useMousePosition'

export function CustomCursor() {
  const { x, y } = useMousePosition()
  const [isHovering, setIsHovering] = useState(false)
  const [isTouchDevice] = useState(
    () => navigator.maxTouchPoints > 0 || window.ontouchstart !== undefined
  )

  useEffect(() => {
    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement

      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('cursor-hover')
      ) {
        setIsHovering(true)
      }
    }

    const handleMouseOut = () => {
      setIsHovering(false)
    }

    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)

    return () => {
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
    }
  }, [])

  if (isTouchDevice) return null

  return (
    <>
      <div
        className="fixed pointer-events-none z-50 transition-all duration-75 ease-out"
        style={{
          left: `${x}px`,
          top: `${y}px`,
          transform: `translate(-50%, -50%) ${isHovering ? 'scale(1.5)' : 'scale(1)'}`,
        }}
      >
        <div
          className={`pointer-events-none h-2 w-2 rounded-full transition-all duration-200 ${
            isHovering
              ? 'bg-neon-green shadow-lg shadow-neon-green/50'
              : 'bg-neon-green/70 shadow-md shadow-neon-green/30'
          }`}
        />
      </div>

      {isHovering && (
        <div
          className="fixed pointer-events-none z-50 transition-all duration-200"
          style={{
            left: `${x}px`,
            top: `${y}px`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="h-6 w-6 animate-pulse rounded-full border border-neon-green/40" />
        </div>
      )}

      <style>{`
        @media (hover: hover) {
          html {
            cursor: none;
          }

          a,
          button {
            cursor: none;
          }
        }
      `}</style>
    </>
  )
}
