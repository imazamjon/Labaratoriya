// Routing (owner: coder). HashRouter so the single-file build works from file://.
import { HashRouter, Navigate, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import { LangProvider } from './i18n'
import { PageViews } from './stats/analytics'
import { TrackedRoutes as Routes } from './stats/sentry'
import Dashboard from './pages/Dashboard'
import SubjectPage from './pages/SubjectPage'
import LessonPage from './pages/LessonPage'
import EquipmentTry from './pages/EquipmentTry'
import Equipment from './pages/Equipment'
import SimulationPage from './pages/SimulationPage'
import PhysicsSubjectPage from './pages/PhysicsSubjectPage'
import PhysicsLabPage from './pages/PhysicsLabPage'
import BioSubjectPage from './pages/BioSubjectPage'
import BioLabPage from './pages/BioLabPage'
import PeriodicTablePage from './pages/PeriodicTablePage'
import { isSubjectEnabled } from './content/chemistry'
import { AccountProvider, useAccount } from './account/AccountContext'
import { LoadingScreen, StatusScreen } from './pages/account/shared'
import { useT } from './i18n'

const LoginPage = lazy(() => import('./pages/account/LoginPage'))
const AdminPage = lazy(() => import('./pages/account/AdminPage'))
const PanelPage = lazy(() => import('./pages/account/PanelPage'))
const ClassPage = lazy(() => import('./pages/account/ClassPage'))
const TestsPage = lazy(() => import('./pages/account/TestsPage'))
const TestResultsPage = lazy(() => import('./pages/account/TestResultsPage'))
const MyTestsPage = lazy(() => import('./pages/account/MyTestsPage'))
const ExamPage = lazy(() => import('./pages/account/ExamPage'))

// Dev playgrounds (agents verify their work visually here): #/dev/equipment, #/dev/anim, #/dev/ui, #/dev/i18n
const devPages = import.meta.glob('./dev/*.tsx') as Record<string, () => Promise<{ default: React.ComponentType }>>
const devRoutes = Object.entries(devPages).map(([path, load]) => ({
  name: path.replace('./dev/', '').replace('.tsx', '').toLowerCase(),
  Page: lazy(load),
}))

export default function App() {
  return (
    <LangProvider>
      {/* respect prefers-reduced-motion for every framer-motion animation */}
      <MotionConfig reducedMotion="user">
        <AccountProvider>
          <HashRouter>
            <PageViews />
            <Suspense fallback={<LoadingScreen />}>
              <Gate />
            </Suspense>
          </HashRouter>
        </AccountProvider>
      </MotionConfig>
    </LangProvider>
  )
}

/**
 * Which app this host gets:
 *   file:// or the public domain → the open lab (as before)
 *   admin.<domain>               → super admin panel (after sign-in)
 *   <markaz>.<domain>            → that center's lab for its signed-in users; director/teachers also get #/panel
 */
function Gate() {
  const t = useT()
  const { tenant, user } = useAccount()
  if (!tenant) return <LoadingScreen />
  if (tenant.kind === 'unknown') return <StatusScreen title={t('acc.unknown.title')} lead={t('acc.unknown.lead', { slug: tenant.slug })} />
  if (tenant.kind === 'org' && tenant.org.status !== 'ok') {
    return <StatusScreen title={t('acc.closed.title')} lead={t(`acc.closed.${tenant.org.status}`, { org: tenant.org.name })} />
  }
  if ((tenant.kind === 'org' || tenant.kind === 'admin') && !user) return <LoginPage />
  if (tenant.kind === 'admin') {
    return (
      <Routes>
        <Route path="*" element={<AdminPage />} />
      </Routes>
    )
  }
  const staff = tenant.kind === 'org' && (user?.role === 'org_admin' || user?.role === 'manager' || user?.role === 'teacher')
  const student = tenant.kind === 'org' && user?.role === 'student'
  return <LabRoutes staff={staff} student={student} />
}

function LabRoutes({ staff, student = false }: { staff: boolean; student?: boolean }) {
  return (
            <Routes>
              {staff && <Route path="/panel" element={<PanelPage />} />}
              {staff && <Route path="/panel/sinf/:classId" element={<ClassPage />} />}
              {staff && <Route path="/panel/sinf/:classId/testlar" element={<TestsPage />} />}
              {staff && <Route path="/panel/test/:testId" element={<TestResultsPage />} />}
              {student && <Route path="/testlar" element={<MyTestsPage />} />}
              {student && <Route path="/testlar/:testId" element={<ExamPage />} />}
              <Route path="/" element={<Dashboard />} />
              <Route path="/chemistry" element={<SubjectPage />} />
              <Route path="/chemistry/sinf/:grade" element={<SubjectPage />} />
              <Route path="/chemistry/tajribalar" element={<SubjectPage view="demos" />} />
              <Route path="/chemistry/:lessonId" element={<LessonPage />} />
              <Route path="/physics" element={<PhysicsSubjectPage />} />
              <Route path="/physics/sinf/:grade" element={<PhysicsSubjectPage />} />
              <Route path="/physics/:labId" element={<PhysicsLabPage />} />
              {/* Locked subjects (not in ENABLED_SUBJECTS, content/chemistry) send old links back home. */}
              {isSubjectEnabled('biology') ? (
                <>
                  <Route path="/biology" element={<BioSubjectPage subject="biology" />} />
                  <Route path="/biology/sim/:labId" element={<SimulationPage subject="biology" />} />
                  <Route path="/biology/:labId" element={<BioLabPage subject="biology" />} />
                </>
              ) : (
                <Route path="/biology/*" element={<Navigate to="/" replace />} />
              )}
              {isSubjectEnabled('anatomy') ? (
                <>
                  <Route path="/anatomy" element={<BioSubjectPage subject="anatomy" />} />
                  <Route path="/anatomy/:labId" element={<BioLabPage subject="anatomy" />} />
                </>
              ) : (
                <Route path="/anatomy/*" element={<Navigate to="/" replace />} />
              )}
              <Route path="/qurilmalar" element={<Equipment />} />
              <Route path="/qurilmalar/:kind" element={<EquipmentTry />} />
              <Route path="/davriy-jadval" element={<PeriodicTablePage />} />
              {devRoutes.map(({ name, Page }) => <Route key={name} path={`/dev/${name}`} element={<Page />} />)}
              {/* Unknown links (and #/panel for students or guests) go home instead of a blank page. */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
  )
}
