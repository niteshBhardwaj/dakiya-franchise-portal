import { createRouter, createRoute, createRootRoute, redirect, Outlet } from '@tanstack/react-router'
import { PageLayout } from '@/components/layout/PageLayout'
import { AuthGuard } from '@/components/layout/AuthGuard'
import LoginPage from '@/pages/LoginPage'
import DashboardPage from '@/pages/DashboardPage'
import ParcelListPage from '@/pages/parcels/ParcelListPage'
import ParcelDetailPage from '@/pages/parcels/ParcelDetailPage'
import BagListPage from '@/pages/bags/BagListPage'
import BagDetailPage from '@/pages/bags/BagDetailPage'
import CreateBagPage from '@/pages/bags/CreateBagPage'
import RiderListPage from '@/pages/riders/RiderListPage'
import RiderDetailPage from '@/pages/riders/RiderDetailPage'
import CreateRiderPage from '@/pages/riders/CreateRiderPage'
import DispatchPage from '@/pages/DispatchPage'
import WeightCheckPage from '@/pages/WeightCheckPage'
import CodDashboardPage from '@/pages/cod/CodDashboardPage'
import CodHandoverPage from '@/pages/cod/CodHandoverPage'
import WalletPage from '@/pages/WalletPage'
import SettlementPage from '@/pages/SettlementPage'
import SlaBreachesPage from '@/pages/SlaBreachesPage'
import HolidaysPage from '@/pages/HolidaysPage'
import SettingsPage from '@/pages/SettingsPage'
import CapacityPage from '@/pages/CapacityPage'

const rootRoute = createRootRoute({
  component: () => <Outlet />,
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => { throw redirect({ to: '/dashboard' }) },
})

function AuthLayoutComponent() {
  return (
    <AuthGuard>
      <PageLayout>
        <Outlet />
      </PageLayout>
    </AuthGuard>
  )
}

const authLayout = createRoute({
  getParentRoute: () => rootRoute,
  id: 'auth',
  component: AuthLayoutComponent,
})

const dashboardRoute = createRoute({ getParentRoute: () => authLayout, path: '/dashboard', component: DashboardPage })
const parcelsRoute = createRoute({ getParentRoute: () => authLayout, path: '/parcels', component: ParcelListPage })
const parcelDetailRoute = createRoute({ getParentRoute: () => authLayout, path: '/parcels/$orderId', component: ParcelDetailPage })
const bagsRoute = createRoute({ getParentRoute: () => authLayout, path: '/bags', component: BagListPage })
const bagDetailRoute = createRoute({ getParentRoute: () => authLayout, path: '/bags/$bagId', component: BagDetailPage })
const createBagRoute = createRoute({ getParentRoute: () => authLayout, path: '/bags/create', component: CreateBagPage })
const ridersRoute = createRoute({ getParentRoute: () => authLayout, path: '/riders', component: RiderListPage })
const riderDetailRoute = createRoute({ getParentRoute: () => authLayout, path: '/riders/$riderId', component: RiderDetailPage })
const createRiderRoute = createRoute({ getParentRoute: () => authLayout, path: '/riders/create', component: CreateRiderPage })
const dispatchRoute = createRoute({ getParentRoute: () => authLayout, path: '/dispatch', component: DispatchPage })
const weightCheckRoute = createRoute({ getParentRoute: () => authLayout, path: '/weight-check', component: WeightCheckPage })
const codRoute = createRoute({ getParentRoute: () => authLayout, path: '/cod', component: CodDashboardPage })
const codHandoverRoute = createRoute({ getParentRoute: () => authLayout, path: '/cod/handover', component: CodHandoverPage })
const walletRoute = createRoute({ getParentRoute: () => authLayout, path: '/wallet', component: WalletPage })
const settlementRoute = createRoute({ getParentRoute: () => authLayout, path: '/settlement', component: SettlementPage })
const slaRoute = createRoute({ getParentRoute: () => authLayout, path: '/sla', component: SlaBreachesPage })
const holidaysRoute = createRoute({ getParentRoute: () => authLayout, path: '/holidays', component: HolidaysPage })
const settingsRoute = createRoute({ getParentRoute: () => authLayout, path: '/settings', component: SettingsPage })
const capacityRoute = createRoute({ getParentRoute: () => authLayout, path: '/capacity', component: CapacityPage })

const routeTree = rootRoute.addChildren([
  loginRoute,
  indexRoute,
  authLayout.addChildren([
    dashboardRoute,
    parcelsRoute,
    parcelDetailRoute,
    bagsRoute,
    bagDetailRoute,
    createBagRoute,
    ridersRoute,
    riderDetailRoute,
    createRiderRoute,
    dispatchRoute,
    weightCheckRoute,
    codRoute,
    codHandoverRoute,
    walletRoute,
    settlementRoute,
    slaRoute,
    holidaysRoute,
    settingsRoute,
    capacityRoute,
  ]),
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
