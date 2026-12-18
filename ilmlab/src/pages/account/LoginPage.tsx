// Sign-in on a center's subdomain (director / teacher / student) or on the admin host (super admin).
import { useState, type FormEvent } from 'react'
import { LogIn } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAccount } from '../../account/AccountContext'
import { useT } from '../../i18n'
import { Button, Logo } from '../../ui'
import { CenteredScreen, ErrorNote, Field, useErrorText } from './shared'

export default function LoginPage() {
  const t = useT()
  const { tenant, login } = useAccount()
  const errorText = useErrorText()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const lead = tenant?.kind === 'org' ? t('acc.login.org', { org: tenant.org.name }) : t('acc.login.admin')

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const u = await login(name.trim(), password)
      // Director and teachers start on their panel; students start in the lab.
      const to = u.role === 'org_admin' || u.role === 'manager' || u.role === 'teacher' ? '/panel' : '/'
      navigate(to, { replace: true })
      // The routes for the signed-in role mount on the next render; set the hash too so the panel route is the one they see.
      if (to !== '/') setTimeout(() => { if (window.location.hash !== `#${to}`) window.location.replace(`#${to}`) }, 0)
    } catch (err) {
      setError(errorText(err))
      setBusy(false)
    }
  }

  return (
    <CenteredScreen>
      <div className="flex flex-col items-center text-center">
        <Logo size={40} />
        <h1 className="mb-0 mt-5 text-2xl font-extrabold text-ink">{t('acc.login.title')}</h1>
        <p className="mb-0 mt-1 text-sm font-semibold text-brand">{lead}</p>
      </div>
      <form className="mt-6 flex flex-col gap-4" onSubmit={e => void submit(e)}>
        <Field label={t('acc.login.login')} autoComplete="username" autoCapitalize="none" spellCheck={false} required value={name} onChange={e => setName(e.target.value)} autoFocus />
        <Field label={t('acc.login.password')} type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} />
        <ErrorNote>{error}</ErrorNote>
        <Button type="submit" size="lg" fullWidth loading={busy} icon={<LogIn aria-hidden="true" />}>{t('acc.login.submit')}</Button>
      </form>
      {tenant?.kind === 'org' && <p className="mb-0 mt-4 text-center text-xs leading-relaxed text-ink-soft">{t('acc.login.help')}</p>}
    </CenteredScreen>
  )
}
