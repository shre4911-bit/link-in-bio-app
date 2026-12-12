import { Github, Instagram, Music2, Youtube, Twitter, Link as LinkIcon } from 'lucide-react'

const icons = {
  instagram: Instagram,
  youtube: Youtube,
  x: Twitter,
  music: Music2,
  github: Github,
}

export default function SocialLinks({ socials = [] }) {
  return (
    <nav className="social-links" aria-label="Social media">
      {socials.map((social) => {
        const Icon = icons[social.icon] || LinkIcon
        return (
          <a key={`${social.name}-${social.url}`} className="social-link" href={social.url} target="_blank" rel="noreferrer" aria-label={social.name} title={social.name}>
            <Icon size={18} strokeWidth={1.8} />
          </a>
        )
      })}
    </nav>
  )
}
