import LanguageDropdown from "@/components/citizen/LanguageDropdown";
import { useLanguage } from "@/contexts/LanguageContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { ArrowLeft, AlertTriangle, CheckCircle2, Shield, Bug, Droplets, Wind, Heart, Baby, Activity, Thermometer } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

interface DiseaseGuide {
  id: string;
  titleKey: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  borderColor: string;
  symptoms: { en: string; mr: string; hi: string }[];
  prevention: { en: string; mr: string; hi: string }[];
  treatment: { en: string; mr: string; hi: string }[];
  emergency: { en: string; mr: string; hi: string };
}

const DISEASE_GUIDES: DiseaseGuide[] = [
  {
    id: "dengue", titleKey: "disease.dengue", icon: Bug,
    color: "text-red-600 dark:text-red-400", bgColor: "bg-red-50 dark:bg-red-500/8", borderColor: "border-red-200 dark:border-red-500/25",
    symptoms: [
      { en: "High fever (40°C/104°F)", mr: "तीव्र ताप (४०°C/१०४°F)", hi: "तेज बुखार (40°C/104°F)" },
      { en: "Severe headache and pain behind eyes", mr: "तीव्र डोकेदुखी आणि डोळ्यांमागे वेदना", hi: "तेज सिरदर्द और आंखों के पीछे दर्द" },
      { en: "Joint and muscle pain", mr: "सांधे आणि स्नायू दुखणे", hi: "जोड़ों और मांसपेशियों में दर्द" },
      { en: "Skin rash, nausea, vomiting", mr: "त्वचेवर पुरळ, मळमळ, उलट्या", hi: "त्वचा पर चकत्ते, मतली, उल्टी" },
    ],
    prevention: [
      { en: "Don't let water collect in pots, tyres, coolers", mr: "भांडी, टायर, कूलरमध्ये पाणी साचू देऊ नका", hi: "बर्तनों, टायरों, कूलरों में पानी जमा न होने दें" },
      { en: "Use mosquito nets and repellents", mr: "मच्छरदाणी आणि रिपेलेंट वापरा", hi: "मच्छरदानी और रिपेलेंट का प्रयोग करें" },
      { en: "Wear full-sleeve clothes", mr: "पूर्ण बाह्यांचे कपडे घाला", hi: "पूरी बाजू के कपड़े पहनें" },
      { en: "Keep surroundings clean and dry", mr: "आसपासचा परिसर स्वच्छ आणि कोरडा ठेवा", hi: "आसपास की जगह साफ और सूखी रखें" },
    ],
    treatment: [
      { en: "Visit doctor immediately if fever persists", mr: "ताप कायम राहिल्यास तात्काळ डॉक्टरांना भेटा", hi: "बुखार बना रहे तो तुरंत डॉक्टर से मिलें" },
      { en: "Drink plenty of fluids (water, ORS, juices)", mr: "भरपूर द्रव प्या (पाणी, ORS, रस)", hi: "खूब तरल पदार्थ पिएं (पानी, ORS, जूस)" },
      { en: "Take paracetamol for fever (NOT aspirin)", mr: "तापासाठी पॅरासिटामॉल घ्या (ऍस्पिरिन नाही)", hi: "बुखार के लिए पैरासिटामोल लें (एस्पिरिन नहीं)" },
    ],
    emergency: { en: "If bleeding from gums/nose, severe stomach pain, or persistent vomiting — go to hospital IMMEDIATELY", mr: "हिरड्या/नाकातून रक्तस्त्राव, तीव्र पोटदुखी, किंवा सतत उलट्या — तात्काळ रुग्णालयात जा", hi: "मसूड़ों/नाक से खून, तीव्र पेट दर्द, या लगातार उल्टी — तुरंत अस्पताल जाएं" },
  },
  {
    id: "malaria", titleKey: "disease.malaria", icon: Droplets,
    color: "text-blue-600 dark:text-blue-400", bgColor: "bg-blue-50 dark:bg-blue-500/8", borderColor: "border-blue-200 dark:border-blue-500/25",
    symptoms: [
      { en: "High fever with chills and sweating", mr: "थंडी वाजून ताप येणे आणि घाम", hi: "ठंड लगकर बुखार आना और पसीना" },
      { en: "Headache and body ache", mr: "डोकेदुखी आणि अंगदुखी", hi: "सिरदर्द और बदन दर्द" },
      { en: "Nausea, vomiting, diarrhea", mr: "मळमळ, उलट्या, जुलाब", hi: "मतली, उल्टी, दस्त" },
    ],
    prevention: [
      { en: "Sleep under insecticide-treated mosquito nets", mr: "कीटकनाशक मच्छरदाणीखाली झोपा", hi: "कीटनाशक मच्छरदानी के नीचे सोएं" },
      { en: "Use mosquito coils/repellents in evening", mr: "संध्याकाळी मच्छर कॉइल/रिपेलेंट वापरा", hi: "शाम को मच्छर कॉइल/रिपेलेंट का उपयोग करें" },
      { en: "Don't let stagnant water accumulate", mr: "साचलेले पाणी जमू देऊ नका", hi: "ठहरा हुआ पानी जमा न होने दें" },
    ],
    treatment: [
      { en: "Get blood test (RDT) at nearest health center", mr: "जवळच्या आरोग्य केंद्रात रक्त तपासणी (RDT) करा", hi: "नजदीकी स्वास्थ्य केंद्र पर रक्त जांच (RDT) कराएं" },
      { en: "Complete full course of anti-malarial medicine", mr: "मलेरियाविरोधी औषधाचा पूर्ण कोर्स पूर्ण करा", hi: "मलेरिया रोधी दवाई का पूरा कोर्स पूरा करें" },
    ],
    emergency: { en: "If high fever with confusion, seizures, or unconsciousness — EMERGENCY, go to hospital", mr: "तीव्र ताप गोंधळ, फिट, किंवा बेशुद्धी — आपत्कालीन, रुग्णालयात जा", hi: "तेज बुखार के साथ भ्रम, दौरे, या बेहोशी — आपातकालीन, अस्पताल जाएं" },
  },
  {
    id: "tb", titleKey: "disease.tb", icon: Wind,
    color: "text-purple-600 dark:text-purple-400", bgColor: "bg-purple-50 dark:bg-purple-500/8", borderColor: "border-purple-200 dark:border-purple-500/25",
    symptoms: [
      { en: "Cough lasting more than 2 weeks", mr: "२ आठवड्यांपेक्षा जास्त काळ खोकला", hi: "2 सप्ताह से अधिक खांसी" },
      { en: "Coughing blood or bloody sputum", mr: "रक्तमिश्रित खोकला किंवा थुंकी", hi: "खून या खूनी बलगम वाली खांसी" },
      { en: "Weight loss, night sweats, tiredness", mr: "वजन कमी होणे, रात्री घाम, थकवा", hi: "वजन कम होना, रात को पसीना, थकान" },
    ],
    prevention: [
      { en: "BCG vaccination for newborns", mr: "नवजात शिशूंसाठी BCG लसीकरण", hi: "नवजात शिशुओं के लिए BCG टीकाकरण" },
      { en: "Cover mouth when coughing", mr: "खोकताना तोंड झाका", hi: "खांसते समय मुंह ढकें" },
      { en: "Ensure good ventilation in rooms", mr: "खोल्यांमध्ये चांगली हवा खेळती ठेवा", hi: "कमरों में अच्छा वेंटिलेशन सुनिश्चित करें" },
    ],
    treatment: [
      { en: "TB is CURABLE! Complete 6-month DOTS treatment", mr: "TB बरा होतो! ६ महिन्यांचा DOTS उपचार पूर्ण करा", hi: "TB ठीक होता है! 6 महीने का DOTS इलाज पूरा करें" },
      { en: "All TB treatment is FREE at government hospitals", mr: "सर्व TB उपचार सरकारी रुग्णालयांमध्ये मोफत आहे", hi: "सभी TB उपचार सरकारी अस्पतालों में मुफ्त है" },
      { en: "NEVER stop medicine early — TB can become drug-resistant", mr: "कधीही औषध लवकर बंद करू नका — TB औषध-प्रतिरोधी होऊ शकतो", hi: "कभी दवाई जल्दी बंद न करें — TB दवा-प्रतिरोधी हो सकता है" },
    ],
    emergency: { en: "If coughing blood or severe breathing difficulty — go to hospital immediately", mr: "रक्तमिश्रित खोकला किंवा श्वास घेण्यात तीव्र अडचण — तात्काळ रुग्णालयात जा", hi: "खून की खांसी या गंभीर सांस की तकलीफ — तुरंत अस्पताल जाएं" },
  },
  {
    id: "diarrhea", titleKey: "disease.diarrhea", icon: Droplets,
    color: "text-amber-600 dark:text-amber-400", bgColor: "bg-amber-50 dark:bg-amber-500/8", borderColor: "border-amber-200 dark:border-amber-500/25",
    symptoms: [
      { en: "Loose or watery stools 3+ times a day", mr: "दिवसातून ३+ वेळा सैल किंवा पाणचट मल", hi: "दिन में 3+ बार ढीली या पानी जैसी मल" },
      { en: "Dehydration — dry mouth, less urine, weakness", mr: "निर्जलीकरण — कोरडे तोंड, कमी लघवी, अशक्तपणा", hi: "निर्जलीकरण — सूखा मुंह, कम पेशाब, कमजोरी" },
    ],
    prevention: [
      { en: "Drink only boiled or filtered water", mr: "फक्त उकळलेले किंवा गाळलेले पाणी प्या", hi: "केवल उबला या छना हुआ पानी पिएं" },
      { en: "Wash hands with soap before eating", mr: "जेवणापूर्वी साबणाने हात धुवा", hi: "खाने से पहले साबुन से हाथ धोएं" },
      { en: "Eat freshly cooked food only", mr: "फक्त ताजे शिजवलेले अन्न खा", hi: "केवल ताजा पका हुआ भोजन खाएं" },
    ],
    treatment: [
      { en: "Give ORS (Oral Rehydration Solution) immediately", mr: "तात्काळ ORS (ओरल रिहायड्रेशन सोल्यूशन) द्या", hi: "तुरंत ORS (ओरल रिहाइड्रेशन सॉल्यूशन) दें" },
      { en: "Continue breastfeeding for infants", mr: "अर्भकांसाठी स्तनपान सुरू ठेवा", hi: "शिशुओं के लिए स्तनपान जारी रखें" },
      { en: "Zinc supplements for children (20mg for 14 days)", mr: "मुलांसाठी झिंक पूरक (१४ दिवस २०mg)", hi: "बच्चों के लिए जिंक सप्लीमेंट (14 दिन 20mg)" },
    ],
    emergency: { en: "If child has sunken eyes, unable to drink, blood in stool — hospital IMMEDIATELY", mr: "मुलाचे डोळे खोल गेले, पाणी पिण्यास असमर्थ, मलात रक्त — तात्काळ रुग्णालय", hi: "बच्चे की आंखें धंसी हुई हों, पानी न पी सकें, मल में खून — तुरंत अस्पताल" },
  },
  {
    id: "diabetes", titleKey: "disease.diabetes", icon: Activity,
    color: "text-teal-600 dark:text-teal-400", bgColor: "bg-teal-50 dark:bg-teal-500/8", borderColor: "border-teal-200 dark:border-teal-500/25",
    symptoms: [
      { en: "Frequent urination, excessive thirst", mr: "वारंवार लघवी, अतिशय तहान", hi: "बार-बार पेशाब, अत्यधिक प्यास" },
      { en: "Unexplained weight loss, fatigue", mr: "अस्पष्ट वजन कमी होणे, थकवा", hi: "अस्पष्ट वजन कम होना, थकान" },
      { en: "Blurred vision, slow wound healing", mr: "धूसर दृष्टी, जखम हळू भरणे", hi: "धुंधली दृष्टि, घाव का धीरे भरना" },
    ],
    prevention: [
      { en: "Regular exercise (30 min daily walking)", mr: "नियमित व्यायाम (दररोज ३० मिनिटे चालणे)", hi: "नियमित व्यायाम (रोज 30 मिनट चलना)" },
      { en: "Reduce sugar and fried food intake", mr: "साखर आणि तळलेले अन्न कमी करा", hi: "चीनी और तला हुआ भोजन कम करें" },
      { en: "Get blood sugar tested regularly after age 30", mr: "३० वर्षांनंतर नियमित रक्तशर्करा तपासा", hi: "30 वर्ष की उम्र के बाद नियमित रक्त शर्करा जांच कराएं" },
    ],
    treatment: [
      { en: "Take prescribed medication regularly", mr: "डॉक्टरांनी दिलेली औषधे नियमित घ्या", hi: "निर्धारित दवाई नियमित रूप से लें" },
      { en: "Monitor blood sugar levels regularly", mr: "रक्तशर्करा पातळी नियमितपणे तपासा", hi: "रक्त शर्करा स्तर नियमित रूप से जांचें" },
      { en: "Follow a balanced diet plan", mr: "संतुलित आहार योजनेचे पालन करा", hi: "संतुलित आहार योजना का पालन करें" },
    ],
    emergency: { en: "If unconscious, seizures, or very high/low sugar — call 108 immediately", mr: "बेशुद्ध, फिट, किंवा अतिशय उच्च/कमी साखर — तात्काळ 108 वर कॉल करा", hi: "बेहोश, दौरे, या बहुत अधिक/कम शर्करा — तुरंत 108 पर कॉल करें" },
  },
  {
    id: "hypertension", titleKey: "disease.hypertension", icon: Thermometer,
    color: "text-rose-600 dark:text-rose-400", bgColor: "bg-rose-50 dark:bg-rose-500/8", borderColor: "border-rose-200 dark:border-rose-500/25",
    symptoms: [
      { en: "Often no symptoms (Silent killer)", mr: "बर्याचदा लक्षणे नसतात (सायलेंट किलर)", hi: "अक्सर कोई लक्षण नहीं (साइलेंट किलर)" },
      { en: "Headache, dizziness, nosebleeds", mr: "डोकेदुखी, चक्कर येणे, नाकातून रक्तस्त्राव", hi: "सिरदर्द, चक्कर आना, नाक से खून" },
      { en: "Shortness of breath, chest pain", mr: "श्वासाची कमतरता, छातीत दुखणे", hi: "सांस की कमी, छाती में दर्द" },
    ],
    prevention: [
      { en: "Reduce salt intake (less than 5g/day)", mr: "मीठ कमी करा (दिवसाला ५ ग्रॅमपेक्षा कमी)", hi: "नमक कम करें (प्रतिदिन 5 ग्राम से कम)" },
      { en: "Exercise regularly and maintain healthy weight", mr: "नियमित व्यायाम करा आणि निरोगी वजन राखा", hi: "नियमित व्यायाम करें और स्वस्थ वजन बनाए रखें" },
      { en: "Avoid tobacco and limit alcohol", mr: "तंबाखू टाळा आणि मद्यपान मर्यादित करा", hi: "तंबाकू से बचें और शराब सीमित करें" },
    ],
    treatment: [
      { en: "Take BP medicine daily as prescribed", mr: "डॉक्टरांच्या सल्ल्यानुसार दररोज BP औषध घ्या", hi: "डॉक्टर की सलाह के अनुसार रोज BP दवाई लें" },
      { en: "Check BP regularly (at least monthly)", mr: "BP नियमितपणे तपासा (किमान मासिक)", hi: "BP नियमित रूप से जांचें (कम से कम मासिक)" },
      { en: "NEVER stop medicine without doctor's advice", mr: "डॉक्टरांच्या सल्ल्याशिवाय कधीही औषध बंद करू नका", hi: "डॉक्टर की सलाह के बिना कभी दवाई बंद न करें" },
    ],
    emergency: { en: "If sudden severe headache, chest pain, or vision problems — CALL 108", mr: "अचानक तीव्र डोकेदुखी, छातीत दुखणे, किंवा दृष्टी समस्या — 108 वर कॉल करा", hi: "अचानक तीव्र सिरदर्द, छाती में दर्द, या दृष्टि समस्या — 108 पर कॉल करें" },
  },
  {
    id: "maternal", titleKey: "disease.maternal", icon: Heart,
    color: "text-pink-600 dark:text-pink-400", bgColor: "bg-pink-50 dark:bg-pink-500/8", borderColor: "border-pink-200 dark:border-pink-500/25",
    symptoms: [
      { en: "Bleeding or spotting during pregnancy", mr: "गरोदरपणात रक्तस्त्राव किंवा स्पॉटिंग", hi: "गर्भावस्था में रक्तस्राव या स्पॉटिंग" },
      { en: "Severe headache, blurred vision, swelling", mr: "तीव्र डोकेदुखी, धूसर दृष्टी, सूज", hi: "तीव्र सिरदर्द, धुंधली दृष्टि, सूजन" },
      { en: "High fever, painful urination", mr: "तीव्र ताप, वेदनादायक लघवी", hi: "तेज बुखार, दर्दनाक पेशाब" },
    ],
    prevention: [
      { en: "Complete all 4 ANC (antenatal) checkups", mr: "सर्व ४ ANC (गरोदरपण) तपासण्या पूर्ण करा", hi: "सभी 4 ANC (प्रसवपूर्व) जांच पूरी करें" },
      { en: "Take iron and folic acid tablets daily", mr: "दररोज लोह आणि फॉलिक ऍसिड गोळ्या घ्या", hi: "रोज आयरन और फोलिक एसिड की गोलियां लें" },
      { en: "Eat nutritious food, rest well", mr: "पौष्टिक अन्न खा, चांगली विश्रांती घ्या", hi: "पौष्टिक भोजन खाएं, अच्छी तरह आराम करें" },
      { en: "Deliver at hospital, not at home", mr: "रुग्णालयात प्रसूती करा, घरी नाही", hi: "अस्पताल में प्रसव करें, घर पर नहीं" },
    ],
    treatment: [
      { en: "Register pregnancy at PHC within first 3 months", mr: "पहिल्या ३ महिन्यांत PHC मध्ये गर्भधारणा नोंदणी करा", hi: "पहले 3 महीनों में PHC में गर्भावस्था पंजीकरण कराएं" },
      { en: "Take TT (Tetanus) vaccination as scheduled", mr: "वेळापत्रकानुसार TT (टिटॅनस) लसीकरण घ्या", hi: "निर्धारित समय पर TT (टिटनस) टीकाकरण लें" },
    ],
    emergency: { en: "Heavy bleeding, severe pain, no baby movement — RUSH TO HOSPITAL (call 102/108)", mr: "अतिशय रक्तस्त्राव, तीव्र वेदना, बाळाची हालचाल नाही — तात्काळ रुग्णालय (102/108 कॉल करा)", hi: "भारी रक्तस्राव, तीव्र दर्द, बच्चे की हलचल नहीं — तुरंत अस्पताल (102/108 कॉल करें)" },
  },
  {
    id: "childNutrition", titleKey: "disease.childNutrition", icon: Baby,
    color: "text-orange-600 dark:text-orange-400", bgColor: "bg-orange-50 dark:bg-orange-500/8", borderColor: "border-orange-200 dark:border-orange-500/25",
    symptoms: [
      { en: "Child not gaining weight or losing weight", mr: "मुलाचे वजन वाढत नाही किंवा कमी होत आहे", hi: "बच्चे का वजन नहीं बढ़ रहा या कम हो रहा है" },
      { en: "Thin arms/legs, swollen belly", mr: "पातळ हात/पाय, सुजलेले पोट", hi: "पतली बाहें/पैर, फूला हुआ पेट" },
      { en: "Frequent infections, slow development", mr: "वारंवार संक्रमण, हळू विकास", hi: "बार-बार संक्रमण, धीमा विकास" },
    ],
    prevention: [
      { en: "Exclusive breastfeeding for first 6 months", mr: "पहिल्या ६ महिन्यांसाठी केवळ स्तनपान", hi: "पहले 6 महीने केवल स्तनपान" },
      { en: "Start complementary food at 6 months", mr: "६ महिन्यांत पूरक आहार सुरू करा", hi: "6 महीने में पूरक आहार शुरू करें" },
      { en: "Regular weight monitoring at Anganwadi", mr: "अंगणवाडीत नियमित वजन तपासणी", hi: "आंगनवाड़ी में नियमित वजन निगरानी" },
      { en: "Give eggs, dal, green vegetables, milk daily", mr: "दररोज अंडी, डाळ, हिरव्या भाज्या, दूध द्या", hi: "रोज अंडे, दाल, हरी सब्जियां, दूध दें" },
    ],
    treatment: [
      { en: "Take child to Anganwadi for supplementary nutrition", mr: "पूरक पोषणासाठी मुलाला अंगणवाडीत घेऊन जा", hi: "पूरक पोषण के लिए बच्चे को आंगनवाड़ी ले जाएं" },
      { en: "Severely malnourished children need NRC (Nutrition Rehabilitation Center)", mr: "गंभीर कुपोषित मुलांना NRC (पोषण पुनर्वसन केंद्र) लागते", hi: "गंभीर कुपोषित बच्चों को NRC (पोषण पुनर्वास केंद्र) की जरूरत" },
    ],
    emergency: { en: "If child refuses food, is lethargic, or has swollen feet — take to hospital", mr: "मूल अन्न नाकारत असल्यास, सुस्त असल्यास, किंवा पाय सुजले — रुग्णालयात नेऊन जा", hi: "यदि बच्चा भोजन मना करे, सुस्त हो, या पैर सूजे हों — अस्पताल ले जाएं" },
  },
];

