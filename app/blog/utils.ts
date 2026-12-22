import fs from 'node:fs'
import path from 'node:path'

function readPost(directory: string, file: string) {
  const source = fs.readFileSync(path.join(directory, file), 'utf-8')
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source)

  if (!frontmatter) {
    throw new Error(`Missing front matter in ${file}`)
  }

  const fields = new Map<string, string>()
  for (const line of frontmatter[1].split(/\r?\n/)) {
    const separator = line.indexOf(':')
    if (separator === -1) continue

    const key = line.slice(0, separator).trim()
    const value = line.slice(separator + 1).trim().replace(/^(['"])(.*)\1$/, '$2')
    fields.set(key, value)
  }

  const title = fields.get('title')
  const summary = fields.get('summary')
  const publishedAt = fields.get('publishedAt')
  if (!title || !summary || !publishedAt) {
    throw new Error(`Post ${file} requires title, summary, and publishedAt fields`)
  }

  const date = new Date(publishedAt)
  if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== publishedAt) {
    throw new Error(`Use YYYY-MM-DD for publishedAt in ${file}`)
  }

  return {
    slug: path.basename(file, '.mdx'),
    metadata: { title, summary, publishedAt, image: fields.get('image') },
    content: source.slice(frontmatter[0].length).trim(),
  }
}

export function getBlogPosts() {
  const directory = path.join(process.cwd(), 'app', 'blog', 'posts')
  return fs
    .readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.mdx'))
    .map((entry) => readPost(directory, entry.name))
    .sort((a, b) =>
      b.metadata.publishedAt.localeCompare(a.metadata.publishedAt) ||
      a.slug.localeCompare(b.slug)
    )
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
})

export function formatDate(date: string) {
  return dateFormatter.format(new Date(date))
}
