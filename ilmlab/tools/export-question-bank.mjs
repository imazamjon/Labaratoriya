// Writes server/seed/questions.json from the chemistry lessons' quiz questions (the server's shared bank).
// Run after editing lesson quizzes:  node tools/export-question-bank.mjs
import { createServer } from 'vite'
import { writeFileSync } from 'node:fs'

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
try {
  const { lessons, gradeOf, isDemo } = await vite.ssrLoadModule('/src/content/chemistry/index.ts')
  const out = []
  // topic = "8-sinf · <lesson title>" (or "Tajriba · …") so teachers can pick questions by grade
  const prefix = l => isDemo(l)
    ? { uz: 'Tajriba', ru: 'Опыт', en: 'Demo' }
    : { uz: `${gradeOf(l)}-sinf`, ru: `${gradeOf(l)} класс`, en: `Grade ${gradeOf(l)}` }
  const rank = l => (isDemo(l) ? 100 : gradeOf(l)) * 1000 + l.order
  for (const l of [...lessons].sort((a, b) => rank(a) - rank(b))) {
    const p = prefix(l)
    for (const q of l.quiz ?? []) {
      out.push({
        key: `chemistry:${l.id}:${q.id}`,
        subject: 'chemistry',
        topic: { uz: `${p.uz} · ${l.title.uz}`, ru: `${p.ru} · ${l.title.ru}`, en: `${p.en} · ${l.title.en}` },
        level: l.level,
        text: q.question,
        options: q.options,
        correct: q.correct,
        explanation: q.explanation,
      })
    }
  }
  writeFileSync(new URL('../server/seed/questions.json', import.meta.url), JSON.stringify(out, null, 1))
  console.log(`questions: ${out.length} from ${lessons.length} lessons`)
} finally {
  await vite.close()
}
