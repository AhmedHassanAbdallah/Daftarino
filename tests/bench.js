import { Book, norm } from '../app/src/main/assets/model.js'
import { performance } from 'node:perf_hooks'
import os from 'node:os'
const b = new Book(),
  start = performance.now()
for (let i = 0; i < 5000; i++) {
  b.apply({
    t: 'student',
    id: String(i),
    name: 'أحمد علي ' + i,
    phone: '010' + String(i).padStart(8, '0'),
    code: String(i + 1001),
  })
  for (let k = 0; k < 104; k++)
    b.apply({
      t: 'attendance',
      id: k + '_' + i,
      l: String(k),
      s: String(i),
      date: new Date(Date.UTC(2026, 0, 1 + Math.floor(k * 3.5))).toISOString().slice(0, 10),
      state: 1,
    })
}
let t = performance.now()
for (let i = 0; i < 1000; i++) if (b.all('attendance', 's', String(i)).length !== 104) throw Error()
let t2 = performance.now()
for (let i = 0; i < 100; i++) b.search('احمد علي ' + i)
console.log({
  node: process.version,
  cpu: os.cpus()[0].model,
  generate_ms: t - start,
  lookup_avg_ms: (t2 - t) / 1000,
  search_avg_ms: (performance.now() - t2) / 100,
  rss_MiB: process.memoryUsage().rss / 1048576,
})
