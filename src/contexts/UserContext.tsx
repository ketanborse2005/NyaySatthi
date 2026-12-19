import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { UserProfile } from '../types'
import { getJSON, setJSON, removeUserData } from '../lib/storage'
import { useLanguage } from './LanguageContext'

interface UserValue { profile: UserProfile | null; updateProfile: (patch: Partial<UserProfile>) => void; clearData: () => void }
const Context = createContext<UserValue | null>(null)
export function UserProvider({ children }: { children: ReactNode }) {
  const { language, setLanguage, clearLanguage } = useLanguage()
  const [profile, setProfile] = useState<UserProfile | null>(() => getJSON<UserProfile>('ns.profile'))
  const updateProfile = (patch: Partial<UserProfile>) => {
    const next = { ...(profile ?? { name: '', professionId: 'common-citizen', language, textSize: 'normal' as const, safetyMode: false }), ...patch }
    setProfile(next);setJSON('ns.profile', next)
    if (next.language !== language) setLanguage(next.language)
  }
  const clearData = () => { removeUserData(); setProfile(null); clearLanguage() }
  const value = useMemo(() => ({ profile, updateProfile, clearData }), [profile,language])
  return <Context.Provider value={value}>{children}</Context.Provider>
}
export function useUser() { const value = useContext(Context); if (!value) throw new Error('UserProvider missing'); return value }
