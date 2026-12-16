import { lazy, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.tsx'

// Only blog routes need the article library. The prerenderer imports the pages
// directly to serve the full text even before the browser loads JavaScript.
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App Blog={Blog} BlogPost={BlogPost} />
      {/* 访客统计:每日访问量/来源(tiktok、google 等),在 Vercel 后台 Analytics 页看 */}
      <Analytics />
    </BrowserRouter>
  </StrictMode>,
)
