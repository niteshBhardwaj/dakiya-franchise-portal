import { useState, useEffect } from 'react'
import { differenceInSeconds } from 'date-fns'
import { cn } from '@/lib/utils'

interface CountdownTimerProps {
  targetDate: string | Date
  className?: string
}

export function CountdownTimer({ targetDate, className }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate))

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate))
    }, 60000)
    return () => clearInterval(id)
  }, [targetDate])

  const isOverdue = timeLeft.totalSeconds < 0
  const absHours = Math.abs(timeLeft.hours)
  const absMinutes = Math.abs(timeLeft.minutes)

  return (
    <span className={cn('text-sm font-mono', isOverdue ? 'text-red-600 font-bold' : timeLeft.hours < 2 ? 'text-yellow-600' : 'text-green-600', className)}>
      {isOverdue ? `Overdue ${absHours}h ${absMinutes}m` : `${absHours}h ${absMinutes}m`}
    </span>
  )
}

function calculateTimeLeft(targetDate: string | Date) {
  const target = new Date(targetDate)
  const now = new Date()
  const totalSeconds = differenceInSeconds(target, now)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((Math.abs(totalSeconds) % 3600) / 60)
  return { totalSeconds, hours, minutes }
}
