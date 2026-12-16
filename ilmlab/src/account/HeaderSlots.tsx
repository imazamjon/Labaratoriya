// Header slots on center / admin hosts (rendered by ui/AppHeader). Imports ui files directly, not ui/index, to avoid a cycle.
import { Link } from 'react-router-dom'
import { ClipboardCheck, LayoutDashboard, LogOut } from 'lucide-react'
import { useT } from '../i18n'
import { buttonClass } from '../ui/Button'
import { cn, focusRing } from '../ui/cn'
import { useAccount } from './AccountContext'

/** Header right slot on center / admin hosts: center name, user, panel link, sign out. */
export function AccountMenu() {
  const t = useT()
  const { tenant, user, logout } = useAccount()
  if (!user || !tenant || (tenant.kind !== 'org' && tenant.kind !== 'admin')) return null
  const staff = user.role === 'org_admin' || user.role === 'manager' || user.role === 'teacher'
  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {staff && (
        <Link to="/panel" className={buttonClass('soft', 'sm', false, 'hidden sm:inline-flex')}>
          <LayoutDashboard aria-hidden="true" />
          {t('acc.panel')}
        </Link>
      )}
      {user.role === 'student' && tenant.kind === 'org' && tenant.org.features.tests && (
        <Link to="/testlar" className={buttonClass('soft', 'sm', false)}>
          <ClipboardCheck aria-hidden="true" />
          <span className="hidden sm:inline">{t('ex.myTests')}</span>
        </Link>
      )}
      <span className="hidden min-w-0 flex-col items-end leading-tight md:flex">
        <span className="max-w-40 truncate text-[13px] font-bold text-ink">{user.name}</span>
        <span className="text-[11px] font-medium text-ink-soft">{t(`acc.role.${user.role}`)}</span>
      </span>
      <button
        type="button"
        onClick={() => void logout()}
        title={t('acc.logout')}
        aria-label={t('acc.logout')}
        className={cn('inline-flex size-8 items-center justify-center rounded-[8px] text-ink-soft hover:bg-ink/[0.06] hover:text-danger', focusRing)}
      >
        <LogOut aria-hidden="true" className="size-4" />
      </button>
    </div>
  )
}

/** Center name chip next to the logo on a center's subdomain. */
export function CenterChip() {
  const { tenant } = useAccount()
  if (tenant?.kind !== 'org') return null
  return (
    <span className="hidden max-w-48 truncate rounded-full bg-brand-soft px-2.5 py-1 text-xs font-bold text-brand sm:inline-block">{tenant.org.name}</span>
  )
}

