import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface PageHeroProps {
  eyebrow?: string
  title: string
  description: string
  actions?: ReactNode
  meta?: Array<{ label: string; value: string }>
  className?: string
}

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  meta,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden rounded-[34px] border border-white/75 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(247,249,253,0.94))] px-6 py-7 text-slate-950 shadow-[0_24px_60px_rgba(15,23,42,0.05)] backdrop-blur-2xl dark:border-white/8 dark:bg-[linear-gradient(180deg,rgba(17,24,39,0.88),rgba(15,23,42,0.95))] dark:text-white dark:shadow-[0_28px_70px_rgba(2,6,23,0.32)] sm:px-8',
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(120,165,255,0.12),transparent_28%),radial-gradient(circle_at_88%_10%,rgba(255,216,185,0.12),transparent_18%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(104,138,255,0.16),transparent_28%),radial-gradient(circle_at_88%_10%,rgba(124,211,255,0.10),transparent_18%)]" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-4">
          {eyebrow && (
            <Badge className="rounded-full border-slate-200 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600 dark:border-white/10 dark:bg-white/8 dark:text-slate-300">
              {eyebrow}
            </Badge>
          )}
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-[-0.05em] text-slate-950 dark:text-white sm:text-4xl">
              {title}
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
              {description}
            </p>
          </div>
          {meta && meta.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-1">
              {meta.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[22px] border border-white/80 bg-white/74 px-4 py-3 shadow-[0_8px_30px_rgba(15,23,42,0.04)] dark:border-white/8 dark:bg-white/6 dark:shadow-none"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{item.value}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {actions && <div className="relative flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  )
}
