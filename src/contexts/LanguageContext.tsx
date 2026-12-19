import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang } from '../types'
import { getItem, setItem } from '../lib/storage'

interface LanguageValue { language: Lang; setLanguage: (value: Lang) => void; clearLanguage:()=>void }
const Context = createContext<LanguageValue | null>(null)
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Lang>(() => {
    const saved = getItem('ns.lang')
    return saved === 'hi' || saved === 'mr' ? saved : 'en'
  })
  const setLanguage = (value: Lang) => { setLanguageState(value); setItem('ns.lang', value) }
  const clearLanguage = () => { setLanguageState('en'); try{localStorage.removeItem('ns.lang')}catch{} }
  useEffect(() => { document.documentElement.lang = language }, [language])
  const value = useMemo(() => ({ language, setLanguage, clearLanguage }), [language])
  return <Context.Provider value={value}>{children}</Context.Provider>
}
export function useLanguage() { const value = useContext(Context); if (!value) throw new Error('LanguageProvider missing'); return value }
