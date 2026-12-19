import { getJSON,setJSON } from './storage'
type FeedbackCounts=Record<string,{yes:number;no:number}>
export function saveFeedback(contentId:string,helpful:boolean):void {
  const values=getJSON<FeedbackCounts>('ns.feedback')??{}
  const current=values[contentId]??{yes:0,no:0}
  values[contentId]={...current,[helpful?'yes':'no']:current[helpful?'yes':'no']+1}
  setJSON('ns.feedback',values)
}
