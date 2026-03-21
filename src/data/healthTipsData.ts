import {
  Phone, Hand, Droplets, ShowerHead, Trash2, Heart, Baby, Syringe,
  ThermometerSun, Sun, Cloud, Wind, Apple, Utensils, Egg,
  Shield, Stethoscope, Scissors, Flame, AlertTriangle, Users,
  Activity, Eye, Scale, Calendar, Pill, Salad, Milk,
  type LucideIcon,
} from "lucide-react";

export interface HealthCategory {
  id: string;
  titleMr: string;
  titleEn: string;
  icon: LucideIcon;
  color: "red" | "blue" | "pink" | "purple" | "amber" | "green" | "teal" | "orange" | "cyan" | "rose";
  items: HealthTipItem[];
}

export interface HealthTipItem {
  icon: LucideIcon;
  titleMr: string;
  titleEn: string;
  descMr: string;
  descEn: string;
  color: "blue" | "cyan" | "teal" | "amber" | "green" | "purple" | "pink" | "rose" | "orange" | "red";
}

export const HEALTH_CATEGORIES: HealthCategory[] = [
  {
    id: "emergency",
    titleMr: "आपत्कालीन क्रमांक",
    titleEn: "Emergency Numbers",
    icon: Phone,
    color: "red",
    items: [],
  },
  {
    id: "hygiene",
    titleMr: "दैनंदिन स्वच्छता",
    titleEn: "Daily Hygiene",
    icon: Hand,
    color: "blue",
    items: [
      { icon: Hand, titleMr: "साबणाने हात धुवा", titleEn: "Wash Hands with Soap", descMr: "जेवणापूर्वी, शौचानंतर, बाळाला स्पर्श करण्यापूर्वी 20 सेकंद हात धुवा", descEn: "Before eating, after toilet, before touching baby — wash 20 seconds", color: "blue" },
      { icon: Droplets, titleMr: "स्वच्छ पाणी प्या", titleEn: "Drink Clean Water", descMr: "पिण्यापूर्वी पाणी उकळा किंवा फिल्टर करा. झाकून ठेवा", descEn: "Boil or filter water before drinking. Keep covered", color: "cyan" },
      { icon: ShowerHead, titleMr: "दररोज आंघोळ करा", titleEn: "Bathe Daily", descMr: "स्वच्छ कपडे घाला, नखे कापा", descEn: "Wear clean clothes, trim nails", color: "teal" },
      { icon: Trash2, titleMr: "कचरा व्यवस्थापन", titleEn: "Waste Disposal", descMr: "कचरा कुंडीत टाका, ओला-सुका वेगळा करा", descEn: "Use dustbin, separate wet & dry waste", color: "green" },
    ],
  },
  {
    id: "women",
    titleMr: "महिला आरोग्य",
    titleEn: "Women's Health",
    icon: Heart,
    color: "pink",
    items: [
      { icon: Heart, titleMr: "गरोदरपणाची काळजी (ANC)", titleEn: "Pregnancy Care (ANC)", descMr: "4 ANC भेटी अनिवार्य: 3रा, 6वा, 8वा, 9वा महिना. रक्त, BP तपासा", descEn: "4 ANC visits mandatory. Check blood, BP at 3rd, 6th, 8th, 9th month", color: "pink" },
      { icon: Stethoscope, titleMr: "सुरक्षित प्रसूती", titleEn: "Safe Delivery", descMr: "रुग्णालयात प्रसूती करा. JSY अंतर्गत ₹1,400 मिळतात", descEn: "Deliver at hospital. Get ₹1,400 under JSY scheme", color: "rose" },
      { icon: Baby, titleMr: "प्रसूतीनंतर काळजी", titleEn: "Postnatal Care", descMr: "6 आठवडे स्तनपान, बाळाला उबदार ठेवा, तपासणी करा", descEn: "Breastfeed 6 weeks, keep baby warm, regular checkups", color: "purple" },
      { icon: Shield, titleMr: "कुटुंब नियोजन", titleEn: "Family Planning", descMr: "PHC मध्ये मोफत सल्ला आणि साधने उपलब्ध", descEn: "Free advice & methods at PHC", color: "blue" },
    ],
  },
  {
    id: "child",
    titleMr: "बाल आरोग्य",
    titleEn: "Child Health",
    icon: Baby,
    color: "purple",
    items: [
      { icon: Syringe, titleMr: "लसीकरण वेळापत्रक", titleEn: "Vaccination Schedule", descMr: "BCG, OPV, DPT, Measles — सर्व लसी वेळेवर घ्या", descEn: "BCG, OPV, DPT, Measles — take all vaccines on time", color: "purple" },
      { icon: Scale, titleMr: "कुपोषण लक्षणे", titleEn: "Malnutrition Signs", descMr: "वजन न वाढणे, केस तपकिरी होणे, सूज येणे", descEn: "Not gaining weight, hair turning brown, swelling", color: "orange" },
      { icon: Droplets, titleMr: "अतिसार व्यवस्थापन (ORS)", titleEn: "Diarrhea Management (ORS)", descMr: "1 लिटर पाणी + 1 पॅकेट ORS. प्रत्येक जुलाबानंतर द्या", descEn: "1 liter water + 1 ORS packet. Give after each loose motion", color: "blue" },
      { icon: Activity, titleMr: "वाढ निरीक्षण", titleEn: "Growth Monitoring", descMr: "दरमहिना अंगणवाडीत वजन मापा", descEn: "Weigh monthly at Anganwadi", color: "green" },
    ],
  },
  {
    id: "seasonal",
    titleMr: "हंगामी आजार",
    titleEn: "Seasonal Diseases",
    icon: ThermometerSun,
    color: "amber",
    items: [
      { icon: Cloud, titleMr: "पावसाळा: डेंग्यू / मलेरिया", titleEn: "Monsoon: Dengue / Malaria", descMr: "साचलेले पाणी काढा, मच्छरदाणी वापरा, ताप आल्यास तपासा", descEn: "Remove stagnant water, use mosquito net, test if fever", color: "blue" },
      { icon: Sun, titleMr: "उन्हाळा: उष्माघात", titleEn: "Summer: Heat Stroke", descMr: "भरपूर पाणी प्या, सावलीत राहा, ORS प्या", descEn: "Drink water, stay in shade, drink ORS", color: "amber" },
      { icon: Wind, titleMr: "हिवाळा: श्वसन संक्रमण", titleEn: "Winter: Respiratory Infections", descMr: "उबदार राहा, खोकताना तोंड झाका", descEn: "Stay warm, cover mouth while coughing", color: "teal" },
      { icon: Eye, titleMr: "लक्षणे दिसल्यास", titleEn: "If You See Symptoms", descMr: "ताप + अंगदुखी + पुरळ = लगेच डॉक्टरांकडे जा", descEn: "Fever + body pain + rash = go to doctor immediately", color: "red" },
    ],
  },
  {
    id: "nutrition",
    titleMr: "पोषण",
    titleEn: "Nutrition",
    icon: Apple,
    color: "green",
    items: [
      { icon: Utensils, titleMr: "संतुलित थाळी", titleEn: "Balanced Plate", descMr: "भात/रोटी + डाळ + भाजी + दूध/दही + फळ", descEn: "Rice/Roti + Dal + Vegetable + Milk/Curd + Fruit", color: "green" },
      { icon: Egg, titleMr: "लोहयुक्त अन्न (अॅनिमिया)", titleEn: "Iron-Rich Food (Anemia)", descMr: "पालक, गूळ, अंडी, खजूर खा. IFA गोळ्या घ्या", descEn: "Eat spinach, jaggery, eggs, dates. Take IFA tablets", color: "orange" },
      { icon: Baby, titleMr: "बाल पोषण", titleEn: "Child Nutrition", descMr: "6 महिन्यांनंतर अर्धवट मसलेले अन्न द्या. स्तनपान सुरू ठेवा", descEn: "After 6 months give mashed food. Continue breastfeeding", color: "purple" },
      { icon: Salad, titleMr: "गरोदरपणातील आहार", titleEn: "Pregnancy Diet", descMr: "अतिरिक्त आहार घ्या — दूध, अंडी, हिरव्या भाज्या, फळे", descEn: "Extra food — milk, eggs, green veggies, fruits", color: "pink" },
    ],
  },
  {
    id: "covid",
    titleMr: "कोविड / श्वसन",
    titleEn: "COVID / Respiratory",
    icon: Shield,
    color: "teal",
    items: [
      { icon: Shield, titleMr: "मास्क वापरा", titleEn: "Wear Mask", descMr: "गर्दीत, रुग्णालयात मास्क वापरा. नाक-तोंड झाका", descEn: "Wear mask in crowds, hospitals. Cover nose & mouth", color: "teal" },
      { icon: Users, titleMr: "सुरक्षित अंतर", titleEn: "Social Distancing", descMr: "6 फूट अंतर ठेवा, हस्तांदोलन टाळा", descEn: "Keep 6 feet distance, avoid handshakes", color: "blue" },
      { icon: Stethoscope, titleMr: "तपासणी कधी करावी", titleEn: "When to Test", descMr: "ताप + खोकला + श्वास त्रास = लगेच तपासा", descEn: "Fever + cough + breathing trouble = test immediately", color: "red" },
    ],
  },
  {
    id: "firstaid",
    titleMr: "प्रथमोपचार",
    titleEn: "First Aid",
    icon: Pill,
    color: "orange",
    items: [
      { icon: Flame, titleMr: "भाजणे", titleEn: "Burns", descMr: "थंड पाण्याखाली 10 मिनिटे धरा. बर्फ लावू नका", descEn: "Hold under cold water 10 min. Don't apply ice", color: "orange" },
      { icon: Scissors, titleMr: "जखम / कापणे", titleEn: "Cuts & Wounds", descMr: "स्वच्छ कपड्याने दाबा, पट्टी लावा", descEn: "Press with clean cloth, apply bandage", color: "red" },
      { icon: AlertTriangle, titleMr: "सर्पदंश", titleEn: "Snake Bite", descMr: "हालचाल करू नका, लगेच 108 कॉल करा, विष शोषू नका", descEn: "Don't move, call 108 immediately, don't suck venom", color: "red" },
    ],
  },
  {
    id: "schemes",
    titleMr: "योजना आणि लाभ",
    titleEn: "Schemes & Benefits",
    icon: Calendar,
    color: "cyan",
    items: [],
  },
  {
    id: "asha",
    titleMr: "आशा कार्यकर्ती मदत",
    titleEn: "ASHA Worker Help",
    icon: Users,
    color: "rose",
    items: [
      { icon: Stethoscope, titleMr: "आरोग्य तपासणी", titleEn: "Health Checkups", descMr: "गरोदर महिला, नवजात शिशू, मुलांची तपासणी", descEn: "Checkups for pregnant women, newborns, children", color: "rose" },
      { icon: Syringe, titleMr: "लसीकरण सहाय्य", titleEn: "Vaccination Help", descMr: "लसीकरण वेळापत्रक सांगणे, केंद्रापर्यंत सोबत", descEn: "Guide vaccination schedule, accompany to center", color: "purple" },
      { icon: Calendar, titleMr: "योजना नोंदणी", titleEn: "Scheme Enrollment", descMr: "JSY, PMMVY, आयुष्मान भारत नोंदणी मदत", descEn: "Help enroll in JSY, PMMVY, Ayushman Bharat", color: "green" },
      { icon: Phone, titleMr: "संपर्क कसा करावा", titleEn: "How to Contact", descMr: "जवळच्या अंगणवाडीत किंवा PHC मध्ये विचारा", descEn: "Ask at nearest Anganwadi or PHC", color: "blue" },
    ],
  },
];

export const EMERGENCY_NUMBERS = [
  { number: "108", labelMr: "रुग्णवाहिका", labelEn: "Ambulance", color: "red" as const },
  { number: "181", labelMr: "महिला हेल्पलाइन", labelEn: "Women Helpline", color: "pink" as const },
  { number: "1098", labelMr: "बाल हेल्पलाइन", labelEn: "Child Helpline", color: "blue" as const },
  { number: "112", labelMr: "पोलीस / आपत्कालीन", labelEn: "Police / Emergency", color: "amber" as const },
];

export const ASHA_SERVICES = [
  { titleMr: "गरोदर महिलांची नोंदणी", titleEn: "Register pregnant women", icon: Heart },
  { titleMr: "लसीकरण वेळापत्रक", titleEn: "Vaccination schedule", icon: Syringe },
  { titleMr: "नवजात शिशू भेट", titleEn: "Newborn home visits", icon: Baby },
  { titleMr: "कुटुंब नियोजन सल्ला", titleEn: "Family planning advice", icon: Shield },
  { titleMr: "सरकारी योजनांमध्ये नोंदणी", titleEn: "Enroll in govt schemes", icon: Calendar },
  { titleMr: "आरोग्य शिक्षण", titleEn: "Health education", icon: Milk },
];
