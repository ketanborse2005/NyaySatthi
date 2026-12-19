import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { LanguageProvider } from './contexts/LanguageContext'
import { UserProvider, useUser } from './contexts/UserContext'
import { AppProvider, useApp } from './contexts/AppContext'
import { getItem, getJSON } from './lib/storage'
import { AppShell } from './components/Shared'
import { ChatSheet } from './components/ChatSheet'
import { LanguageSelect, Onboarding, ConsentPage, HomePage, EverydayRightsPage, PlaceDetailPage, WorkRightsPage, ProfessionDetailPage, LearnPage, ArticleDetailPage, EmergencyPage, AboutPage, SourcesPage, PrivacyPage, DisclaimerPage, NotFoundPage } from './pages/PagesPublic'
import { ComplaintWizard, ComplaintResultPage } from './pages/Complaints'
import { ProfilePage, EditProfilePage } from './pages/Profile'
import type { UserProfile } from './types'
import { useLanguage } from './contexts/LanguageContext'
import { t } from './data/translations'

function Gate(){
  const location=useLocation();const hasLanguage=!!getItem('ns.lang');const profile=getJSON<UserProfile>('ns.profile');const consent=!!getItem('ns.consent');const path=location.pathname
  const publicBeforeOnboarding=['/privacy','/disclaimer']
  if(!hasLanguage&&path!=='/language')return <Navigate to="/language" replace/>
  if(path==='/language')return <LanguageSelect/>
  if(!profile&&path!=='/onboarding'&&!publicBeforeOnboarding.includes(path))return <Navigate to="/onboarding" replace/>
  if(profile&&!consent&&path!=='/consent'&&!publicBeforeOnboarding.includes(path))return <Navigate to="/consent" replace/>
  if(path==='/onboarding')return <Onboarding/>
  if(path==='/consent')return profile?<ConsentPage/>:<Navigate to="/onboarding" replace/>
  return <AppFrame/>
}
function AppFrame(){const {chatOpen}=useApp();const {profile}=useUser();const {language}=useLanguage();const location=useLocation();useEffect(()=>{document.documentElement.dataset.textSize=profile?.textSize??'normal';const icon=document.querySelector<HTMLLinkElement>('link[rel="icon"]');if(icon)icon.href=profile?.safetyMode?'/neutral.svg':'/favicon.svg';if(profile?.safetyMode){document.title=t(language,'home');return}const path=location.pathname;const page=path.startsWith('/everyday-rights')?t(language,'everydayRights'):path.startsWith('/work-rights')?t(language,'workRights'):path.startsWith('/complain')?t(language,'howToComplain'):path.startsWith('/learn')?t(language,'learnSafety'):path==='/emergency'?t(language,'emergencyHelp'):path.startsWith('/profile')?t(language,'profile'):t(language,'appName');document.title=`${page} — ${t(language,'appName')}`},[location.pathname,profile?.textSize,profile?.safetyMode,language]);return <><AppShell><Routes>
  <Route path="/" element={<Navigate to="/home" replace/>}/><Route path="/home" element={<HomePage/>}/>
  <Route path="/everyday-rights" element={<EverydayRightsPage/>}/><Route path="/everyday-rights/:placeId" element={<PlaceDetailPage/>}/>
  <Route path="/work-rights" element={<WorkRightsPage/>}/><Route path="/work-rights/:professionId" element={<ProfessionDetailPage/>}/>
  <Route path="/complain" element={<ComplaintWizard/>}/><Route path="/complain/result/:resultId" element={<ComplaintResultPage/>}/>
  <Route path="/learn" element={<LearnPage/>}/><Route path="/learn/:articleId" element={<ArticleDetailPage/>}/><Route path="/emergency" element={<EmergencyPage/>}/>
  <Route path="/profile" element={<ProfilePage/>}/><Route path="/profile/edit" element={<EditProfilePage/>}/>
  <Route path="/about" element={<AboutPage/>}/><Route path="/sources" element={<SourcesPage/>}/><Route path="/privacy" element={<PrivacyPage/>}/><Route path="/disclaimer" element={<DisclaimerPage/>}/>
  <Route path="/common-rights" element={<Navigate to="/everyday-rights" replace/>}/><Route path="/professional-rights" element={<Navigate to="/work-rights" replace/>}/><Route path="/your-professional-rights" element={<Navigate to="/work-rights" replace/>}/><Route path="/know-your-rights" element={<Navigate to="/everyday-rights" replace/>}/><Route path="/how-to-complain" element={<Navigate to="/complain" replace/>}/><Route path="/self-growth" element={<Navigate to="/learn" replace/>}/>
  <Route path="*" element={<NotFoundPage/>}/>
 </Routes></AppShell>{chatOpen&&<ChatSheet/>}</>}

export default function App(){return <BrowserRouter><LanguageProvider><UserProvider><AppProvider><GateRoutes/></AppProvider></UserProvider></LanguageProvider></BrowserRouter>}
function GateRoutes(){return <Routes><Route path="*" element={<Gate/>}/></Routes>}
