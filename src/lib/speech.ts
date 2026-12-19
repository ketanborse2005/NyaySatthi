import type { Lang } from '../types'
export function speak(text:string,lang:Lang):void {
  if(!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance=new SpeechSynthesisUtterance(text)
  utterance.lang=lang==='hi'?'hi-IN':lang==='mr'?'mr-IN':'en-IN'
  window.speechSynthesis.speak(utterance)
}
