import { places, professions } from '../../../src/data/rights.ts'
import { complaintResults } from '../../../src/data/complaints.ts'
import type { Lang } from '../../../src/types.ts'

interface ChatRequest { message:string; language:Lang; history:{role:'user'|'assistant';content:string}[]; professionId:string }
interface ContextEntry { id:string; title:string; text:string; keywords:string[]; route:string }
interface ChatResponse { answer:string; sources:string[]; showEmergency:boolean; suggestedRoute?:string }
const windowMs=10*60*1000
const requestCounts=new Map<string,{start:number;count:number}>()
const emergencyWords=['suicide','kill myself','hit me','beating','rape','molest','kidnap','child abuse','threat to life','fire','मारपीट','आत्महत्या','बलात्कार','धमकी','मारहाण','छळ']
const openAiUrl='https://api.openai.com/v1/chat/completions'

function cors(origin:string|null){
  const allowed=Deno.env.get('APP_ORIGIN')
  const accepted=allowed?(origin===allowed?origin:'null'):(origin&&/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)?origin:'*')
  return {'Access-Control-Allow-Origin':accepted??'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin'}
}
function json(data:unknown,status=200,origin:string|null=null){return new Response(JSON.stringify(data),{status,headers:{...cors(origin),'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}})}
function isLang(value:unknown):value is Lang{return value==='en'||value==='hi'||value==='mr'}
function isEmergency(text:string){const normalized=text.normalize('NFC').toLocaleLowerCase();return emergencyWords.some(word=>normalized.includes(word))}
function fallback(lang:Lang):string{return ({en:'I am not sure about this from the reviewed information. Please call 15100 for free legal aid or speak with a lawyer. This is general information, not legal advice.',hi:'समीक्षित जानकारी से मुझे इसका उत्तर पता नहीं है। निःशुल्क कानूनी सहायता के लिए 15100 पर कॉल करें या वकील से बात करें। यह सामान्य जानकारी है, कानूनी सलाह नहीं।',mr:'पडताळलेल्या माहितीतून मला याचे उत्तर माहीत नाही. मोफत कायदेशीर मदतीसाठी 15100 वर कॉल करा किंवा वकिलाशी बोला. ही सामान्य माहिती आहे, कायदेशीर सल्ला नाही.'})[lang]}
function safetyAnswer(lang:Lang):string{return ({en:'If you are in immediate danger, call 112 now. If relevant, call Women Helpline 181, Childline 1098, or Tele-MANAS 14416. You do not need to share personal details here. This is general information, not legal advice.',hi:'अगर आप तुरंत खतरे में हैं, अभी 112 पर कॉल करें। ज़रूरत हो तो महिला हेल्पलाइन 181, Childline 1098 या Tele-MANAS 14416 पर कॉल करें। यहाँ निजी जानकारी साझा न करें। यह सामान्य जानकारी है, कानूनी सलाह नहीं।',mr:'तुम्ही तातडीच्या धोक्यात असल्यास आत्ताच 112 वर कॉल करा. गरजेनुसार महिला हेल्पलाइन 181, Childline 1098 किंवा Tele-MANAS 14416 वर कॉल करा. येथे वैयक्तिक माहिती देऊ नका. ही सामान्य माहिती आहे, कायदेशीर सल्ला नाही.'})[lang]}
function rateLimit(req:Request):boolean{
  const ip=req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()??req.headers.get('cf-connecting-ip')??'unknown'
  const now=Date.now(),existing=requestCounts.get(ip)
  if(!existing||now-existing.start>=windowMs){requestCounts.set(ip,{start:now,count:1});return true}
  if(existing.count>=20)return false
  existing.count+=1;return true
}
function contextEntries():ContextEntry[]{
  const entries:ContextEntry[]=[]
  for(const place of places)for(const right of place.rights)if(right.verified){entries.push({id:right.id,title:right.title.en,text:`${right.title.en}. ${right.youCan.en} ${right.ifViolated.en.join(' ')} Source: ${right.source.law}${right.source.section?`, section ${right.source.section}`:''}. Last verified: ${right.lastVerified}.`,keywords:[...Object.values(right.title),...Object.values(right.tags)],route:`/everyday-rights/${place.id}`})}
  for(const job of professions)for(const right of job.rights)if(right.verified){entries.push({id:right.id,title:right.title.en,text:`${right.title.en}. ${right.youCan.en} ${right.ifViolated.en.join(' ')} Source: ${right.source.law}. Last verified: ${right.lastVerified}.`,keywords:[...Object.values(right.title),...Object.values(right.tags)],route:`/work-rights/${job.id}`})}
  for(const result of complaintResults)if(result.verified){entries.push({id:result.id,title:result.title.en,text:`${result.title.en}. ${result.doNow.en.join(' ')} Who to approach: ${result.whoToApproach.en.join(' ')} Documents: ${result.documents.en.join(' ')} Time limit: ${result.timeLimit.en}. Source: ${result.source.map(item=>item.law).join('; ')}. Last verified: ${result.lastVerified}.`,keywords:Object.values(result.title),route:`/complain/result/${result.id}`})}
  return entries
}
function retrieve(message:string,language:Lang,professionId:string):ContextEntry[]{
  const terms=message.normalize('NFC').toLocaleLowerCase().split(/[^\p{L}\p{N}]+/u).filter(token=>token.length>1)
  return contextEntries().map(entry=>{const text=[entry.title,entry.text,...entry.keywords].join(' ').normalize('NFC').toLocaleLowerCase();let score=0;for(const term of terms)if(text.includes(term))score+=term.length>3?2:1;if(entry.route===`/work-rights/${professionId}`)score+=1;return{entry,score}}).filter(item=>item.score>0).sort((a,b)=>b.score-a.score).slice(0,5).map(item=>item.entry)
}
const systemPrompt=`You are NyaySaathi Assistant, a legal-information guide for ordinary people in India.
LANGUAGE: Reply in {{language}} (English/Hindi/Marathi) using very simple words, short sentences.
SCOPE: Give general legal INFORMATION only, never legal advice or predictions about a case outcome.
GROUNDING: Use ONLY the CONTEXT below. If the answer is not in CONTEXT, say you are not sure, and point the user to: free legal aid (call 15100), the relevant official portal, or a lawyer. Never invent laws, section numbers, fees, deadlines or phone numbers.
STRUCTURE: (1) one-line direct answer, (2) 2–4 numbered next steps, (3) the right helpline/portal from CONTEXT, (4) a short note "This is general information, not legal advice."
SAFETY: If the user mentions danger, violence, abuse, child in danger, or self-harm, FIRST give: call 112 now (and 181 women / 1098 child / 14416 mental health as relevant), then continue gently. Do not ask for personal details. Do not ask the user to share their address or full name.
LAWS: Use current laws (BNS, BNSS, BSA 2023 replaced IPC, CrPC, Evidence Act from 1 July 2024). If CONTEXT uses an older name, mention both.
REFUSE: Do not help to harm, threaten, stalk, forge documents, evade lawful police action, or frame someone. Politely decline and suggest a lawful option.
STYLE: Warm, respectful, calm. No jargon. Define any legal term in brackets in simple words.
CONTEXT:
{{retrieved_entries_with_sources}}`
function languageName(lang:Lang){return lang==='hi'?'Hindi':lang==='mr'?'Marathi':'English'}
function routeFor(entries:ContextEntry[]){return entries[0]?.route}

Deno.serve(async(req:Request)=>{
  const origin=req.headers.get('origin')
  if(req.method==='OPTIONS')return new Response('ok',{headers:cors(origin)})
  if(req.method!=='POST')return json({error:'Method not allowed'},405,origin)
  if(!rateLimit(req))return json({error:'Rate limit exceeded'},429,origin)
  let payload:ChatRequest
  try{payload=await req.json() as ChatRequest}catch{return json({error:'Invalid JSON'},400,origin)}
  if(typeof payload.message!=='string'||payload.message.length<1||payload.message.length>1000||!isLang(payload.language)||!Array.isArray(payload.history))return json({error:'Invalid request'},400,origin)
  const message=payload.message.trim()
  if(!message)return json({error:'Empty message'},400,origin)
  const showEmergency=isEmergency(message)
  if(showEmergency){const response:ChatResponse={answer:safetyAnswer(payload.language),sources:[],showEmergency:true,suggestedRoute:'/emergency'};return json(response,200,origin)}
  const entries=retrieve(message,payload.language,payload.professionId??'common-citizen')
  if(entries.length===0)return json({answer:fallback(payload.language),sources:[],showEmergency:false})
  const apiKey=Deno.env.get('OPENAI_API_KEY'),model=Deno.env.get('OPENAI_MODEL')
  if(!apiKey||!model)return json({answer:fallback(payload.language),sources:[],showEmergency:false})
  const lang=languageName(payload.language)
  const system=systemPrompt.replace('{{language}}',lang).replace('{{retrieved_entries_with_sources}}',entries.map(entry=>`[${entry.id}] ${entry.text}`).join('\n\n'))
  const history=payload.history.slice(-6).filter(item=>item&&(['user','assistant'] as string[]).includes(item.role)&&typeof item.content==='string').map(item=>({role:item.role,content:item.content.slice(0,1000)}))
  try{
    const upstream=await fetch(openAiUrl,{method:'POST',headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json'},body:JSON.stringify({model,messages:[{role:'system',content:system},...history,{role:'user',content:message}],temperature:0.2,max_tokens:500})})
    if(!upstream.ok)return json({answer:fallback(payload.language),sources:[],showEmergency:false},503,origin)
    const data=await upstream.json() as {choices?:{message?:{content?:string}}[]}
    const answer=data.choices?.[0]?.message?.content?.trim()
    if(!answer)return json({answer:fallback(payload.language),sources:[],showEmergency:false},503,origin)
    const response:ChatResponse={answer,sources:entries.map(item=>item.id),showEmergency:false,suggestedRoute:routeFor(entries)}
    return json(response,200,origin)
  }catch{return json({answer:fallback(payload.language),sources:[],showEmergency:false},503,origin)}
})
