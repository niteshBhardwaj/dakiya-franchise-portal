import { type LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: LucideIcon
  color?: 'green' | 'blue' | 'purple' | 'orange' | 'red' | 'yellow' | 'default'
  trend?: { value: number; label: string }
}

const colorMap = {
  green: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100',
  blue: 'bg-sky-50 text-sky-700 ring-1 ring-sky-100',
  purple: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100',
  orange: 'bg-amber-50 text-amber-700 ring-1 ring-amber-100',
  red: 'bg-rose-50 text-rose-700 ring-1 ring-rose-100',
  yellow: 'bg-yellow-50 text-yellow-700 ring-1 ring-yellow-100',
  default: 'bg-primary/10 text-primary ring-1 ring-primary/10',
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = 'default',
  trend,
}: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {title}
            </p>
            <p className="text-3xl font-semibold tracking-[-0.05em]">{value}</p>
            {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
            {trend && (
              <p
                className={cn(
                  'text-xs font-medium',
                  trend.value >= 0 ? 'text-emerald-600' : 'text-rose-600',
                )}
              >
                {trend.value >= 0 ? '+' : '-'}
                {Math.abs(trend.value)}% {trend.label}
              </p>
            )}
          </div>
          <div className={cn('rounded-[20px] p-3.5 shadow-sm', colorMap[color])}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
