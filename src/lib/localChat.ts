import { allRights, places, professions } from '../data/rights'
import { complaintCategories, complaintResults } from '../data/complaints'
import type { ChatResponse, Lang, Right } from '../types'

interface LocalEntry {
  id: string
  route: string
  matchTitles: string[]
  searchable: string
}

const stopWords = new Set([
  'a','an','and','are','about','can','do','for','from','help','how','i','in','is','it','me','my','of','on','or','please','the','to','what','when','where','who','with','you',
  'क्या','कैसे','कब','कहाँ','कौन','को','की','का','के','में','है','हैं','मुझे','मेरी','मेरा','और','या','से','पर','लिए','बताएं','बताइए',
  'काय','कसे','कधी','कुठे','कोण','मला','माझे','माझी','माझा','आहे','आहेत','आणि','किंवा','मध्ये','साठी','वर','बद्दल','सांगा',
])

const copy: Record<Lang, { lead: string; steps: string; contact: string; documents: string; source: string; pending: string; disclaimer: string; unknown: string; greeting: string; safety: string }> = {
  en: {
    lead: 'From the NyaySaathi guide: ', steps: 'Suggested steps listed in the guide:', contact: 'Where the guide says to contact:', documents: 'Keep:', source: 'Source listed in the app:', pending: 'This app entry is a draft and has not been legally verified. Confirm current rules and deadlines with an official source or call 15100 for free legal aid.', disclaimer: 'General information, not legal advice.', unknown: 'I could not find a matching guide for that question. I can help with cyber or UPI fraud, unpaid wages, consumer complaints, police or FIR issues, and rent or deposit problems. Describe the issue without sharing personal details, or call 15100 for free legal aid. The app’s legal content is still awaiting review.', greeting: 'Hello! I can help you find practical next steps in NyaySaathi’s rights and complaint guides. Ask about a specific issue, such as UPI fraud, unpaid wages, a refused FIR, a consumer complaint, or a rent deposit. Please do not share private details.', safety: 'If you are in immediate danger, call 112 now. If relevant, call Women Helpline 181, Childline 1098, or Tele-MANAS 14416. Do not share personal details here. General information, not legal advice.',
  },
  hi: {
    lead: 'NyaySaathi गाइड के अनुसार: ', steps: 'गाइड में दिए गए सुझाए गए कदम:', contact: 'गाइड के अनुसार यहाँ संपर्क करें:', documents: 'ये चीज़ें संभालकर रखें:', source: 'ऐप में दिया स्रोत:', pending: 'यह ऐप प्रविष्टि प्रारंभिक मसौदा है और इसकी कानूनी पुष्टि नहीं हुई है। मौजूदा नियम और समय-सीमा आधिकारिक स्रोत से जाँचें या निःशुल्क कानूनी सहायता के लिए 15100 पर कॉल करें।', disclaimer: 'यह सामान्य जानकारी है, कानूनी सलाह नहीं।', unknown: 'इस सवाल के लिए मुझे गाइड में मिलती-जुलती जानकारी नहीं मिली। मैं UPI धोखाधड़ी, वेतन न मिलने, उपभोक्ता शिकायत, पुलिस या FIR की समस्या, और किराया या जमा राशि के मुद्दों में मदद कर सकता हूँ। निजी जानकारी साझा किए बिना समस्या बताएँ, या निःशुल्क कानूनी सहायता के लिए 15100 पर कॉल करें। ऐप की कानूनी सामग्री की समीक्षा अभी बाकी है।', greeting: 'नमस्ते! मैं NyaySaathi की अधिकार और शिकायत गाइड से अगले कदम ढूँढने में मदद कर सकता हूँ। UPI धोखाधड़ी, वेतन न मिलना, FIR दर्ज न होना, उपभोक्ता शिकायत या किराये की जमा राशि जैसी समस्या पूछें। निजी जानकारी साझा न करें।', safety: 'अगर आप तुरंत खतरे में हैं, तो अभी 112 पर कॉल करें। ज़रूरत हो तो महिला हेल्पलाइन 181, Childline 1098 या Tele-MANAS 14416 पर कॉल करें। यहाँ निजी जानकारी साझा न करें। यह सामान्य जानकारी है, कानूनी सलाह नहीं।',
  },
  mr: {
    lead: 'NyaySaathi मार्गदर्शिकेनुसार: ', steps: 'मार्गदर्शिकेत दिलेली सुचवलेली पावले:', contact: 'मार्गदर्शिकेनुसार येथे संपर्क करा:', documents: 'या गोष्टी जतन करा:', source: 'अॅपमध्ये दिलेला स्रोत:', pending: 'ही अॅपमधील नोंद प्रारूप आहे; तिची कायदेशीर पडताळणी झालेली नाही. सध्याचे नियम आणि मुदती अधिकृत स्रोताकडून तपासा किंवा मोफत कायदेशीर मदतीसाठी 15100 वर कॉल करा.', disclaimer: 'ही सामान्य माहिती आहे, कायदेशीर सल्ला नाही.', unknown: 'या प्रश्नासाठी जुळणारी मार्गदर्शिका मला सापडली नाही. UPI फसवणूक, वेतन न मिळणे, ग्राहक तक्रार, पोलीस किंवा FIR समस्या, आणि भाडे किंवा ठेव रकमेबद्दल मी मदत करू शकतो. वैयक्तिक माहिती न देता समस्या सांगा किंवा मोफत कायदेशीर मदतीसाठी 15100 वर कॉल करा. अॅपमधील कायदेशीर मजकुराची पडताळणी बाकी आहे.', greeting: 'नमस्कार! NyaySaathi मधील हक्क आणि तक्रार मार्गदर्शिकांमधून पुढची पावले शोधण्यात मी मदत करू शकतो. UPI फसवणूक, वेतन न मिळणे, FIR नोंदवण्यास नकार, ग्राहक तक्रार किंवा भाडे ठेव याबद्दल विचारा. वैयक्तिक माहिती देऊ नका.', safety: 'तुम्ही तातडीच्या धोक्यात असल्यास आत्ताच 112 वर कॉल करा. गरजेनुसार महिला हेल्पलाइन 181, Childline 1098 किंवा Tele-MANAS 14416 वर कॉल करा. येथे वैयक्तिक माहिती देऊ नका. ही सामान्य माहिती आहे, कायदेशीर सल्ला नाही.',
  },
}

