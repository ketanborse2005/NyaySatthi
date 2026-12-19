import { useEffect, useRef, type RefObject } from 'react'

export function useFocusTrap(ref:RefObject<HTMLElement|null>,onClose:()=>void){
  const closeRef=useRef(onClose);closeRef.current=onClose
  useEffect(()=>{
    const root=ref.current;if(!root)return
    const previous=document.activeElement as HTMLElement|null
    const selector='button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])'
    const focusable=()=>Array.from(root.querySelectorAll<HTMLElement>(selector)).filter(item=>!item.hasAttribute('aria-hidden'))
    focusable()[0]?.focus()
    const onKeyDown=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){event.preventDefault();closeRef.current();return}
      if(event.key!=='Tab')return
      const items=focusable();if(items.length===0){event.preventDefault();root.focus();return}
      const first=items[0],last=items[items.length-1]
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
    }
    document.addEventListener('keydown',onKeyDown)
    return()=>{document.removeEventListener('keydown',onKeyDown);previous?.focus?.()}
  },[ref])
}
