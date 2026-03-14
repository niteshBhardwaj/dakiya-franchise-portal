import { type ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen overflow-hidden bg-[#f5f6fa] dark:bg-[#0f172a]">
      <Sidebar />
      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(125,168,255,0.10),transparent_24%),radial-gradient(circle_at_88%_12%,rgba(255,213,180,0.12),transparent_18%),linear-gradient(180deg,#fbfbfd_0%,#f5f7fb_58%,#eff2f7_100%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(110,140,255,0.14),transparent_26%),radial-gradient(circle_at_86%_10%,rgba(124,211,255,0.10),transparent_18%),linear-gradient(180deg,#0b1220_0%,#0f172a_58%,#111827_100%)]" />
        <Header />
        <main className="relative flex-1 overflow-auto">
          <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 py-4 sm:px-6 sm:py-6 xl:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
