import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ImageWithFallback from '../components/ImageWithFallback.jsx'
import LinkCard from '../components/LinkCard.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import { useSiteData } from '../context/SiteDataContext.jsx'

export default function CategoryPage() {
  const { slug } = useParams()
  const { siteData } = useSiteData()
  const category = siteData.categories.find((item) => item.slug === slug)

  if (!category) {
    return (
      <main className="not-found-page">
        <div className="not-found-card">
          <span className="not-found-mark">404</span>
          <h1>This page wandered off.</h1>
          <p>There’s nothing at this address, but there’s plenty to explore.</p>
          <Link className="button-primary" to="/">Back to my links <ArrowUpRight size={16} /></Link>
        </div>
      </main>
    )
  }

  return (
    <main className="category-page">
      <div className="category-shell">
        <Link to="/" className="back-link"><ArrowLeft size={16} /> All links</Link>
        <header className="category-hero">
          <ImageWithFallback src={category.image} alt="" className="category-hero-image" />
          <span className="category-hero-shade" />
          <div className="category-hero-copy">
            <span className="hero-eyebrow">A COLLECTION BY {siteData.profile.name.toUpperCase()}</span>
            <h1>{category.title}</h1>
            <p>{category.description}</p>
          </div>
        </header>
        {category.links.length ? (
          <section className="visual-grid" aria-label={category.title}>
            {category.links.map((link, index) => <LinkCard key={`${link.title}-${index}`} link={link} />)}
          </section>
        ) : (
          <p className="empty-links">Nothing here just yet. Check back soon.</p>
        )}
        <SiteFooter />
      </div>
    </main>
  )
}
