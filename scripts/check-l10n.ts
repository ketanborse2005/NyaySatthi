import { articles } from '../src/data/articles'
import { complaintCategories, complaintResults } from '../src/data/complaints'
import { helplines, portals } from '../src/data/emergency'
import { letterTemplates } from '../src/data/letters'
import { places, professions } from '../src/data/rights'
import { translations } from '../src/data/translations'

const languages=['en','hi','mr'] as const
const errors:string[]=[]
function visit(value:unknown,path:string):void {
  if(Array.isArray(value)){value.forEach((item,index)=>visit(item,`${path}[${index}]`));return}
  if(!value||typeof value!=='object')return
  const record=value as Record<string,unknown>
  if(languages.every(lang=>lang in record)&&languages.some(lang=>typeof record[lang]!=='string'&& !Array.isArray(record[lang])))errors.push(`${path}: malformed localized value`)
  const isLocalized=languages.every(lang=>typeof record[lang]==='string'||Array.isArray(record[lang]))
  if(isLocalized){for(const lang of languages)if(!record[lang]||Array.isArray(record[lang])&&!record[lang].length)errors.push(`${path}.${lang}: missing localized content`);return}
  for(const [key,item] of Object.entries(record))visit(item,`${path}.${key}`)
}
for(const [key,value] of Object.entries(translations))visit(value,`translations.${key}`)
visit(places,'places');visit(professions,'professions');visit(articles,'articles');visit(complaintCategories,'complaintCategories');visit(complaintResults,'complaintResults');visit(helplines,'helplines');visit(portals,'portals');visit(letterTemplates,'letterTemplates')
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}else console.log(`All localized entries include en/hi/mr (${places.length} places, ${professions.length} professions, ${complaintCategories.length} complaint categories).`)