const HealthInfo = () => {
  const { t, lang } = useLanguage();
  const [selectedGuide, setSelectedGuide] = useState<DiseaseGuide | null>(null);

  const getText = (obj: { en: string; mr: string; hi: string }) => obj[lang] || obj.en;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Link to="/citizen" className="p-2 rounded-lg hover:bg-muted transition"><ArrowLeft className="w-5 h-5" /></Link>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-lg">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">{t("disease.title")}</h1>
            <p className="text-muted-foreground text-sm">{t("disease.subtitle")}</p>
          </div>
        </div>
        <LanguageDropdown />
      </motion.div>

      {/* Disease Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {DISEASE_GUIDES.map((guide, i) => {
          const Icon = guide.icon;
          return (
            <motion.div key={guide.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.04 }}
              className={`${guide.bgColor} border-2 ${guide.borderColor} rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group`}
              onClick={() => setSelectedGuide(guide)}>
              <div className={`w-12 h-12 rounded-xl bg-white/60 dark:bg-white/10 flex items-center justify-center mb-3 ${guide.color} group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6" />
              </div>
              <p className="font-bold text-sm text-foreground">{t(guide.titleKey)}</p>
              <p className="text-xs text-muted-foreground mt-1">{guide.symptoms.length} {t("disease.symptoms")} | {guide.prevention.length} {t("disease.prevention")}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Disease Detail Dialog */}
      <Dialog open={selectedGuide !== null} onOpenChange={() => setSelectedGuide(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedGuide && <selectedGuide.icon className="w-5 h-5" />}
              {selectedGuide ? t(selectedGuide.titleKey) : ""}
            </DialogTitle>
            <DialogDescription>{t("disease.subtitle")}</DialogDescription>
          </DialogHeader>
          {selectedGuide && (
            <div className="space-y-4 mt-4">
              {/* Symptoms */}
              <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20">
                <h4 className="font-bold text-sm mb-3 flex items-center gap-2 text-red-600 dark:text-red-400">
                  <AlertTriangle className="w-4 h-4" /> {t("disease.symptoms")}
                </h4>
                <ul className="space-y-2">
                  {selectedGuide.symptoms.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm"><span className="text-red-500">•</span>{getText(s)}</li>
                  ))}
                </ul>
              </div>

              {/* Prevention */}
              <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/20">
                <h4 className="font-bold text-sm mb-3 flex items-center gap-2 text-green-600 dark:text-green-400">
                  <CheckCircle2 className="w-4 h-4" /> {t("disease.prevention")}
                </h4>
                <ul className="space-y-2">
                  {selectedGuide.prevention.map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm"><span className="text-green-500">•</span>{getText(p)}</li>
                  ))}
                </ul>
              </div>

              {/* Treatment */}
              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                <h4 className="font-bold text-sm mb-3 flex items-center gap-2 text-blue-600 dark:text-blue-400">
                  <Shield className="w-4 h-4" /> {t("disease.treatment")}
                </h4>
                <ul className="space-y-2">
                  {selectedGuide.treatment.map((tr, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm"><span className="text-blue-500">•</span>{getText(tr)}</li>
                  ))}
                </ul>
              </div>

              {/* Emergency */}
              <div className="p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border-2 border-red-300 dark:border-red-500/30">
                <h4 className="font-bold text-sm mb-2 flex items-center gap-2 text-red-700 dark:text-red-400">
                  <AlertTriangle className="w-4 h-4" /> EMERGENCY
                </h4>
                <p className="text-sm font-medium text-red-700/80 dark:text-red-400/80">{getText(selectedGuide.emergency)}</p>
                <a href="tel:108" className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700 transition">
                  📞 Call 108
                </a>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default HealthInfo;
