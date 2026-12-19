import Fuse from 'fuse.js'
import type { Lang, L10n } from '../types'
import { places, professions } from '../data/rights'
import { articles } from '../data/articles'
import { complaintCategories } from '../data/complaints'
import { synonyms } from '../data/synonyms'

export type SearchGroup = 'Rights'|'Work rights'|'Complaints'|'Learn'
export interface SearchItem { id:string; title:string; subtitle:string; titleByLang?:L10n; subtitleByLang?:L10n; route:string; group:SearchGroup; icon:string; searchable:string[] }
const values=(x:L10n)=>Object.values(x)
const source:SearchItem[]=[]
for(const place of places) for(const right of place.rights) source.push({id:right.id,title:right.title.en,subtitle:place.name.en,titleByLang:right.title,subtitleByLang:place.name,route:`/everyday-rights/${place.id}#${right.id}`,group:'Rights',icon:place.icon,searchable:[...values(right.title),...values(right.youCan),...values(right.tags),...values(place.name)]})
for(const job of professions) for(const right of job.rights) source.push({id:right.id,title:right.title.en,subtitle:job.name.en,titleByLang:right.title,subtitleByLang:job.name,route:`/work-rights/${job.id}#${right.id}`,group:'Work rights',icon:job.icon,searchable:[...values(right.title),...values(right.youCan),...values(right.tags),...values(job.name)]})
for(const category of complaintCategories) for(const problem of category.problems) source.push({id:problem.id,title:problem.label.en,subtitle:category.label.en,titleByLang:problem.label,subtitleByLang:category.label,route:`/complain?cat=${category.id}&sub=${problem.id}`,group:'Complaints',icon:category.icon,searchable:[...values(problem.label),...values(category.label),category.id,problem.id]})
for(const article of articles) source.push({id:article.id,title:article.title.en,subtitle:article.summary.en,titleByLang:article.title,subtitleByLang:article.summary,route:`/learn/${article.id}`,group:'Learn',icon:article.icon,searchable:[...values(article.title),...values(article.summary),...Object.values(article.body).flat()]})
const fuse=new Fuse(source,{keys:['searchable','title','subtitle'],threshold:0.38,ignoreLocation:true,includeScore:true,minMatchCharLength:2})
export function searchContent(query:string,lang:Lang):Record<SearchGroup,SearchItem[]> {
  void lang
  const normalized=query.normalize('NFC').toLocaleLowerCase().trim().replace(/[^\p{L}\p{M}\p{N}\s]/gu,' ')
  const groups:Record<SearchGroup,SearchItem[]>={'Rights':[],'Work rights':[],'Complaints':[],'Learn':[]}
  if(!normalized) return groups
  const expanded=new Set([normalized])
  for(const [key,terms] of Object.entries(synonyms)) {
    const words=[key,...Object.values(terms).flatMap(v=>v.split(/[,،]/).map(s=>s.trim().toLocaleLowerCase()))]
    if(words.some(word=>normalized.includes(word)||word.includes(normalized))) words.forEach(word=>expanded.add(word))
  }
  const found=new Map<string,SearchItem>()
  for(const term of expanded) for(const item of fuse.search(term,{limit:60})) found.set(item.item.id,item.item)
  for(const item of found.values()) if(groups[item.group].length<8) groups[item.group].push(item)
  return groups
}
export function flatSearch(query:string,lang:Lang):SearchItem[] { void lang; return Object.values(searchContent(query,lang)).flat() }
