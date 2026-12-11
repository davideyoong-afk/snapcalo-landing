import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, Clock, Camera } from 'lucide-react'
import { getPost, type Block } from '../blog/posts'
import { localizePost, blogUI } from '../blog/i18n'
import { useI18n } from '../i18n/I18nContext'
import { photoCredits } from '../blog/photo-credits'

// Render editorial emphasis and source links without injecting HTML.
function renderText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>
    }
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/)
    if (link) {
      return <a key={i} href={link[2]} className="text-emerald-300 underline underline-offset-4 hover:text-emerald-200">{link[1]}</a>
    }
    return part
  })
}

function BlockView({ block }: { block: Block }) {
  if (block.type === 'h2') {
    return <h2 className="text-2xl font-bold text-white tracking-tight mt-10 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{block.text}</h2>
  }
  if (block.type === 'list') {
    return (
      <ul className="space-y-2.5 mb-6">
        {block.items.map((item, i) => (
          <li key={i} className="flex gap-3 text-stone-300 leading-relaxed">
            <span className="text-emerald-400 mt-1.5 shrink-0">▸</span>
            <span>{renderText(item)}</span>
          </li>
        ))}
      </ul>
    )
  }
  if (block.type === 'table') {
    return (
      <div className="overflow-x-auto mb-6 rounded-2xl border border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-white/5">
              {block.head.map((h, i) => (
                <th key={i} className="text-left font-semibold text-emerald-300 px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, i) => (
              <tr key={i} className="border-t border-white/5">
                {row.map((cell, j) => (
                  <td key={j} className={`px-4 py-2.5 ${j === row.length - 1 ? 'text-emerald-300 font-semibold whitespace-nowrap' : 'text-stone-300'}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  return <p className="text-stone-300 leading-relaxed mb-6">{renderText(block.text)}</p>
}

export default function BlogPost() {
  const { slug } = useParams()
  const { lang } = useI18n()
  const ui = blogUI[lang] ?? blogUI.en
  const raw = slug ? getPost(slug) : undefined
  const post = raw ? localizePost(raw, lang) : undefined
  const credit = post ? photoCredits[post.image] : undefined
  const photoLabel = { en: 'Photo', ms: 'Foto', id: 'Foto', th: 'ภาพถ่าย', vi: 'Ảnh', zh: '摄影' }[lang]
  const photoChanges = { en: 'Resized; cropped to fit', ms: 'Dikecilkan; dipotong mengikut paparan', id: 'Diubah ukurannya; dipotong sesuai tampilan', th: 'ปรับขนาดและครอบตัดให้พอดี', vi: 'Đã đổi kích thước và cắt cho vừa', zh: '已缩放，并按版面裁切显示' }[lang]

  useEffect(() => {
    if (post) document.title = `${post.title} — SnapCalo Blog`
    window.scrollTo(0, 0)
  }, [post])

  if (!post) {
    return (
      <div className="min-h-screen bg-[#04090c] text-stone-200 bg-grid flex items-center justify-center">
        <div className="text-center">
          <p className="text-stone-400 mb-4">{ui.notFound}</p>
          <Link to="/blog" className="text-emerald-400 hover:underline">← {ui.allArticles}</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#04090c] text-stone-200 bg-grid">
      <header className="border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 py-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo-dark.png?v=4" alt="SnapCalo" className="h-11 w-auto" />
          </Link>
          <Link to="/blog" className="flex items-center gap-2 text-sm text-stone-400 hover:text-emerald-400 transition">
            <ArrowLeft className="w-4 h-4" /> {ui.allArticles}
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-14">
        <div className="mb-10">
          <span className="text-xs font-semibold text-emerald-300 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-3 py-1">{post.tag}</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mt-5 mb-4 leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {post.title}
          </h1>
          <p className="flex items-center gap-1.5 text-xs text-stone-500">
            <Clock className="w-3.5 h-3.5" /> {post.readMinutes} {ui.minRead} · {post.date}
          </p>
        </div>

        <figure className="mb-10">
          <img src={post.image} alt={post.title} className="w-full rounded-3xl border border-white/10 object-cover max-h-96" />
          {credit && <figcaption className="mt-3 text-sm text-stone-400 leading-relaxed">
            {photoLabel}: <a href={credit.source} className="underline underline-offset-4">{credit.author}</a>
            {' · '}<a href={credit.licenseUrl} className="underline underline-offset-4">{credit.license}</a>
            {' · '}{photoChanges}
          </figcaption>}
        </figure>

        <article>
          {post.blocks.map((block, i) => <BlockView key={i} block={block} />)}
        </article>

        <div className="glass-card rounded-3xl p-8 mt-12 text-center border border-emerald-400/20">
          <Camera className="w-8 h-8 text-emerald-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">{ui.ctaTitle}</h3>
          <p className="text-sm text-stone-400 mb-6 max-w-md mx-auto">
            {ui.ctaSub}
          </p>
          <a
            href={`/?lang=${lang}#download`}
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-sm px-6 py-3 rounded-full transition"
          >
            {ui.ctaBtn}
          </a>
        </div>
      </main>

      <footer className="border-t border-white/5 py-8">
        <p className="text-center text-xs text-stone-600">© 2026 SnapCalo · Snap Your Meal, Track Calories, Shape Your Body</p>
      </footer>
    </div>
  )
}
