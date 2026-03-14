import { cn } from '@/lib/utils'
import {
  SHIPMENT_STATUS_COLORS,
  RIDER_STATUS_COLORS,
  BAG_STATUS_COLORS,
  TRANSACTION_TYPE_COLORS,
} from '@/lib/constants'

type BadgeType = 'shipment' | 'rider' | 'bag' | 'transaction'

const colorMaps: Record<BadgeType, Record<string, string>> = {
  shipment: SHIPMENT_STATUS_COLORS,
  rider: RIDER_STATUS_COLORS,
  bag: BAG_STATUS_COLORS,
  transaction: TRANSACTION_TYPE_COLORS,
}

interface StatusBadgeProps {
  status: string
  type?: BadgeType
  className?: string
}

export function StatusBadge({
  status,
  type = 'shipment',
  className,
}: StatusBadgeProps) {
  const colors = colorMaps[type]?.[status] || 'bg-slate-100 text-slate-700'
  const label = status.replace(/_/g, ' ')

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-white/60 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] shadow-sm dark:border-white/8',
        colors,
        className,
      )}
    >
      {label}
    </span>
  )
}
