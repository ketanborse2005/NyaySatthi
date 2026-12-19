import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { removeItem } from '../lib/storage'

interface AppValue { emergencyOpen:boolean; setEmergencyOpen:(open:boolean)=>void; chatOpen:boolean; setChatOpen:(open:boolean)=>void; clearChatMemory:()=>void; chatResetKey:number; online:boolean }
const Context=createContext<AppValue|null>(null)
export function AppProvider({children}:{children:ReactNode}) {
  const [emergencyOpen,setEmergencyOpen]=useState(false)
  const [chatOpen,setChatOpen]=useState(false)
  const [chatResetKey,setChatResetKey]=useState(0)
  const [online,setOnline]=useState(navigator.onLine)
  const clearChatMemory=()=>{removeItem('ns.chat');setChatResetKey(key=>key+1)}
  useEffect(()=>{const on=()=>setOnline(true),off=()=>setOnline(false);window.addEventListener('online',on);window.addEventListener('offline',off);return()=>{window.removeEventListener('online',on);window.removeEventListener('offline',off)}},[])
  const value=useMemo(()=>({emergencyOpen,setEmergencyOpen,chatOpen,setChatOpen,clearChatMemory,chatResetKey,online}),[emergencyOpen,chatOpen,chatResetKey,online])
  return <Context.Provider value={value}>{children}</Context.Provider>
}
export function useApp(){const v=useContext(Context);if(!v)throw new Error('AppProvider missing');return v}
