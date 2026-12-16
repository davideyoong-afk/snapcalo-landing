import type { Language } from '../i18n/translations'

export const blogLanguages: Language[] = ['en','zh','ms','id','vi','th']
export function blogPath(lang: Language, slug?: string) {
  return (lang === 'en' ? '' : '/' + lang) + '/blog' + (slug ? '/' + slug : '')
}
export function blogLanguage(path: string) {
  return blogLanguages.find(l => path === blogPath(l) || path.startsWith(blogPath(l) + '/'))
}
