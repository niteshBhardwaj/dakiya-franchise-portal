import { useState } from 'react'
import { Link, useMatchRoute } from '@tanstack/react-router'
import {
  LayoutDashboard, Package, Luggage, Bike, ClipboardList, Scale,
  Banknote, Wallet, AlertTriangle, CalendarDays, Settings, ChevronDown,
  ChevronRight, PanelLeftClose, PanelLeft, BarChart3,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'

interface NavItem {
  label: string
  path: string
  icon: React.ComponentType<{ className?: string }>
  children?: { label: string; path: string }[]
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  {
    label: 'Parcels', path: '/parcels', icon: Package,
    children: [
      { label: 'All Parcels', path: '/parcels' },
      { label: 'At Hub', path: '/parcels?status=AT_HUB' },
      { label: 'Out for Delivery', path: '/parcels?status=OUT_FOR_DELIVERY' },
      { label: 'Failed / NDR', path: '/parcels?status=FAILED' },
    ],
  },
  {
    label: 'Transit Bags', path: '/bags', icon: Luggage,
    children: [
      { label: 'Active Bags', path: '/bags' },
      { label: 'Create Bag', path: '/bags/create' },
    ],
  },
  {
    label: 'Riders', path: '/riders', icon: Bike,
    children: [
      { label: 'All Riders', path: '/riders' },
      { label: 'Online Riders', path: '/riders?status=AVAILABLE' },
      { label: 'Add Rider', path: '/riders/create' },
    ],
  },
  { label: 'Dispatch', path: '/dispatch', icon: ClipboardList },
  { label: 'Weight Check', path: '/weight-check', icon: Scale },
  {
    label: 'COD', path: '/cod', icon: Banknote,
    children: [
      { label: 'Pending Handovers', path: '/cod' },
      { label: 'Handover History', path: '/cod/handover' },
    ],
  },
  {
    label: 'Wallet & Settlement', path: '/wallet', icon: Wallet,
    children: [
      { label: 'Wallet Balance', path: '/wallet' },
      { label: 'Transactions', path: '/wallet?tab=transactions' },
      { label: 'Payout History', path: '/settlement' },
    ],
  },
  { label: 'SLA Breaches', path: '/sla', icon: AlertTriangle },
  { label: 'Capacity', path: '/capacity', icon: BarChart3 },
  { label: 'Holidays', path: '/holidays', icon: CalendarDays },
  { label: 'Settings', path: '/settings', icon: Settings },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const matchRoute = useMatchRoute()

  const toggleExpand = (label: string) => {
    setExpanded((prev) => ({ ...prev, [label]: !prev[label] }))
  }

  const isActive = (path: string) => {
    const cleanPath = path.split('?')[0]
    return !!matchRoute({ to: cleanPath, fuzzy: true })
  }

  return (
    <aside className={cn(
      'flex flex-col border-r bg-sidebar-background transition-all duration-300',
      collapsed ? 'w-16' : 'w-64'
    )}>
      <div className="flex h-14 items-center justify-between border-b px-3">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Package className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">Dakiya</span>
          </div>
        )}
        <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)} className="h-8 w-8">
          {collapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </Button>
      </div>

      <ScrollArea className="flex-1 py-2">
        <nav className="space-y-1 px-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.path)
            const isExpanded = expanded[item.label]
            const hasChildren = item.children && item.children.length > 0

            return (
              <div key={item.label}>
                <div
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors cursor-pointer',
                    active ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium' : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                  )}
                  onClick={() => hasChildren ? toggleExpand(item.label) : undefined}
                >
                  {hasChildren ? (
                    <>
                      <Icon className="h-4 w-4 shrink-0" />
                      {!collapsed && (
                        <>
                          <span className="flex-1">{item.label}</span>
                          {isExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                        </>
                      )}
                    </>
                  ) : (
                    <Link to={item.path.split('?')[0]} className="flex items-center gap-3 w-full">
                      <Icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.label}</span>}
                    </Link>
                  )}
                </div>

                {hasChildren && isExpanded && !collapsed && (
                  <div className="ml-6 mt-1 space-y-1">
                    {item.children!.map((child) => (
                      <Link
                        key={child.label}
                        to={child.path.split('?')[0]}
                        className={cn(
                          'block rounded-md px-3 py-1.5 text-sm transition-colors',
                          isActive(child.path)
                            ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                            : 'text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50'
                        )}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
      </ScrollArea>
    </aside>
  )
}
