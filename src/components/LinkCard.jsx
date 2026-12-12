import { ArrowUpRight } from 'lucide-react'
import ImageWithFallback from './ImageWithFallback.jsx'

export default function LinkCard({ link }) {
  return (
    <a className="visual-card" href={link.url} target={link.url?.startsWith('mailto:') ? undefined : '_blank'} rel={link.url?.startsWith('mailto:') ? undefined : 'noreferrer'}>
      <div className="visual-image-wrap">
        <ImageWithFallback src={link.image} alt={link.title} className="visual-image" />
        <span className="visual-open"><ArrowUpRight size={17} /></span>
      </div>
      <div className="visual-copy">
        {link.label && <span className="visual-label">{link.label}</span>}
        <h2>{link.title}</h2>
        {link.description && <p>{link.description}</p>}
      </div>
    </a>
  )
}
