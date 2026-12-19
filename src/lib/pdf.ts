import type { Lang, LetterTemplate } from '../types'
import { localeFor } from './locale'
import { t } from '../data/translations'

export async function downloadLetter(template:LetterTemplate,values:Record<string,string>,lang:Lang,name:string):Promise<void> {
  const { jsPDF } = await import('jspdf')
  const doc=new jsPDF({unit:'pt',format:'a4'})
  const fontData=await loadDevanagariFont()
  if(fontData) { doc.addFileToVFS('NotoSansDevanagari.ttf',fontData); doc.addFont('NotoSansDevanagari.ttf','NotoSansDevanagari','normal'); doc.setFont('NotoSansDevanagari') }
  const today=new Intl.DateTimeFormat(localeFor[lang],{dateStyle:'long'}).format(new Date())
  const body=template.body[lang].replaceAll('{{name}}',name).replaceAll('{{date}}',today)
  const filled=body.replace(/{{(.*?)}}/g,(_,key:string)=>values[key.trim()]??'')
  const footer=t(lang,'letterDraftNote')
  doc.setFontSize(11)
  const lines=doc.splitTextToSize(filled,490)
  let y=62
  for(const line of lines){ if(y>740){doc.addPage();y=62} doc.text(line,56,y);y+=18 }
  y+=18
  doc.setFontSize(9)
  doc.text(doc.splitTextToSize(footer,490),56,Math.min(y,780))
  doc.save(`nyaysaathi-${template.id}.pdf`)
}
async function loadDevanagariFont():Promise<string|null> {
  try {
    const response=await fetch('/fonts/NotoSansDevanagari-Regular.ttf')
    if(!response.ok) return null
    const bytes=new Uint8Array(await response.arrayBuffer())
    let binary=''; for(const byte of bytes) binary+=String.fromCharCode(byte)
    return btoa(binary)
  } catch { return null }
}
