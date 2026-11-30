// Guide body checker: word count, HTML entities inside JS string props, image paths.
// Usage: node scripts/guide-wc.js content/guides/bodies/<slug>.tsx
//
// The count covers JSX text (summary, paragraphs, table cells, FAQ answers) plus the
// GuideFlow / GuideDeadlines / GuideFaq string props. TOC labels are not counted, to
// stay comparable with the counts recorded for earlier guides.
// Target range for a standard guide: 1,600–2,200 words.

import fs from 'node:fs'

const file = process.argv[2]
if (!file) {
  console.error('Usage: node scripts/guide-wc.js <path-to-guide-body.tsx>')
  process.exit(1)
}

const t = fs.readFileSync(file, 'utf8')
const count = (s) => s.trim().split(/\s+/).filter(Boolean).length

let words = 0
for (const m of t.matchAll(/>([^<>{}]+)</g)) words += count(m[1])
for (const m of t.matchAll(/(?:when|what|title|body|q):\s*'([^']*)'/g)) words += count(m[1])
for (const m of t.matchAll(/(?:when|what|title|body|q):\s*"([^"]*)"/g)) words += count(m[1])

// HTML entities do not render inside JS strings — they must be real characters there.
const entities = t.match(/(?:when|what|title|body|q|label):\s*['"][^'"]*&(?:rsquo|lsquo|ldquo|rdquo|amp|nbsp);/g)

// Guide images must live under /assets/guides/.
const badPaths = t.match(/src="\/assets\/(?!guides\/)[^"]*"/g)

console.log('words:', words)
console.log('entities-in-strings:', entities ? entities.length : 0)
console.log('bad-image-paths:', badPaths ? badPaths.length : 0)

if (entities || badPaths) process.exit(2)
