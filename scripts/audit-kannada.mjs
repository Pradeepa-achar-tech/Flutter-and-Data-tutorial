import { curriculum } from '../src/data/curriculum.js'
import { kn, localizeTopicLesson } from '../src/data/translations_kn.js'

const fields = [
  'explain',
  'analogy',
  'theory',
  'whyItMatters',
  'steps',
  'pitfalls',
  'tryIt',
  'takeaway',
]

const kannada = /[\u0C80-\u0CFF]/g
const letters = /[A-Za-z\u0C80-\u0CFF]/g
const suspiciousText = /undefined|\*\*'|f finds|बाकी|TODO|TBD/
const rows = []

for (const module of curriculum.modules.slice(3, 7)) {
  for (const section of module.sections) {
    for (const topic of section.topics) {
      const override = kn.topics[topic.id]
      if (!override) {
        rows.push([topic.id, 'missing', ''])
        continue
      }
      const translated = localizeTopicLesson(topic, override)

      for (const field of fields) {
        const value = translated[field]
        if (!value) continue

        const values = Array.isArray(value) ? value : [value]
        values.forEach((text, index) => {
          const str = String(text)
          const kannadaCount = (str.match(kannada) || []).length
          const letterCount = (str.match(letters) || []).length
          const ratio = letterCount ? kannadaCount / letterCount : 1
          const backticks = (str.match(/`/g) || []).length
          const bold = (str.match(/\*\*/g) || []).length
          const fieldName = Array.isArray(value) ? `${field}[${index}]` : field

          if (ratio < 0.18 || backticks % 2 || bold % 2 || suspiciousText.test(str)) {
            rows.push([
              topic.id,
              fieldName,
              `ratio=${ratio.toFixed(2)} bt=${backticks} bold=${bold} :: ${str
                .slice(0, 160)
                .replaceAll('\n', ' ')}`,
            ])
          }
        })
      }
    }
  }
}

console.log(`Suspicious: ${rows.length}`)
for (const row of rows) {
  console.log(row.join(' | '))
}
