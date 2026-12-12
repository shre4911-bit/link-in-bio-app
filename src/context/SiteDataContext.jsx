import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { initialSiteData } from '../data/siteData.js'

const STORAGE_KEY = 'little-links-site-data-v2'
const SiteDataContext = createContext(null)

export function SiteDataProvider({ children }) {
  const [siteData, setSiteData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : initialSiteData
    } catch (error) {
      console.error('Could not load saved site data.', error)
      return initialSiteData
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData))
    } catch (error) {
      console.error('Could not save site data to this browser.', error)
    }
  }, [siteData])

  const value = useMemo(() => ({ siteData, setSiteData }), [siteData])
  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>
}

export function useSiteData() {
  const context = useContext(SiteDataContext)
  if (!context) throw new Error('useSiteData must be used within SiteDataProvider')
  return context
}
