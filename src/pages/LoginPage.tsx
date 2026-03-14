import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import {
  Building2,
  KeyRound,
  ScanLine,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import DakiyaLogo from '@/components/common/DakiyaLogo'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'

type AuthView = 'login' | 'forgot' | 'verify' | 'reset'
type LoadingAction = AuthView | null

const EMAIL_REGEX = /^[\w.%+-]+@[\w.-]+\.[a-z]{2,}$/i
const PHONE_REGEX = /^\d{10,15}$/
const OTP_REGEX = /^\d{6}$/
const STRONG_PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,50}$/

const operationsRail = [
  {
    icon: ScanLine,
    title: 'Parcel intake and scans',
    description: 'Track incoming parcels, scan events, and shipment movement from the franchise workspace.',
  },
  {
    icon: Truck,
    title: 'Dispatch and bag control',
    description: 'Manage dispatch flow, transit bags, and rider handoff from one operations surface.',
  },
  {
    icon: Building2,
    title: 'Rider and COD operations',
    description: 'Review rider activity, COD handovers, and daily franchise-level operational tasks.',
  },
]

const franchiseModules = [
  {
    label: 'Parcels',
    description: 'Inbound scans, parcel status, and shipment detail visibility.',
  },
  {
    label: 'Dispatch',
    description: 'Bag creation, routing flow, and rider assignment actions.',
  },
  {
    label: 'COD',
    description: 'Cash handover tracking, settlement checks, and reconciliation.',
  },
]

function isValidContactIdentifier(value: string) {
  return EMAIL_REGEX.test(value) || PHONE_REGEX.test(value)
}

function getPasswordValidationMessage(password: string) {
  if (!password) {
    return 'Please enter a password'
  }
  if (!STRONG_PASSWORD_REGEX.test(password)) {
    return 'Password must be 8-50 chars with uppercase, lowercase, number and special character'
  }
  return null
}

function getPanelCopy(view: AuthView) {
  switch (view) {
    case 'forgot':
      return {
        eyebrow: 'Password recovery',
        title: 'Request a secure OTP',
        description: 'Use the manager email or phone number linked to the franchise account.',
      }
    case 'verify':
      return {
        eyebrow: 'OTP verification',
        title: 'Confirm the recovery code',
        description: 'We move to password reset only after the OTP session has been verified.',
      }
    case 'reset':
      return {
        eyebrow: 'New password',
        title: 'Reset manager access',
        description: 'Create a strong password and return to sign in with the updated credentials.',
      }
    default:
      return {
        eyebrow: 'Franchise access',
        title: 'Sign in to the franchise console',
        description: 'Use the manager email or phone number linked to your franchise account.',
      }
  }
}

