// Quality control: no image path may be shared by two products, and every file must exist.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = fs.readFileSync(path.join(root, 'src/data/products.js'), 'utf8')
const imgs = [...src.matchAll(/image: A \+ '([^']+)'/g)].map((m) => m[1])
const seen = new Map(); let bad = 0
for (const f of imgs) {
  if (seen.has(f)) { console.error('DUPLICATE image:', f); bad++ }
  seen.set(f, 1)
  if (!fs.existsSync(path.join(root, 'public/assets/products', f))) { console.error('MISSING file:', f); bad++ }
}
console.log(`${imgs.length} products · ${seen.size} unique images · ${bad} problems`)
process.exit(bad ? 1 : 0)
