import { useMemo, useState } from 'react'
import { Link, useMatchRoute } from '@tanstack/react-router'
import {
  AlertTriangle,
  Banknote,
  BarChart3,
  Bike,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  Luggage,
  Package,
  PanelLeft,
  PanelLeftClose,
  Scale,
  Settings,
  Wallet,
} from 'lucide-react'
import DakiyaLogo from '@/components/common/DakiyaLogo'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  path: string
  icon: React.ComponentType<{ className?: string }>
  children?: { label: string; path: string }[]
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  {
    label: 'Parcels',
    path: '/parcels',
    icon: Package,
    children: [
      { label: 'All Parcels', path: '/parcels' },
      { label: 'At Hub', path: '/parcels?status=AT_HUB' },
      { label: 'Out for Delivery', path: '/parcels?status=OUT_FOR_DELIVERY' },
      { label: 'Failed / NDR', path: '/parcels?status=FAILED' },
    ],
  },
  {
    label: 'Transit Bags',
    path: '/bags',
    icon: Luggage,
    children: [
      { label: 'Active Bags', path: '/bags' },
      { label: 'Create Bag', path: '/bags/create' },
    ],
  },
  {
    label: 'Riders',
    path: '/riders',
    icon: Bike,
    children: [
      { label: 'All Riders', path: '/riders' },
      { label: 'Online Riders', path: '/riders?status=AVAILABLE' },
      { label: 'Add Rider', path: '/riders/create' },
    ],
  },
  { label: 'Dispatch', path: '/dispatch', icon: ClipboardList },
  { label: 'Weight Check', path: '/weight-check', icon: Scale },
  {
    label: 'COD',
    path: '/cod',
    icon: Banknote,
    children: [
      { label: 'Pending Handovers', path: '/cod' },
      { label: 'Handover History', path: '/cod/handover' },
    ],
  },
  {
    label: 'Wallet & Settlement',
    path: '/wallet',
    icon: Wallet,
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

  const isActive = (path: string) => {
    const cleanPath = path.split('?')[0]
    return !!matchRoute({ to: cleanPath, fuzzy: true })
  }

  const expandedState = useMemo(() => {
    const computed = { ...expanded }
    for (const item of navItems) {
      if (item.children?.some((child) => isActive(child.path))) {
        computed[item.label] = true
      }
    }
    return computed
  }, [expanded, matchRoute])

  const toggleExpand = (label: string) => {
    setExpanded((prev) => ({ ...prev, [label]: !prev[label] }))
  }

  return (
    <aside
      className={cn(
        'relative hidden h-screen flex-col border-r border-white/80 bg-white/58 shadow-[8px_0_32px_rgba(15,23,42,0.04)] backdrop-blur-2xl dark:border-white/8 dark:bg-slate-950/58 dark:shadow-[8px_0_32px_rgba(2,6,23,0.22)] lg:flex',
        collapsed ? 'w-[104px]' : 'w-[300px]',
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(123,166,255,0.10),transparent_22%),radial-gradient(circle_at_82%_14%,rgba(255,223,196,0.10),transparent_16%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(104,138,255,0.14),transparent_22%),radial-gradient(circle_at_82%_14%,rgba(124,211,255,0.10),transparent_16%)]" />

      <div className="relative flex h-full flex-col px-4 py-5">
        <div className="flex items-start justify-between gap-3 rounded-[28px] border border-white/85 bg-white/70 p-4 shadow-[0_10px_30px_rgba(15,23,42,0.04)] dark:border-white/8 dark:bg-white/6 dark:shadow-none">
          {!collapsed && (
            <div className="min-w-0">
              <DakiyaLogo className="h-7 w-[8.8rem] text-slate-900 dark:text-white" />
              <div className="mt-4 flex items-center gap-2">
                <Badge className="rounded-full border-slate-200 bg-white/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:border-white/10 dark:bg-white/8 dark:text-slate-300">
                  Franchise
                </Badge>
                <Badge className="rounded-full border-sky-100 bg-sky-50 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-sky-700 dark:border-sky-300/20 dark:bg-sky-400/10 dark:text-sky-200">
                  Ops
                </Badge>
              </div>
            </div>
          )}
          <div className="flex items-center gap-2">
            {!collapsed && <ThemeToggle compact className="hidden lg:inline-flex" />}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCollapsed(!collapsed)}
              className="h-10 w-10 rounded-full bg-slate-100/70 text-slate-600 hover:bg-slate-100 dark:bg-white/6 dark:text-slate-200 dark:hover:bg-white/10"
            >
              {collapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <div className="relative mt-5 rounded-[28px] border border-white/80 bg-white/68 px-4 py-4 shadow-[0_10px_30px_rgba(15,23,42,0.03)] dark:border-white/8 dark:bg-white/4 dark:shadow-none">
          {!collapsed ? (
            <>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
                Workspace focus
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Dispatch, bagging, COD, capacity, and rider orchestration in a calmer franchise shell.
              </p>
            </>
          ) : (
            <div className="flex justify-center">
              <Badge className="rounded-full border-slate-200 bg-white/80 px-2 py-1 text-[10px] text-slate-500 dark:border-white/10 dark:bg-white/8 dark:text-slate-300">
                Ops
              </Badge>
            </div>
          )}
        </div>

        <ScrollArea className="relative mt-5 flex-1">
          <nav className="space-y-1.5 pr-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.path)
              const hasChildren = !!item.children?.length
              const isExpanded = expandedState[item.label]

              return (
                <div key={item.label}>
                  <div
                    className={cn(
                      'group flex items-center gap-3 rounded-[22px] px-3 py-3 text-sm transition-all',
                      active
                        ? 'bg-sky-50 text-slate-900 shadow-[inset_0_0_0_1px_rgba(186,214,255,0.9)] dark:bg-white/10 dark:text-white dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]'
                        : 'text-slate-600 hover:bg-white/68 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/6 dark:hover:text-white',
                      collapsed && 'justify-center px-2',
                    )}
                    onClick={() => hasChildren ? toggleExpand(item.label) : undefined}
                  >
                    {hasChildren ? (
                      <>
                        <div
                          className={cn(
                            'flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-600',
                            active && 'bg-white text-sky-700 dark:bg-white/12 dark:text-sky-200',
                            !active && 'dark:bg-white/6 dark:text-slate-300',
                          )}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                        </div>
                        {!collapsed && (
                          <>
                            <span className="flex-1 font-medium">{item.label}</span>
                            {isExpanded ? (
                              <ChevronDown className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                            )}
                          </>
                        )}
                      </>
                    ) : (
                      <Link
                        to={item.path.split('?')[0]}
                        className={cn('flex w-full items-center gap-3', collapsed && 'justify-center')}
                      >
                        <div
                          className={cn(
                            'flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-600',
                            active && 'bg-white text-sky-700 dark:bg-white/12 dark:text-sky-200',
                            !active && 'dark:bg-white/6 dark:text-slate-300',
                          )}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                        </div>
                        {!collapsed && <span className="font-medium">{item.label}</span>}
                      </Link>
                    )}
                  </div>

                  {hasChildren && isExpanded && !collapsed && (
                    <div className="ml-4 mt-1 space-y-1 border-l border-slate-200/80 pl-5 dark:border-white/8">
                      {item.children!.map((child) => (
                        <Link
                          key={child.label}
                          to={child.path.split('?')[0]}
                          className={cn(
                            'block rounded-xl px-3 py-2 text-sm transition-colors',
                            isActive(child.path)
                              ? 'bg-white/72 font-medium text-slate-900 dark:bg-white/10 dark:text-white'
                              : 'text-slate-500 hover:bg-white/64 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/6 dark:hover:text-slate-200',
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
      </div>
    </aside>
  )
}
