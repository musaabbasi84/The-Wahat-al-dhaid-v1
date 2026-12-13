// QA: every local asset referenced in src/ and index.html must exist; supplied gallery photos used exactly once; removed divisions must not return.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const files = []; (function walk(d){ for (const f of fs.readdirSync(d,{withFileTypes:true})) { const p=path.join(d,f.name); f.isDirectory()?walk(p):/\.(jsx?|html|css)$/.test(f.name)&&files.push(p) } })(path.join(root,'src')); files.push(path.join(root,'index.html'))
const refs = new Map(); let bad = 0
for (const f of files) for (const m of fs.readFileSync(f,'utf8').matchAll(/\/assets\/[A-Za-z0-9_\-./]+\.(?:webp|png|jpg|jpeg)/g)) refs.set(m[0], (refs.get(m[0])||[]).concat(path.relative(root,f)))
for (const r of refs.keys()) if (!fs.existsSync(path.join(root,'public',r))) { console.error('MISSING', r); bad++ }
const text = files.map(f=>fs.readFileSync(f,'utf8')).join('\n')
if (fs.existsSync(path.join(root,'public/assets/gallery/milk-lineup.webp'))) { console.error('excluded photo present'); bad++ }
for (const g of fs.readdirSync(path.join(root,'public/assets/gallery'))) { const n = (text.match(new RegExp('gallery/'+g.replace('.webp','')+'\\.webp','g'))||[]).length + (text.includes(`'${g.replace('.webp','')}'`)?1:0); if (n!==1) { console.error('gallery image used', n, 'times:', g); bad++ } }
for (const w of ['Construction','Travel & Tours','Transportation','Oil & Gas','Home Essentials','Hoteling','diversified','Diversified','milk-lineup','4.32.21','Flavoured milk, ','FLAVOURED MILK BOTTLES']) if (text.includes(w)) { console.error('unwanted text:', w); bad++ }
console.log(`${refs.size} asset references checked · ${bad} problems`); process.exit(bad?1:0)
