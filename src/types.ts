export type Lang = 'en' | 'hi' | 'mr'
export type L10n = Record<Lang, string>
export type L10nList = Record<Lang, string[]>

export interface SourceRef { law: string; section?: string; url?: string }
export interface Right {
  id: string; title: L10n; youCan: L10n; ifViolated: L10nList; source: SourceRef;
  helplineIds?: string[]; complaintResultId?: string; verified: boolean; lastVerified: string; tags: L10n
}
export interface Scheme { id: string; name: L10n; what: L10n; how: L10n; url?: string; verified:boolean; lastVerified:string }
export interface Place { id: string; name: L10n; icon: string; tags: L10n; rights: Right[] }
export interface Profession { id: string; name: L10n; icon: string; rights: Right[]; schemes?: Scheme[]; whereToComplain?: L10n }
export interface Article { id: string; title: L10n; summary: L10n; body: L10nList; doThisToday: L10n; icon: string; category: 'money'|'safety'|'wellbeing'; helplineIds?: string[] }
export interface Helpline { id: string; name: L10n; number: string; group: string; note?: L10n; verified: boolean; lastVerified: string }
export interface Portal { id: string; name: L10n; url: string; for: L10n }
export interface ComplaintCategory { id: string; label: L10n; icon: string; problems: ComplaintProblem[] }
export interface ComplaintProblem { id: string; label: L10n; question?: { text: L10n; yes: string; no: string }; resultId: string }
export interface ComplaintResult {
  id: string; title: L10n; doNow: L10nList; whoToApproach: L10nList; helplineIds: string[]; portalIds: string[];
  documents: L10nList; timeLimit: L10n; escalation: L10nList; letterTemplateId?: string;
  source: SourceRef[]; verified: boolean; lastVerified: string; todoLegalReview?: boolean
}
export interface LetterTemplate { id: string; title: L10n; fields: { key: string; label: L10n; type: 'text'|'date'|'number'|'textarea'; required: boolean; hint?: L10n }[]; body: L10n }
export interface UserProfile { name: string; phone?: string; professionId: string; language: Lang; textSize: 'normal'|'large'|'xl'; safetyMode: boolean; consentAt?: string }
export interface ChatRequest { message: string; language: Lang; history: { role: 'user'|'assistant'; content: string }[]; professionId: string }
export interface ChatResponse { answer: string; sources: string[]; showEmergency: boolean; suggestedRoute?: string }

export const SPEC_DATE = '2026-10-29'
export const langs: Lang[] = ['en', 'hi', 'mr']
export const l = (en: string, hi: string, mr: string): L10n => ({ en, hi, mr })
