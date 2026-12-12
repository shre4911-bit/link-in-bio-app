import { MapPin } from 'lucide-react'
import ImageWithFallback from './ImageWithFallback.jsx'
import SocialLinks from './SocialLinks.jsx'

export default function ProfileHeader({ profile, socials }) {
  return (
    <header className="profile-header">
      <div className="avatar-wrap">
        <ImageWithFallback src={profile.avatar} alt={`${profile.name} profile`} className="avatar" />
        <span className="online-dot" aria-label="Available for projects" />
      </div>
      <p className="profile-handle">{profile.username}</p>
      <h1 className="profile-name">{profile.name}</h1>
      <p className="profile-bio">{profile.bio}</p>
      {profile.location && <p className="profile-location"><MapPin size={14} /> {profile.location}</p>}
      <SocialLinks socials={socials} />
    </header>
  )
}
