// Routing (owner: coder). HashRouter so the single-file build works from file://.
import { HashRouter, Route, Routes } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import { LangProvider } from './i18n'
import Dashboard from './pages/Dashboard'
import SubjectPage from './pages/SubjectPage'
import LessonPage from './pages/LessonPage'
import EquipmentTry from './pages/EquipmentTry'
import Equipment from './pages/Equipment'
import PhysicsSubjectPage from './pages/PhysicsSubjectPage'
import PhysicsLabPage from './pages/PhysicsLabPage'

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
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/chemistry" element={<SubjectPage />} />
              <Route path="/chemistry/:lessonId" element={<LessonPage />} />
              <Route path="/physics" element={<PhysicsSubjectPage />} />
              <Route path="/physics/:labId" element={<PhysicsLabPage />} />
              <Route path="/qurilmalar" element={<Equipment />} />
              <Route path="/qurilmalar/:kind" element={<EquipmentTry />} />
              {devRoutes.map(({ name, Page }) => <Route key={name} path={`/dev/${name}`} element={<Page />} />)}
            </Routes>
          </Suspense>
        </HashRouter>
      </MotionConfig>
    </LangProvider>
  )
}
