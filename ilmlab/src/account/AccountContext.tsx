// Who is here: tenant (which host) + signed-in user. Loaded once on start.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { api, loadTenant, type AccountUser, type Tenant } from './api'
import { clearLocalStudentData, pullProgress, setSyncEnabled } from './sync'

interface AccountValue {
  /** null while loading */
  tenant: Tenant | null
  user: AccountUser | null
  login(login: string, password: string): Promise<AccountUser>
  logout(): Promise<void>
}

const AccountContext = createContext<AccountValue>({
  tenant: { kind: 'offline' },
  user: null,
  login: () => Promise.reject(new Error('no provider')),
  logout: () => Promise.resolve(),
})

export const useAccount = () => useContext(AccountContext)

/** Paint the center's colour over the brand colour (buttons, links, rings). */
function applyBrand(color: string | undefined) {
  const root = document.documentElement
  if (color && /^#[0-9a-f]{6}$/i.test(color) && color.toLowerCase() !== '#1d4e89') root.style.setProperty('--color-brand', color)
  else root.style.removeProperty('--color-brand')
}

async function startStudent(u: AccountUser | null) {
  const student = u?.role === 'student'
  setSyncEnabled(student)
  if (student) await pullProgress().catch(() => undefined)
}

export function AccountProvider({ children }: { children: ReactNode }) {
  const [tenant, setTenant] = useState<Tenant | null>(null)
  const [user, setUser] = useState<AccountUser | null>(null)

  useEffect(() => {
    let alive = true
    void (async () => {
      const t = await loadTenant()
      let u: AccountUser | null = null
      if (t.kind === 'org' || t.kind === 'admin') {
        u = await api<{ user: AccountUser | null }>('/auth/me').then(r => r.user).catch(() => null)
        await startStudent(u)
      }
      if (!alive) return
      if (t.kind === 'org') applyBrand(t.org.color)
      setTenant(t)
      setUser(u)
    })()
    return () => { alive = false }
  }, [])

  const login = useCallback(async (loginName: string, password: string) => {
    const { user: u } = await api<{ user: AccountUser }>('/auth/login', { body: { login: loginName, password } })
    clearLocalStudentData()
    await startStudent(u)
    setUser(u)
    return u
  }, [])

  const logout = useCallback(async () => {
    await api('/auth/logout', { body: {} }).catch(() => undefined)
    setSyncEnabled(false)
    clearLocalStudentData()
    setUser(null)
  }, [])

  const value = useMemo(() => ({ tenant, user, login, logout }), [tenant, user, login, logout])
  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
}
