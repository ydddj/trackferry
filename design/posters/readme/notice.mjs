// README 最上面的停更告示：小船靠岸，等 iOS + Mac 那一档攒满再出发。恢复更新时删掉这个文件和 page.mjs 里的引用。
import { T, M, mid, box, n } from './kit.mjs'

export const notice = {
  title: '船靠岸啦，喇叭照响', to: '#参与',
  alt: '船靠岸啦，喇叭照响。iOS 赞助凑齐之前，本项目停止更新。功能早就远超我自己家的需要，满足得很。现有版本照常下载、照常用，攒满 ¥3000 就起锚，下一站 iOS + Mac。点这里看实时进度',
}
const wave = (x, y, w, c, o) => { // 一格 24 像素的水波
  let d = `M${x} ${y}`
  for (let i = 0; i < w / 24; i++) d += `q6-6 12 0t12 0`
  return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" opacity="${o}"/>`
}
const note = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse cx="-5" cy="9" rx="5" ry="4" transform="rotate(-18 -5 9)"/><path d="M-1.6 8V-12C2-8 9-8 8 0C6-4 2-4 .6-4V8Z"/></g>`

// 画在 280 × 200 里：太阳落在海平线上，船身是一只音箱，缆绳系在右边的桩子上。
const scene = p => `<circle cx="112" cy="104" r="62" fill="${p.gold}"/>` +
  `<path d="M34 120h150l-22 40H60z" fill="${p.ink}"/>` + box(66, 70, 84, 50, p.ink, 8) +
  `<circle cx="91" cy="95" r="15" fill="${p.gold}"/><circle cx="91" cy="95" r="6" fill="${p.ink}"/>` +
  `<circle cx="127" cy="95" r="10" fill="${p.gold}"/><circle cx="127" cy="95" r="4" fill="${p.ink}"/>` +
  `<path d="M108 70V34" stroke="${p.ink}" stroke-width="4" stroke-linecap="round"/><path d="M110 34l30 9l-30 10z" fill="${p.ink}"/>` +
  `<path d="M178 130Q206 152 236 126" fill="none" stroke="${p.sub}" stroke-width="2.5" stroke-linecap="round"/>` +
  box(230, 116, 14, 60, p.sub, 4) + box(225, 112, 24, 9, p.sub, 4) +
  note(192, 84, 1.1, p.ink) + note(212, 46, .9, p.sub) + note(240, 74, .75, p.sub) +
  `<path d="M0 160h280v40H0z" fill="${p.fill}"/>` + wave(8, 163, 264, p.ink, 1) + wave(32, 176, 192, p.sub, .8) + wave(80, 188, 120, p.sub, .5)

const pill = (s, x, y, h, w, p) => box(x, y, w, h, p.gold) + T(s, x + 18, mid(y + h / 2, 15), 15, 600, p.on) +
  `<path d="M${n(x + w - 26)} ${y + h / 2 - 5}l5 5l-5 5" fill="none" stroke="${p.on}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`
const ask = '看看攒到哪儿了', askW = Math.ceil(M(ask, 15, 600)) + 52
const stop = 'iOS 赞助凑齐之前，本项目停止更新。'
const at = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`

export function draw(p, m) {
  if (m) return [358, 440, box(0, 0, 358, 440, p.fill) + at(46, 6, .95, scene(p)) +
    T(notice.title, 24, 238, 30, 680, p.ink) + T(stop, 24, 274, 16, 600, p.ink) +
    ['功能早就远超我自己家的需要，满足得很。', '现有版本照常下载、照常用；', '攒满 ¥3000 就起锚，下一站 iOS + Mac。'].map((s, i) => T(s, 24, 304 + i * 25, 15, 400, p.sub)).join('') +
    pill(ask, 24, 374, 44, askW, p)]
  return [824, 268, box(4, 0, 816, 268, p.fill) + at(512, 30, 1.02, scene(p)) +
    T(notice.title, 36, 68, 36, 680, p.ink) + T(stop, 36, 106, 17, 600, p.ink) +
    ['功能早就远超我自己家的需要，满足得很。', '现有版本照常下载、照常用；攒满 ¥3000 就起锚，下一站 iOS + Mac。'].map((s, i) => T(s, 36, 138 + i * 26, 15, 400, p.sub)).join('') +
    pill(ask, 36, 194, 42, askW, p)]
}
