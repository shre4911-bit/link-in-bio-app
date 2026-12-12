import { useRef, useState } from 'react'
import { ArrowLeft, Check, Plus, RotateCcw, Trash2, Upload } from 'lucide-react'
import { Link } from 'react-router-dom'
import { initialSiteData } from '../data/siteData.js'
import { useSiteData } from '../context/SiteDataContext.jsx'
import ImageWithFallback from '../components/ImageWithFallback.jsx'

function ImageField({ label, value, onChange }) {
  const fileInput = useRef(null)
  const [error, setError] = useState('')

  function uploadImage(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Choose an image file.')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setError('Please choose an image smaller than 2 MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      onChange(String(reader.result))
      setError('')
    }
    reader.onerror = () => setError('This image could not be read. Try another file.')
    reader.readAsDataURL(file)
    event.target.value = ''
  }

  return (
    <div className="image-field">
      <label>{label}</label>
      <div className="image-field-control">
        <ImageWithFallback src={value} alt="" className="image-preview" />
        <input aria-label={`${label} URL`} value={value?.startsWith('data:') ? '' : value || ''} placeholder="Paste an image URL" onChange={(event) => onChange(event.target.value)} />
        <button type="button" className="upload-button" onClick={() => fileInput.current?.click()} aria-label={`Upload ${label.toLowerCase()}`}><Upload size={15} /></button>
        <input ref={fileInput} className="visually-hidden" type="file" accept="image/*" onChange={uploadImage} />
      </div>
      {error && <span className="field-error">{error}</span>}
    </div>
  )
}

function TextField({ label, value, onChange, multiline = false, ...props }) {
  const Field = multiline ? 'textarea' : 'input'
  return <label className="editor-field">{label}<Field value={value || ''} onChange={(event) => onChange(event.target.value)} {...props} /></label>
}

export default function EditorPage() {
  const { siteData, setSiteData } = useSiteData()
  const [saved, setSaved] = useState(false)

  function updateProfile(field, value) {
    setSiteData((current) => ({ ...current, profile: { ...current.profile, [field]: value } }))
    setSaved(false)
  }

  function updateCategory(categoryIndex, updates) {
    setSiteData((current) => ({
      ...current,
      categories: current.categories.map((category, index) => index === categoryIndex ? { ...category, ...updates } : category),
    }))
    setSaved(false)
  }

  function updateLink(categoryIndex, linkIndex, updates) {
    setSiteData((current) => ({
      ...current,
      categories: current.categories.map((category, index) => index === categoryIndex
        ? { ...category, links: category.links.map((link, itemIndex) => itemIndex === linkIndex ? { ...link, ...updates } : link) }
        : category),
    }))
    setSaved(false)
  }

  function addLink(categoryIndex) {
    setSiteData((current) => ({
      ...current,
      categories: current.categories.map((category, index) => index === categoryIndex
        ? { ...category, links: [...category.links, { title: 'New link', description: '', image: '', url: 'https://', label: '' }] }
        : category),
    }))
  }

  function removeLink(categoryIndex, linkIndex) {
    setSiteData((current) => ({
      ...current,
      categories: current.categories.map((category, index) => index === categoryIndex
        ? { ...category, links: category.links.filter((_, itemIndex) => itemIndex !== linkIndex) }
        : category),
    }))
    setSaved(false)
  }

  function resetSite() {
    if (window.confirm('Reset your page and replace your changes with the sample content?')) {
      setSiteData(initialSiteData)
      setSaved(false)
    }
  }

  return (
    <main className="editor-page">
      <div className="editor-shell">
        <div className="editor-topbar">
          <Link to="/" className="back-link"><ArrowLeft size={16} /> View page</Link>
          <span className="saved-indicator">{saved && <><Check size={14} /> Saved in this browser</>}</span>
        </div>
        <header className="editor-heading">
          <span className="section-eyebrow"><span /> YOUR LITTLE CORNER OF THE INTERNET</span>
          <h1>Make it yours.</h1>
          <p>Update your details and links. Changes are saved privately in this browser.</p>
        </header>

        <section className="editor-section">
          <div className="editor-section-title"><div><span className="section-number">01</span><h2>Your profile</h2></div></div>
          <div className="editor-profile-grid">
            <ImageField label="Profile photo" value={siteData.profile.avatar} onChange={(value) => updateProfile('avatar', value)} />
            <TextField label="Display name" value={siteData.profile.name} onChange={(value) => updateProfile('name', value)} />
            <TextField label="Username" value={siteData.profile.username} onChange={(value) => updateProfile('username', value)} />
            <TextField label="Location" value={siteData.profile.location} onChange={(value) => updateProfile('location', value)} />
            <TextField label="Short bio" value={siteData.profile.bio} onChange={(value) => updateProfile('bio', value)} multiline rows={3} />
          </div>
        </section>

        {siteData.categories.map((category, categoryIndex) => (
          <section className="editor-section" key={category.slug}>
            <div className="editor-section-title">
              <div><span className="section-number">{String(categoryIndex + 2).padStart(2, '0')}</span><h2>{category.title}</h2></div>
              <span className="editor-item-count">{category.links.length} {category.links.length === 1 ? 'link' : 'links'}</span>
            </div>
            <div className="editor-category-fields">
              <TextField label="Category title" value={category.title} onChange={(value) => updateCategory(categoryIndex, { title: value })} />
              <TextField label="Description" value={category.description} onChange={(value) => updateCategory(categoryIndex, { description: value })} />
              <ImageField label="Cover image" value={category.image} onChange={(value) => updateCategory(categoryIndex, { image: value })} />
            </div>
            <div className="editor-links">
              {category.links.map((link, linkIndex) => (
                <article className="editor-link" key={`${category.slug}-${linkIndex}`}>
                  <div className="editor-link-header">
                    <span>LINK {String(linkIndex + 1).padStart(2, '0')}</span>
                    <button type="button" className="icon-button danger" onClick={() => removeLink(categoryIndex, linkIndex)} aria-label={`Delete ${link.title}`}><Trash2 size={15} /></button>
                  </div>
                  <div className="editor-link-fields">
                    <ImageField label="Card image" value={link.image} onChange={(value) => updateLink(categoryIndex, linkIndex, { image: value })} />
                    <TextField label="Title" value={link.title} onChange={(value) => updateLink(categoryIndex, linkIndex, { title: value })} />
                    <TextField label="Description" value={link.description} onChange={(value) => updateLink(categoryIndex, linkIndex, { description: value })} />
                    <TextField label="Destination URL" value={link.url} onChange={(value) => updateLink(categoryIndex, linkIndex, { url: value })} type="url" />
                    <TextField label="Optional label" value={link.label} onChange={(value) => updateLink(categoryIndex, linkIndex, { label: value })} />
                  </div>
                </article>
              ))}
            </div>
            <button type="button" className="add-link-button" onClick={() => addLink(categoryIndex)}><Plus size={16} /> Add a link</button>
          </section>
        ))}
        <div className="editor-bottom">
          <button type="button" className="button-primary" onClick={() => setSaved(true)}><Check size={16} /> Done editing</button>
          <button type="button" className="reset-button" onClick={resetSite}><RotateCcw size={14} /> Reset sample content</button>
        </div>
        <p className="editor-note">Your page content stays on this device. Uploaded images are limited to 2 MB each.</p>
      </div>
    </main>
  )
}
