'use client'

import { useState } from 'react'

// Every page fades in gently when you navigate (honours "reduce motion").
// The animation class is dropped once it has played: an animated transform
// (even the final identity one) would otherwise trap every "fixed" dialog
// and menu inside the page instead of the screen (found 2026-12-06).
export default function Template({ children }: { children: React.ReactNode }) {
  const [played, setPlayed] = useState(false)
  return (
    <div className={played ? undefined : 'animate-page-in'} onAnimationEnd={() => setPlayed(true)}>
      {children}
    </div>
  )
}
