import { blogLanguage, blogPath } from '../blog/paths'
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useI18n } from '../i18n/I18nContext'
import { canonicalUrl } from '../lib/canonical'

/** No homepage canonical in the shared HTML: deep pages declare their own URL. */
export default function CanonicalLink() {
  const { pathname } = useLocation()
  const { lang } = useI18n()
  useEffect(() => {
    const blog = blogLanguage(pathname)
    const legacy = new URLSearchParams(window.location.search).get('lang')
    if (blog && legacy && ['en','ms','vi','id','th','zh'].includes(legacy)) {
      window.location.replace(blogPath(legacy as typeof lang, pathname.split('/blog/')[1]) + window.location.hash)
      return
    }
    const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    const link = existing ?? document.createElement('link')
    link.rel = 'canonical'
    link.href = canonicalUrl(pathname, 'en')
    if (!existing) document.head.appendChild(link)
    document.documentElement.lang = lang
    return () => { if (!existing) link.remove() }
  }, [pathname, lang])
  return null
}
