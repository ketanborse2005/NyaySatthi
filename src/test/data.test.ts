import { describe,it,expect } from 'vitest'
import { places,professions,allRights } from '../data/rights'
import { complaintCategories,complaintResults } from '../data/complaints'
import { letterTemplates } from '../data/letters'
import { searchContent } from '../lib/search'
import { SPEC_DATE } from '../types'

describe('NyaySaathi seed data',()=>{
  it('includes all required places, professions, complaint categories, and sourced seed records',()=>{
    expect(places).toHaveLength(6);expect(professions).toHaveLength(12);expect(complaintCategories).toHaveLength(9)
    expect(complaintResults.length).toBeGreaterThanOrEqual(17)
    expect(allRights.every(item=>!!item.source.law&&!item.verified&&item.lastVerified===SPEC_DATE)).toBe(true)
  })
  it('keeps every localized field complete in the three MVP languages',()=>{
    const records=[...places.flatMap(p=>[p.name,p.tags,...p.rights.flatMap(r=>[r.title,r.youCan,r.tags,r.ifViolated])]),...professions.flatMap(p=>[p.name,...p.rights.flatMap(r=>[r.title,r.youCan,r.tags,r.ifViolated])])]
    for(const record of records)expect(Object.keys(record).sort()).toEqual(['en','hi','mr'])
  })
  it('routes every complaint problem to an unverified sourced result and available letter',()=>{
    const resultIds=new Set(complaintResults.map(result=>result.id))
    const templateIds=new Set(letterTemplates.map(template=>template.id))
    for(const category of complaintCategories)for(const problem of category.problems)expect(resultIds.has(problem.resultId),`${category.id}/${problem.id}`).toBe(true)
    for(const result of complaintResults){expect(result.source.length).toBeGreaterThan(0);expect(result.verified).toBe(false);expect(result.lastVerified).toBe(SPEC_DATE);if(result.letterTemplateId)expect(templateIds.has(result.letterTemplateId)).toBe(true)}
    for(const template of letterTemplates)expect(template.fields.length).toBeGreaterThanOrEqual(3)
  })
})

describe('search synonyms',()=>{
  it.each(['fir','fuel','salary not paid','deposit','cheated online','पगार','पुलिस','पोलीस'])('finds relevant results for %s',query=>{
    const groups=searchContent(query,'en');expect(Object.values(groups).flat().length).toBeGreaterThan(0)
  })
})
