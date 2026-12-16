// Writes server/seed/questions.json from the chemistry lessons' quiz questions (the server's shared bank).
// Run after editing lesson quizzes:  node tools/export-question-bank.mjs
import { createServer } from 'vite'
import { writeFileSync } from 'node:fs'

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
try {
  const { lessons } = await vite.ssrLoadModule('/src/content/chemistry/index.ts')
  const out = []
  for (const l of [...lessons].sort((a, b) => a.order - b.order)) {
    for (const q of l.quiz ?? []) {
      out.push({
        key: `chemistry:${l.id}:${q.id}`,
        subject: 'chemistry',
        topic: l.title,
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
