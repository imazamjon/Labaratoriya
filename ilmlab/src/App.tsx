// Routing (owner: coder). HashRouter so the single-file build works from file://.
import { HashRouter, Route } from 'react-router-dom'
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
        <HashRouter>
          <PageViews />
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/chemistry" element={<SubjectPage />} />
              <Route path="/chemistry/:lessonId" element={<LessonPage />} />
              <Route path="/physics" element={<PhysicsSubjectPage />} />
              <Route path="/physics/:labId" element={<PhysicsLabPage />} />
              <Route path="/biology" element={<BioSubjectPage subject="biology" />} />
              <Route path="/biology/sim/:labId" element={<SimulationPage subject="biology" />} />
              <Route path="/biology/:labId" element={<BioLabPage subject="biology" />} />
              <Route path="/anatomy" element={<BioSubjectPage subject="anatomy" />} />
              <Route path="/anatomy/:labId" element={<BioLabPage subject="anatomy" />} />
              <Route path="/qurilmalar" element={<Equipment />} />
              <Route path="/qurilmalar/:kind" element={<EquipmentTry />} />
              <Route path="/davriy-jadval" element={<PeriodicTablePage />} />
              {devRoutes.map(({ name, Page }) => <Route key={name} path={`/dev/${name}`} element={<Page />} />)}
            </Routes>
          </Suspense>
        </HashRouter>
      </MotionConfig>
    </LangProvider>
  )
}
