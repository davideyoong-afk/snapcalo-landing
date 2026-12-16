import { useState } from 'react'
import { ArrowRight, ChevronDown, Search } from 'lucide-react'
import { blogPath } from '../blog/paths'
import { useI18n } from '../i18n/I18nContext'
import { foodCopy } from '../i18n/foodCopy'
import { filterFoods, foodSources, foods } from '../lib/foodReferences'

export default function FoodGuide() {
  const { lang } = useI18n()
  const copy = foodCopy[lang]
  const [query, setQuery] = useState('')
  const [portion, setPortion] = useState(1)
  const results = filterFoods(query)
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })

  function cards(rows: typeof foods) {
    return (
      <ul className="grid md:grid-cols-2 gap-3">
        {rows.map(food => {
          const source = foodSources[food.source]
          const name = food.name[lang]
          const unit = food.serving?.[lang]
          const size = food.grams
            ? number.format(food.grams * portion) + ' g'
            : portion === 1 ? unit : number.format(portion) + ' × (' + unit + ')'
          return (
            <li key={food.source} className="glass-card rounded-2xl px-5 py-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-bold text-lg leading-snug">{name}</h3>
                <span className="shrink-0 text-lg font-bold text-emerald-300 tabular-nums">
                  {Math.round(food.kcal * portion)} <span className="text-sm font-medium">kcal</span>
                </span>
              </div>
              <div className="flex items-center justify-between flex-wrap mt-2 gap-x-4 gap-y-2 text-stone-300">
                <span>{size}</span>
                <div className="flex items-center gap-4 text-sm">
                  <a href={source.href} aria-label={name + ' · ' + copy.sources + ' · ' + source.label}
                     className="text-stone-400 underline underline-offset-4 hover:text-white">{source.label}</a>
                  {food.guide && <a href={blogPath(lang, food.guide)} aria-label={name + ' · ' + copy.guide}
                     className="inline-flex items-center gap-1 font-semibold text-emerald-300 hover:underline">
                    <span className="sr-only">{name} · </span>{copy.guide}<ArrowRight size={15} aria-hidden="true" />
                  </a>}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <section id="foods" aria-labelledby="foods-title" className="scroll-mt-20 py-16 md:py-24 bg-white/[0.02] border-y border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-4">
        <h2 id="foods-title" className="text-center text-3xl md:text-4xl font-extrabold tracking-tight mb-4">{copy.title}</h2>
        <p className="text-center text-stone-300 max-w-2xl mx-auto leading-relaxed">{copy.subtitle}</p>
        <div className="flex flex-wrap items-center justify-between gap-4 my-7">
          <label className="flex items-center gap-3 rounded-xl border border-white/20 px-4 focus-within:border-emerald-400 flex-1 min-w-0 basis-72">
            <Search size={19} aria-hidden="true" className="text-emerald-300 shrink-0" />
            <input type="search" value={query} onChange={e => setQuery(e.target.value)}
              aria-label={copy.search} placeholder={copy.search}
              className="min-w-0 w-full bg-transparent outline-none placeholder:text-stone-400 text-base py-3" />
          </label>
          <div role="group" aria-label={copy.portion} className="flex flex-wrap items-center gap-2">
            <span className="text-stone-300 mr-1">{copy.portion}</span>
            {[0.5, 1, 1.5, 2].map(factor => (
              <button key={factor} type="button" aria-pressed={portion === factor}
                onClick={() => setPortion(factor)}
                className={'rounded-xl text-base font-semibold px-3 min-h-11 min-w-11 transition-colors ' +
                  (portion === factor ? 'bg-emerald-400 text-emerald-950' : 'bg-white/5 hover:bg-white/10')}>
                {number.format(factor)}×
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite">
          {results.length === 0 && <p className="text-center py-6">{copy.empty}</p>}
          {query.trim() ? cards(results) : <>
            {cards(foods.slice(0, 6))}
            <details className="group mt-3">
              <summary className="cursor-pointer flex items-center justify-center gap-2 py-3 text-stone-200">
                {copy.more} ({foods.length - 6}) <ChevronDown size={18} className="group-open:rotate-180" />
              </summary>
              {cards(foods.slice(6))}
            </details>
          </>}
        </div>
        <div className="mt-5 text-center">
          <a href={blogPath(lang)} className="inline-flex gap-2 items-center text-emerald-300 font-semibold hover:underline">
            {copy.all} <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
