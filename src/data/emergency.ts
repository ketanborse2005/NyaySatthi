import type { Helpline, Portal } from '../types'
import { l, SPEC_DATE } from '../types'

const review = { verified:false, lastVerified:SPEC_DATE }
export const helplines: Helpline[] = [
  {id:'emergency',name:l('Emergency (police / fire / ambulance)','आपातकाल (पुलिस / अग्निशमन / एम्बुलेंस)','आपत्कालीन मदत (पोलीस / अग्निशमन / रुग्णवाहिका)'),number:'112',group:'Immediate danger',...review},
  {id:'ambulance',name:l('Ambulance','एम्बुलेंस','रुग्णवाहिका'),number:'102 / 108',group:'Immediate danger',...review},
  {id:'women',name:l('Women Helpline','महिला हेल्पलाइन','महिला हेल्पलाइन'),number:'181',group:'Women & children',...review},
  {id:'women-1091',name:l('Women in distress (verify)','संकट में महिलाएँ (जाँचें)','संकटातील महिला (पडताळा)'),number:'1091',group:'Women & children',...review},
  {id:'child',name:l('Childline','चाइल्डलाइन','चाइल्डलाइन'),number:'1098',group:'Women & children',...review},
  {id:'cyber',name:l('National Cyber Crime Helpline','राष्ट्रीय साइबर अपराध हेल्पलाइन','राष्ट्रीय सायबर गुन्हे हेल्पलाइन'),number:'1930',group:'Cyber & money',...review},
  {id:'consumer',name:l('National Consumer Helpline','राष्ट्रीय उपभोक्ता हेल्पलाइन','राष्ट्रीय ग्राहक हेल्पलाइन'),number:'1915',group:'Consumer',...review},
  {id:'legal-aid',name:l('NALSA free legal aid','NALSA निःशुल्क कानूनी सहायता','NALSA मोफत कायदेशीर मदत'),number:'15100',group:'Legal aid',...review},
  {id:'mental-health',name:l('Tele-MANAS','टेली-मानस','टेली-मानस'),number:'14416',group:'Mental health',...review},
  {id:'elderline',name:l('Elderline','एल्डरलाइन','एल्डरलाइन'),number:'14567',group:'Elders',...review},
  {id:'rail',name:l('Rail Madad','रेल मदद','रेल मदत'),number:'139',group:'Railways',...review},
  {id:'acb',name:l('Maharashtra Anti-Corruption Bureau (verify)','महाराष्ट्र भ्रष्टाचार निरोधक ब्यूरो (जाँचें)','महाराष्ट्र लाचलुचपत प्रतिबंधक विभाग (पडताळा)'),number:'1064',group:'Anti-corruption (MH)',...review},
  {id:'kisan',name:l('Kisan Call Centre','किसान कॉल सेंटर','किसान कॉल सेंटर'),number:'1800-180-1551',group:'Agriculture',...review},
]
export const portals: Portal[] = [
  {id:'cyber-portal',name:l('National Cyber Crime Reporting Portal','राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल','राष्ट्रीय सायबर गुन्हे नोंद पोर्टल'),url:'https://cybercrime.gov.in',for:l('Report cyber crime and online fraud.','साइबर अपराध और ऑनलाइन धोखाधड़ी की रिपोर्ट करें।','सायबर गुन्हा आणि ऑनलाइन फसवणूक नोंदवा.')},
  {id:'consumer-portal',name:l('National Consumer Helpline','राष्ट्रीय उपभोक्ता हेल्पलाइन','राष्ट्रीय ग्राहक हेल्पलाइन'),url:'https://consumerhelpline.gov.in',for:l('Consumer help and complaints.','उपभोक्ता सहायता और शिकायतें।','ग्राहक मदत आणि तक्रारी.')},
  {id:'nalsa',name:l('NALSA','NALSA','NALSA'),url:'https://nalsa.gov.in',for:l('Free legal aid information.','निःशुल्क कानूनी सहायता की जानकारी।','मोफत कायदेशीर मदतीची माहिती.')},
  {id:'cpgrams',name:l('CPGRAMS','CPGRAMS','CPGRAMS'),url:'https://pgportal.gov.in',for:l('Central public grievance portal.','केंद्रीय सार्वजनिक शिकायत पोर्टल।','केंद्रीय सार्वजनिक तक्रार पोर्टल.')},
  {id:'rti',name:l('RTI Online','RTI ऑनलाइन','RTI ऑनलाइन'),url:'https://rtionline.gov.in',for:l('Central RTI applications.','केंद्रीय RTI आवेदन।','केंद्रीय RTI अर्ज.')},
  {id:'edaakhil',name:l('e-Daakhil','ई-दाखिल','ई-दाखिल'),url:'https://edaakhil.nic.in',for:l('Consumer filing portal.','उपभोक्ता शिकायत दाखिल करने का पोर्टल।','ग्राहक तक्रार दाखल करण्याचे पोर्टल.')},
  {id:'rbi-ombudsman',name:l('RBI Integrated Ombudsman','RBI एकीकृत लोकपाल','RBI एकात्मिक लोकपाल'),url:'https://cms.rbi.org.in',for:l('Bank complaint escalation.','बैंक शिकायत आगे बढ़ाने के लिए।','बँक तक्रार पुढे नेण्यासाठी.')},
  {id:'shebox',name:l('SHe-Box','SHe-Box','SHe-Box'),url:'https://shebox.wcd.gov.in',for:l('Workplace harassment complaints.','कार्यस्थल उत्पीड़न की शिकायतें।','कामाच्या ठिकाणी छळाच्या तक्रारी.')},
  {id:'aaple-sarkar',name:l('Aaple Sarkar','आपले सरकार','आपले सरकार'),url:'https://aaplesarkar.mahaonline.gov.in',for:l('Maharashtra public services.','महाराष्ट्र की सार्वजनिक सेवाएँ।','महाराष्ट्रातील सार्वजनिक सेवा.')},
  {id:'eshram',name:l('e-Shram','ई-श्रम','ई-श्रम'),url:'https://eshram.gov.in',for:l('Worker registration and schemes.','श्रमिक पंजीकरण और योजनाएँ।','कामगार नोंदणी आणि योजना.')},
  {id:'rail-madad',name:l('Rail Madad','रेल मदद','रेल मदत'),url:'https://railmadad.indianrailways.gov.in',for:l('Railway complaints and help.','रेलवे शिकायत और सहायता।','रेल्वे तक्रारी आणि मदत.')},
  {id:'pmfby',name:l('Pradhan Mantri Fasal Bima Yojana','प्रधानमंत्री फसल बीमा योजना','प्रधानमंत्री पीक विमा योजना'),url:'https://pmfby.gov.in',for:l('Crop insurance information.','फसल बीमा जानकारी।','पीक विमा माहिती.')},
]
