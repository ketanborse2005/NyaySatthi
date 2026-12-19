import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X, Volume2, Trash2 } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useUser } from '../contexts/UserContext'
import { useApp } from '../contexts/AppContext'
import { t } from '../data/translations'
import { getJSON, setJSON } from '../lib/storage'
import { speak } from '../lib/speech'
import { useFocusTrap } from '../lib/useFocusTrap'
import { allRights, professions, places } from '../data/rights'
import { complaintResults } from '../data/complaints'
import { FeedbackWidget } from './Shared'
import { localChatAnswer, localSafetyAnswer, localUnknownAnswer } from '../lib/localChat'
import type { ChatRequest, ChatResponse, Lang } from '../types'

interface Message { id:string; role:'user'|'assistant'; text:string; sources?:string[] }
const emergencyWords=['suicide','kill myself','hit me','beating','rape','molest','kidnap','child abuse','threat to life','fire','मारपीट','आत्महत्या','बलात्कार','धमकी','मारहाण','छळ']
function isEmergency(text:string){const normalized=text.normalize('NFC').toLocaleLowerCase();return emergencyWords.some(word=>normalized.includes(word))}
function fallback(language:Lang):string{return t(language,'unsure')+`\n\n${t(language,'disclaimerShort')}`}

export function ChatSheet(){
  const {language}=useLanguage();const {profile}=useUser();const {online,setChatOpen,setEmergencyOpen,clearChatMemory,chatResetKey}=useApp()
  const [messages,setMessages]=useState<Message[]>(()=>profile?.safetyMode?[]:(getJSON<Message[]>('ns.chat')??[]))
  const [input,setInput]=useState('');const [busy,setBusy]=useState(false);const [error,setError]=useState('');const listRef=useRef<HTMLDivElement>(null);const sheetRef=useRef<HTMLElement>(null);const requestRef=useRef<AbortController|null>(null);const lastResetKey=useRef(chatResetKey);useFocusTrap(sheetRef,()=>setChatOpen(false))
  useEffect(()=>{if(profile?.safetyMode)clearChatMemory()},[profile?.safetyMode])
  useEffect(()=>{if(lastResetKey.current===chatResetKey)return;lastResetKey.current=chatResetKey;requestRef.current?.abort();setMessages([]);setError('');setBusy(false)},[chatResetKey])
  useEffect(()=>()=>requestRef.current?.abort(),[])
  useEffect(()=>{listRef.current?.scrollTo({top:listRef.current.scrollHeight,behavior:'smooth'})},[messages])
  const persist=(next:Message[])=>{setMessages(next);if(!profile?.safetyMode)setJSON('ns.chat',next.slice(-20))}
  const send=async(text=input.trim())=>{
    if(!text||busy)return
    setInput('');setError('');const userMessage:Message={id:crypto.randomUUID(),role:'user',text};const next=[...messages,userMessage];persist(next);setBusy(true)
    const distress=isEmergency(text)
    let answer=fallback(language);let sources:string[]=[]
    try{
      if(distress){
        const result=localSafetyAnswer(language);answer=result.answer;sources=result.sources;setEmergencyOpen(true)
      }else{
        const local=localChatAnswer(text,language)
        if(local){answer=local.answer;sources=local.sources}
        else if(!online){answer=localUnknownAnswer(language).answer}
        else{
          const url=import.meta.env.VITE_SUPABASE_URL as string|undefined
          const key=import.meta.env.VITE_SUPABASE_ANON_KEY as string|undefined
          if(!url||!key) throw new Error('not-configured')
          const controller=new AbortController();requestRef.current=controller
          const body:ChatRequest={message:text,language,history:messages.slice(-12).map(({role, text:content})=>({role,content})),professionId:profile?.professionId??'common-citizen'}
          const response=await fetch(`${url.replace(/\/$/,'')}/functions/v1/chat`,{method:'POST',headers:{'Content-Type':'application/json',apikey:key,Authorization:`Bearer ${key}`},body:JSON.stringify(body),signal:controller.signal})
          if(!response.ok) throw new Error(`chat-${response.status}`)
          const result=await response.json() as ChatResponse
          if(result.showEmergency){setEmergencyOpen(true);answer=result.answer;sources=result.sources??[]}
          else if(!result.sources?.length){const unknown=localUnknownAnswer(language);answer=unknown.answer;sources=unknown.sources}
          else{answer=result.answer;sources=result.sources??[]}
        }
      }
    }catch{
      if(requestRef.current?.signal.aborted)return
      answer=distress?localSafetyAnswer(language).answer:localUnknownAnswer(language).answer
      sources=[]
      if(!distress&&online)setError(t(language,'assistantUnavailable'))
    }finally{
      const controller=requestRef.current
      if(!controller?.signal.aborted){const assistantMessage:Message={id:crypto.randomUUID(),role:'assistant',text:answer,sources};persist([...next,assistantMessage]);setBusy(false)}
    }
  }
  const clear=()=>clearChatMemory()
  const sourceRoute=(id:string):string|undefined=>{const right=allRights.find(item=>item.id===id);if(right){const job=professions.find(p=>p.rights.some(r=>r.id===id));if(job)return `/work-rights/${job.id}`;const place=places.find(p=>p.rights.some(r=>r.id===id));if(place)return `/everyday-rights/${place.id}`}const result=complaintResults.find(item=>item.id===id);return result?`/complain/result/${id}`:undefined}
  const close=()=>setChatOpen(false)
  const suggestions=['suggestFir','suggestDeposit','suggestUpi','suggestSalary'] as const
  return <div className="sheet-backdrop chat-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><section ref={sheetRef} className="bottom-sheet chat-sheet" role="dialog" aria-modal="true" aria-labelledby="chat-title"><div className="sheet-handle"/><div className="sheet-heading"><div className="chat-title"><span className="chat-title-icon"><MessageCircle size={19}/></span><div><h2 id="chat-title">{t(language,'askAssistant')}</h2><small>{t(language,'disclaimerShort')}</small></div></div><div className="chat-heading-actions"><button className="icon-button" onClick={clear} aria-label={t(language,'clearChat')}><Trash2 size={18}/></button><button className="icon-button" onClick={close} aria-label={t(language,'close')}><X size={20}/></button></div></div>
    <div className="chat-messages" ref={listRef} aria-live="polite">{messages.length===0&&<div className="suggestions"><strong>{t(language,'suggestions')}</strong>{suggestions.map(key=><button key={key} onClick={()=>void send(t(language,key))}>{t(language,key)}</button>)}</div>}{messages.map(message=><div key={message.id} className={`chat-message ${message.role}`}><p>{message.text}</p>{message.role==='assistant'&&<><button className="speech-button" onClick={()=>speak(message.text,language)}><Volume2 size={15}/>{t(language,'readAloud')}</button>{message.sources?.map(id=>{const route=sourceRoute(id);return route?<a key={id} className="source-chip" href={route}>{sourceTitle(id,language)}</a>:null})}<FeedbackWidget contentId={`chat-${message.id}`}/></>}</div>)}{busy&&<div className="assistant-thinking"><span/><span/><span/></div>}</div>
    {error&&<div className="inline-error" role="status">{error}</div>}{profile?.safetyMode&&<p className="safety-note">{t(language,'noHistory')}</p>}
    <form className="chat-input" onSubmit={e=>{e.preventDefault();void send()}}><label className="sr-only" htmlFor="chat-input">{t(language,'askPlaceholder')}</label><textarea id="chat-input" maxLength={1000} rows={1} value={input} onChange={e=>setInput(e.target.value)} placeholder={t(language,'askPlaceholder')}/><button className="send-button" disabled={!input.trim()||busy} aria-label={t(language,'send')}><Send size={20}/></button></form>
  </section></div>
}
function sourceTitle(id:string,language:Lang){return allRights.find(r=>r.id===id)?.title[language]??complaintResults.find(r=>r.id===id)?.title[language]??id}
