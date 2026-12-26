'use client'

import { useEffect, useState } from 'react'
import ReactConfetti from 'react-confetti'

export default function Confetti() {
  const [size, setSize] = useState(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (done) return
    const update = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight })
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [done])

  if (!size || done) return null

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setDone(true)}
    />
  )
}
