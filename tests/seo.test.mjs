import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync, existsSync } from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'

const source = readFileSync(new URL('../src/lib/canonical.ts', import.meta.url), 'utf8')
const exports = {}
vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { exports, URL })
const { canonicalUrl } = exports
const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8')
const paths = [...readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname)
const assets = [...html.matchAll(/(?:src|href)="([^" ]+\.(?:js|css))"/g)].map(m => m[1])
const origin = 'https://www.snapcalo.me'
const locales = ['en', 'ms', 'zh', 'th', 'vi', 'id']
const articles = paths.filter(p => p.startsWith('/blog/'))
const rules = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8')).rewrites

function page(path) {
  const rule = rules.find(rule => rule.source === path ||
    (rule.source.endsWith('/:slug') && rule.source === path.replace(/\/[^/]+$/, '/:slug')))
  assert.ok(rule?.destination.startsWith('/prerender/'), path)
  const dest = rule.destination.replace(':slug', path.split('/').pop())
  return readFileSync(new URL('../dist' + dest, import.meta.url), 'utf8')
}

test('all sitemap deep links resolve to real built assets under the root', () => {
  assert.equal(new Set(paths).size, paths.length)
  assert.ok(articles.length >= 16)
  for (const path of ['/', '/engine', '/partners', '/screens', '/privacy', '/faq']) assert.ok(paths.includes(path), path)
  assert.equal(paths.filter(p => /\/blog(?:\/|$)/.test(p)).length, locales.length * (articles.length + 1))
  assert.ok(assets.some(a => a.endsWith('.js')))
  assert.ok(assets.some(a => a.endsWith('.css')))
  for (const path of paths) for (const asset of assets) {
    assert.ok(asset.startsWith('/assets/'), asset)
    assert.equal(new URL(asset, `https://www.snapcalo.me${path}`).pathname, asset)
    assert.ok(existsSync(new URL(`../dist${asset}`, import.meta.url)), asset)
    assert.equal(new URL(asset, `https://www.snapcalo.me${path.replace(/\/$/, '')}/`).pathname, asset)
  }
})
test('each article declares its own www URL, never the homepage', () => {
  for (const path of paths) assert.equal(canonicalUrl(path, 'en'), `https://www.snapcalo.me${path}`)
  assert.equal(canonicalUrl('/blog/nasi-lemak-calories/', 'en'), 'https://www.snapcalo.me/blog/nasi-lemak-calories')
})
test('six languages preserve content variants instead of collapsing translations', () => {
  for (const lang of ['en', 'ms', 'id', 'th', 'vi', 'zh']) {
    const url = new URL(canonicalUrl('/partners', lang))
    assert.equal(url.searchParams.get('lang'), lang === 'en' ? null : lang)
    assert.equal(url.origin, 'https://www.snapcalo.me')
  }
})
test('tracking and fragments cannot leak into canonical URLs', () => {
  const page = new URL('https://www.snapcalo.me/blog/nasi-lemak-calories?utm_source=tiktok&lang=zh#download')
  assert.equal(canonicalUrl(page.pathname, 'zh'), 'https://www.snapcalo.me/blog/nasi-lemak-calories?lang=zh')
  assert.ok(html.includes('rel="canonical" href="https://www.snapcalo.me/"'))
})


test('all sitemap routes return pre-rendered content and their own canonical', () => {
  for (const path of paths) {
    const content = page(path)
    assert.ok(/<h[1-3]\b/.test(content), path)
    assert.ok(!content.includes('<div id="root"></div>'), path)
    assert.ok(content.includes(`rel="canonical" href="https://www.snapcalo.me${path}"`), path)
    assert.equal([...content.matchAll(/rel="canonical"/g)].length, 1, path)
    if (path.includes('/blog/')) {
      assert.ok(content.includes('<article'), path)
      assert.ok(content.includes('name="description"'), path)
    }
  }
})

test('all language indexes link to their articles, with reciprocal alternates and matching metadata', () => {
  const prefix = lang => lang === 'en' ? '' : '/' + lang
  for (const lang of locales) {
    const blog = page(prefix(lang) + '/blog')
    for (const path of ['/blog', ...articles]) {
      const local = prefix(lang) + path
      assert.ok(paths.includes(local), local)
      const content = page(local)
      assert.ok(content.includes('<html lang="' + lang + '"'), local)
      for (const other of locales) {
        const url = prefix(other) + path
        assert.ok(content.includes('hreflang="' + other + '" href="' + origin + url + '"'), url)
        assert.ok(blog.includes('href="' + prefix(other) + '/blog"'), other)
      }
      if (path === '/blog') continue
      assert.ok(blog.includes('href="' + local + '"'), local)
      const schema = JSON.parse(content.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
      assert.equal(schema.inLanguage, lang)
      assert.equal(schema.mainEntityOfPage, origin + local)
      assert.equal(schema['@type'], 'BlogPosting')
      assert.ok(content.includes('property="og:image" content="' + schema.image[0] + '"'), local)
      assert.ok(content.includes('<figcaption'), local)
      if (path.endsWith('/nasi-lemak-calories')) {
        assert.equal(schema.datePublished, '2026-09-07')
        assert.equal(schema.dateModified, '2026-12-16')
        assert.match(content, /230 g[\s\S]+?400 [^<]+[\s\S]+?210 g[\s\S]+?494 /)
      }
    }
  }
})

test('food references are searchable across languages and lead to real guides', () => {
  const code = readFileSync(new URL('../src/lib/foodReferences.ts', import.meta.url), 'utf8')
  const data = {}
  vm.runInNewContext(ts.transpileModule(code, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, { exports: data })
  assert.equal(data.foods.length, 12)
  for (const food of data.foods) {
    for (const lang of locales) assert.ok(data.filterFoods(food.name[lang]).includes(food))
    assert.ok(food.grams > 0 || locales.every(l => food.serving[l]))
    assert.ok(food.kcal > 0 && html.includes('href="' + data.foodSources[food.source].href + '"'))
    if (food.guide) {
      assert.ok(articles.includes('/blog/' + food.guide))
      assert.ok(html.includes('href="/blog/' + food.guide + '"'))
    }
  }
  assert.equal(data.filterFoods('PHO BO')[0].name.vi, 'Phở bò chín')
  assert.equal(data.filterFoods('椰浆饭')[0].kcal, 400)
  assert.equal(data.filterFoods('no_such_dish').length, 0)
})
