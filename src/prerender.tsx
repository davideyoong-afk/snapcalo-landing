import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import { foodCopy } from './i18n/foodCopy'
import { blogLanguage, blogLanguages, blogPath } from './blog/paths'
import { localizePost } from './blog/i18n'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { getPost } from './blog/posts'

const titles: Record<string, string> = {
  '/': 'AI Calorie Tracker for Malaysian & Singaporean Food | SnapCalo',
  '/partners': 'Gym & Coach Partnerships — SnapCalo',
  '/faq': 'Frequently Asked Questions — SnapCalo',
  '/engine': 'Food Calorie Calculator — SnapCalo',
  '/screens': 'App Screens — SnapCalo',
  '/privacy': 'Privacy Policy — SnapCalo',
}

const descriptions: Record<string,string> = {
  '/': 'Photograph a meal to estimate calories, protein, carbs and fat with SnapCalo. Keep a food diary for Malaysian and Singaporean dishes on iPhone or Android.',
  '/partners': 'Explore SnapCalo partnerships for gyms, fitness studios and coaches who want to help members track everyday meals.',
  '/faq': 'Find answers about photo calorie estimates, portions and getting started with the SnapCalo food diary.',
  '/engine': 'Learn how SnapCalo estimates calories and macronutrients from a food photo and why portion size matters.',
  '/screens': 'Preview the SnapCalo app, from taking a food photo to reviewing your food diary.',
  '/privacy': 'Read how SnapCalo handles information when you use the app and how to contact us about privacy.'
}
export function renderPage(pathname: string) {
  const lang = blogLanguage(pathname)
  const slug = pathname.split('/blog/')[1]
  const raw = slug ? getPost(slug) : undefined
  const post = raw && lang ? localizePost(raw,lang) : undefined
  if (slug && (!post || (lang !== 'en' && post.blocks === raw?.blocks))) throw Error('Missing article '+pathname)
  return {
    body: renderToString(<StaticRouter location={pathname}><App Blog={Blog} BlogPost={BlogPost} /></StaticRouter>),
    title: post ? post.title + ' | SnapCalo' : lang ? foodCopy[lang].blogTitle + ' | SnapCalo' : titles[pathname],
    description: post?.excerpt ?? (lang ? foodCopy[lang].blogIntro : descriptions[pathname]),
    image: post?.image,
    lang: lang ?? 'en',
    alternates: lang ? [...blogLanguages,'x-default' as const].map(code => ({code, path:blogPath(code === 'x-default' ? 'en' : code,slug)})) : [],
    date: post?.date, modified: post?.modified, headline: post?.title
  }
}
