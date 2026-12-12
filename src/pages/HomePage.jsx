import { Pencil } from 'lucide-react'
import { Link } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard.jsx'
import ProfileHeader from '../components/ProfileHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import { useSiteData } from '../context/SiteDataContext.jsx'

export default function HomePage() {
  const { siteData } = useSiteData()

  return (
    <main className="home-page">
      <Link to="/edit" className="edit-trigger"><Pencil size={14} /> Customize</Link>
      <div className="home-shell">
        <ProfileHeader profile={siteData.profile} socials={siteData.socials} />
        <section className="category-list" aria-label="Explore">
          <div className="section-eyebrow"><span /> MIA'S CURATED SHOPPING LIST</div>
          {siteData.categories.map((category, index) => <CategoryCard key={category.slug} category={category} index={index} />)}
        </section>
        <SiteFooter />
      </div>
    </main>
  )
}
