import React, { useEffect, useState } from 'react'

export default function Preloader() {
  const [visible, setVisible] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 1800)
    const hideTimer = setTimeout(() => setVisible(false), 2000)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-surface transition-opacity duration-200 motion-reduce:hidden ${fadeOut ? 'opacity-0' : 'opacity-100'
        }`}
    >
      <div className="text-center">
        <img src={`${import.meta.env.BASE_URL}img/cire-monogram.png`} width="64" height="64" alt="" className="mx-auto" />
        <div className="mt-4 text-sm font-medium text-white/50 tracking-wide">Cire Paul Cruz</div>
      </div>
    </div>
  )
}