function normalize(text: string) {
  return text.normalize('NFC').toLocaleLowerCase()
}

function tokens(text: string) {
  return [...new Set(normalize(text).match(/[\p{L}\p{N}]+/gu) ?? [])].filter(token => token.length > 1 && !stopWords.has(token))
}

function score(query: string, queryTokens: string[], entry: LocalEntry) {
  const titleText = normalize(entry.matchTitles.join(' '))
  const searchableText = normalize(entry.searchable)
  const queryText = normalize(query.trim())
  let score = 0
  let titleHits = 0
  for (const token of queryTokens) {
    const titleHit = titleText.includes(token)
    if (titleHit) {
      titleHits += 1
      score += token.length > 3 ? 3 : 2
    } else if (searchableText.includes(token)) {
      score += 1
    }
  }
  if (queryText.length > 4 && titleText.includes(queryText)) score += 5
  return titleHits > 0 && score >= 3 ? score : 0
}

function rightRoute(right: Right) {
  const profession = professions.find(item => item.rights.some(candidate => candidate.id === right.id))
  if (profession) return `/work-rights/${profession.id}`
  const place = places.find(item => item.rights.some(candidate => candidate.id === right.id))
  return place ? `/everyday-rights/${place.id}` : '/rights'
}

function rightEntry(right: Right): LocalEntry {
  return {
    id: right.id,
    route: rightRoute(right),
    matchTitles: [...Object.values(right.title), ...Object.values(right.tags)],
    searchable: `${Object.values(right.title).join(' ')} ${Object.values(right.tags).join(' ')} ${Object.values(right.youCan).join(' ')} ${Object.values(right.ifViolated).flat().join(' ')} ${right.source.law}`,
  }
}

function buildEntries(): LocalEntry[] {
  const rights = allRights.map(rightEntry)
  const complaints = complaintResults.map(result => {
    const problemLabels = complaintCategories.flatMap(category => category.problems.filter(problem => problem.resultId === result.id).flatMap(problem => [
      ...Object.values(problem.label), ...(problem.question ? Object.values(problem.question.text) : []), ...Object.values(category.label),
    ]))
    return {
      id: result.id,
      route: `/complain/result/${result.id}`,
      matchTitles: [...Object.values(result.title), ...problemLabels],
      searchable: `${Object.values(result.title).join(' ')} ${problemLabels.join(' ')} ${Object.values(result.doNow).flat().join(' ')} ${Object.values(result.whoToApproach).flat().join(' ')} ${Object.values(result.documents).flat().join(' ')} ${result.source.map(source => source.law).join(' ')}`,
    }
  })
  return [...complaints, ...rights]
}

const entries = buildEntries()

function renderEntry(entry: LocalEntry, language: Lang): string {
  const words = copy[language]
  const result = complaintResults.find(item => item.id === entry.id)
  if (result) {
    const steps = result.doNow[language].slice(0, 4).map((text, index) => `${index + 1}. ${text}`).join('\n')
    const contacts = result.whoToApproach[language].slice(0, 2).map(text => `• ${text}`).join('\n')
    const documents = result.documents[language].slice(0, 2).map(text => `• ${text}`).join('\n')
    const source = result.source.map(item => item.section ? `${item.law}, ${item.section}` : item.law).join('; ')
    return `${words.lead}${result.title[language]}\n\n${words.steps}\n${steps}\n\n${words.contact}\n${contacts}\n\n${words.documents}\n${documents}\n\n${words.source} ${source}\n\n${words.pending}\n${words.disclaimer}`
  }
  const right = allRights.find(item => item.id === entry.id)!
  const steps = right.ifViolated[language].slice(0, 3).map((text, index) => `${index + 1}. ${text}`).join('\n')
  const source = right.source.section ? `${right.source.law}, ${right.source.section}` : right.source.law
  return `${words.lead}${right.title[language]}\n\n${right.youCan[language]}\n\n${words.steps}\n${steps}\n\n${words.source} ${source}\n\n${words.pending}\n${words.disclaimer}`
}

export function localChatAnswer(message: string, language: Lang): ChatResponse | null {
  const normalized = normalize(message)
  const queryTokens = tokens(message)
  if (/^(hello|hey|hi|namaste|नमस्ते|नमस्कार)[\s!.?]*$/u.test(normalized)) {
    return { answer: copy[language].greeting, sources: [], showEmergency: false }
  }
  if (queryTokens.length === 0) return null
  const match = entries
    .map(entry => ({ entry, score: score(message, queryTokens, entry) }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)[0]?.entry
  if (!match) return null
  return { answer: renderEntry(match, language), sources: [match.id], showEmergency: false, suggestedRoute: match.route }
}

export function localUnknownAnswer(language: Lang): ChatResponse {
  return { answer: copy[language].unknown, sources: [], showEmergency: false }
}

export function localSafetyAnswer(language: Lang): ChatResponse {
  return { answer: copy[language].safety, sources: [], showEmergency: true, suggestedRoute: '/emergency' }
}