export default function LoginPage() {
  const [view, setView] = useState<AuthView>('login')
  const [loginIdentifier, setLoginIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [recoveryIdentifier, setRecoveryIdentifier] = useState('')
  const [otpSessionToken, setOtpSessionToken] = useState('')
  const [maskedIdentifier, setMaskedIdentifier] = useState('')
  const [otpCode, setOtpCode] = useState('')
  const [verifiedResetToken, setVerifiedResetToken] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loadingAction, setLoadingAction] = useState<LoadingAction>(null)
  const { login, forgotPassword, verifyOtp, resetPassword } = useAuth()
  const navigate = useNavigate()

  const panelCopy = getPanelCopy(view)
  const recoveryStep =
    view === 'forgot'
      ? 'Step 1 of 3: Request OTP'
      : view === 'verify'
        ? 'Step 2 of 3: Verify OTP'
        : view === 'reset'
          ? 'Step 3 of 3: Reset password'
          : null

  const goToLogin = () => {
    setView('login')
    setOtpCode('')
    setOtpSessionToken('')
    setVerifiedResetToken('')
    setNewPassword('')
    setConfirmPassword('')
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const identifier = loginIdentifier.trim()

    if (!isValidContactIdentifier(identifier)) {
      toast.error('Enter a valid email or phone number')
      return
    }
    if (!password) {
      toast.error('Please enter your password')
      return
    }

    setLoadingAction('login')
    try {
      await login(identifier, password)
      toast.success('Welcome back')
      navigate({ to: '/dashboard' })
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Invalid email or password')
    } finally {
      setLoadingAction(null)
    }
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    const identifier = recoveryIdentifier.trim()

    if (!isValidContactIdentifier(identifier)) {
      toast.error('Enter a valid email or phone number')
      return
    }

    setLoadingAction('forgot')
    try {
      const result = await forgotPassword(identifier)
      toast.success('If an account exists, an OTP has been sent')

      if (!result.token) {
        return
      }

      setOtpSessionToken(result.token)
      setMaskedIdentifier(result.contactIdentifier || identifier)
      setOtpCode('')
      setVerifiedResetToken('')
      setView('verify')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to process request')
    } finally {
      setLoadingAction(null)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!otpSessionToken) {
      toast.error('Please request a new OTP')
      setView('forgot')
      return
    }
    if (!OTP_REGEX.test(otpCode.trim())) {
      toast.error('Please enter a valid 6-digit OTP')
      return
    }

    setLoadingAction('verify')
    try {
      const token = await verifyOtp(otpSessionToken, otpCode.trim())
      setVerifiedResetToken(token)
      setOtpCode('')
      setView('reset')
      toast.success('OTP verified')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to verify OTP')
    } finally {
      setLoadingAction(null)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!verifiedResetToken) {
      toast.error('Please verify the OTP first')
      setView('verify')
      return
    }

    const passwordMessage = getPasswordValidationMessage(newPassword)
    if (passwordMessage) {
      toast.error(passwordMessage)
      return
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords don't match")
      return
    }

    setLoadingAction('reset')
    try {
      const message = await resetPassword(verifiedResetToken, newPassword)
      toast.success(message)
      setPassword('')
      setLoginIdentifier(recoveryIdentifier.trim())
      goToLogin()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to reset password')
    } finally {
      setLoadingAction(null)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f5f6fa] text-slate-950 dark:bg-[#08111f] dark:text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(126,164,255,0.12),transparent_28%),radial-gradient(circle_at_86%_12%,rgba(255,222,196,0.12),transparent_18%),linear-gradient(180deg,#fbfbfd_0%,#f4f6fb_100%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(96,123,255,0.18),transparent_28%),radial-gradient(circle_at_86%_12%,rgba(92,208,255,0.12),transparent_18%),linear-gradient(180deg,#08111f_0%,#111a2c_100%)]" />
      <div className="absolute left-[-8%] top-[8%] h-72 w-72 rounded-full bg-sky-200/40 blur-3xl dark:bg-blue-500/12" />
      <div className="absolute right-[-8%] top-[26%] h-80 w-80 rounded-full bg-orange-100/50 blur-3xl dark:bg-cyan-400/10" />
      <div className="absolute bottom-[-14%] left-[32%] h-72 w-72 rounded-full bg-blue-100/50 blur-3xl dark:bg-indigo-500/12" />

      <div className="relative z-10 grid min-h-screen lg:grid-cols-[1.08fr_0.92fr]">
        <section className="hidden flex-col justify-between px-8 py-8 lg:flex xl:px-14">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="rounded-[28px] border border-white/80 bg-white/72 px-5 py-4 shadow-[0_14px_36px_rgba(15,23,42,0.05)] backdrop-blur-2xl dark:border-white/8 dark:bg-white/6 dark:shadow-none">
                <DakiyaLogo className="h-8 w-[9.5rem] text-slate-900 dark:text-white" />
              </div>
              <Badge className="rounded-full border-slate-200 bg-white/82 px-3 py-1 text-[11px] font-medium tracking-[0.16em] text-slate-500 dark:border-white/10 dark:bg-white/8 dark:text-slate-300">
                Franchise
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-full border border-sky-100 bg-sky-50/90 px-4 py-2 text-xs font-medium text-sky-700 shadow-sm dark:border-sky-300/12 dark:bg-sky-400/10 dark:text-sky-200 dark:shadow-none">
                Manager account linked to franchise
              </div>
              <ThemeToggle />
            </div>
          </div>

          <div className="max-w-2xl space-y-8">
            <div className="space-y-5">
              <Badge className="rounded-full border-white/80 bg-white/78 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-slate-500 dark:border-white/10 dark:bg-white/8 dark:text-slate-300">
                Franchise manager access
              </Badge>
              <div className="space-y-4">
                <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] text-slate-950 dark:text-white xl:text-6xl">
                  Manage parcel, dispatch, rider, and COD operations for your franchise.
                </h1>
                <p className="max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 xl:text-lg">
                  Sign in with the manager email or phone registered for this franchise. Password recovery stays tied to the same account contact.
                </p>
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[32px] border border-white/85 bg-white/72 p-6 shadow-[0_18px_40px_rgba(15,23,42,0.05)] backdrop-blur-2xl dark:border-white/8 dark:bg-white/6 dark:shadow-none">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Overview</p>
                    <h2 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">
                      Operations in this franchise workspace.
                    </h2>
                  </div>
                  <div className="rounded-[20px] bg-sky-50 p-3 text-sky-700 dark:bg-sky-400/10 dark:text-sky-200">
                    <Building2 className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {operationsRail.map((item) => (
                    <div key={item.title} className="flex gap-4 rounded-[24px] border border-slate-100 bg-slate-50/70 px-4 py-4 dark:border-white/8 dark:bg-white/5">
                      <div className="mt-0.5 rounded-[18px] bg-white p-3 text-slate-700 shadow-sm dark:bg-white/8 dark:text-slate-200 dark:shadow-none">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-white/85 bg-white/72 p-5 shadow-[0_18px_40px_rgba(15,23,42,0.05)] backdrop-blur-2xl dark:border-white/8 dark:bg-white/6 dark:shadow-none">
                <div className="flex items-center gap-3 rounded-[24px] border border-slate-100 bg-slate-50/80 px-4 py-3 dark:border-white/8 dark:bg-white/5">
                  <div className="rounded-[18px] bg-white p-2.5 text-slate-700 shadow-sm dark:bg-white/8 dark:text-slate-200 dark:shadow-none">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">What opens after sign in</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Access stays limited to the assigned franchise account.</p>
                  </div>
                </div>

                <div className="mt-6 grid gap-3">
                  {franchiseModules.map((item) => (
                    <div key={item.label} className="rounded-[22px] border border-slate-100 bg-slate-50/80 px-4 py-4 dark:border-white/8 dark:bg-white/5">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.label}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[28px] border border-white/85 bg-white/72 px-6 py-4 shadow-[0_14px_34px_rgba(15,23,42,0.04)] dark:border-white/8 dark:bg-white/6 dark:shadow-none">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">Access note</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Only the manager email or phone registered to this franchise can be used for sign in and OTP recovery.
              </p>
            </div>
            <KeyRound className="h-6 w-6 text-slate-500 dark:text-slate-300" />
          </div>
        </section>

        <section className="flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8 xl:px-14">
          <div className="w-full max-w-xl">
            <div className="mb-6 flex items-center justify-between rounded-[28px] border border-white/85 bg-white/78 px-4 py-3 shadow-[0_14px_34px_rgba(15,23,42,0.04)] backdrop-blur-2xl dark:border-white/8 dark:bg-white/6 dark:shadow-none lg:hidden">
              <div className="flex items-center gap-3">
                <DakiyaLogo className="h-7 w-[8.75rem] text-slate-900 dark:text-white" />
                <Badge className="rounded-full border-slate-200 bg-white/82 px-3 py-1 text-[10px] tracking-[0.16em] text-slate-500 dark:border-white/10 dark:bg-white/8 dark:text-slate-300">
                  Franchise
                </Badge>
              </div>
              <ThemeToggle compact />
            </div>

            <Card className="overflow-hidden rounded-[34px] border-white/80 bg-white/78 py-0 shadow-[0_24px_60px_rgba(15,23,42,0.06)] backdrop-blur-2xl dark:border-white/8 dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.82),rgba(12,19,31,0.92))] dark:shadow-[0_28px_70px_rgba(2,6,23,0.34)]">
              <div className="border-b border-slate-100 bg-[radial-gradient(circle_at_top,rgba(150,184,255,0.14),transparent_60%)] px-6 pb-6 pt-6 dark:border-white/8 dark:bg-[radial-gradient(circle_at_top,rgba(105,136,255,0.18),transparent_56%)] sm:px-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-3">
                    <Badge className="rounded-full border-slate-200 bg-white/86 px-3 py-1 text-[11px] tracking-[0.16em] text-slate-500 dark:border-white/10 dark:bg-white/8 dark:text-slate-300">
                      {panelCopy.eyebrow}
                    </Badge>
                    <CardHeader className="space-y-0 px-0 pb-0 pt-0">
                      <CardTitle className="text-3xl font-semibold text-slate-950 dark:text-white">
                        {panelCopy.title}
                      </CardTitle>
                      <CardDescription className="mt-3 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {panelCopy.description}
                      </CardDescription>
                    </CardHeader>
                  </div>
                  <div className="hidden rounded-[24px] border border-white/80 bg-white/76 p-4 shadow-[0_10px_28px_rgba(15,23,42,0.04)] dark:border-white/8 dark:bg-white/6 dark:shadow-none sm:block">
                    <div className="rounded-[18px] bg-slate-50 p-3 text-slate-700 dark:bg-white/8 dark:text-slate-200">
                      <KeyRound className="h-6 w-6" />
                    </div>
                  </div>
                </div>

                {recoveryStep && (
                  <div className="mt-6 inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-white/8 dark:bg-white/5 dark:text-slate-300">
                    {recoveryStep}
                  </div>
                )}
              </div>

              <CardContent className="space-y-6 px-6 py-6 sm:px-8 sm:py-8">
                {view === 'login' && (
                  <form onSubmit={handleLogin} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="loginIdentifier" className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        Email or Phone
                      </Label>
                      <Input
                        id="loginIdentifier"
                        type="text"
                        placeholder="manager@company.com or 9999999999"
                        value={loginIdentifier}
                        onChange={(e) => setLoginIdentifier(e.target.value)}
                        autoFocus
                        autoComplete="username"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        Password
                      </Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="h-12 w-full rounded-2xl text-base font-semibold"
                      disabled={loadingAction !== null}
                    >
                      {loadingAction === 'login' ? 'Signing in...' : 'Sign In'}
                    </Button>
                    <Button
                      type="button"
                      variant="link"
                      className="h-auto w-full justify-center px-0 text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                      onClick={() => setView('forgot')}
                    >
                      Forgot password?
                    </Button>
                  </form>
                )}

                {view === 'forgot' && (
                  <form onSubmit={handleForgotPassword} className="space-y-5">
                    <div className="rounded-[24px] border border-slate-100 bg-slate-50/80 px-4 py-3 text-sm leading-6 text-slate-600 dark:border-white/8 dark:bg-white/5 dark:text-slate-300">
                      Enter the manager email or phone number. If the account exists, we start an OTP session without exposing account existence.
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="recoveryIdentifier" className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        Email or Phone
                      </Label>
                      <Input
                        id="recoveryIdentifier"
                        type="text"
                        placeholder="manager@company.com or 9999999999"
                        value={recoveryIdentifier}
                        onChange={(e) => setRecoveryIdentifier(e.target.value)}
                        autoFocus
                      />
                    </div>
                    <Button
                      type="submit"
                      className="h-12 w-full rounded-2xl text-base font-semibold"
                      disabled={loadingAction !== null}
                    >
                      {loadingAction === 'forgot' ? 'Sending OTP...' : 'Send OTP'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="h-11 w-full rounded-2xl"
                      onClick={goToLogin}
                    >
                      Back to login
                    </Button>
                  </form>
                )}

                {view === 'verify' && (
                  <form onSubmit={handleVerifyOtp} className="space-y-5">
                    <div className="rounded-[24px] border border-slate-100 bg-slate-50/80 px-4 py-4 text-sm leading-6 text-slate-600 dark:border-white/8 dark:bg-white/5 dark:text-slate-300">
                      Enter the 6-digit OTP sent to <span className="font-semibold text-slate-900 dark:text-white">{maskedIdentifier}</span>.
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="otpCode" className="text-sm font-medium text-slate-700 dark:text-slate-200">
                        OTP
                      </Label>
                      <Input
                        id="otpCode"
                        type="text"
                        inputMode="numeric"
                        placeholder="123456"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        autoFocus
                        className="text-center text-lg font-semibold tracking-[0.32em]"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="h-12 w-full rounded-2xl text-base font-semibold"
                      disabled={loadingAction !== null}
                    >
                      {loadingAction === 'verify' ? 'Verifying...' : 'Verify OTP'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="h-11 w-full rounded-2xl"
                      onClick={() => setView('forgot')}
                    >
                      Back
                    </Button>
                  </form>
                )}

                {view === 'reset' && (
                  <form onSubmit={handleResetPassword} className="space-y-5">
                    <div className="grid gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="newPassword" className="text-sm font-medium text-slate-700 dark:text-slate-200">
                          New Password
                        </Label>
                        <Input
                          id="newPassword"
                          type="password"
                          placeholder="8-50 chars, include upper/lower/number/special"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          autoFocus
                          autoComplete="new-password"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-700 dark:text-slate-200">
                          Confirm Password
                        </Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          placeholder="Re-enter new password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          autoComplete="new-password"
                        />
                      </div>
                    </div>
                    <div className="rounded-[24px] border border-slate-100 bg-slate-50/80 px-4 py-3 text-xs leading-6 text-slate-500 dark:border-white/8 dark:bg-white/5 dark:text-slate-400">
                      Passwords must include uppercase, lowercase, a number, and a special character.
                    </div>
                    <Button
                      type="submit"
                      className="h-12 w-full rounded-2xl text-base font-semibold"
                      disabled={loadingAction !== null}
                    >
                      {loadingAction === 'reset' ? 'Updating...' : 'Update Password'}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="h-11 w-full rounded-2xl"
                      onClick={() => setView('verify')}
                    >
                      Back
                    </Button>
                  </form>
                )}

                <div className="rounded-[24px] border border-slate-100 bg-slate-50/80 px-4 py-4 dark:border-white/8 dark:bg-white/5">
                  <div className="flex items-start gap-3">
                    <div className="rounded-[18px] bg-white p-2.5 text-slate-700 shadow-sm dark:bg-white/8 dark:text-slate-200 dark:shadow-none">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">Franchise access note</p>
                      <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                        Use the manager email or phone registered to this franchise. If that contact is no longer available, reset access through your administrator or support team.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}
