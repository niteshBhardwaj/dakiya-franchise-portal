import { format, formatDistanceToNow, differenceInHours, differenceInMinutes } from 'date-fns'

export function paiseToRupees(paise: number): string {
  return `₹${(paise / 100).toFixed(2)}`
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(date: string | Date): string {
  return format(new Date(date), 'dd MMM yyyy')
}

export function formatDateTime(date: string | Date): string {
  return format(new Date(date), 'dd MMM yyyy, hh:mm a')
}

export function formatTimeAgo(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true })
}

export function formatCountdown(targetDate: string | Date): string {
  const target = new Date(targetDate)
  const now = new Date()
  const hours = differenceInHours(target, now)
  const minutes = differenceInMinutes(target, now) % 60

  if (hours < 0 || (hours === 0 && minutes < 0)) {
    return `Overdue by ${Math.abs(hours)}h ${Math.abs(minutes)}m`
  }
  return `${hours}h ${minutes}m`
}

export function formatWeight(grams: number): string {
  if (grams >= 1000) {
    return `${(grams / 1000).toFixed(2)} kg`
  }
  return `${grams} g`
}

export function formatPhone(phone: string): string {
  if (phone.length === 10) {
    return `${phone.slice(0, 5)} ${phone.slice(5)}`
  }
  return phone
}
