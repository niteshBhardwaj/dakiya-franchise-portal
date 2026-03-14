import { Bell, DatabaseZap, LogOut, User } from 'lucide-react'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/hooks/useAuth'
import { useApiMode } from '@/hooks/useApiMode'
import { useFranchiseContext } from '@/hooks/useFranchiseContext'

export function Header() {
  const { user, logout } = useAuth()
  const { mode, toggleMode } = useApiMode()
  const { franchise } = useFranchiseContext()

  return (
    <header className="relative z-20 px-4 pt-4 sm:px-6 xl:px-8">
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 rounded-[30px] border border-white/75 bg-white/72 px-4 py-3 shadow-[0_18px_36px_rgba(15,23,42,0.05)] backdrop-blur-2xl dark:border-white/8 dark:bg-white/6 dark:shadow-[0_22px_40px_rgba(2,6,23,0.22)] sm:px-6">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
            Franchise workspace
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <h2 className="truncate text-lg font-semibold text-slate-900 dark:text-white">
              {franchise?.name || 'Franchise Portal'}
            </h2>
            {franchise?.code && (
              <Badge
                variant="outline"
                className="rounded-full border-slate-200 bg-white/85 px-3 py-1 text-[11px] tracking-[0.16em] text-slate-500 dark:border-white/10 dark:bg-white/8 dark:text-slate-300"
              >
                {franchise.code}
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />
            <Badge
              className={`rounded-full px-3 py-1 text-[11px] tracking-[0.16em] ${
                mode === 'demo'
                  ? 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-300/20 dark:bg-amber-400/10 dark:text-amber-200'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-300/20 dark:bg-emerald-400/10 dark:text-emerald-200'
              }`}
            >
              {mode}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleMode}
              className="h-9 rounded-full border-white/80 bg-white/82 px-4 text-slate-700 dark:border-white/10 dark:bg-white/6 dark:text-slate-200"
            >
              <DatabaseZap className="mr-2 h-4 w-4" />
              {mode === 'demo' ? 'Use Real API' : 'Use Demo Data'}
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="relative h-10 w-10 rounded-full bg-slate-100/72 text-slate-600 hover:bg-slate-100 dark:bg-white/6 dark:text-slate-200 dark:hover:bg-white/10"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-sky-400 ring-2 ring-white dark:ring-slate-900" />
          </Button>

          <div className="lg:hidden">
            <ThemeToggle compact />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="h-11 rounded-full border border-white/80 bg-white/78 px-2 text-left hover:bg-white dark:border-white/10 dark:bg-white/6 dark:hover:bg-white/10"
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-[linear-gradient(135deg,#6ea8ff,#9cbdfc)] text-xs font-semibold text-white">
                    {user?.name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden px-2 sm:block">
                  <p className="max-w-[12rem] truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {user?.name}
                  </p>
                  <p className="max-w-[12rem] truncate text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-[24px] border-white/80 bg-white/92 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/92">
              <DropdownMenuLabel>
                <p className="text-sm font-semibold">{user?.name}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={toggleMode}>
                <DatabaseZap className="mr-2 h-4 w-4" />
                {mode === 'demo' ? 'Switch to Real API' : 'Switch to Demo Data'}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-rose-600 focus:text-rose-700">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
