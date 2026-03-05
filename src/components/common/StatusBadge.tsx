import { cn } from '@/lib/utils'
import { SHIPMENT_STATUS_COLORS, RIDER_STATUS_COLORS, BAG_STATUS_COLORS, TRANSACTION_TYPE_COLORS } from '@/lib/constants'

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

export function StatusBadge({ status, type = 'shipment', className }: StatusBadgeProps) {
  const colors = colorMaps[type]?.[status] || 'bg-gray-100 text-gray-700'
  const label = status.replace(/_/g, ' ')

  return (
    <span className={cn('inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold', colors, className)}>
      {label}
    </span>
  )
}
