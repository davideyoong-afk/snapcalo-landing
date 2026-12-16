import type { ComponentType } from 'react'
import { blogLanguages, blogPath } from './blog/paths'
import { Routes, Route } from 'react-router'
import CanonicalLink from './components/CanonicalLink'
import Home from './pages/Home'
import Engine from './pages/Engine'
import Screens from './pages/Screens'
import Privacy from './pages/Privacy'
import DeleteAccount from './pages/DeleteAccount'
import Faq from './pages/Faq'
import Partners from './pages/Partners'
import { I18nProvider } from './i18n/I18nContext'

export default function App({ Blog, BlogPost }: {
  Blog: ComponentType
  BlogPost: ComponentType
}) {
  return (
    <I18nProvider>
      <CanonicalLink />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/engine" element={<Engine />} />
        <Route path="/screens" element={<Screens />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/delete-account" element={<DeleteAccount />} />
        {blogLanguages.map(l => <Route key={l} path={blogPath(l)} element={<Blog />} />)}
        {blogLanguages.map(l => <Route key={l+'-post'} path={blogPath(l, ':slug')} element={<BlogPost />} />)}
        <Route path="/faq" element={<Faq />} />
        <Route path="/partners" element={<Partners />} />
      </Routes>
    </I18nProvider>
  )
}
