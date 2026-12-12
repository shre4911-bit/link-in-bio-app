import { Link, Route, Routes } from 'react-router-dom'
import { SiteDataProvider } from './context/SiteDataContext.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import EditorPage from './pages/EditorPage.jsx'
import HomePage from './pages/HomePage.jsx'

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <span className="not-found-mark">404</span>
        <h1>This page wandered off.</h1>
        <p>There’s nothing at this address, but there’s plenty to explore.</p>
        <Link className="button-primary" to="/">Back to my links</Link>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <SiteDataProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:slug" element={<CategoryPage />} />
        <Route path="/edit" element={<EditorPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteDataProvider>
  )
}
