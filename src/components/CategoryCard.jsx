import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ImageWithFallback from './ImageWithFallback.jsx'

export default function CategoryCard({ category, index }) {
  return (
    <Link className="category-card" to={`/category/${category.slug}`} style={{ '--card-index': index }}>
      <ImageWithFallback src={category.image} alt="" className="category-thumb" />
      <span className="category-copy">
        <span className="category-title">{category.title}</span>
        <span className="category-count">{category.links.length} {category.links.length === 1 ? 'link' : 'links'}</span>
      </span>
      <span className="category-arrow"><ArrowUpRight size={17} strokeWidth={1.8} /></span>
    </Link>
  )
}
