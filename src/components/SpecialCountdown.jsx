
import { useEffect, useState } from 'react'

function getRemaining(endTime) {
  const difference = endTime - Date.now()

  if (difference <= 0) return 'Ended'

  const hours = Math.floor(difference / 3600000)
  const minutes = Math.floor((difference % 3600000) / 60000)
  const seconds = Math.floor((difference % 60000) / 1000)

  return `${hours}h ${minutes}m ${seconds}s left`
}

export default function SpecialCountdown({ endsAt }) {
  const endTime = endsAt?.toMillis ? endsAt.toMillis() : null

  const [remaining, setRemaining] = useState('')

  useEffect(() => {
    if (!endTime) {
      setRemaining('')
      return
    }

    const updateCountdown = () => {
      setRemaining(getRemaining(endTime))
    }

    updateCountdown()

    const timer = window.setInterval(updateCountdown, 1000)

    return () => window.clearInterval(timer)
  }, [endTime])

  if (!endTime) return null

  return (
    <div className="special-countdown">
      <span className="special-label">DAILY SPECIAL</span>
      <span className="special-time">{remaining}</span>
    </div>
  )
}
