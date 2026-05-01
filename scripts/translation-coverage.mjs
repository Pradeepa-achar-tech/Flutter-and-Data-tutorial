import { curriculum } from '../src/data/curriculum.js'
import { kn } from '../src/data/translations_kn.js'

const topics = []

for (const module of curriculum.modules) {
  for (const section of module.sections) {
    for (const topic of section.topics) {
      topics.push({
        module: module.id,
        section: section.title,
        id: topic.id,
        title: topic.title,
        translated: Boolean(kn.topics[topic.id]),
      })
    }
  }
}

const translated = topics.filter((topic) => topic.translated)
const missing = topics.filter((topic) => !topic.translated)

console.log(`Translated: ${translated.length}/${topics.length}`)

for (const module of curriculum.modules) {
  const moduleTopics = topics.filter((topic) => topic.module === module.id)
  const moduleTranslated = moduleTopics.filter((topic) => topic.translated)
  console.log(`${module.id}: ${moduleTranslated.length}/${moduleTopics.length}`)
}

if (missing.length) {
  console.log('\nMissing:')
  for (const topic of missing) {
    console.log(`${topic.id} - ${topic.title}`)
  }
}
