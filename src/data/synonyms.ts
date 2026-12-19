import type { L10n } from '../types'
import { l } from '../types'

export const synonyms: Record<string,L10n> = {
  fir:l('complaint, police report, police, FIR','शिकायत, पुलिस रिपोर्ट, एफआईआर','तक्रार, पोलीस अहवाल, FIR'),
  fuel:l('petrol, diesel, petrol pump','पेट्रोल, डीज़ल, पेट्रोल पंप','पेट्रोल, डिझेल, पेट्रोल पंप'),
  salary:l('wages, pay, unpaid wages','वेतन, मज़दूरी, बकाया वेतन','पगार, वेतन, थकीत वेतन'),
  deposit:l('advance, security money, rent deposit','जमा राशि, सिक्योरिटी मनी, किराया','ठेव, अनामत रक्कम, भाडे'),
  'cheated online':l('fraud, scam, UPI, OTP, cyber','धोखाधड़ी, ठगी, UPI, OTP, साइबर','फसवणूक, घोटाळा, UPI, OTP, सायबर'),
  landlord:l('owner, rent, house owner','मकान मालिक, किराया, घर मालिक','घरमालक, भाडे, मालक'),
  refund:l('money back, return money','पैसे वापस, रिफ़ंड','पैसे परत, परतावा'),
  'पगार':l('salary, wages, pay','वेतन','पगार'),
  'पुलिस':l('police, FIR','पुलिस, एफआईआर','पोलीस, FIR'),
}
