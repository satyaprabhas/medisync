/**
 * MediSync Universal Native Multilingual Translation Engine
 * 100% Self-Contained, No Google Translate, No External APIs, Offline Ready
 * Supports: English (en), Telugu / తెలుగు (te)
 */

(function () {
  const STORAGE_KEY = 'carenest_language';
  const SUPPORTED_LANGS = ['en', 'te'];

  // Master Telugu Dictionaries (Sorted by phrase length descending for compound matching)
  const SORTED_TE = [
  [
    "Disclaimer: MediSync is an informational and organizational wellness suite designed to assist patients in navigating healthcare details. It does not replace emergency clinical diagnosis, prescription alterations, or physician consultations. In life-threatening emergencies, please call your local emergency department immediately.",
    "గమనిక: మెడిసింక్ కేవలం సమాచార మరియు ఆరోగ్య నిర్వహణ సహాయం కోసం మాత్రమే. ఇది డాక్టర్ సలహాకు లేదా అత్యవసర వైద్య చికిత్సకు ప్రత్యామ్నాయం కాదు. అత్యవసర పరిస్థితుల్లో వెంటనే ఆసుపత్రిని లేదా 108/112 ను సంప్రదించండి."
  ],
  [
    "Immediately consume 15 grams of fast-acting sugar (e.g., 3 teaspoons of sugar dissolved in water, or 1/2 cup fruit juice). Rest for 15 minutes and re-check blood sugar. Repeat if still below 70 mg/dL. Notify doctor.",
    "వెంటనే 15 గ్రాముల చక్కెర (నీటిలో 3 చెంచాల చక్కెర లేదా అర కప్పు పండ్ల రసం) తీసుకోండి. 15 నిమిషాలు విశ్రాంతి తీసుకుని మళ్ళీ చక్కెర పరీక్షించండి. ఇంకా 70 కన్నా తక్కువుంటే మళ్ళీ తీసుకొని డాక్టర్‌కు తెలియజేయండి."
  ],
  [
    "This summary assistant is designed to simplify your hospital discharge records. Translation & interpretations are for reference only. Always adhere strictly to your attending physician's printed advice.",
    "ఈ సారాంశ సహాయకుడు మీ ఆసుపత్రి డిశ్చార్జ్ రికార్డులను సులభంగా అర్థం చేసుకోవడానికి మాత్రమే. అనువాదం కేవలం సూచనార్థం. ఎల్లప్పుడూ మీ డాక్టర్ ఇచ్చిన ముద్రిత సలహాను మాత్రమే అనుసరించండి."
  ],
  [
    "Enter any prescribed brand name or generic active salt in the search box above, or click one of the popular clinical chips below to compare authentic Jan Aushadhi generic equivalents and save up to 85%:",
    "ధృవీకరించిన జన్ ఔషధి జెనెరిక్ మందులను పోల్చి 85% వరకు పొదుపు చేయడానికి పైన బ్రాండ్ పేరు లేదా సాల్ట్ పేరును టైప్ చేయండి:"
  ],
  [
    "Healthy, practical, everyday home-cooked Indian meals tailored to your health conditions (Diabetes, Blood Pressure, Thyroid, Heart, etc.). Simple ingredients, easy terminology, and balanced nutrients.",
    "మీ ఆరోగ్య పరిస్థితులకు (మధుమేహం, రక్తపోటు, థైరాయిడ్, గుండె, మొదలైనవి) అనుకూలమైన ఆరోగ్యకరమైన, ఆచరణాత్మకమైన, రోజువారీ ఇంట్లో వండిన భారతీయ భోజనం. సాధారణ పదార్థాలు, సులభమైన పదాలు మరియు సమతుల్య పోషకాలు."
  ],
  [
    "Securely store, organize, preview, and manage your clinical records, hospital discharge summaries, laboratory reports, doctor prescriptions, and insurance claims in one central location.",
    "మీ వైద్య రికార్డులు, డిశ్చార్జ్ సారాంశాలు, ల్యాబ్ నివేదికలు, ప్రిస్క్రిప్షన్లు మరియు బీమా పత్రాలను ఒకే సురక్షిత ప్రదేశంలో భద్రపరచండి, చూడండి మరియు నిర్వహించండి."
  ],
  [
    "Explore scientifically verified, educational food guidelines for specific chronic health conditions. Check individual food safety or compare dual health conditions side-by-side.",
    "ప్రత్యేక ఆరోగ్య పరిస్థితుల కోసం ధృవీకరించిన ఆహార మార్గదర్శకాలను చూడండి లేదా రెండు వ్యాధులను కలిపి పోల్చుకోండి."
  ],
  [
    "Hospital care stabilizes the acute medical condition; strict adherence to this post-discharge regimen at home ensures permanent recovery and prevents hospital readmission.",
    "ఆసుపత్రి చికిత్స తక్షణ సమస్యను స్థిరపరుస్తుంది; ఇంట్లో ఈ డిశ్చార్జ్ నియమాలను కచ్చితంగా పాటించడం వల్ల శాశ్వతంగా కోలుకుని మళ్లీ ఆసుపత్రిలో చేరే పరిస్థితి రాదు."
  ],
  [
    "Managing multiple health conditions? Select two conditions to instantly see what is safe for both, what must be avoided, and clear clinician rules for conflicting foods:",
    "ఒకటి కంటే ఎక్కువ ఆరోగ్య సమస్యలు ఉన్నాయా? రెండింటికీ సురక్షితమైన ఆహారం మరియు నివారించాల్సిన వాటిని తెలుసుకోవడానికి రెండు పరిస్థితులను ఎంచుకోండి:"
  ],
  [
    "Stay ahead of weather-triggered illnesses, vector-borne infections, and seasonal risks with verified prevention protocols, self-care checklists, and emergency guidance.",
    "వాతావరణ మార్పుల వల్ల వచ్చే వ్యాధులు, దోమల ద్వారా వచ్చే ఇన్ఫెక్షన్లు మరియు కాలానుగుణ ప్రమాదాల నుండి ముందస్తు నివారణ పద్ధతులతో సురక్షితంగా ఉండండి."
  ],
  [
    "MediSync operates with client-side encrypted local storage in demonstration mode. No unencrypted personal medical data is transmitted to unauthorized external servers.",
    "మెడిసింక్ మీ బ్రౌజర్‌లో సురక్షిత లోకల్ స్టోరేజ్‌తో పనిచేస్తుంది. అనుమతి లేని బాహ్య సర్వర్లకు ఎటువంటి వ్యక్తిగత వైద్య సమాచారం పంపబడదు."
  ],
  [
    "Throbbing ache, tightness, or spreading heat in your left or right calf muscles. This is a critical sign of Deep Vein Thrombosis (blood clot). Call 108 immediately.",
    "ఎడమ లేదా కుడి పిక్కలో కొట్టే నొప్పి, బిగుతు లేదా వేడి DVT (రక్తం గడ్డకట్టడం) కు తీవ్రమైన సంకేతం కావచ్చు. వెంటనే 108 కి కాల్ చేయండి."
  ],
  [
    "Search any branded medication to discover certified bioequivalent generic options with the exact same active salt, dosage, and efficacy at up to 80% lower cost.",
    "80% వరకు తక్కువ ధరలో సమానమైన సామర్థ్యం, మోతాదు & యాక్టివ్ సాల్ట్ ఉన్న ధృవీకరించిన జెనెరిక్ మందులను కనుగొనండి."
  ],
  [
    "Central crushing chest pain, heaviness like an elephant sitting on your chest lasting >5 minutes. Take Sorbitrate under tongue and CALL 108 / 112 immediately.",
    "ఛాతీ మధ్యభాగంలో 5 నిమిషాలకు పైగా తీవ్రమైన బరువు లేదా నొప్పి వస్తే నాలుక కింద సార్బిట్రేట్ వేసుకుని వెంటనే 108 / 112 కి కాల్ చేయండి."
  ],
  [
    "Do not panic. Clean your hands, gently rinse with sterile saline, re-apply prescribed ointment, cover with clean sterile gauze, and keep your foot elevated.",
    "కంగారు పడకండి. చేతులు శుభ్రంగా కడుక్కుని, నార్మల్ సెలైన్‌తో కడిగి, వైద్యులు సూచించిన ఆయింట్‌మెంట్ రాసి, శుభ్రమైన గాజ్‌తో కప్పి పాదాన్ని ఎత్తులో ఉంచండి."
  ],
  [
    "Never miss a dose. Track medications by exact administration times, preview verified tablet photos, and test the realistic audible alarm with pill visuals.",
    "మోతాదును ఎప్పుడూ మరచిపోవద్దు. ఖచ్చితమైన సమయాలను ట్రాక్ చేయండి, టాబ్లెట్ ఫోటోలను చూడండి మరియు అలారంలను తనిఖీ చేయండి."
  ],
  [
    "Upload a photo of your tablet strip, bottle label, or prescription. Our simulated OCR engine extracts the active drug salt and finds cost-saving generics.",
    "మీ టాబ్లెట్ స్ట్రిప్, సీసా లేదా ప్రిస్క్రిప్షన్ ఫోటో అప్‌లోడ్ చేయండి. మా OCR ఇంజిన్ మందులోని సాల్ట్‌ను గుర్తించి తక్కువ ధర జెనెరిక్ మందులను చూపిస్తుంది."
  ],
  [
    "Understand hospital discharge documents, prescribed medicines, dietary instructions, recovery guidance, and follow-up information in simple language.",
    "ఆసుపత్రి డిశ్చార్జ్ పత్రాలు, సూచించిన మందులు, ఆహార నియమాలు, కోలుకునే సూచనలు మరియు ఫాలో-అప్ సమాచారాన్ని సులభమైన భాషలో అర్థం చేసుకోండి."
  ],
  [
    "— Maximum Retail Prices (MRP) and discounted rates may fluctuate across individual pharmacy chains, Jan Aushadhi Kendras, and regional territories.",
    "— MRP మరియు రాయితీ ధరలు ప్రాంతం మరియు జన్ ఔషధి కేంద్రాలను బట్టి మారవచ్చు."
  ],
  [
    "Wound Dressing: Clean right foot ulcer with sterile normal saline daily. Apply prescribed Betadine and Mupirocin ointment. Keep dry and covered.",
    "గాయం డ్రెస్సింగ్: రోజూ కుడి పాదపు గాయాన్ని స్టెరైల్ నార్మల్ సెలైన్‌తో శుభ్రం చేసి బెటాడిన్, ముపిరోసిన్ ఆయింట్‌మెంట్ రాసి పొడిగా కప్పి ఉంచండి."
  ],
  [
    "— Never alter ongoing prescription dosages, formulation types (e.g. sustained release), or salt compounds without certified clinical oversight.",
    "— వైద్యుల పర్యవేక్షణ లేకుండా మోతాదును లేదా మందుల రకాన్ని ఎప్పుడూ మార్చవద్దు."
  ],
  [
    "Heart-Healthy Fats & Soluble Fiber: Consume oats, walnuts, garlic, and steamed fish/egg whites; completely eliminate butter and fried snacks.",
    "గుండెకు మేలు చేసే కొవ్వులు & పీచు: ఓట్స్, వాల్‌నట్స్, వెల్లుల్లి, ఉడికించిన చేప/గుడ్డు తెల్లసొన తీసుకోండి; వెన్న & వేపుళ్ళు పూర్తిగా మానేయండి."
  ],
  [
    "Bone & Tissue Regeneration Diet: High elemental calcium (milk, curd, paneer, ragi) and vitamin D3 to accelerate prosthetic osseointegration.",
    "ఎముకల పునర్నిర్మాణ ఆహారం: కృత్రిమ కీలు బలంగా కలవడానికి పాలు, పెరుగు, పనీర్, రాగులు మరియు విటమిన్ D3 తీసుకోండి."
  ],
  [
    "Upload your hospital discharge summary (PDF or image). Our clinical engine will extract key medications, diet, and wound care instructions.",
    "మీ ఆసుపత్రి డిశ్చార్జ్ పత్రాలను (PDF లేదా ఫోటో) అప్‌లోడ్ చేయండి. మందులు, ఆహారం మరియు గాయం సంరక్షణ వివరాలు స్వయంచాలకంగా చూపబడతాయి."
  ],
  [
    "Persistent high body temperature or teeth-chattering chills suggests infection of the prosthetic joint requiring immediate IV antibiotics.",
    "అధిక జ్వరం లేదా తీవ్రమైన వణుకు కృత్రిమ కీలు ఇన్ఫెక్షన్‌ను సూచిస్తుంది; తక్షణ ఐవీ యాంటీబయాటిక్స్ అవసరం."
  ],
  [
    "Do not wash or apply new ointments at home on the morning of this visit; clinic staff will remove old dressing under sterile conditions.",
    "పరీక్షకు వచ్చే రోజు ఉదయం ఇంట్లో గాయాన్ని కడగడం లేదా ఆయింట్‌మెంట్ రాయడం చేయవద్దు; క్లినిక్ సిబ్బంది పాత డ్రెస్సింగ్‌ను సురక్షితంగా తొలగిస్తారు."
  ],
  [
    "Anti-Inflammatory Healing: Turmeric milk, ginger, green leafy vegetables, steamed fish, and ample proteins to rebuild quadriceps muscle.",
    "వాపు తగ్గించే పోషకాహారం: కండరాల బలానికి పసుపు పాలు, అల్లం, ఆకుకూరలు, ఉడికించిన చేప మరియు తగినంత ప్రోటీన్ తీసుకోండి."
  ],
  [
    "Physical Activity Restriction: Avoid strenuous physical lifting (>5 kg), vigorous exercise, or prolonged dependent standing for 14 days.",
    "శారీరక పరిమితులు: 14 రోజులు 5 కిలోలకు మించిన బరువులు ఎత్తడం, కఠిన వ్యాయామం లేదా ఎక్కువసేపు నిలబడటం మానుకోండి."
  ],
  [
    "Protein for Ulcer Healing: Daily intake of dal, boiled egg whites, or low-fat paneer to provide building blocks for tissue granulation.",
    "గాయం మానడానికి ప్రోటీన్: కణజాలం త్వరగా మానడానికి రోజూ పప్పు, ఉడికించిన గుడ్డు తెల్లసొన లేదా తక్కువ కొవ్వు పనీర్ తీసుకోండి."
  ],
  [
    "Primary Angioplasty (PTCA): Emergency coronary angiogram executed via right radial artery showing 95% thrombotic occlusion of mid-LAD.",
    "ప్రాథమిక యాంజియోప్లాస్టీ (PTCA): కుడి మణికట్టు ధమని ద్వారా చేసిన యాంజియోగ్రామ్‌లో 95% రక్తనాళ అవరోధం గుర్తించబడింది."
  ],
  [
    "Bone Integration & Calcium: Drink low-fat milk/curd, eat ragi (finger millet), and take prescribed calcium for titanium implant union.",
    "ఎముకల బలానికి కాల్షియం: తక్కువ కొవ్వు పాలు/పెరుగు, రాగులు మరియు వైద్యులు సూచించిన కాల్షియం మాత్రలు తీసుకోండి."
  ],
  [
    "Dry Dressing Rule: Strictly keep waterproof dressing completely dry. No immersion in bath or direct water jets until staples removed.",
    "పొడి డ్రెస్సింగ్ నియమం: స్టేపుల్స్ తొలగించే వరకు వాటర్‌ప్రూఫ్ డ్రెస్సింగ్‌ను పూర్తిగా పొడిగా ఉంచండి; నీటిలో తడపకండి."
  ],
  [
    "Adequate Daytime Hydration: Drink 2 to 2.5 liters of clean filtered water throughout daytime; avoid sugary sodas and packaged syrups.",
    "పగటిపూట తగినంత నీరు: పగటిపూట 2 నుండి 2.5 లీటర్ల శుభ్రమైన నీరు తాగండి; తీపి సోడాలు, ప్యాకెట్ జ్యూస్‌లు మానేయండి."
  ],
  [
    "High body temperature, persistent shivering, or chills indicates systemic spread of infection requiring prompt medical reassessment.",
    "అధిక జ్వరం, వణుకు లేదా చలి ఇన్ఫెక్షన్ శరీరంలో వ్యాపిస్తున్నట్లు సూచిస్తుంది; తక్షణ వైద్య పరీక్ష అవసరం."
  ],
  [
    "Spreading warmth, throbbing pain, foul-smelling yellow/green drainage, or swelling extending up the ankle from the right foot ulcer.",
    "కుడి పాదపు గాయం వద్ద వేడి, తీవ్రమైన నొప్పి, దుర్వాసనతో పసుపు/ఆకుపచ్చ చీము కారడం లేదా చీలమండ వరకు వాపు వ్యాపించడం."
  ],
  [
    "Choose a service to manage your healthcare needs, understand medical information, plan your diet, and organise your health records.",
    "మీ ఆరోగ్య అవసరాలను నిర్వహించుకోవడానికి, వైద్య సమాచారాన్ని అర్థం చేసుకోవడానికి, ఆహార ప్రణాళిక రూపొందించడానికి మరియు ఆరోగ్య రికార్డులను భద్రపరుచుకోవడానికి ఒక సేవను ఎంచుకోండి."
  ],
  [
    "Hydration & Cooking: Drink 2 to 3 liters of filtered water daily; eliminate fried and deep-oily foods; restrict sodium/salt intake.",
    "నీరు & వంట నియమాలు: రోజుకు 2-3 లీటర్ల శుభ్రమైన నీరు తాగండి; నూనెలో వేయించిన పదార్థాలు మానేసి ఉప్పును తగ్గించండి."
  ],
  [
    "Physical Activity: Light walking encouraged. Strictly no lifting objects heavier than 4 kg (e.g. buckets, heavy bags) for 3 weeks.",
    "శారీరక శ్రమ: తేలికపాటి నడక మంచిది. 3 వారాల పాటు 4 కిలోల కంటే ఎక్కువ బరువు (బకెట్లు, సంచులు) ఎత్తకండి."
  ],
  [
    "Zero Saturated & Trans Fats: Completely eliminate red meat, deep-fried snacks, butter, whole milk, and commercial bakery products.",
    "కొవ్వు రహిత ఆహారం: రెడ్ మీట్, నూనెలో వేయించిన చిరుతిళ్ళు, వెన్న, ఫుల్ క్రీమ్ పాలు మరియు బేకరీ ఉత్పత్తులను పూర్తిగా మానేయండి."
  ],
  [
    "Strict Glycemic Control: Zero refined sugars, sweets, or sweetened beverages. Keep post-meal blood sugar strictly under 180 mg/dL.",
    "కఠిన చక్కెర నియంత్రణ: చక్కెర, స్వీట్లు మరియు తీపి పానీయాలు మానేయండి. భోజనం తర్వాత చక్కెర 180 mg/dL లోపు ఉంచండి."
  ],
  [
    "Soft Easily Digestible Foods: Warm clear soups, steamed idli, vegetable khichdi, and soft moong dal during the first 5 to 7 days.",
    "తేలికపాటి మెత్తని ఆహారం: మొదటి 5-7 రోజులు వేడి సూప్‌లు, ఆవిరి ఇడ్లీ, కూరగాయల కిచిడీ మరియు మెత్తని పెసరపప్పు తీసుకోండి."
  ],
  [
    "Explore educational food guidance for supported health conditions and check available recommendations for individual food items.",
    "వివిధ ఆరోగ్య పరిస్థితులకు సరిపోయే ఆహార మార్గదర్శకాలను చూడండి మరియు ప్రతి ఆహార పదార్థం సురక్షితమో కాదో తెలుసుకోండి."
  ],
  [
    "Post-operative soft diet: Consume light, non-greasy foods such as warm vegetable khichdi, clear soups, idli, and steamed apples.",
    "శస్త్రచికిత్స తర్వాత మెత్తని ఆహారం: నూనె లేని తేలికపాటి కూరగాయల కిచిడీ, సూప్‌లు, ఇడ్లీ మరియు ఉడికించిన యాపిల్ తీసుకోండి."
  ],
  [
    "Stent Implantation: Successful deployment of Resolute Onyx 3.0 x 28mm drug-eluting stent (DES) with TIMI-3 distal flow achieved.",
    "స్టెంట్ అమరిక: 3.0 x 28mm డ్రగ్-ఎల్యూటింగ్ స్టెంట్ విజయవంతంగా అమర్చి TIMI-3 రక్త ప్రసరణ పునరుద్ధరించబడింది."
  ],
  [
    "Surgical Incision Staples: Keep the operative staple line strictly dry and clean. Protect with plastic wrap during sponge baths.",
    "శస్త్రచికిత్స స్టేపుల్స్: కుట్ల భాగాన్ని పూర్తిగా పొడిగా, శుభ్రంగా ఉంచండి. స్పాంజ్ బాత్ సమయంలో ప్లాస్టిక్ కవర్‌తో రక్షించండి."
  ],
  [
    "Limb Straining Restriction: Avoid pushing or lifting heavy objects with the access arm or bending sharply at the hip for 5 days.",
    "అవయవ జాగ్రత్తలు: 5 రోజుల పాటు ఆ చేతితో బరువులు నెట్టడం/ఎత్తడం లేదా తుంటిని తీవ్రంగా వంచడం చేయవద్దు."
  ],
  [
    "Gut Microbiome Recovery: Fresh curd and buttermilk daily to restore beneficial intestinal flora altered by surgical antibiotics.",
    "పేగు ఆరోగ్యం: యాంటీబయాటిక్స్ తర్వాత జీర్ణశక్తి పునరుద్ధరణకు రోజూ తాజా పెరుగు మరియు మజ్జిగ తీసుకోండి."
  ],
  [
    "Cold Therapy: Apply cryo-cuff or ice pack (wrapped in towel) over left knee for 20 minutes every 3-4 hours to control swelling.",
    "ఐస్ థెరపీ: వాపు తగ్గడానికి ప్రతి 3-4 గంటలకు 20 నిమిషాలు టవల్‌లో చుట్టిన ఐస్ ప్యాక్‌ను మోకాలిపై ఉంచండి."
  ],
  [
    "High-Fiber Complex Carbohydrates: Whole wheat phulka, broken wheat daliya, and green leafy vegetables (spinach, methi, gourds).",
    "పీచు గల పిండి పదార్థాలు: గోధుమ ఫుల్కా, గోధుమ రవ్వ (దలియా), పాలకూర, మెంతికూర మరియు సొరకాయ/బీరకాయ తీసుకోండి."
  ],
  [
    "Kidney Care: Fluid is medically moderated to 5 glasses (1,250 ml) to prevent fluid overload. Follow your doctor's prescription.",
    "కిడ్నీ సంరక్షణ: ద్రవ భారం తగ్గించడానికి నీరు 5 గ్లాసులకు (1,250 మి.లీ) పరిమితం చేయబడింది. మీ వైద్యుల సలహా పాటించండి."
  ],
  [
    "Upload, organise, search, preview, and manage medical reports, prescriptions, discharge summaries, and other health documents.",
    "వైద్య నివేదికలు, ప్రిస్క్రిప్షన్లు, డిశ్చార్జ్ సారాంశాలు మరియు ఇతర ఆరోగ్య పత్రాలను అప్‌లోడ్ చేయండి, వెతకండి, చూడండి మరియు భద్రపరచండి."
  ],
  [
    "Dangerously high blood glucose (>300) risks ketoacidosis. Extremely low sugar (<70) causes shakiness, confusion, and fainting.",
    "రక్తంలో చక్కెర చాలా ఎక్కువైతే (>300) కీటోఅసిడోసిస్ ప్రమాదం; చాలా తగ్గితే (<70) వణుకు, గందరగోళం మరియు స్పృహ తప్పవచ్చు."
  ],
  [
    "Strictly avoid: Carbonated sodas, gas-producing foods (beans, raw cabbage, cauliflower), spicy curries, and deep-fried snacks.",
    "ఖచ్చితంగా మానేయాల్సినవి: సోడాలు, గ్యాస్ కలిగించే చిక్కుళ్ళు, పచ్చి క్యాబేజీ, కాలిఫ్లవర్, మసాలా కూరలు మరియు వేపుళ్ళు."
  ],
  [
    "Constipation Prevention: High fiber (prunes, oats, papaya, dal) and plenty of water to offset immobility and pain medications.",
    "మలబద్ధక నివారణ: కదలిక తగ్గడం మరియు మందుల వల్ల మలబద్ధకం రాకుండా ఓట్స్, బొప్పాయి, పప్పులు మరియు తగినంత నీరు తీసుకోండి."
  ],
  [
    "Mobility & Dressing: Inspect dressing daily for strike-through leakage. Keep operative limb elevated on pillows while resting.",
    "కదలిక & డ్రెస్సింగ్: రోజూ డ్రెస్సింగ్‌పై తడి లేదా రక్తం ఉందో లేదో చూడండి. విశ్రాంతి సమయంలో కాలిని దిండ్లపై ఎత్తుగా ఉంచండి."
  ],
  [
    "© 2026 MediSync Healthcare System • Generic Medicine & Bioequivalence Finder • Powered by CDSCO & Jan Aushadhi Public Catalog",
    "© 2026 మెడిసింక్ హెల్త్‌కేర్ సిస్టమ్ • జెనెరిక్ మందుల శోధన • CDSCO & జన్ ఔషధి డేటా ఆధారితం"
  ],
  [
    "Tightness, crushing pressure in the chest, pain radiating to the left arm or jaw, or unexplained sudden difficulty breathing.",
    "ఛాతీ బిగుతుగా పట్టేయడం, ఎడమ చేయి లేదా దవడకు నొప్పి పాకడం లేదా అకస్మాత్తుగా ఊపిరి ఆడకపోవడం."
  ],
  [
    "Yellow, cloudy, foul-smelling, or continuous bloody fluid leaking from the knee incision soaking through the silver dressing.",
    "మోకాలి గాయం నుండి పసుపు, దుర్వాసన గల ద్రవం లేదా రక్తం సిల్వర్ డ్రెస్సింగ్‌ను తడుపుతూ కారడం."
  ],
  [
    "Collagen & Muscle Repair: Consume boiled egg whites, lean fish, and moong dal to accelerate quadriceps muscle reconditioning.",
    "కండరాల పునర్నిర్మాణం: కాలి కండరాలు బలపడటానికి ఉడికించిన గుడ్డు తెల్లసొన, చేప మరియు పెసరపప్పు తీసుకోండి."
  ],
  [
    "Strict Low-Sodium DASH Diet: Restrict table salt to <2g per day (<1/2 teaspoon). Prohibit pickles, papads, and canned foods.",
    "తక్కువ ఉప్పు DASH ఆహారం: రోజుకు ఉప్పు 2 గ్రా లోపు (అర చెంచా కన్నా తక్కువ) తీసుకోండి. పచ్చళ్ళు, అప్పడాలు, క్యాన్డ్ ఫుడ్స్ నివారించండి."
  ],
  [
    "Balanced Convalescent Nutrition: Eat small, frequent, nutrient-dense meals rich in protein and fiber to accelerate recovery.",
    "సమతుల్య పోషకాహారం: త్వరగా కోలుకోవడానికి ప్రోటీన్ & పీచు ఎక్కువగా ఉన్న చిన్న భోజనాలను తరచుగా తీసుకోండి."
  ],
  [
    "Enter your details to generate a clinically customized daily Indian meal routine with balanced macros and kitchen remedies.",
    "సమతుల్య పోషకాలు మరియు వంటింటి చిట్కాలతో కూడిన రోజువారీ భారతీయ భోజన ప్రణాళిక కోసం మీ వివరాలను నమోదు చేయండి."
  ],
  [
    "Portal Incisions: 3 small port sites (umbilicus, left lower abdomen, suprapubic). Keep waterproof dressings completely dry.",
    "శస్త్రచికిత్స కుట్లు: పొట్టపై 3 చిన్న పోర్ట్ గాయాల వాటర్‌ప్రూఫ్ డ్రెస్సింగ్‌ను పూర్తిగా పొడిగా ఉంచండి."
  ],
  [
    "Radial Inspection: Check right wrist daily for expanding swelling, purple bruising, or numbness in the thumb/index fingers.",
    "మణికట్టు పరిశీలన: కుడి మణికట్టు వద్ద వాపు, నీలిరంగు చారలు లేదా బొటనవేలు/చూపుడు వేలు మొద్దుబారడం రోజూ గమనించండి."
  ],
  [
    "Surgical Incision: 20 cm anterior midline left knee incision closed with 22 surgical clips/staples. Silver dressing intact.",
    "శస్త్రచికిత్స గాయం: ఎడమ మోకాలిపై 22 సర్జికల్ స్టేపుల్స్ వేసి సిల్వర్ డ్రెస్సింగ్‌తో కప్పబడి ఉంది."
  ],
  [
    "Swelling Management: Apply ice packs for 15-20 minutes thrice daily above operative knee/joint to minimize dependent edema.",
    "వాపు నియంత్రణ: వాపు తగ్గడానికి రోజుకు 3 సార్లు 15-20 నిమిషాలు మోకాలు/కీలుపై ఐస్ ప్యాక్ ఉంచండి."
  ],
  [
    "Low-Sodium Swelling Control: Keep table salt strictly low to prevent fluid accumulation and swelling in the operative limb.",
    "వాపు తగ్గించే తక్కువ ఉప్పు ఆహారం: కాలిలో నీరు చేరకుండా మరియు వాపు తగ్గడానికి ఉప్పును చాలా తక్కువగా వాడండి."
  ],
  [
    "Use mosquito netting and insect repellents during twilight hours. Arrange rapid diagnostic testing if cyclic chills occur.",
    "సాయంత్రం వేళల్లో దోమతెరలు మరియు నివారణ మందులు వాడండి. చలి జ్వరం వస్తే వెంటనే పరీక్ష చేయించుకోండి."
  ],
  [
    "Surgical Arthroplasty: Left Total Knee Replacement with cemented cruciate-retaining prosthetic implant executed on Oct 05.",
    "మోకాలి మార్పిడి శస్త్రచికిత్స: అక్టోబర్ 5న ఎడమ మోకాలికి ప్రొస్థెటిక్ ఇంప్లాంట్ అమర్చబడింది."
  ],
  [
    "Difficulty breathing, rapid heart rate, or sharp chest pain that worsens on deep breathing (Pulmonary Embolism emergency).",
    "ఊపిరి తీసుకోవడం కష్టం కావడం, గుండె వేగంగా కొట్టుకోవడం లేదా లోతుగా ఊపిరి పీల్చినప్పుడు పదునైన ఛాతీ నొప్పి."
  ],
  [
    "Create a daily meal plan based on dietary preferences, food allergies, lifestyle, and relevant user-provided information.",
    "మీ ఆహారపు అలవాట్లు, అలర్జీలు, జీవనశైలి మరియు ఆరోగ్య వివరాల ఆధారంగా రోజువారీ భోజన ప్రణాళికను రూపొందించండి."
  ],
  [
    "Waking up gasping for air, inability to lie flat without coughing, or severe shortness of breath during minimal movement.",
    "ఊపిరి కోసం నిద్రలో మేల్కొనడం, పడుకుంటే దగ్గు రావడం లేదా కొద్దిపాటి కదలికకే తీవ్ర శ్వాస ఇబ్బంది."
  ],
  [
    "Puncture Site Vigilance: Check access site twice daily for hematoma, hard lump, active bleeding, or sudden discoloration.",
    "గాయం పర్యవేక్షణ: రోజుకు రెండుసార్లు రక్తపు గడ్డ, వాపు, రక్తస్రావం లేదా రంగు మార్పు ఉందేమో పరీక్షించండి."
  ],
  [
    "Ulcer Dressing Protocol: Clean foot ulcer with sterile normal saline only. Apply prescribed antimicrobial dressing daily.",
    "గాయం డ్రెస్సింగ్: పాదపు గాయాన్ని స్టెరైల్ నార్మల్ సెలైన్‌తో మాత్రమే శుభ్రం చేసి, రోజూ వైద్యులు సూచించిన ఆయింట్‌మెంట్ రాసి కట్టండి."
  ],
  [
    "Gas & Bloating Prevention: Strictly avoid carbonated sodas, raw cabbage, cauliflower, rajma, and deep-fried spicy snacks.",
    "గ్యాస్ & ఉబ్బరం నివారణ: సోడాలు, పచ్చి క్యాబేజీ, కాలిఫ్లవర్, రాజ్మా మరియు మసాలా వేపుళ్ళు ఖచ్చితంగా మానేయండి."
  ],
  [
    "DVT Prophylaxis & Walking: Intermittent pneumatic calf pumps in ward; assisted ambulation with walker achieved on Day 3.",
    "DVT నివారణ & నడక: పిక్క పంపులు వాడుతూ 3వ రోజున వాకర్ సాయంతో నడక ప్రారంభించబడింది."
  ],
  [
    "Sheath Access Puncture Site: Keep groin (femoral) or wrist (radial) puncture site dry, clean, and bandaged for 48 hours.",
    "పంక్చర్ గాయం: గజ్జ లేదా మణికట్టు వద్ద ఉన్న గాయాన్ని 48 గంటల పాటు పొడిగా, శుభ్రంగా బ్యాండేజ్‌లో ఉంచండి."
  ],
  [
    "Hand Hygiene: Wash hands thoroughly with antiseptic soap for 20 seconds before touching dressings or applying ointments.",
    "చేతుల శుభ్రత: డ్రెస్సింగ్ తాకడానికి లేదా ఆయింట్‌మెంట్ రాయడానికి ముందు 20 సెకన్లు సబ్బుతో చేతులు శుభ్రంగా కడుక్కోండి."
  ],
  [
    "Avoid Pro-Inflammatory Foods: Avoid excessive table salt, deep-fried greasy snacks, and heavily processed refined maida.",
    "మంట కలిగించే ఆహారాలకు దూరంగా ఉండండి: అధిక ఉప్పు, నూనె వేపుళ్ళు మరియు శుద్ధి చేసిన మైదా పదార్థాలను మానేయండి."
  ],
  [
    "Surgical Hydration Rule: Aim for 2 to 2.5 Liters of water daily to flush surgical metabolites and support wound healing.",
    "శస్త్రచికిత్స నీటి నియమం: గాయాలు త్వరగా మానడానికి రోజుకు 2 నుండి 2.5 లీటర్ల నీరు తాగండి."
  ],
  [
    "Based on your profile, here is your customized 5-meal schedule for today. Click 'Swap Dish' if you want an alternative:",
    "మీ ప్రొఫైల్ ఆధారంగా నేటి 5-భోజనాల షెడ్యూల్ ఇక్కడ ఉంది. వేరే వంటకం కోసం 'వంటకం మార్చండి' నొక్కండి:"
  ],
  [
    "Drink boiled or certified filtered water. Avoid raw street snacks and unpeeled fruits to prevent acute gastroenteritis.",
    "కాచి చల్లార్చిన లేదా శుభ్రమైన ఫిల్టర్ నీటిని మాత్రమే తాగండి. బయటి ఆహారానికి దూరంగా ఉండండి."
  ],
  [
    "Anti-inflammatory, omega-3 and calcium-rich nutrition to ease joint swelling, morning stiffness, and painful flare-ups.",
    "కీళ్ళ వాపు, నొప్పి మరియు బిగుసుదనాన్ని తగ్గించే ఒమేగా-3 & కాల్షియం ఆహారం."
  ],
  [
    "Sudden blurry vision, double vision, loss of peripheral sight, intense unusual headache, dizziness, or loss of balance.",
    "అకస్మాత్తుగా మసకబారిన చూపు, రెండు చిత్రాలుగా కనిపించడం, తీవ్రమైన తలనొప్పి, తలతిరగడం లేదా సమతుల్యత కోల్పోవడం."
  ],
  [
    "Increasing localized heat, spreading perimeter erythema, separation of wound edges, or yellow/green purulent discharge.",
    "గాయం వద్ద వేడి పెరగడం, చుట్టూ ఎరుపు వ్యాపించడం, కుట్లు విడిపోవడం లేదా పసుపు/ఆకుపచ్చ చీము కారడం."
  ],
  [
    "Sudden loss of feeling in your left foot, cold bluish toes, or inability to lift your left foot up at the ankle joint.",
    "ఎడమ పాదంలో స్పర్శ కోల్పోవడం, చల్లటి నీలం వేళ్ళు లేదా పాదాన్ని పైకి ఎత్తలేకపోవడం."
  ],
  [
    "Laparoscopic Port Care: Keep 3 to 4 port dressings completely sterile and dry. Do not peel waterproof adhesive strips.",
    "లాపరోస్కోపిక్ పోర్ట్ సంరక్షణ: 3-4 పోర్ట్ డ్రెస్సింగ్‌లను పూర్తిగా శుభ్రంగా, పొడిగా ఉంచండి. వాటర్‌ప్రూఫ్ టేప్‌లను తీయకండి."
  ],
  [
    "using healthy Indian snacks like roasted makhana, boiled chana, or curd to keep you comfortable without sugar spikes.",
    "షుగర్ పెరగకుండా మిమ్మల్ని సౌకర్యవంతంగా ఉంచడానికి వేయించిన మఖానా, ఉడకబెట్టిన శనగలు లేదా పెరుగు వంటి ఆరోగ్యకరమైన చిరుతిళ్లు జోడించబడతాయి."
  ],
  [
    "Explore generic medicine alternatives, compare verified medicine information, and review available price differences.",
    "జెనెరిక్ మందుల ప్రత్యామ్నాయాలను కనుగొనండి, ధృవీకరించిన మందుల సమాచారాన్ని సరిపోల్చండి మరియు ధరల తేడాలను చూడండి."
  ],
  [
    "Frequent handwashing and wearing masks in congested clinics lowers transmission. Stay well-hydrated with warm broths.",
    "తరచుగా చేతులు కడుక్కోవడం మరియు రద్దీగా ఉండే ప్రదేశాల్లో మాస్క్ ధరించడం ద్వారా వ్యాప్తిని తగ్గించవచ్చు."
  ],
  [
    "Right foot or toes turning purple, bluish, black, or suddenly cold and pale, indicating arterial blood flow blockage.",
    "కుడి పాదం లేదా వేళ్లు ఊదా, నీలం, నలుపు రంగులోకి మారడం లేదా చల్లగా అవ్వడం రక్త ప్రసరణ ఆటంకాలకు సంకేతం."
  ],
  [
    "Bathing: Sponge bath only for first 5 days. Do not submerge in tub or direct shower jet until surgical clips checked.",
    "స్నానం: మొదటి 5 రోజులు స్పాంజ్ బాత్ మాత్రమే చేయండి. క్లిప్‌లు తొలగించే వరకు షవర్ లేదా టబ్‌లో తడపకండి."
  ],
  [
    "Hydration Rule: Aim for 2 to 2.5 Liters of water daily. Keep a dedicated water bottle and sip steadily between meals.",
    "నీటి నియమం: రోజుకు 2 నుండి 2.5 లీటర్ల నీరు తాగండి. ప్రత్యేక బాటిల్ ఉంచుకుని భోజనాల మధ్యలో కొద్దికొద్దిగా తాగండి."
  ],
  [
    "Continuous Passive Motion (CPM): Initiated on Day 2; achieved 90-degree left knee active flexion prior to discharge.",
    "CPM ఫిజియోథెరపీ: 2వ రోజున ప్రారంభించి డిశ్చార్జ్ నాటికి మోకాలు 90 డిగ్రీలు వంగడం సాధించబడింది."
  ],
  [
    "Incision Inspection: Inspect port sites daily for spreading perimeter redness, localized heat, or purulent drainage.",
    "గాయం పరిశీలన: రోజూ పోర్ట్ గాయాల చుట్టూ ఎరుపు, వేడి లేదా చీము ఉందేమో గమనించండి."
  ],
  [
    "High fiber & hydration: Drink 2.5 to 3 liters of fluids daily to avoid constipation and pressure on port incisions.",
    "పీచు పదార్థం & నీరు: మలబద్ధకం మరియు కుట్లపై ఒత్తిడి తగ్గించడానికి రోజుకు 2.5-3 లీటర్ల ద్రవాలు తాగండి."
  ],
  [
    "Test active knee flexion (>100°), evaluate quadriceps strength, and transition from walker to single walking stick.",
    "మోకాలు వంగడం (>100°), కండరాల బలం పరీక్షించి వాకర్ నుండి చేతికర్రకు మార్చడం."
  ],
  [
    "Daily Foot Inspection: Check entire foot, web spaces between toes, and opposite foot daily using a handheld mirror.",
    "రోజువారీ పాదాల పరీక్ష: అద్దం సహాయంతో రోజూ పాదాలను, కాలి వేళ్ళ మధ్య భాగాలను గమనించండి."
  ],
  [
    "Verify or update the extracted fields below. Edits synchronize immediately with all 7 post-discharge care modules.",
    "క్రింది వివరాలను సరిచూసి అవసరమైతే మార్చండి. మార్పులు అన్ని 7 సంరక్షణ విభాగాలలో వెంటనే అప్‌డేట్ అవుతాయి."
  ],
  [
    "— The comparative pricing and bioequivalence data provided here are curated for reference and healthcare literacy.",
    "— ఇక్కడ చూపిన ధరలు మరియు సమాచారం కేవలం సూచన కోసం మాత్రమే."
  ],
  [
    "Repeated vomiting or inability to keep water down can point to postoperative paralytic ileus or bowel obstruction.",
    "తరచుగా వాంతులు కావడం శస్త్రచికిత్స తర్వాత పేగుల కదలిక మందగించడాన్ని సూచించవచ్చు."
  ],
  [
    "Vitals normalized, oral feeding and mobility established, and personalized outpatient recovery regimen formulated.",
    "బీపీ, పల్స్ సాధారణ స్థితికి చేరుకుని ఆహారం, కదలికలు మెరుగైనందున ఇంటి సంరక్షణ ప్రణాళికతో డిశ్చార్జ్ చేయబడింది."
  ],
  [
    "Eliminate stagnant water around plant pots and coolers. Monitor for acute fever, joint ache, or platelet changes.",
    "పూల కుండీలు మరియు కూలర్ల చుట్టూ నిలిచి ఉన్న నీటిని తొలగించండి. తీవ్ర జ్వరం, కీళ్ల నొప్పులు లేదా ప్లేట్‌లెట్ల తగ్గుదలపై గమనించండి."
  ],
  [
    "Strict Low-Sodium DASH Diet: Total salt consumption strictly limited under 2 grams/day (less than half teaspoon).",
    "కఠినమైన తక్కువ ఉప్పు DASH ఆహారం: రోజువారీ ఉప్పు 2 గ్రాముల లోపు (అర చెంచా కంటే తక్కువ) పరిమితం చేయండి."
  ],
  [
    "Intensive Care Monitoring: 48-hour continuous cardiac telemetry in CCU; post-PCI Echocardiogram confirmed EF 48%.",
    "ఐసీయూ పర్యవేక్షణ: CCU లో 48 గంటల నిరంతర గుండె పర్యవేక్షణ; ఎకో పరీక్షలో EF 48% నిర్ధారించబడింది."
  ],
  [
    "Because you take dual blood thinners, watch for black tarry stools, coughing blood, or uncontrollable nosebleeds.",
    "రక్తం పలచబరిచే రెండు మందులు వాడుతున్నందున నల్లటి మలం, దగ్గులో రక్తం లేదా ఆగని ముక్కు రక్తస్రావం గమనించండి."
  ],
  [
    "Strict Off-Loading: Never walk barefoot. Use diabetic off-loading footwear or padded heel protector at all times.",
    "పాదాల రక్షణ: ఎప్పుడూ చెప్పులు లేకుండా నడవకండి. ఎల్లప్పుడూ డయాబెటిక్ రక్షణ చెప్పులు ధరించండి."
  ],
  [
    "Hydration Balance: Drink 1.8 to 2.2 liters of water evenly throughout the day; avoid excessive fluid overloading.",
    "ద్రవ సమతుల్యత: రోజంతా సమానంగా 1.8 నుండి 2.2 లీటర్ల నీరు తాగండి; ఒకేసారి అధిక నీరు తాగకండి."
  ],
  [
    "Second specialist milestone checkup, suture / staple removal if applicable, progressive return to light routines.",
    "రెండవ నిపుణుల పరీక్ష, అవసరమైతే కుట్లు/స్టేపుల్స్ తొలగింపు మరియు నెమ్మదిగా రోజువారీ పనులు ప్రారంభించడం."
  ],
  [
    "Surgical Intervention: Sharp bedside wound debridement of right foot ulcer to remove non-viable necrotic slough.",
    "శస్త్రచికిత్స సంరక్షణ: కుడి పాదపు గాయం నుండి నిర్జీవ కణజాలాన్ని తొలగించి శుభ్రం చేయడం జరిగింది."
  ],
  [
    "Expanding pulsatile swelling, sudden bleeding, or severe purple discoloration at your right wrist puncture site.",
    "కుడి మణికట్టు గాయం వద్ద పెరుగుతున్న వాపు, రక్తస్రావం లేదా తీవ్రమైన ఊదా రంగు మార్పు."
  ],
  [
    "Closed-Suction Drainage: Hemovac wound drain monitored and safely removed on Post-Op Day 2 (total output 180ml).",
    "డ్రెయిన్ తొలగింపు: హీమోవాక్ డ్రెయిన్ 2వ రోజున సురక్షితంగా తొలగించబడింది (మొత్తం స్రావం 180 మి.లీ)."
  ],
  [
    "Inability to straighten or bend your knee accompanied by acute agonizing pain or sensation of joint dislocation.",
    "మోకాలిని నిటారుగా లేదా వంచలేకపోవడం మరియు తీవ్రమైన నొప్పితో కీలు జారినట్లు అనిపించడం."
  ],
  [
    "Orthopedic Hydration Rule: Drink 2 to 2.5 Liters of water daily to maintain circulatory flow in recovering limb.",
    "ఆర్థోపెడిక్ నీటి నియమం: కోలుకుంటున్న కాలిలో రక్త ప్రసరణ కోసం రోజుకు 2 నుండి 2.5 లీటర్ల నీరు తాగండి."
  ],
  [
    "Hygiene & Sponge Baths: Take gentle sponge baths; do not submerge incisions in bathtubs or buckets for 10 days.",
    "స్నాన నియమాలు: 10 రోజులు స్పాంజ్ బాత్ చేయండి; గాయాలను టబ్ లేదా బకెట్ నీటిలో తడపకండి."
  ],
  [
    "Hygiene & Dressing Care: Inspect recovery site daily in good light. Keep area strictly clean, sterile, and dry.",
    "పరిశుభ్రత & డ్రెస్సింగ్ సంరక్షణ: రోజూ మంచి వెలుతురులో గాయాన్ని గమనిస్తూ శుభ్రంగా, పొడిగా ఉంచండి."
  ],
  [
    "Upload discharge papers or doctor prescriptions to extract dosing tables, dietary restrictions, and red flags.",
    "మందుల పట్టికలు, ఆహార నియమాలు మరియు హెచ్చరికలను పొందడానికి డిశ్చార్జ్ పత్రాలను అప్‌లోడ్ చేయండి."
  ],
  [
    "Peritoneal Lavage: Thorough pelvic and right iliac fossa irrigation with warm sterile saline to clear exudate.",
    "పొట్ట శుభ్రత: స్టెరైల్ సెలైన్‌తో కడుపు లోపలి భాగాన్ని శుభ్రం చేసి ద్రవాలను తొలగించడం జరిగింది."
  ],
  [
    "High temperature indicates potential internal pelvic collection or port infection requiring urgent ultrasound.",
    "అధిక జ్వరం లోపలి ఇన్ఫెక్షన్ లేదా కుట్ల వద్ద చీమును సూచించవచ్చు; తక్షణ అల్ట్రాసౌండ్ పరీక్ష అవసరం."
  ],
  [
    "Persistent fever, shaking chills, or profuse sweating indicating possible surgical site or systemic infection.",
    "నిరంతర జ్వరం, వణుకు లేదా అధిక చెమటలు శస్త్రచికిత్స గాయం లేదా శరీర ఇన్ఫెక్షన్‌ను సూచిస్తాయి."
  ],
  [
    "Disclaimer: Follow your treating physician or clinical dietitian's individualized fluid and salt restrictions.",
    "గమనిక: ద్రవాలు మరియు ఉప్పు పరిమితుల విషయంలో మీ వైద్యులు లేదా డైటీషియన్ సలహాను తప్పనిసరిగా పాటించండి."
  ],
  [
    "Strict diabetic diet: Strictly avoid refined white sugar, traditional sweets, white polished rice, and maida.",
    "కఠినమైన డయాబెటిక్ ఆహారం: తెల్ల చక్కెర, స్వీట్లు, పాలిష్ చేసిన తెల్ల బియ్యం మరియు మైదాను పూర్తిగా మానేయండి."
  ],
  [
    "Heart-Healthy Foods: Include steamed greens, oats, walnuts, almonds, flaxseeds, garlic, and fresh vegetables.",
    "గుండెకు మేలు చేసే ఆహారం: ఆవిరిపై ఉడికించిన ఆకుకూరలు, ఓట్స్, వాల్‌నట్స్, బాదం, అవిసె గింజలు, వెల్లుల్లి మరియు తాజా కూరగాయలు తీసుకోండి."
  ],
  [
    "Take prescribed medicines exactly as scheduled. Never skip doses or stop prematurely without doctor guidance.",
    "సూచించిన మందులను సమయానికి తీసుకోండి. వైద్యుల సలహా లేకుండా మోతాదులు మానవద్దు లేదా మధ్యలో ఆపవద్దు."
  ],
  [
    "Diabetic Hydration Rule: 2.5 Liters of water daily. Hydration helps kidneys flush excess circulating glucose.",
    "డయాబెటిక్ నీటి నియమం: అదనపు చక్కెరను బయటకు పంపడానికి రోజుకు 2.5 లీటర్ల నీరు తాగండి."
  ],
  [
    "Strictly forbidden — constricts microvascular blood supply and dangerous interaction with recovery medicines.",
    "పూర్తిగా నిషేధం — సూక్ష్మ రక్తనాళాలను కుదించి మందులతో ప్రమాదకరంగా పనిచేస్తుంది."
  ],
  [
    "Hydration-focused, light, easily digestible high-nutrition diet for fever recovery and strength restoration.",
    "జ్వరం నుండి కోలుకోవడానికి మరియు బలం పెరగడానికి సులభంగా జీర్ణమయ్యే పోషకాహారం & ద్రవాలు."
  ],
  [
    "Surgical Procedure: Emergency 3-port laparoscopic appendectomy performed under general anesthesia on Oct 10.",
    "శస్త్రచికిత్స విధానం: అక్టోబర్ 10న జనరల్ అనస్థీషియాతో అత్యవసర 3-పోర్ట్ లాపరోస్కోపిక్ అపెండెక్టమీ చేయబడింది."
  ],
  [
    "Sudden lightheadedness when standing up, cold clammy skin, or altered mental clarity indicating hypotension.",
    "లేచి నిలబడినప్పుడు తలతిరగడం, చల్లటి చెమటలు లేదా తక్కువ బీపీ వల్ల గందరగోళం ఏర్పడటం."
  ],
  [
    "Search branded medicines to discover approved, bio-equivalent generic alternatives at up to 80% lower cost.",
    "80% వరకు తక్కువ ధరలో ఆమోదించబడిన జెనెరిక్ ప్రత్యామ్నాయాలను కనుగొనడానికి బ్రాండెడ్ మందులను శోధించండి."
  ],
  [
    "Dietary management targeting post-prandial glycemic control, low glycemic index foods, and fiber stability.",
    "భోజనం తర్వాత రక్తంలో చక్కెర నియంత్రణ, తక్కువ గ్లైసెమిక్ ఆహారం మరియు పీచు సమతుల్యత కోసం ఆహార మార్గదర్శి."
  ],
  [
    "Where food advice diverges, the stricter medical limitation always takes priority to prevent organ stress.",
    "రెండు వ్యాధుల ఆహార నియమాలు భిన్నంగా ఉన్నప్పుడు, అవయవాల రక్షణ కోసం కఠినమైన నియమానికే ప్రాధాన్యత ఇవ్వబడుతుంది."
  ],
  [
    "Activity Rest: Avoid prolonged standing or walking for 2 weeks. Elevate right foot. No driving for 1 week.",
    "విశ్రాంతి: 2 వారాలు ఎక్కువసేపు నిలబడటం లేదా నడవడం చేయవద్దు. కుడి పాదాన్ని ఎత్తులో ఉంచండి. వారం రోజులు డ్రైవింగ్ చేయవద్దు."
  ],
  [
    "IV Antibiotics: Piperacillin-Tazobactam administered for 5 full days to combat deep soft-tissue infection.",
    "ఐవీ యాంటీబయాటిక్స్: కణజాల ఇన్ఫెక్షన్ తగ్గించడానికి 5 రోజులు పైపెరాసిలిన్-టాజోబాక్టమ్ ఇంజెక్షన్ ఇవ్వబడింది."
  ],
  [
    "Painless removal of 22 surgical staples, clinical check of knee wound closure, review check digital X-ray.",
    "22 సర్జికల్ స్టేపుల్స్ తొలగింపు, మోకాలి గాయం పరిశీలన మరియు డిజిటల్ X-రే సమీక్ష."
  ],
  [
    "Confirm that the generic carries the exact same therapeutic salt, strength, and chemical bioavailability.",
    "జెనెరిక్ మందులో అసలు మందుతో సమానమైన సాల్ట్, శక్తి ఉన్నాయని నిర్ధారించుకోండి."
  ],
  [
    "Right Arm Precautions: Strictly avoid lifting anything heavier than 3 kg with your right hand for 7 days.",
    "కుడి చేయి జాగ్రత్తలు: 7 రోజుల పాటు కుడి చేతితో 3 కిలోల కంటే ఎక్కువ బరువు ఎత్తకండి."
  ],
  [
    "Sudden loss of balance, cold clammy sweats, heart racing uncontrollably (>120 bpm) or dropping (<50 bpm).",
    "చల్లటి చెమటలు, గుండె వేగంగా (>120) లేదా చాలా నెమ్మదిగా (<50) కొట్టుకోవడం లేదా కళ్ళు తిరగడం."
  ],
  [
    "Administered targeted therapies, monitored vital signs round-the-clock, and confirmed clinical stability.",
    "నిర్దిష్ట మందులు అందించి, 24 గంటల పాటు ప్రాణాధార సూచికలను పర్యవేక్షించి స్థిరత్వం నిర్ధారించబడింది."
  ],
  [
    "Bottle gourd (lauki), ridge gourd, spinach, carrots, green beans — easy to digest, prevents constipation.",
    "సొరకాయ, బీరకాయ, పాలకూర, క్యారెట్, బీన్స్ — సులభంగా జీర్ణమై మలబద్ధకాన్ని నివారిస్తాయి."
  ],
  [
    "Personalized Indian home meals (Idli, Poha, Khichdi, Phulka) matched to your specific health conditions.",
    "మీ ఆరోగ్య పరిస్థితికి సరిపోయే ఇంటి భోజనం (ఇడ్లీ, పోహా, కిచిడీ, పుల్కా) ప్రణాళిక."
  ],
  [
    "Organise prescribed medicine schedules and use reminders to help follow existing treatment instructions.",
    "సూచించిన మందుల సమయాలను క్రమబద్ధీకరించండి మరియు సమయానికి మందులు వేసుకోవడానికి రిమైండర్లను ఉపయోగించండి."
  ],
  [
    "Focuses on the DASH dietary pattern: low sodium, elevated potassium, magnesium, and vascular relaxation.",
    "తక్కువ ఉప్పు, తగినంత పొటాషియం & మెగ్నీషియంతో రక్తపోటు నియంత్రించే DASH ఆహార విధానం."
  ],
  [
    "Clinical inspection of right foot ulcer granulation, dressing change, and evaluate infection resolution.",
    "కుడి పాదపు గాయం మానడం పరిశీలించడం, డ్రెస్సింగ్ మార్చడం మరియు ఇన్ఫెక్షన్ తగ్గినదా లేదా పరీక్షించడం."
  ],
  [
    "Complete your HbA1c blood test 24-48 hours before this visit. Bring your daily blood sugar log notebook.",
    "ఈ సందర్శనకు 24-48 గంటల ముందు HbA1c రక్త పరీక్ష చేయించి, రోజువారీ షుగర్ రికార్డు పుస్తకాన్ని తీసుకురండి."
  ],
  [
    "Mobilization: Early ambulation initiated on Post-Operative Day 1 with oral sips of water tolerated well.",
    "కదలిక & ఆహారం: శస్త్రచికిత్స జరిగిన మరుసటి రోజే నడిపించి నోటి ద్వారా నీరు ఇవ్వడం జరిగింది."
  ],
  [
    "Whole wheat phulkas, broken wheat daliya, brown rice — sustained glucose release without energy crashes.",
    "గోధుమ ఫుల్కాలు, గోధుమ రవ్వ, బ్రౌన్ రైస్ — రోజంతా స్థిరమైన శక్తిని అందిస్తాయి."
  ],
  [
    "Traditional sweets, pastries, candy, sugary sodas — suppresses immune response and delays wound healing.",
    "స్వీట్లు, పేస్ట్రీలు, తీపి సోడాలు — రోగనిరోధక శక్తిని తగ్గించి గాయాలు మానడాన్ని ఆలస్యం చేస్తాయి."
  ],
  [
    "High fever (104°F), retro-orbital eye pain, severe joint & muscle aches, petechial rash, low platelets.",
    "అధిక జ్వరం (104°F), కళ్ళ వెనుక నొప్పి, తీవ్రమైన కీళ్ళు & కండరాల నొప్పులు, చర్మంపై దద్దుర్లు, తక్కువ ప్లేట్‌లెట్లు."
  ],
  [
    "Measure Left Ventricular Ejection Fraction (LVEF) recovery and begin structured cardiac rehab exercise.",
    "గుండె పంపింగ్ సామర్థ్యం (LVEF) మెరుగుదలను కొలిచి క్రమబద్ధమైన కార్డియాక్ వ్యాయామాలు ప్రారంభించడం."
  ],
  [
    "Take short 5-minute indoor walks every 2 hours to stimulate venous circulation and prevent blood clots.",
    "రక్త ప్రసరణ మెరుగుపడటానికి మరియు రక్తం గడ్డకట్టకుండా ప్రతి 2 గంటలకు 5 నిమిషాలు ఇంట్లో మెల్లగా నడవండి."
  ],
  [
    "Cardiac Hydration Rule: Maintain 1.8 to 2.2 Liters daily. Sip water steadily throughout daylight hours.",
    "గుండె నీటి నియమం: రోజుకు 1.8 నుండి 2.2 లీటర్ల నీరు పగటిపూట మెల్లగా త్రాగండి."
  ],
  [
    "A healthy diet should never leave you starving, weak, or craving snacks. Tell us how your energy felt:",
    "ఆరోగ్యకరమైన ఆహారం మిమ్మల్ని ఎప్పుడూ ఆకలితో, బలహీనంగా ఉంచకూడదు. మీ శక్తి స్థాయి ఎలా ఉందో తెలపండి:"
  ],
  [
    "Clinical summary, recovery roadmap & medications below are extracted directly from your uploaded file.",
    "క్రింది వైద్య సారాంశం, కోలుకునే మార్గదర్శి & మందులు మీ అప్‌లోడ్ చేసిన పత్రం నుండి తీసుకోబడ్డాయి."
  ],
  [
    "Sudden chest heaviness or one-sided calf pain/tightness requires immediate evaluation for blood clots.",
    "అకస్మాత్తుగా ఛాతీ బరువు లేదా ఒకవైపు కాలి పిక్కలో నొప్పి/వాపు రక్తం గడ్డకట్టే ప్రమాదానికి పరీక్ష అవసరం."
  ],
  [
    "Take all your morning medications on schedule. Bring your daily blood pressure and pulse log notebook.",
    "మీ ఉదయం మందులన్నీ సమయానికి వేసుకోండి. రోజువారీ బీపీ మరియు నాడి రికార్డు పుస్తకాన్ని తీసుకురండి."
  ],
  [
    "Search any branded medication to discover identical generic alternatives and save up to 80% on costs.",
    "సరిసమానమైన జెనెరిక్ మందులను కనుగొని ఖర్చులో 80% వరకు ఆదా చేసుకోండి."
  ],
  [
    "Reduces LDL and triglycerides while elevating protective HDL using soluble viscous fiber and sterols.",
    "చెడు కొలెస్ట్రాల్ (LDL) తగ్గించి మంచి కొలెస్ట్రాల్ (HDL) పెంచే ఆరోగ్యకరమైన ఆహార మార్గదర్శి."
  ],
  [
    "Final post-op abdominal assessment, review histopathology report of excised appendix, clear exercise.",
    "తుది పొట్ట పరీక్ష, బయాప్సీ నివేదిక సమీక్ష మరియు వ్యాయామానికి అనుమతి ఇవ్వడం."
  ],
  [
    "If essential nutrients fall below daily requirements, specific fatigue or health issues can develop:",
    "అవసరమైన పోషకాలు రోజువారీ అవసరాల కంటే తగ్గితే అలసట లేదా ఆరోగ్య సమస్యలు రావచ్చు:"
  ],
  [
    "Tight band feeling around chest radiating to left arm, neck or jaw, accompanied by profuse sweating.",
    "ఛాతీ చుట్టూ బలంగా పట్టేసినట్లు ఉండి ఎడమ చేయి, మెడ లేదా దవడకు పాకుతూ అధిక చెమటలు పట్టడం."
  ],
  [
    "Avoid lifting objects heavier than 5 kg, sudden jerking movements, or prolonged bending for 2 weeks.",
    "2 వారాల పాటు 5 కిలోల కంటే ఎక్కువ బరువు ఎత్తడం, ఆకస్మిక కదలికలు లేదా ఎక్కువసేపు వంగడం చేయవద్దు."
  ],
  [
    "Meal frequency: Consume 5 to 6 small, evenly spaced meals to prevent post-prandial glycemic spikes.",
    "భోజన సమయాలు: రక్తంలో చక్కెర పెరగకుండా రోజుకు 5 నుండి 6 చిన్న భాగాలుగా సమాన వ్యవధిలో ఆహారం తీసుకోండి."
  ],
  [
    "Take your pain medication 1 hour before arrival. Wear loose pants or a skirt with easy knee access.",
    "ఆసుపత్రికి 1 గంట ముందు నొప్పి మందు వేసుకోండి. మోకాలిని సులభంగా చూపించే వదులైన దుస్తులు ధరించండి."
  ],
  [
    "Never apply unprescribed homemade pastes, powders, or hot water bags directly onto healing tissues.",
    "వైద్యులు చెప్పని ఇంటి లేపనాలు, పొడులు లేదా వేడి నీటి బ్యాగులను నేరుగా మానుతున్న గాయంపై పెట్టకండి."
  ],
  [
    "Moong dal, masoor dal, low-fat paneer, boiled egg whites — provides amino acids for tissue healing.",
    "పెసరపప్పు, మసూర్ పప్పు, పనీర్, ఉడికించిన గుడ్డు తెల్లసొన — గాయం మానడానికి అమైనో ఆమ్లాలు అందిస్తాయి."
  ],
  [
    "Instant noodles, chips, preserved canned meats — high in chemical preservatives and saturated fats.",
    "ఇన్‌స్టంట్ నూడుల్స్, చిప్స్, నిల్వ ఆహారాలు — హానికర రసాయనాలు & కొవ్వులు ఎక్కువగా ఉంటాయి."
  ],
  [
    "MediSync Universal Healthcare Portal • Discharge Summary Assistant • Confidential Medical Document",
    "మెడిసింక్ యూనివర్సల్ హెల్త్‌కేర్ పోర్టల్ • డిశ్చార్జ్ సారాంశ సహాయకుడు • గోప్యమైన వైద్య పత్రం"
  ],
  [
    "Evaluate 3-week glycemic trends, review HbA1c test result, and adjust Metformin & Insulin dosages.",
    "3 వారాల చక్కెర స్థాయిలు, HbA1c నివేదికను పరిశీలించి మెట్‌ఫార్మిన్ & ఇన్సులిన్ మోతాదులను సరిచేయడం."
  ],
  [
    "Keep dressings intact. Do not apply lotions, turmeric, or powders on the incisions before arrival.",
    "డ్రెస్సింగ్ అలాగే ఉంచండి. ఆసుపత్రికి వచ్చే ముందు గాయాలపై లోషన్లు, పసుపు లేదా పొడులు రాయకండి."
  ],
  [
    "Inability to tolerate oral fluids or keep prescribed oral medications down for more than 12 hours.",
    "12 గంటలకు పైగా నీరు లేదా మందులు కడుపులో నిలవకుండా వాంతులు కావడం."
  ],
  [
    "Keep the wound site clean and completely dry. Protect with waterproof barrier during sponge baths.",
    "గాయం భాగాన్ని శుభ్రంగా, పూర్తిగా పొడిగా ఉంచండి. స్పాంజ్ బాత్ సమయంలో వాటర్‌ప్రూఫ్ కవర్ వాడండి."
  ],
  [
    "Store prescriptions, lab reports, ECGs, and scans safely with encrypted offline and cloud access.",
    "ప్రిస్క్రిప్షన్లు, ల్యాబ్ రిపోర్టులు, ఈసీజీలు మరియు స్కాన్‌లను సురక్షితంగా భద్రపరచండి."
  ],
  [
    "Protects cardiac arteries from atherosclerosis, reduces inflammation, and regulates blood lipids.",
    "గుండె రక్తనాళాలను రక్షించి, వాపు తగ్గించి కొవ్వు స్థాయిలను నియంత్రించే ఆహారం."
  ],
  [
    "Expanding warmth, redness, or yellow/green foul fluid oozing from the belly button port incision.",
    "బొడ్డు కుట్టు వద్ద వేడి, ఎరుపు లేదా పసుపు/ఆకుపచ్చ దుర్వాసన గల ద్రవం కారడం."
  ],
  [
    "Gently inspect the dressing daily for any fresh bleeding, moisture leakage, or loosening of tape.",
    "రక్తస్రావం, తడి కారడం లేదా టేప్ ఊడిపోవడం ఉందో లేదో రోజూ మెల్లగా డ్రెస్సింగ్‌ను పరిశీలించండి."
  ],
  [
    "Resting 12-lead ECG, radial artery pulse check, blood pressure review, evaluate DAPT compliance.",
    "12-లీడ్ ECG పరీక్ష, మణికట్టు నాడి తనిఖీ, రక్తపోటు సమీక్ష మరియు మందుల క్రమబద్ధత పరిశీలన."
  ],
  [
    "Comprehensive recovery assessment, physical rehabilitation clearance, and return-to-work review.",
    "సంపూర్ణ కోలుకునే పరీక్ష, శారీరక పునరావాస అనుమతి మరియు సాధారణ పనులకు తిరిగి వెళ్ళే సమీక్ష."
  ],
  [
    "Severe throbbing pain in the calf muscle, swelling behind knee, or pain on flexing toes upwards.",
    "కాలి పిక్క కండరంలో తీవ్రమైన నొప్పి, మోకాలి వెనుక వాపు లేదా కాలి వేళ్ళను పైకి వంచితే నొప్పి."
  ],
  [
    "Wash hands thoroughly with antiseptic soap for at least 20 seconds before touching any dressing.",
    "ఏదైనా డ్రెస్సింగ్ తాకే ముందు యాంటీసెప్టిక్ సబ్బుతో కనీసం 20 సెకన్లు చేతులు శుభ్రంగా కడుక్కోండి."
  ],
  [
    "Samosas, pakoras, oily gravies — causes bloating, acid reflux, and systemic inflammatory spikes.",
    "సమోసాలు, పకోడీలు, నూనె గ్రేవీలు — కడుపు ఉబ్బరం, ఎసిడిటీ మరియు మంటను కలిగిస్తాయి."
  ],
  [
    "Direct contact with verified cardiologists, nephrologists, and 24x7 emergency helpline numbers.",
    "ధృవీకరించబడిన వైద్యులు మరియు 24x7 అత్యవసర హెల్ప్‌లైన్ నంబర్లతో ప్రత్యక్ష సంప్రదింపులు."
  ],
  [
    "Sudden board-like hardness or escalating abdominal cramps much worse than initial surgery pain.",
    "పొట్ట బోర్డులా గట్టిగా మారడం లేదా శస్త్రచికిత్స నొప్పి కంటే ఎక్కువగా కడుపులో నొప్పి పెరగడం."
  ],
  [
    "Limit to 1 small cup per day; excessive caffeine leaches hydration and causes sleep disruption.",
    "రోజుకు 1 చిన్న కప్పుకు పరిమితం చేయండి; అధిక కెఫీన్ నిద్రలేమిని కలిగిస్తుంది."
  ],
  [
    "Target: 8 Glasses (2,000 ml). Dynamically adjusted for your diet, weight &amp; health profile.",
    "లక్ష్యం: 8 గ్లాసులు (2,000 మి.లీ). మీ ఆహారం, బరువు & ఆరోగ్య ప్రొఫైల్ ఆధారంగా సర్దుబాటు చేయబడింది."
  ],
  [
    "Evaluate recovery progress, wound healing status, and review response to prescribed medicines.",
    "కోలుకునే ప్రగతి, గాయం మానడం మరియు మందుల ప్రభావాన్ని సమీక్షించడం."
  ],
  [
    "Sudden sharp exacerbation of pain at surgical site or new severe abdominal / chest discomfort.",
    "శస్త్రచికిత్స భాగంలో అకస్మాత్తుగా పదునైన నొప్పి లేదా కడుపు/ఛాతీలో కొత్తగా తీవ్రమైన అసౌకర్యం."
  ],
  [
    "Thorough evaluation, laboratory investigations, and immediate inpatient medical stabilization.",
    "సంపూర్ణ వైద్య పరిశీలన, ప్రయోగశాల పరీక్షలు మరియు తక్షణ ఆసుపత్రి చికిత్స అందించబడింది."
  ],
  [
    "Do not drive motorized vehicles or operate heavy equipment until fully cleared by your doctor.",
    "వైద్యులు పూర్తి అనుమతి ఇచ్చే వరకు వాహనాలు నడపకండి లేదా భారీ యంత్రాలను ఉపయోగించకండి."
  ],
  [
    "Supports PDF, JPG, PNG, DOCX up to 10 MB per file. Stored with local cryptographic integrity.",
    "PDF, JPG, PNG, DOCX (గరిష్టంగా 10 MB) ఫైళ్ళకు మద్దతు ఉంటుంది. సురక్షితంగా భద్రపరచబడతాయి."
  ],
  [
    "Drink 3-4 liters water/ORS daily, avoid outdoor exposure between 12-4 PM, wear light cottons.",
    "రోజూ 3-4 లీటర్ల నీరు/ORS తాగండి, మధ్యాహ్నం 12-4 మధ్య ఎండలో తిరగకండి, తేలికపాటి కాటన్ దుస్తులు ధరించండి."
  ],
  [
    "Inspect 3 port incisions, remove sterile waterproof dressings, verify internal wound healing.",
    "3 కుట్ల గాయాలను పరిశీలించి, వాటర్‌ప్రూఫ్ డ్రెస్సింగ్‌ను తొలగించి మానే స్థితిని తనిఖీ చేయడం."
  ],
  [
    "Never miss a scheduled dose. Visual pill alarms, audio alerts, and food timing instructions.",
    "మోతాదును ఎప్పుడూ మరచిపోవద్దు. ఫోటో అలారాలు, ఆడియో హెచ్చరికలు మరియు సమయ సూచనలు."
  ],
  [
    "Summary of consumed meals, nutrient coverage, and kitchen remedies for any missing vitamins:",
    "తీసుకున్న భోజనం, పోషకాల లభ్యత మరియు విటమిన్ల లోపాల కోసం వంటింటి చిట్కాలు:"
  ],
  [
    "✨ All care modules, medication timelines & diet below dynamically generated from this report",
    "✨ క్రింది సంరక్షణ విభాగాలు, మందుల సమయం & ఆహార నియమాలు ఈ నివేదిక నుండి రూపొందించబడ్డాయి"
  ],
  [
    "Post-Op Antibiotics: IV Ceftriaxone 1g and IV Metronidazole 500mg administered for 48 hours.",
    "యాంటీబయాటిక్స్: 48 గంటల పాటు ఐవీ సెఫ్ట్రియాక్సోన్ 1 గ్రా మరియు మెట్రోనిడజోల్ 500 మి.గ్రా ఇవ్వబడ్డాయి."
  ],
  [
    "Pain spreading upwards to the neck, throat, jaw, teeth, left shoulder, or down the left arm.",
    "మెడ, గొంతు, దవడ, దంతాలు, ఎడమ భుజం లేదా ఎడమ చేయి కిందికి నొప్పి పాకడం."
  ],
  [
    "Prioritize 8 hours of quiet sleep. Cellular repair and immune defense peak during deep rest.",
    "రోజుకు 8 గంటల ప్రశాంతమైన నిద్రకు ప్రాధాన్యత ఇవ్వండి. లోతైన విశ్రాంతిలో గాయాలు త్వరగా మానుతాయి."
  ],
  [
    "Reduced post-procedure tenderness, increased gentle indoor steps, first clinic review visit.",
    "నొప్పి తగ్గుముఖం పట్టడం, ఇంట్లో మెల్లగా నడవడం మరియు మొదటి క్లినిక్ సమీక్ష సందర్శన."
  ],
  [
    "Spinach, methi, bottle gourd, ridge gourd, bitter gourd (karela) — maintains steady glucose.",
    "పాలకూర, మెంతికూర, సొరకాయ, బీరకాయ, కాకరకాయ — రక్తంలో చక్కెరను స్థిరంగా ఉంచుతాయి."
  ],
  [
    "In-Hospital Monitoring: Blood glucose monitored every 6 hours (q6h) with insulin titration.",
    "ఆసుపత్రి పర్యవేక్షణ: ప్రతి 6 గంటలకు రక్తంలో చక్కెర పరీక్ష చేసి ఇన్సులిన్ మోతాదు సరిచేయబడింది."
  ],
  [
    "White bread, biscuits, bakery products, instant noodles — causes immediate glycemic spikes.",
    "తెల్ల బ్రెడ్, బిస్కెట్లు, బేకరీ పదార్థాలు, నూడుల్స్ — వెంటనే చక్కెర స్థాయిని పెంచుతాయి."
  ],
  [
    "Target: 8 Glasses (2,000 ml). Dynamically adjusted for your diet, weight & health profile.",
    "లక్ష్యం: 8 గ్లాసులు (2,000 మి.లీ). మీ ఆహారం, బరువు & ఆరోగ్య ప్రొఫైల్ ఆధారంగా సర్దుబాటు చేయబడింది."
  ],
  [
    "Clear flowerpot/cooler water weekly, apply DEET mosquito repellents, sleep under bed nets.",
    "పూల కుండీలు/కూలర్ల నీటిని వారానికి ఒకసారి మార్చండి, దోమల మందులు వాడండి, దోమతెరలో నిద్రించండి."
  ],
  [
    "Severe bilateral joint stiffness, high fever, macular skin rash, morning wrist/ankle pain.",
    "రెండు వైపులా కీళ్ళు బిగుసుకోవడం, అధిక జ్వరం, చర్మంపై దద్దుర్లు, ఉదయం మణికట్టు/చీలమండ నొప్పి."
  ],
  [
    "Strict vector control, eliminate stagnant water in tires/pots, use outdoor mosquito coils.",
    "టైర్లు/కుండీలలో నీరు నిలవకుండా చూడండి, దోమల నివారణ చర్యలు తీసుకోండి."
  ],
  [
    "Radial Hemostasis: TR-band radial compression device successfully weaned without hematoma.",
    "రక్తస్రావ నియంత్రణ: ఎటువంటి రక్తపు గడ్డ లేకుండా మణికట్టు TR-బ్యాండ్ సురక్షితంగా తొలగించబడింది."
  ],
  [
    "Drink clean, warm or filtered water steadily to help kidneys eliminate metabolic residues.",
    "శరీర వ్యర్థాలు బయటకు వెళ్ళడానికి రోజంతా శుభ్రమైన, గోరువెచ్చని లేదా ఫిల్టర్ నీరు తాగండి."
  ],
  [
    "Soft, bland, calorie-dense foods that avoid irritating inflamed intestinal Peyer patches.",
    "పేగులకు చికాకు కలగకుండా సులభంగా జీర్ణమయ్యే మెత్తని, పోషకమైన ఆహారం."
  ],
  [
    "Basal Insulin: Insulin Glargine 20 units initiated at bedtime for glycemic stabilization.",
    "బేసల్ ఇన్సులిన్: చక్కెర స్థాయిలను స్థిరపరచడానికి రాత్రిపూట 20 యూనిట్ల ఇన్సులిన్ గ్లాజిన్ ప్రారంభించబడింది."
  ],
  [
    "Bring your printed Care Sheet, original discharge summary, and current medication strips.",
    "మీ ప్రింట్ చేసిన కేర్ షీట్, అసలు డిశ్చార్జ్ సారాంశం మరియు ప్రస్తుతం వాడుతున్న మందుల స్ట్రిప్‌లను తీసుకురండి."
  ],
  [
    "Maximum bed rest, strict adherence to medication schedule, light easily digestible meals.",
    "పూర్తి విశ్రాంతి, సమయానికి మందులు మరియు తేలికగా జీర్ణమయ్యే ఆహారం తీసుకోండి."
  ],
  [
    "Fresh curd, light buttermilk — restores beneficial flora altered by surgical antibiotics.",
    "తాజా పెరుగు, పలుచని మజ్జిగ — యాంటీబయాటిక్స్ వల్ల తగ్గిన మంచి బ్యాక్టీరియాను పునరుద్ధరిస్తాయి."
  ],
  [
    "Keep under 1 teaspoon (<5g) per day to prevent fluid retention and blood pressure surges.",
    "నీరు చేరకుండా మరియు రక్తపోటు పెరగకుండా రోజుకు 1 చెంచా (<5 గ్రా) లోపు ఉంచండి."
  ],
  [
    "Receive instant medicine reminder messages on Telegram even when this website is closed.",
    "ఈ వెబ్‌సైట్ మూసివేసినా కూడా టెలిగ్రామ్‌లో తక్షణ మందుల రిమైండర్ సందేశాలను పొందండి."
  ],
  [
    "Foods beneficial for one issue but restricted in the other, with simple consensus rules:",
    "ఒక వ్యాధికి మేలు చేసి మరొక దానికి పరిమితి ఉన్న ఆహారాలపై స్పష్టమైన నియమాలు:"
  ],
  [
    "Drink only rolling-boiled water, avoid roadside ice/cut fruits, consume warm home meals.",
    "కాచి చల్లార్చిన నీటిని మాత్రమే తాగండి, బయటి ఐస్/కట్ ఫ్రూట్స్ మానండి, వేడి ఇంటి భోజనం తినండి."
  ],
  [
    "Foot Safety: Never walk barefoot under any circumstances. Wear cushioned, soft footwear.",
    "పాదాల రక్షణ: ఎట్టి పరిస్థితుల్లోనూ చెప్పులు లేకుండా నడవకండి. మెత్తని కుషన్ చెప్పులు ధరించండి."
  ],
  [
    "Severe Tricompartmental Osteoarthritis Left Knee, s/p Left Total Knee Arthroplasty (TKA)",
    "ఎడమ మోకాలి తీవ్రమైన ఆస్టియో ఆర్థరైటిస్ (సంపూర్ణ మోకాలి మార్పిడి శస్త్రచికిత్స తర్వాత)"
  ],
  [
    "Greasy curries, red chili, deep-fried snacks — slows gastric emptying and causes nausea.",
    "నూనె కూరలు, కారం, వేపుళ్ళు — జీర్ణాన్ని మందగించి వికారం కలిగిస్తాయి."
  ],
  [
    "Turmeric with warm water, fresh ginger tea, amla / lemon for vitamin C collagen support.",
    "గోరువెచ్చని పసుపు నీరు, అల్లం టీ, ఉసిరి/నిమ్మకాయ — విటమిన్ C ద్వారా కణజాల మరమ్మతుకు సహాయపడతాయి."
  ],
  [
    "Keep spices mild to prevent gastric irritation while on oral post-discharge antibiotics.",
    "యాంటీబయాటిక్స్ వాడుతున్నప్పుడు కడుపులో మంట రాకుండా మసాలాలను తగ్గించండి."
  ],
  [
    "Diabetes Support: Hydration boosted to 9-10 glasses to assist natural glucose clearance.",
    "మధుమేహ మద్దతు: చక్కెర నియంత్రణ కోసం నీరు 9-10 గ్లాసులకు పెంచబడింది."
  ],
  [
    "Check whether your prescription specifies sustained release (SR/XR) or enteric coating.",
    "మీ ప్రిస్క్రిప్షన్‌లో SR/XR లేదా ఎంటరిక్ కోటింగ్ సూచించబడిందో లేదో తనిఖీ చేయండి."
  ],
  [
    "Use insecticide-treated bed nets (ITNs), install window wire meshes, wear long sleeves.",
    "దోమతెరలు వాడండి, కిటికీలకు మెష్ అమర్చుకోండి, పూర్తి చేతుల దుస్తులు ధరించండి."
  ],
  [
    "Receive the annual seasonal influenza vaccine (especially seniors & diabetic patients).",
    "వార్షిక ఫ్లూ టీకా వేయించుకోండి (ముఖ్యంగా వృద్ధులు & మధుమేహ రోగులు)."
  ],
  [
    "Reverses hyperinsulinemia, reduces systemic inflammation, and balances androgen levels.",
    "ఇన్సులిన్ సమతుల్యతను మెరుగుపరిచి, హార్మోన్లను సమన్వయం చేసే ఆహారం."
  ],
  [
    "Type 2 Diabetes Mellitus with Diabetic Foot Ulcer (Right Foot - Grade 2 Meggitt-Wagner)",
    "టైప్ 2 డయాబెటిస్ మెల్లిటస్ మరియు డయాబెటిక్ ఫుట్ అల్సర్ (కుడి పాదం - గ్రేడ్ 2)"
  ],
  [
    "Discharge Summary Recovery: Hydration boosted to support healing & fluid replenishment.",
    "డిశ్చార్జ్ సారాంశం: త్వరగా కోలుకోవడానికి మరియు ద్రవ భర్తీ కోసం నీటి లక్ష్యం పెంచబడింది."
  ],
  [
    "Invalid file type or size exceeded. Please choose a valid PDF, JPG, or PNG up to 10MB.",
    "సరైన PDF, JPG లేదా PNG (గరిష్టంగా 10 MB) ఫైల్‌ను ఎంచుకోండి."
  ],
  [
    "Controlled protein, low potassium, phosphorus restriction, and tailored fluid balance.",
    "పరిమిత ప్రోటీన్, తక్కువ పొటాషియం & ఫాస్పరస్ నియంత్రణతో కిడ్నీ సంరక్షణ ఆహారం."
  ],
  [
    "Complete routine blood investigations (CBC / Metabolic Panel) 24 hours prior to visit.",
    "సందర్శనకు 24 గంటల ముందు సాధారణ రక్త పరీక్షలు (CBC / మెటబాలిక్ ప్యానెల్) పూర్తి చేయండి."
  ],
  [
    "Samosas, pakoras, bakery cookies, pastries — causes arterial endothelial inflammation.",
    "సమోసాలు, పకోడీలు, బేకరీ బిస్కెట్లు, పేస్ట్రీలు — రక్తనాళాల్లో వాపును కలిగిస్తాయి."
  ],
  [
    "Low-fat cow milk, fresh curd, ragi (finger millet) — essential for implant-bone union.",
    "తక్కువ కొవ్వు పాలు, తాజా పెరుగు, రాగులు — కీలు ఎముకలో బలంగా కలవడానికి అవసరం."
  ],
  [
    "Spikes lower limb edema and worsens calf/ankle swelling. Avoid salty snacks and chips.",
    "కాళ్ళు & చీలమండల వాపును పెంచుతుంది. ఉప్పు చిరుతిళ్ళు మరియు చిప్స్ మానేయండి."
  ],
  [
    "Completely forbidden: sweets, desserts, pastries, jaggery, honey, sugary fruit juices.",
    "పూర్తిగా నిషేధం: స్వీట్లు, పేస్ట్రీలు, బెల్లం, తేనె మరియు తీపి పండ్ల రసాలు."
  ],
  [
    "Dizziness, headache, muscle cramps, intense thirst, confusion, cessation of sweating.",
    "తలతిరగడం, తలనొప్పి, కండరాల నొప్పులు, తీవ్రమైన దాహం, అయోమయం, చెమట ఆగిపోవడం."
  ],
  [
    "Papaya, stewed prunes, apples — prevents constipation from immobility and analgesics.",
    "బొప్పాయి, యాపిల్, ఎండు ద్రాక్ష — మందుల వల్ల వచ్చే మలబద్ధకాన్ని నివారిస్తాయి."
  ],
  [
    "Hyperthermia caused by prolonged exposure to high ambient temperatures and humidity.",
    "ఎండలో ఎక్కువసేపు ఉండటం వల్ల శరీర ఉష్ణోగ్రత ప్రమాదకరంగా పెరగడం."
  ],
  [
    "Difficulty breathing, pain on deep inspiration, rapid heart rate, or coughing blood.",
    "శ్వాస తీసుకోవడం కష్టం కావడం, లోతుగా ఊపిరి పీల్చినప్పుడు నొప్పి, గుండె దడ లేదా దగ్గులో రక్తం."
  ],
  [
    "Steamed idli, soft vegetable khichdi — non-irritating to recovering digestive tract.",
    "ఆవిరి ఇడ్లీ, మెత్తని కూరగాయల కిచిడీ — కోలుకుంటున్న జీర్ణాశయానికి చికాకు కలిగించవు."
  ],
  [
    "Ensure the generic is manufactured under WHO-GMP or Jan Aushadhi quality standards.",
    "WHO-GMP లేదా జన్ ఔషధి నాణ్యతా ప్రమాణాలతో తయారైన మందును ఎంచుకోండి."
  ],
  [
    "Severe bloating without ability to pass gas indicates delayed intestinal awakening.",
    "గ్యాస్ రాకుండా పొట్ట తీవ్రంగా ఉబ్బడం పేగుల కదలిక ఆలస్యమైనట్లు సూచిస్తుంది."
  ],
  [
    "Strictly < 1/2 teaspoon (<2g) per day. No pickles, papads, chips, or salted butter.",
    "రోజుకు అర చెంచా (<2 గ్రా) లోపు ఉంచండి. పచ్చళ్ళు, అప్పడాలు, చిప్స్, ఉప్పు వెన్న మానేయండి."
  ],
  [
    "Gentle, easily digestible carbohydrates, minimal hepatic workload, high hydration.",
    "కాలేయంపై భారం లేకుండా సులభంగా జీర్ణమయ్యే ఆహారం & తగినంత నీరు."
  ],
  [
    "Fresh garlic, spinach, walnuts, pomegranate — promotes coronary artery elasticity.",
    "తాజా వెల్లుల్లి, పాలకూర, వాల్‌నట్స్, దానిమ్మ — గుండె రక్తనాళాల ఆరోగ్యాన్ని మెరుగుపరుస్తాయి."
  ],
  [
    "Boiled egg whites, yellow moong dal, low-fat paneer, tofu — repairs collagen skin.",
    "ఉడికించిన గుడ్డు తెల్లసొన, పెసరపప్పు, తక్కువ కొవ్వు పనీర్, టోఫు — చర్మ కణజాలాన్ని మరమ్మతు చేస్తాయి."
  ],
  [
    "Airborne respiratory virus spreading through droplets and enclosed indoor crowds.",
    "గాలి మరియు రద్దీగా ఉండే ప్రదేశాలలో తుంపరల ద్వారా వ్యాపించే శ్వాసకోశ వైరస్."
  ],
  [
    "Sudden fever, dry barking cough, sore throat, severe body ache, nasal congestion.",
    "అకస్మాత్తుగా జ్వరం, పొడి దగ్గు, గొంతు నొప్పి, తీవ్రమైన ఒళ్ళు నొప్పులు, ముక్కు దిబ్బడ."
  ],
  [
    "Calms nerve sensitivity around joint incision and promotes deep restorative sleep",
    "కీలు చుట్టూ నరాల మంటను తగ్గించి ప్రశాంతమైన నిద్రకు సహాయపడుతుంది"
  ],
  [
    "Continue prescribed medications and attend scheduled outpatient follow-up visits.",
    "సూచించిన మందులను కొనసాగిస్తూ నిర్ణయించిన ఫాలో-అప్ సందర్శనలకు తప్పక హాజరవ్వండి."
  ],
  [
    "Keep dressing sterile, dry, and clean. Return if signs of local infection appear.",
    "డ్రెస్సింగ్‌ను శుభ్రంగా, పొడిగా ఉంచండి. ఇన్ఫెక్షన్ లక్షణాలు కనిపిస్తే వెంటనే ఆసుపత్రికి రండి."
  ],
  [
    "Strictly prohibited — triggers severe arrhythmias and blood pressure instability.",
    "పూర్తిగా నిషేధం — గుండె లయ అస్తవ్యస్తం కావడానికి మరియు రక్తపోటు పెరగడానికి కారణమవుతాయి."
  ],
  [
    "Light vegetable clear broth, strained moong soup — gentle on intestinal motility.",
    "కూరగాయల సూప్, వడకట్టిన పెసర కట్టు — జీర్ణాశయానికి ఎంతో తేలికగా ఉంటాయి."
  ],
  [
    "Ripe papaya, stewed apples — prevents post-operative straining without laxatives.",
    "పండిన బొప్పాయి, ఉడికించిన యాపిల్ — మలబద్ధకాన్ని సహజంగా నివారిస్తాయి."
  ],
  [
    "Boiled egg whites, steamed fish, moong dal — rebuilds quadriceps muscle strength.",
    "ఉడికించిన గుడ్డు తెల్లసొన, చేప, పెసరపప్పు — కాలి కండరాల శక్తిని పెంచుతాయి."
  ],
  [
    "Samosas, puris, fried chips — triggers inflammation and impairs microcirculation.",
    "సమోసాలు, పూరీలు, చిప్స్ — శరీరంలో మంటను పెంచి రక్త ప్రసరణను దెబ్బతీస్తాయి."
  ],
  [
    "Annual flu vaccination, mask in crowded spaces, frequent 20-second hand washing.",
    "ఫ్లూ టీకా, రద్దీ ప్రదేశాల్లో మాస్క్ ధరించడం, 20 సెకన్ల పాటు సబ్బుతో చేతులు కడుక్కోవడం."
  ],
  [
    "Radial Access Site: Right wrist puncture wound. Keep clean and dry for 48 hours.",
    "మణికట్టు గాయం: కుడి మణికట్టు వద్ద ఉన్న చిన్న గాయాన్ని 48 గంటల పాటు శుభ్రంగా, పొడిగా ఉంచండి."
  ],
  [
    "Based on the meals ticked as eaten today, here is your real nutritional intake:",
    "ఈరోజు తిన్నట్లు గుర్తించిన భోజనాల ఆధారంగా మీ నిజమైన పోషకాహార పరిమాణం ఇక్కడ ఉంది:"
  ],
  [
    "2 phulkas (no oil) + 1 katori moong dal + 1 katori bhindi + 1 small katori dahi",
    "2 పుల్కాలు + 1 కప్పు పెసరపప్పు + బెండకాయ కూర + పెరుగు"
  ],
  [
    "Upload your own photo of the medicine strip/tablet, or pick a realistic preset:",
    "మీ మందు స్ట్రిప్/టాబ్లెట్ ఫోటోను అప్‌లోడ్ చేయండి లేదా క్రింది నమూనాను ఎంచుకోండి:"
  ],
  [
    "Search by brand name or generic name... (e.g., Dolo, Paracetamol, Azithromycin)",
    "బ్రాండ్ లేదా జెనెరిక్ పేరుతో వెతకండి... (ఉదా. Dolo, Paracetamol)"
  ],
  [
    "Bacterial contamination of drinking water and street food after heavy rainfall.",
    "భారీ వర్షాల తర్వాత కలుషిత నీరు మరియు వీధి ఆహారం ద్వారా సంక్రమించే బాక్టీరియల్ ఇన్ఫెక్షన్."
  ],
  [
    "Acute Anterior STEMI, s/p Primary PTCA with Drug-Eluting Stent (DES) to Mid-LAD",
    "తీవ్రమైన గుండెపోటు (మిడ్-LAD ధమనిలో డ్రగ్-ఎల్యూటింగ్ స్టెంట్ అమర్చిన ప్రాథమిక PTCA తర్వాత)"
  ],
  [
    "Steamed lauki, ridge gourd, carrots, beans — assists blood pressure regulation.",
    "సొరకాయ, బీరకాయ, క్యారెట్లు, బీన్స్ — రక్తపోటు నియంత్రణకు సహాయపడతాయి."
  ],
  [
    "Warm turmeric milk (haldi doodh), ginger tea — reduces joint swelling and pain.",
    "గోరువెచ్చని పసుపు పాలు, అల్లం టీ — కీళ్ళ వాపు మరియు నొప్పిని తగ్గిస్తాయి."
  ],
  [
    "Impairs osteoblast bone ingrowth and dangerously interacts with anticoagulants.",
    "ఎముక పెరుగుదలను అడ్డుకుని రక్తం పలచబరిచే మందులతో ప్రమాదకరంగా ప్రతిస్పందిస్తుంది."
  ],
  [
    "Heart & BP Safety: Hydration balanced to 7-8 glasses to prevent cardiac strain.",
    "గుండె & బీపీ రక్షణ: గుండెపై భారం తగ్గడానికి నీరు 7-8 గ్లాసులకు సమన్వయం చేయబడింది."
  ],
  [
    "Hormone-balancing complex grains, clean protein &amp; anti-inflammatory herbs.",
    "హార్మోన్ల సమతుల్యతకు సంక్లిష్ట ధాన్యాలు, స్వచ్ఛమైన ప్రోటీన్ & వాపు తగ్గించే మూలికలు."
  ],
  [
    "Shaking rigors (chills), high fever cycles, profuse sweating, fatigue, anemia.",
    "వణుకుతో కూడిన చలి, విడతలుగా అధిక జ్వరం, అధిక చెమట, అలసట, రక్తహీనత."
  ],
  [
    "Viral illness characterized by debilitating polyarthralgia and joint swelling.",
    "తీవ్రమైన కీళ్ళ నొప్పులు & వాపు కలిగించే వైరల్ జ్వరం."
  ],
  [
    "Bring your printed Care Sheet, original discharge file, and medication strips.",
    "మీ ప్రింట్ చేసిన కేర్ షీట్, అసలు డిశ్చార్జ్ ఫైల్ మరియు మందుల స్ట్రిప్‌లను తీసుకురండి."
  ],
  [
    "Colas, sparkling sodas — causes sharp stomach distension and port suture pain.",
    "కోలాలు, సోడాలు — కడుపు ఉబ్బరాన్ని పెంచి కుట్ల వద్ద తీవ్ర నొప్పిని కలిగిస్తాయి."
  ],
  [
    "Raw cabbage, cauliflower, broccoli, radish — causes severe abdominal bloating.",
    "పచ్చి క్యాబేజీ, కాలిఫ్లవర్, బ్రోకలీ, ముల్లంగి — తీవ్రమైన కడుపు ఉబ్బరానికి దారితీస్తాయి."
  ],
  [
    "Nutrient-rich foods that actively benefit both conditions with zero conflict:",
    "రెండు ఆరోగ్య పరిస్థితులకు ఎటువంటి ఇబ్బంది లేకుండా మేలు చేసే పోషకాహారం:"
  ],
  [
    "Select diet automatically based on your uploaded or active Discharge Summary.",
    "మీరు అప్‌లోడ్ చేసిన లేదా చురుకుగా ఉన్న డిశ్చార్జ్ సారాంశం ఆధారంగా ఆహార ప్రణాళికను స్వయంచాలకంగా ఎంచుకోండి."
  ],
  [
    "High-intensity statin; lowers LDL cholesterol and stabilizes coronary plaques",
    "చెడు కొలెస్ట్రాల్ (LDL) తగ్గించి గుండె రక్తనాళాలను స్థిరపరిచే స్టాటిన్"
  ],
  [
    "Strict bed rest / light indoor activities as tolerated. Avoid heavy exertion.",
    "పూర్తి విశ్రాంతి / శరీరం సహకరించేంత తేలికపాటి ఇంటి పనులు మాత్రమే చేయండి. ఎక్కువ శ్రమ పడకండి."
  ],
  [
    "Limit to 1 small cup per day; excess caffeine can elevate resting pulse rate.",
    "రోజుకు 1 చిన్న కప్పుకు పరిమితం చేయండి; అధిక కెఫీన్ నాడి వేగాన్ని పెంచుతుంది."
  ],
  [
    "Rajma, chole, whole chana — dense oligosaccharides that cause painful cramps.",
    "రాజ్మా, చోలే, శనగలు — జీర్ణం కాక కడుపులో నొప్పిని కలిగిస్తాయి."
  ],
  [
    "Limit to 1 small cup daily as excess caffeine increases urinary calcium loss.",
    "రోజుకు 1 చిన్న కప్పుకు పరిమితం చేయండి; అధిక కెఫీన్ కాల్షియం నష్టాన్ని పెంచుతుంది."
  ],
  [
    "Cinnamon, methi seed water, turmeric — improves cellular insulin sensitivity.",
    "దాల్చినచెక్క, మెంతుల నీరు, పసుపు — ఇన్సులిన్ పనితీరును మెరుగుపరుస్తాయి."
  ],
  [
    "Limit to 1 portion of low-GI fruit (apple, guava, papaya) earlier in the day.",
    "పగటిపూట తక్కువ-GI గల యాపిల్, జామ లేదా బొప్పాయి 1 భాగానికి పరిమితం చేయండి."
  ],
  [
    "Keep oral rehydration salts (ORS) and a digital thermometer stocked at home.",
    "ఇంట్లో ఎల్లప్పుడూ ORS ప్యాకెట్లు మరియు డిజిటల్ థర్మామీటర్ అందుబాటులో ఉంచుకోండి."
  ],
  [
    "Protects stomach from post-operative anti-inflammatory and pain medications",
    "శస్త్రచికిత్స తర్వాత మంట & నొప్పి మందుల నుండి కడుపును రక్షిస్తుంది"
  ],
  [
    "Promotes bone mineralization and rapid integration of titanium knee implant",
    "ఎముకలు బలపడి టైటానియం మోకాలి ఇంప్లాంట్ త్వరగా కలవడానికి తోడ్పడుతుంది"
  ],
  [
    "Hormone-balancing complex grains, clean protein & anti-inflammatory herbs.",
    "హార్మోన్ల సమతుల్యతకు సంక్లిష్ట ధాన్యాలు, స్వచ్ఛమైన ప్రోటీన్ & వాపు తగ్గించే మూలికలు."
  ],
  [
    "Select all that apply to tailor foods specifically for your health safety:",
    "మీ ఆరోగ్య భద్రతకు అనుగుణంగా ఆహారాన్ని సిద్ధం చేయడానికి వర్తించే వాటిని ఎంచుకోండి:"
  ],
  [
    "Inability to walk or perform daily activities due to acute joint swelling.",
    "కీళ్ళ వాపు వల్ల నడవలేకపోవడం లేదా రోజువారీ పనులు చేయలేకపోవడం."
  ],
  [
    "Broad-spectrum cephalosporin antibiotic preventing surgical site infection",
    "శస్త్రచికిత్స గాయం వద్ద ఇన్ఫెక్షన్ రాకుండా నివారించే యాంటీబయాటిక్"
  ],
  [
    "Essential oral anticoagulant preventing Deep Vein Thrombosis (blood clots)",
    "కాలి నరాల్లో రక్తం గడ్డకట్టకుండా (DVT) నివారించే ముఖ్యమైన మందు"
  ],
  [
    "Controls joint aching to allow comfortable morning physiotherapy exercises",
    "ఉదయం ఫిజియోథెరపీ వ్యాయామాలు సౌకర్యవంతంగా చేయడానికి కీళ్ళ నొప్పిని తగ్గిస్తుంది"
  ],
  [
    "Follow-up review in 7 to 10 days with updated clinical laboratory reports.",
    "కొత్త రక్త పరీక్ష నివేదికలతో 7 నుండి 10 రోజుల్లో ఫాలో-అప్ సమీక్షకు రండి."
  ],
  [
    "Foods unticked in your schedule that caused missing calories or vitamins:",
    "మీ షెడ్యూల్‌లో గుర్తు పెట్టని ఆహారాలు, దీని వలన కేలరీలు లేదా విటమిన్లు తగ్గాయి:"
  ],
  [
    "Cravings between lunch and dinner. Add healthy high-fiber roasted snacks.",
    "మధ్యాహ్నం మరియు రాత్రి భోజనం మధ్య ఆకలి వేసింది. అధిక ఫైబర్ గల వేయించిన చిరుతిళ్లను చేర్చండి."
  ],
  [
    "2 Soft Whole Wheat Phulkas + Yellow Moong Dal + Bhindi Sabzi + Fresh Curd",
    "2 మెత్తని పుల్కాలు + పెసరపప్పు + బెండకాయ కూర + తాజా పెరుగు"
  ],
  [
    "2 gluten-free millet rotis with cooling bottle gourd dal & fresh beetroot",
    "చల్లదనాన్నిచ్చే సొరకాయ పప్పు & తాజా బీట్‌రూట్‌తో 2 చిరుధాన్యాల రోటీలు"
  ],
  [
    "Or Select Sample Discharge Cases (Test Real-Time OCR & Plan Preparation):",
    "లేదా నమూనా డిశ్చార్జ్ కేసులను ఎంచుకోండి:"
  ],
  [
    "Profuse watery diarrhea (\"rice-water stools\"), rapid dehydration, nausea.",
    "తీవ్రమైన నీళ్ళ విరేచనాలు, వేగంగా నీరసం & డీహైడ్రేషన్, వికారం."
  ],
  [
    "Red meat, full-cream dairy, ghee, butter — accelerates plaque deposition.",
    "రెడ్ మీట్, ఫుల్ క్రీమ్ పాలు, నెయ్యి, వెన్న — రక్తనాళాల్లో కొవ్వు పేరుకుపోవడాన్ని పెంచుతాయి."
  ],
  [
    "Body temperature > 104°F, confusion, loss of consciousness, or seizures.",
    "శరీర ఉష్ణోగ్రత > 104°F, స్పృహ తప్పడం లేదా మూర్ఛ రావడం."
  ],
  [
    "Introduce from Day 4; chew slowly and ensure rotis are soft without oil.",
    "4వ రోజు నుండి ప్రారంభించండి; నూనె లేకుండా మెత్తని రోటీలను బాగా నమిలి తినండి."
  ],
  [
    "Whole wheat phulka, daliya, rolled oats — avoids post-meal sugar spikes.",
    "గోధుమ ఫుల్కా, గోధుమ రవ్వ, ఓట్స్ — భోజనం తర్వాత చక్కెర పెరగకుండా కాపాడుతాయి."
  ],
  [
    "2 phulkas with 100g tender chicken in onion-tomato-ginger gravy + salad",
    "ఉల్లి-టమోటా-అల్లం గ్రేవీలో 100 గ్రా మృదువైన చికెన్ కూరతో 2 ఫుల్కాలు + సలాడ్"
  ],
  [
    "Empty and dry all air coolers, plant saucers, and discarded containers.",
    "ఎయిర్ కూలర్లు, పూల కుండీల కింద ప్లేట్లు మరియు ఖాళీ డబ్బాలలో నీరు లేకుండా ఎప్పటికప్పుడు ఆరబెట్టండి."
  ],
  [
    "Oatmeal, barley, brown rice — traps and eliminates bad LDL cholesterol.",
    "ఓట్స్, బార్లీ, బ్రౌన్ రైస్ — చెడు LDL కొలెస్ట్రాల్‌ను తగ్గిస్తాయి."
  ],
  [
    "Steamed Rice + Palak Dal (Spinach Lentils) + Carrot Beans Sabzi + Curd",
    "అన్నం + పాలకూర పప్పు + క్యారెట్ బీన్స్ కూర + పెరుగు"
  ],
  [
    "Sleep under insecticide-treated bed nets or keep window meshes sealed.",
    "దోమతెరలు వాడండి లేదా కిటికీలకు మెష్ తలుపులు మూసి ఉంచండి."
  ],
  [
    "Patient successfully stabilized and cleared for planned home recovery.",
    "రోగి ఆరోగ్యం స్థిరపడి ఇంట్లో కోలుకోవడానికి అనుమతించబడింది."
  ],
  [
    "Instant sugar surges that paralyze white blood cell infection control.",
    "చక్కెరను అకస్మాత్తుగా పెంచి తెల్ల రక్త కణాల రోగనిరోధక శక్తిని బలహీనపరుస్తాయి."
  ],
  [
    "Limit white rice; prefer brown or red rice in small measured portions.",
    "తెల్ల అన్నం తగ్గించి తక్కువ పరిమాణంలో బ్రౌన్ లేదా రెడ్ రైస్ తీసుకోండి."
  ],
  [
    "Spiced Buttermilk (Chaas / Majjiga) with Roasted Jeera & Curry Leaves",
    "మసాలా మజ్జిగ (జీలకర్ర మరియు కరివేపాకుతో)"
  ],
  [
    "1 medium bowl rice + generous palak dal + steamed carrot beans + dahi",
    "1 గిన్నె అన్నం + పాలకూర పప్పు + క్యారెట్ బీన్స్ కూర + పెరుగు"
  ],
  [
    "Foods that aggravate blood sugar, blood pressure, or vascular health:",
    "రక్తంలో చక్కెర, రక్తపోటు లేదా ఆరోగ్యాన్ని దెబ్బతీసే ఆహారాలు:"
  ],
  [
    "Beta-blocker reducing myocardial oxygen demand and stabilizing rhythm",
    "గుండె పనిభారం తగ్గించి గుండె లయను స్థిరపరిచే మందు"
  ],
  [
    "Control portion size to avoid weight gain stressing recovering joint.",
    "బరువు పెరిగి కీలుపై ఒత్తిడి పడకుండా తక్కువ పరిమాణంలో తీసుకోండి."
  ],
  [
    "2 Phulkas + Low-Fat Paneer Bhurji + Toor Dal + Sliced Cucumber Salad",
    "2 పుల్కాలు + పనీర్ భూర్జీ + కందిపప్పు + కీరదోస సలాడ్"
  ],
  [
    "1 bowl steamed rice with 1 piece fish in light curry + cabbage sabzi",
    "తేలికపాటి చేపల పులుసులో 1 ముక్క + క్యాబేజీ కూరతో 1 కప్పు ఆవిరి అన్నం"
  ],
  [
    "1 soft phulka with generous light moong soup & crunchy roasted papad",
    "తేలికపాటి పెసర సూప్ & కాల్చిన అప్పడంతో 1 మెత్తని ఫుల్కా"
  ],
  [
    "Notify regarding follow-ups extracted from your discharge summaries.",
    "డిశ్చార్జ్ సారాంశం నుండి డాక్టర్ పునఃపరిశీలన తేదీలను గుర్తుచేస్తుంది."
  ],
  [
    "Bring your 4-wheeled walker and supportive closed-toe walking shoes.",
    "మీ 4-చక్రాల వాకర్ మరియు పట్టు గల నడక షూలను తీసుకురండి."
  ],
  [
    "1 Soft Phulka + Large Bowl of Yellow Moong Dal Soup + Roasted Papad",
    "1 పుల్కా + పెద్ద గిన్నెడు పెసరపప్పు సూప్ + వేయించిన అప్పడం"
  ],
  [
    "1 fish fillet lightly spiced with turmeric & pepper + 1 roti & soup",
    "పసుపు & మిరియాలతో తేలికగా వండిన 1 చేప ముక్క + 1 రోటీ & సూప్"
  ],
  [
    "Inability to retain fluids, sunken eyes, dry mouth, or tachycardia.",
    "నీరు నిలవకపోవడం, లోతుకు పోయిన కళ్ళు, నోరు ఎండిపోవడం లేదా వేగవంతమైన గుండె స్పందన."
  ],
  [
    "Receive popups and voice alerts for scheduled prescription dosages.",
    "సూచించిన మందుల సమయాలకు పాప్‌అప్ మరియు వాయిస్ అలారాలను పొందండి."
  ],
  [
    "Acute Suppurative Appendicitis s/p 3-Port Laparoscopic Appendectomy",
    "తీవ్రమైన అపెండిసైటిస్ (3-పోర్ట్ లాపరోస్కోపిక్ అపెండెక్టమీ శస్త్రచికిత్స తర్వాత)"
  ],
  [
    "Protects stomach lining from post-surgical antibiotics & analgesics",
    "శస్త్రచికిత్స తర్వాత యాంటీబయాటిక్స్ & నొప్పి మందుల నుండి కడుపు పొరను రక్షిస్తుంది"
  ],
  [
    "Antiplatelet agent preventing blood clot formation inside the stent",
    "స్టెంట్ లోపల రక్తం గడ్డకట్టకుండా నిరోధించే మందు"
  ],
  [
    "ACE inhibitor protecting heart muscle remodeling after heart attack",
    "గుండెపోటు తర్వాత గుండె కండరాన్ని బలోపేతం చేసే ACE ఇన్హిబిటర్"
  ],
  [
    "Low sugar, low GI carbs, and high fiber to prevent glucose spikes.",
    "గ్లూకోజ్ పెరగకుండా నిరోధించడానికి తక్కువ చక్కెర, తక్కువ జీఐ కార్బోహైడ్రేట్లు మరియు అధిక ఫైబర్."
  ],
  [
    "Rich in natural selenium, zinc, and iodine for healthy metabolism.",
    "ఆరోగ్యకరమైన జీవక్రియ కోసం సహజ సెలీనియం, జింక్ మరియు అయోడిన్ సమృద్ధిగా ఉంటాయి."
  ],
  [
    "Steamed White Rice + Mild Yellow Moong Dal + Sautéed Gourd (Lauki)",
    "తెల్ల అన్నం + పెసరపప్పు + తేలికపాటి సొరకాయ కూర"
  ],
  [
    "2 eggs scrambled with onions, tomatoes & green coriander + 2 rotis",
    "ఉల్లిపాయ, టమోటా & కొత్తిమీరతో చేసిన 2 గుడ్ల బుర్జీ + 2 రోటీలు"
  ],
  [
    "Supported formats: PDF, JPG, JPEG, PNG, TXT (Max file size: 10 MB)",
    "మద్దతు ఫార్మాట్లు: PDF, JPG, JPEG, PNG, TXT (గరిష్ట సైజు: 10 MB)"
  ],
  [
    "Demo OCR: Simulates optical packaging recognition & salt detection",
    "డెమో OCR: మందు ప్యాకేజింగ్ & సాల్ట్‌ను గుర్తిస్తుంది"
  ],
  [
    "Boil drinking water for at least 3-5 minutes during monsoon weeks.",
    "వర్షాకాలంలో తాగునీటిని కనీసం 3-5 నిమిషాలు బాగా మరిగించి తాగండి."
  ],
  [
    "Protein-rich foods such as eggs, dal, curd and well-cooked chicken",
    "గుడ్లు, పప్పు, పెరుగు మరియు బాగా ఉడికించిన చికెన్ వంటి ప్రోటీన్ ఆహారం"
  ],
  [
    "Gastric mucosal protection; prevents antibiotic stomach irritation",
    "కడుపు పొర రక్షణ; యాంటీబయాటిక్స్ వల్ల వచ్చే అసిడిటీని నివారిస్తుంది"
  ],
  [
    "Boiled egg whites, steamed fish, moong dal — low in saturated fat.",
    "ఉడికించిన గుడ్డు తెల్లసొన, ఆవిరిపై ఉడికించిన చేప, పెసరపప్పు — తక్కువ కొవ్వు గల ప్రోటీన్."
  ],
  [
    "2 Soft Phulkas + Home-Style Chicken Curry (Low Oil) + Green Salad",
    "2 పుల్కాలు + ఇంటి చికెన్ కర్రీ (తక్కువ నూనె) + సలాడ్"
  ],
  [
    "2 Boiled Egg Curry + 2 Whole Wheat Phulkas + Cucumber Onion Salad",
    "2 ఉడకబెట్టిన గుడ్ల కూర + 2 పుల్కాలు + ఉల్లిపాయ సలాడ్"
  ],
  [
    "2 rotis with 75g crumbled paneer tossed with tomatoes & fresh dal",
    "2 రోటీలు + పనీర్ భూర్జీ + పప్పు"
  ],
  [
    "Key Questions to Ask Your Pharmacist Before Purchasing a Generic:",
    "జెనెరిక్ మందు కొనుగోలు చేసే ముందు ఫార్మసిస్ట్‌ను అడగవలసిన ముఖ్య ప్రశ్నలు:"
  ],
  [
    "Gentle on kidneys with controlled potassium, salt &amp; protein.",
    "నియంత్రిత పొటాషియం, ఉప్పు & ప్రోటీన్‌తో మూత్రపిండాలపై భారం లేకుండా సున్నితంగా ఉంటుంది."
  ],
  [
    "2 Jowar / Bajra Rotis + Lauki (Gourd) Chana Dal + Beetroot Salad",
    "2 జొన్న / సజ్జ రొట్టెలు + సొరకాయ పప్పు + బీట్‌రూట్ సలాడ్"
  ],
  [
    "Vegetable Dalia (Broken Wheat Khichdi) with Carrots, Peas & Curd",
    "గోధుమ రవ్వ కిచిడీ (క్యారెట్లు, బఠానీలు మరియు పెరుగు)"
  ],
  [
    "1 medium bowl tempered with mustard seeds, curry leaves & ginger",
    "1 గిన్నె ఉప్మా (ఆవాలు, కరివేపాకు, అల్లం తిరగమాతతో)"
  ],
  [
    "1 bowl warm comforting khichdi tempered with cumin & 1 bowl curd",
    "జీలకర్ర తాలింపు పెట్టిన 1 కప్పు వేడి కిచిడీ & 1 కప్పు పెరుగు"
  ],
  [
    "Search food (e.g. Banana, Rice, Milk, Egg, Salt, Mango, Curd)...",
    "ఆహారం వెతకండి (ఉదా. అరటిపండు, అన్నం, పాలు, గుడ్డు, పెరుగు)..."
  ],
  [
    "Limit white rice and maida; substitute with whole wheat phulkas.",
    "తెల్ల అన్నం & మైదా తగ్గించి గోధుమ ఫుల్కాలు తీసుకోండి."
  ],
  [
    "Low sodium, high potassium vegetables to keep BP in safe range.",
    "బీపీని సురక్షిత పరిధిలో ఉంచడానికి తక్కువ సోడియం, అధిక పొటాషియం కూరగాయలు."
  ],
  [
    "Felt completely satisfied. Keep tomorrow's meal portions as is.",
    "పూర్తిగా సంతృప్తిగా ఉంది. రేపటి భోజన పరిమాణాన్ని అలాగే ఉంచండి."
  ],
  [
    "Soft Steamed Idlis (3 pcs) + Vegetable Sambar + Coconut Chutney",
    "మెత్తని ఇడ్లీలు (3) + కూరగాయల సాంబార్ + కొబ్బరి చట్నీ"
  ],
  [
    "2 Boiled Eggs with Black Pepper & 2 Whole Wheat Phulkas / Toast",
    "2 ఉడకబెట్టిన గుడ్లు (మిరియాల పొడితో) + 2 పుల్కాలు"
  ],
  [
    "Light Steamed Fish (100g) + 1 Soft Phulka + Warm Moong Dal Soup",
    "ఆవిరి చేప (100 గ్రా) + 1 పుల్కా + పెసరపప్పు సూప్"
  ],
  [
    "Controlled protein, regulated potassium & strict sodium balance",
    "పరిమిత ప్రొటీన్, నియంత్రిత పొటాషియం మరియు తక్కువ సోడియం"
  ],
  [
    "Click ✎ to edit medicine/timing or ✕ to remove • Real-time sync",
    "మందు/సమయాన్ని మార్చడానికి ✎ క్లిక్ చేయండి లేదా తొలగించడానికి ✕ నొక్కండి"
  ],
  [
    "Persistent vomiting, mucosal gum bleeding, or extreme lethargy.",
    "ఆగని వాంతులు, చిగుళ్ళ నుండి రక్తస్రావం లేదా తీవ్రమైన నీరసం."
  ],
  [
    "Shortness of breath, chest pressure, or fever lasting > 4 days.",
    "శ్వాస తీసుకోవడంలో ఇబ్బంది, ఛాతీలో బరువు లేదా 4 రోజులకు పైగా జ్వరం."
  ],
  [
    "Max 1 small cup daily; excess caffeine triggers hyper-motility.",
    "రోజుకు గరిష్టంగా 1 చిన్న కప్పు; అధిక కెఫీన్ కడుపులో చికాకు కలిగిస్తుంది."
  ],
  [
    "Fresh Methi (Fenugreek) Thepla / Rotis (2 pcs) with Fresh Curd",
    "మెంతి రోటీ / తెప్లా (2) + తాజా పెరుగు"
  ],
  [
    "Steamed Rice + Home-Style Fish Curry + Cabbage Poriyal / Sabzi",
    "అన్నం + చేపల పులుసు + క్యాబేజీ కూర"
  ],
  [
    "Boiled Sprouted Moong Chaat with Cucumber, Onion & Fresh Lemon",
    "మొలకెత్తిన పెసల చాట్ (కీరదోస, ఉల్లిపాయ, నిమ్మరసంతో)"
  ],
  [
    "Spiced chicken breast cooked on tawa with 1 roti & clear broth",
    "పెనంపై కాల్చిన మసాలా చికెన్ బ్రెస్ట్‌తో 1 రోటీ & తేలికపాటి సూప్"
  ],
  [
    "DASH dietary principles with low sodium & potassium rich foods",
    "తక్కువ ఉప్పు, పొటాషియం సమృద్ధిగా ఉండే బీపీ నియంత్రణ ఆహారం"
  ],
  [
    "Apollo Multispecialty Hospital, Surgical OPD Block 3, Room 308",
    "అపోలో మల్టీస్పెషాలిటీ ఆసుపత్రి, సర్జికల్ ఓపీడీ బ్లాక్ 3, గది 308"
  ],
  [
    "2 Soft Phulkas + Home-style Palak Paneer (Low Oil) + Warm Dal",
    "2 పుల్కాలు + పాలక్ పనీర్ (తక్కువ నూనె) + వేడి పప్పు"
  ],
  [
    "1 medium plate with green peas, onions, peanuts & lemon juice",
    "1 ప్లేట్ పోహా (బఠానీలు, ఉల్లిపాయలు, నిమ్మరసంతో)"
  ],
  [
    "2 golden crepes made from soaked moong dal with green chutney",
    "2 పెసరపప్పు దోశలు/చిల్లా + పచ్చడి"
  ],
  [
    "2 soft whole wheat methi rotis with 1 small katori fresh dahi",
    "2 మెంతి రోటీలు + 1 చిన్న కప్పు పెరుగు"
  ],
  [
    "1 cup steamed sprouts with chopped tomatoes, cucumber & lemon",
    "తరిగిన టమోటా, దోసకాయ & నిమ్మరసంతో 1 కప్పు ఉడికించిన మొలకలు"
  ],
  [
    "2 slices whole grain bread with fresh cucumber, tomato & mint",
    "తాజా దోసకాయ, టమోటా & పుదీనాతో 2 హోల్ గ్రెయిన్ బ్రెడ్ ముక్కలు"
  ],
  [
    "Antiplatelet agent; maintains blood flow to lower extremities",
    "రక్తం గడ్డకట్టకుండా కాళ్ళకు రక్త ప్రసరణ సజావుగా ఉంచుతుంది"
  ],
  [
    "Night joint comfort allowing peaceful sleep without stiffness",
    "బిగుతు లేకుండా రాత్రి ప్రశాంతమైన నిద్ర కోసం కీళ్ళ నొప్పి నివారణ"
  ],
  [
    "Gentle on kidneys with controlled potassium, salt & protein.",
    "నియంత్రిత పొటాషియం, ఉప్పు & ప్రోటీన్‌తో మూత్రపిండాలపై భారం లేకుండా సున్నితంగా ఉంటుంది."
  ],
  [
    "Handful of Soaked Almonds (6 pcs Badam) & 2 Walnuts (Akhrot)",
    "నానబెట్టిన బాదం (6) మరియు 2 అక్రోట్ ముక్కలు"
  ],
  [
    "Whole Wheat Cucumber-Tomato Sandwich with Green Mint Chutney",
    "గోధుమ బ్రెడ్ శాండ్‌విచ్ (కీరదోస, టమాటా, పుదీనా చట్నీ)"
  ],
  [
    "Soft Yellow Moong Dal Khichdi + 1 tsp Pure Ghee + Fresh Curd",
    "మెత్తని పెసరపప్పు కిచిడీ + 1 స్పూన్ నెయ్యి + పెరుగు"
  ],
  [
    "Tawa Grilled Chicken (100g) + 1 Phulka + Warm Clear Veg Soup",
    "గ్రిల్డ్ చికెన్ (100 గ్రా) + 1 పుల్కా + వెజ్ సూప్"
  ],
  [
    "1 bowl soft rice with light moong dal and bottle gourd sabzi",
    "తేలికపాటి పెసరపప్పు మరియు సొరకాయ కూరతో 1 కప్పు మెత్తని అన్నం"
  ],
  [
    "Fever with shivering, dark colored urine, or yellowing eyes.",
    "వణుకుతో జ్వరం, ముదురు రంగు మూత్రం లేదా కళ్ళు పచ్చబడటం."
  ],
  [
    "Apply Betadine around edges and Mupirocin ointment on ulcer.",
    "అంచుల చుట్టూ బెటాడిన్ మరియు గాయంపై ముపిరోసిన్ ఆయింట్‌మెంట్ రాయండి."
  ],
  [
    "Stool softener; prevents straining and protects port sutures",
    "మలబద్ధకాన్ని నివారించి కుట్లపై ఒత్తిడి పడకుండా రక్షిస్తుంది"
  ],
  [
    "Energy felt low. Need more wholesome roti/dal portion size.",
    "శక్తి తక్కువగా అనిపించింది. మరింత రోటీ/పప్పు పరిమాణం అవసరం."
  ],
  [
    "Yellow Moong Dal Chilla (2 pcs) with Mint Coriander Chutney",
    "పెసరపప్పు చిల్లా (2) + పుదీనా కొత్తిమీర చట్నీ"
  ],
  [
    "Ragi (Finger Millet) Dosa (2 pcs) with Tomato Onion Chutney",
    "రాగి దోశ (2) + టమాటా ఉల్లిపాయ చట్నీ"
  ],
  [
    "3 medium steamed idlis with 1 bowl sambar & 1 spoon chutney",
    "3 ఇడ్లీలు + 1 గిన్నె సాంబార్ + 1 స్పూన్ చట్నీ"
  ],
  [
    "1 bowl wholesome cracked wheat with vegetables & small curd",
    "కూరగాయలతో చేసిన 1 కప్పు గోధుమ రవ్వ & చిన్న కప్పు పెరుగు"
  ],
  [
    "Upload Hospital Discharge Report (PDF, Image Scan, or OCR):",
    "ఆసుపత్రి డిశ్చార్జ్ నివేదికను అప్‌లోడ్ చేయండి (PDF, ఫోటో లేదా OCR):"
  ],
  [
    "Hospital Emergency: +91 80 2345 6789 | Ambulance: 108 / 112",
    "ఆసుపత్రి అత్యవసర నంబర్: +91 80 2345 6789 | అంబులెన్స్: 108 / 112"
  ],
  [
    "Complete HbA1c test and bring your 4-times daily sugar log.",
    "HbA1c పరీక్ష చేయించి రోజువారీ షుగర్ రికార్డును తీసుకురండి."
  ],
  [
    "Midday antibiotic dose maintaining therapeutic blood levels",
    "రక్తంలో ఔషధ స్థాయిని నిలకడగా ఉంచే మధ్యాహ్న యాంటీబయాటిక్ మోతాదు"
  ],
  [
    "Fortis Heart Institute, Non-Invasive Cardiac Lab, 1st Floor",
    "ఫోర్టిస్ హార్ట్ ఇన్‌స్టిట్యూట్, నాన్-ఇన్వేసివ్ కార్డియాక్ ల్యాబ్, 1వ అంతస్తు"
  ],
  [
    "Manipal Hospital Orthopaedic Center, Joint Clinic Suite 101",
    "మణిపాల్ హాస్పిటల్ ఆర్థోపెడిక్ సెంటర్, జాయింట్ క్లినిక్ సూట్ 101"
  ],
  [
    "Keep under 1 teaspoon (<5g/day) to prevent lower leg edema.",
    "కాళ్ళ వాపు రాకుండా రోజుకు 1 చెంచా (<5 గ్రా) లోపు ఉంచండి."
  ],
  [
    "Crispy Roasted Makhana (Foxnuts) with Turmeric & Rock Salt",
    "వేయించిన పూల్ మఖానా (పసుపు మరియు ఉప్పుతో)"
  ],
  [
    "Roasted Bengal Gram (Bhuna Chana) + Hot Adrak (Ginger) Tea",
    "వేయించిన శనగలు + వేడి అల్లం టీ"
  ],
  [
    "2 Soft Phulkas + Lauki (Bottle Gourd) Dal + Cucumber Salad",
    "2 పుల్కాలు + సొరకాయ పప్పు + కీరదోస సలాడ్"
  ],
  [
    "Small bowl of roasted chana with hot ginger tea (no sugar)",
    "చక్కెర లేని వేడి అల్లం టీతో చిన్న కప్పు వేయించిన శనగలు"
  ],
  [
    "Low glycemic index foods to prevent post-meal sugar spikes",
    "భోజనం తర్వాత షుగర్ పెరగకుండా నియంత్రించే తక్కువ గ్లైసెమిక్ ఆహారం"
  ],
  [
    "Select any preset to scan & prepare all 7 clinical modules",
    "మొత్తం 7 సంరక్షణ విభాగాలను చూడటానికి నమూనాను ఎంచుకోండి"
  ],
  [
    "Bring your official histopathology lab biopsy report copy.",
    "మీ అధికారిక హిస్టోపాథాలజీ బయాప్సీ నివేదిక కాపీని తీసుకురండి."
  ],
  [
    "Prevents gastric bleeding while taking dual blood thinners",
    "రక్తం పలచబరిచే మందుల వల్ల కడుపులో రక్తస్రావం రాకుండా రక్షిస్తుంది"
  ],
  [
    "No medical issues. Standard wholesome balanced nutrition.",
    "ఎటువంటి వైద్య సమస్యలు లేవు. ప్రామాణిక పోషక సమతుల్య ఆహారం."
  ],
  [
    "Important Vitamin &amp; Mineral Alerts (Deficiency Risks)",
    "ముఖ్యమైన విటమిన్ & ఖనిజ హెచ్చరికలు (లోపాల ప్రమాదాలు)"
  ],
  [
    "Vegetable Poha with Roasted Peanuts, Curry Leaves & Lemon",
    "కూరగాయల పోహా (వేరుశనగలు, కరివేపాకు, నిమ్మరసంతో)"
  ],
  [
    "2 warm phulkas with gentle bottle gourd dal & fresh salad",
    "తేలికపాటి సొరకాయ పప్పు & తాజా సలాడ్‌తో 2 వేడి ఫుల్కాలు"
  ],
  [
    "I felt completely satisfied and energetic (Maintain plan)",
    "నేను పూర్తిగా సంతృప్తిగా, ఉత్సాహంగా ఉన్నాను (ప్రణాళిక కొనసాగించండి)"
  ],
  [
    "Personalized Post-Discharge Recovery & Medication Roadmap",
    "డిశ్చార్జ్ తర్వాత కోలుకోవడం & మందుల సమగ్ర మార్గదర్శి"
  ],
  [
    "Always consult your doctor or pharmacist before switching",
    "మందులు మార్చే ముందు ఎల్లప్పుడూ మీ డాక్టర్ లేదా ఫార్మసిస్ట్‌ను సంప్రదించండి"
  ],
  [
    "Increased redness, heat, swelling, or foul pus from wound",
    "గాయం ఎర్రబడటం, వేడి, వాపు లేదా చీము కారడం"
  ],
  [
    "Zinc, Vitamin C & B-complex for wound tissue regeneration",
    "గాయం కణజాలం త్వరగా మానడానికి జింక్, విటమిన్ C & B-కాంప్లెక్స్"
  ],
  [
    "Manipal Hospital, Rehabilitation & Hydrotherapy Gymnasium",
    "మణిపాల్ ఆసుపత్రి, రీహాబిలిటేషన్ & హైడ్రోథెరపీ వ్యాయామశాల"
  ],
  [
    "Used to calculate your daily calorie and protein targets",
    "మీ రోజువారీ కేలరీలు మరియు ప్రోటీన్ లక్ష్యాలను లెక్కించడానికి ఉపయోగించబడుతుంది"
  ],
  [
    "Masala Egg Bhurji (2 Eggs) with 2 Soft Whole Wheat Rotis",
    "మసాలా ఎగ్ భూర్జీ (2 గుడ్లు) + 2 మెత్తని గోధుమ రోటీలు"
  ],
  [
    "2 whole eggs sprinkled with roasted jeera & black pepper",
    "2 గుడ్లు (జీలకర్ర, మిరియాల పొడితో)"
  ],
  [
    "1 full bowl roasted with a drop of ghee & pinch of haldi",
    "చిటికెడు పసుపు, చుక్క నెయ్యితో వేయించిన 1 పూర్తి కప్పు"
  ],
  [
    "Zero trans-fats, high soluble fiber, and heart-safe fats",
    "కొలెస్ట్రాల్ రహిత, అధిక పీచు మరియు గుండెకు మేలు చేసే కొవ్వులు"
  ],
  [
    "Drag and drop your medical files here or click to browse",
    "మీ వైద్య ఫైళ్ళను ఇక్కడ లాగి వదలండి లేదా బ్రౌజ్ చేయండి"
  ],
  [
    "4 daypart timelines (Morning, Afternoon, Evening, Night)",
    "4 సమయ విభాగాలు (ఉదయం, మధ్యాహ్నం, సాయంత్రం, రాత్రి)"
  ],
  [
    "Search Across 318+ Verified Medications & Bioequivalents",
    "318+ ధృవీకరించిన మందులు & జెనెరిక్ ప్రత్యామ్నాయాలలో వెతకండి"
  ],
  [
    "Select a Condition to View Comprehensive Dietary Advice:",
    "పూర్తి ఆహార సలహా చూడటానికి ఆరోగ్య పరిస్థితిని ఎంచుకోండి:"
  ],
  [
    "Combined Guidance: Type 2 Diabetes + High Blood Pressure",
    "సంయుక్త మార్గదర్శకం: టైప్ 2 మధుమేహం + అధిక రక్తపోటు"
  ],
  [
    "Get updates when high-risk monsoon/summer diseases peak.",
    "వర్షాకాలం/వేసవిలో వ్యాధులు పెరిగేటప్పుడు ముందస్తు సూచనలు పొందండి."
  ],
  [
    "Never walk barefoot; wear soft diabetic footwear always.",
    "ఎప్పుడూ చెప్పులు లేకుండా నడవకండి; మెత్తని డయాబెటిక్ చెప్పులు ధరించండి."
  ],
  [
    "Fresh fruits such as bananas, apples, papaya and oranges",
    "అరటిపండు, యాపిల్, బొప్పాయి మరియు నారింజ వంటి తాజా పండ్లు"
  ],
  [
    "Anaerobic antibiotic eliminating deep abdominal bacteria",
    "పొట్ట లోపలి బ్యాక్టీరియాను తొలగించే యాంటీబయాటిక్"
  ],
  [
    "Potent P2Y12 inhibitor preventing acute stent thrombosis",
    "స్టెంట్‌లో తక్షణ రక్తం గడ్డకట్టడాన్ని నిరోధించే ముఖ్యమైన మందు"
  ],
  [
    "Limit olive/mustard oil to max 2 teaspoons (10ml) daily.",
    "రోజుకు గరిష్టంగా 2 చెంచాల (10 మి.లీ) ఆలివ్/ఆవ నూనె మాత్రమే వాడండి."
  ],
  [
    "Meals are automatically filtered to protect your health",
    "మీ ఆరోగ్యాన్ని కాపాడటానికి భోజనం స్వయంచాలకంగా ఫిల్టర్ చేయబడుతుంది"
  ],
  [
    "Low saturated fats, no deep frying, high soluble fiber.",
    "తక్కువ సంతృప్త కొవ్వులు, వేయించినవి లేవు, అధిక కరిగే ఫైబర్."
  ],
  [
    "Warm Steamed Sweet Corn with Lemon Juice & Black Pepper",
    "ఉడికించిన స్వీట్ కార్న్ (నిమ్మరసం, మిరియాల పొడితో)"
  ],
  [
    "2 crispy dark millet dosas with homemade tomato chutney",
    "2 రాగి దోశలు + టమాటా చట్నీ"
  ],
  [
    "Scrambled eggs tossed with onions, tomatoes & coriander",
    "ఎగ్ భూర్జీ (ఉల్లిపాయలు, టమాటాలు, కొత్తిమీరతో)"
  ],
  [
    "1 large glass freshly churned with roasted cumin & mint",
    "1 పెద్ద గ్లాసు మజ్జిగ (జీలకర్ర మరియు పుదీనాతో)"
  ],
  [
    "I was still very hungry (Add +250 kcal snacks tomorrow)",
    "నాకు ఇంకా చాలా ఆకలిగా ఉంది (రేపు +250 క్యాలరీల స్నాక్ జోడించండి)"
  ],
  [
    "AI Clinical Document Decoder & Post-Discharge Navigator",
    "వైద్య పత్రాల సరళీకరణ మరియు సంరక్షణ మార్గదర్శి"
  ],
  [
    "Trans-fats that delay prosthetic joint tissue recovery.",
    "కృత్రిమ కీలు కణజాలం కోలుకోవడాన్ని ఆలస్యం చేసే ట్రాన్స్-ఫ్యాట్ పదార్థాలు."
  ],
  [
    "High purines and saturated fats; prefer plant proteins.",
    "అధిక ప్యూరిన్లు & కొవ్వులు ఉంటాయి; శాఖాహార ప్రోటీన్లను ఎంచుకోండి."
  ],
  [
    "Select Health Conditions (For Safe Food Customization)",
    "ఆరోగ్య పరిస్థితులను ఎంచుకోండి (సురక్షిత ఆహార అనుకూలీకరణ కోసం)"
  ],
  [
    "Oats & Vegetable Upma with Carrots, Beans & Green Peas",
    "ఓట్స్ వెజిటబుల్ ఉప్మా (క్యారెట్లు, బీన్స్ మరియు బఠానీలతో)"
  ],
  [
    "2 hard boiled eggs in mild home curry with 2 hot rotis",
    "తేలికపాటి ఇంటి మసాలాలో ఉడికించిన 2 కోడిగుడ్ల కూరతో 2 వేడి రోటీలు"
  ],
  [
    "1 small bowl steamed corn seasoned with lemon & pepper",
    "నిమ్మరసం & మిరియాల పొడి వేసిన 1 చిన్న కప్పు ఉడికించిన మొక్కజొన్న గింజలు"
  ],
  [
    "Sign in to access your health dashboard and reminders.",
    "మీ ఆరోగ్య డ్యాష్‌బోర్డ్ మరియు మందుల రిమైండర్‌లను చూడటానికి లాగిన్ చేయండి."
  ],
  [
    "I agree to MediSync Health Data Terms & Privacy Policy",
    "నేను మెడిసింక్ ఆరోగ్య డేటా నిబంధనలు మరియు గోప్యతా విధానానికి అంగీకరిస్తున్నాను"
  ],
  [
    "Metabolism balancing, selenium & iodine rich nutrition",
    "జీవక్రియ సమతుల్యత, సెలీనియం మరియు అయోడిన్ పోషకాహారం"
  ],
  [
    "Join MediSync to manage your personal & family health.",
    "మీ వ్యక్తిగత & కుటుంబ ఆరోగ్యాన్ని నిర్వహించుకోవడానికి మెడిసింక్‌లో చేరండి."
  ],
  [
    "Drag & Drop Clinical Documents Here or Click to Browse",
    "మీ వైద్య పత్రాలను ఇక్కడ లాగి వదలండి లేదా బ్రౌజ్ చేయడానికి క్లిక్ చేయండి"
  ],
  [
    "mosquitoes breeding in stagnant freshwater containers.",
    "నిలిచిన మంచి నీటిలో పెరిగే దోమల ద్వారా వ్యాపిస్తుంది."
  ],
  [
    "Avoid raw unpeeled street vegetables and roadside ice.",
    "బయట తొక్క తీయని పచ్చి కూరగాయలు మరియు రోడ్డు పక్కన ఐస్ తీసుకోకండి."
  ],
  [
    "Cooked vegetables such as carrots, spinach and pumpkin",
    "బాగా ఉడికించిన క్యారెట్, పాలకూర మరియు గుమ్మడికాయ"
  ],
  [
    "Midday pain relief for afternoon mobilization and rest",
    "మధ్యాహ్నం నడక మరియు విశ్రాంతికి నొప్పి నివారణ"
  ],
  [
    "Chest Heaviness, Squeezing Pain or Shortness of Breath",
    "ఛాతీలో బరువు, పిండినట్లు నొప్పి లేదా శ్వాస ఆడకపోవడం"
  ],
  [
    "Light home meals, healthy fats (nuts/seeds), low oil.",
    "తేలికపాటి ఇంటి భోజనం, ఆరోగ్యకరమైన కొవ్వులు (గింజలు/విత్తనాలు), తక్కువ నూనె."
  ],
  [
    "Important Vitamin & Mineral Alerts (Deficiency Risks)",
    "ముఖ్యమైన విటమిన్ & ఖనిజ హెచ్చరికలు (లోపాల ప్రమాదాలు)"
  ],
  [
    "Analyzing medicine salts & bioequivalent databases...",
    "మందుల సాల్ట్స్ & జెనెరిక్ డేటాబేస్‌ను విశ్లేషిస్తోంది..."
  ],
  [
    "the stricter medical limitation always takes priority",
    "కఠినమైన వైద్య పరిమితికే ఎల్లప్పుడూ ప్రాధాన్యత ఉంటుంది"
  ],
  [
    "Gently clean ulcer with sterile Normal Saline (0.9%).",
    "నార్మల్ సెలైన్ (0.9%) తో గాయాన్ని మృదువుగా శుభ్రం చేయండి."
  ],
  [
    "Controls nocturnal and morning baseline blood glucose",
    "రాత్రి మరియు ఉదయపు రక్తంలో చక్కెర స్థాయిలను నియంత్రిస్తుంది"
  ],
  [
    "Fresh Pink Guava Slices with a pinch of Chaat Masala",
    "తాజా జామకాయ ముక్కలు (చాట్ మసాలాతో)"
  ],
  [
    "2 Soft Phulkas + 2 Egg Bhurji with Tomatoes & Onions",
    "2 పుల్కాలు + ఎగ్ భూర్జీ (టమాటాలు & ఉల్లిపాయలు)"
  ],
  [
    "Access your 6 healthcare portals and health records.",
    "మీ 6 ఆరోగ్య సేవా విభాగాలు మరియు వైద్య రికార్డులను ఉపయోగించుకోండి."
  ],
  [
    "Post-Monsoon & Autumn Health Advisory (India Region)",
    "వర్షాకాల అనంతర & శరదృతువు ఆరోగ్య హెచ్చరిక (భారతదేశం)"
  ],
  [
    "Maintains 24-hour continuous antiplatelet protection",
    "24 గంటల నిరంతర యాంటీప్లేట్‌లెట్ రక్షణను అందిస్తుంది"
  ],
  [
    "Red-Flag Warning Signs - When to Seek Immediate Care",
    "ప్రమాద హెచ్చరిక సంకేతాలు - తక్షణమే ఆసుపత్రికి వెళ్ళండి"
  ],
  [
    "Tailored Indian Diet Plan for Vegetarian • Diabetes",
    "శాకాహారం • మధుమేహం కోసం ప్రత్యేక భారతీయ ఆహార ప్రణాళిక"
  ],
  [
    "Fresh Tender Coconut Water (Nariyal Pani / Elaneer)",
    "తాజా కొబ్బరి బొండం నీరు (సహజ ఎలక్ట్రోలైట్లు)"
  ],
  [
    "I felt too full / heavy (Reduce -150 kcal tomorrow)",
    "కడుపు చాలా నిండుగా/బరువుగా ఉంది (రేపు -150 క్యాలరీలు తగ్గించండి)"
  ],
  [
    "Wear comfortable walking clothes and flat sneakers.",
    "నడవడానికి సౌకర్యవంతమైన దుస్తులు మరియు ఫ్లాట్ షూస్ ధరించండి."
  ],
  [
    "If Blood Sugar drops below 70 mg/dL (Hypoglycemia):",
    "రక్తంలో చక్కెర 70 mg/dL కంటే తగ్గితే (హైపోగ్లైసీమియా):"
  ],
  [
    "2 phulkas with pureed spinach & fresh paneer cubes",
    "పాలకూర గ్రేవీ & తాజా పనీర్ ముక్కలతో 2 ఫుల్కాలు"
  ],
  [
    "Personalized Daily Indian Diet & Nutrition Planner",
    "వ్యక్తిగతీకరించిన రోజువారీ భారతీయ ఆహార ప్రణాళిక"
  ],
  [
    "Wholesome home diet for general vitality & fitness",
    "సాధారణ ఆరోగ్యం మరియు ఉల్లాసం కోసం సమతుల్య ఇంటి భోజనం"
  ],
  [
    "Step 4: End-of-Day Nutritional & Deficiency Report",
    "దశ 4: రోజు ముగింపు పోషకాహార & లోపాల నివేదిక"
  ],
  [
    "View End-of-Day Nutrition &amp; Deficiency Report",
    "రోజు ముగింపు పోషకాహార & లోపాల నివేదికను వీక్షించండి"
  ],
  [
    "Anti-inflammatory home meals for cardiac recovery",
    "గుండె కోలుకోవడానికి సహకరించే తేలికపాటి ఇంటి భోజనం"
  ],
  [
    "Verbatim text recognized from discharge paperwork",
    "డిశ్చార్జ్ పత్రం నుండి గుర్తించబడిన అసలు టెక్స్ట్"
  ],
  [
    "or browse files from your device (PNG, JPG, WebP)",
    "లేదా మీ పరికరం నుండి ఫైల్ ఎంచుకోండి (PNG, JPG, WebP)"
  ],
  [
    "2026 MediSync. Your Personal Healthcare Companion",
    "2026 మెడిసింక్. మీ వ్యక్తిగత ఆరోగ్య సహచరుడు"
  ],
  [
    "City General Hospital, Endocrine Clinic, Room 112",
    "సిటీ జనరల్ ఆసుపత్రి, ఎండోక్రైన్ క్లినిక్, గది 112"
  ],
  [
    "Oral blood sugar regulation & insulin sensitivity",
    "నోటి ద్వారా చక్కెర నియంత్రణ & ఇన్సులిన్ పనితీరు మెరుగుదల"
  ],
  [
    "After Dinner (Dose 2 of 2 - Exactly 12h interval)",
    "రాత్రి భోజనం తర్వాత (మోతాదు 2 / 2 - సరిగ్గా 12 గంటల తేడాతో)"
  ],
  [
    "Sudden Calf Pain, Redness or Hardness (DVT Alert)",
    "అకస్మాత్తుగా పిక్క నొప్పి, ఎరుపు లేదా గట్టిపడటం (DVT హెచ్చరిక)"
  ],
  [
    "Persistent Vomiting or Inability to Retain Fluids",
    "ఆగని వాంతులు లేదా ద్రవాలు నిలవకపోవడం"
  ],
  [
    "Daily Indian Diet & Therapeutic Nutrition Roadmap",
    "రోజువారీ భారతీయ ఆహారం & ఆరోగ్య పోషకాహార మార్గదర్శి"
  ],
  [
    "Very Active (Heavy manual work / intense sports)",
    "అధిక చురుకుదనం (కఠిన శారీరక శ్రమ / క్రీడలు)"
  ],
  [
    "Pick any equally healthy Indian home dish below:",
    "క్రింది సమాన ఆరోగ్యకరమైన భారతీయ ఇంటి వంటకాల నుండి ఏదైనా ఎంచుకోండి:"
  ],
  [
    "Your Comprehensive Personal Healthcare Companion",
    "మీ సమగ్ర వ్యక్తిగత ఆరోగ్య మరియు సంరక్షణ సహచరుడు"
  ],
  [
    "MediSync - Indian Daily Diet & Nutrition Planner",
    "మెడిసింక్ - రోజువారీ భారతీయ ఆహార & పోషకాహార ప్రణాళిక"
  ],
  [
    "10:00 PM Bedtime (Abdomen or Thigh, rotate site)",
    "రాత్రి 10:00 పడుకునే ముందు (పొత్తికడుపు లేదా తొడ భాగంలో స్థలం మారుస్తూ)"
  ],
  [
    "Acceptable in small portions from Day 5 onwards.",
    "5వ రోజు నుండి చిన్న భాగాలుగా తీసుకోవచ్చు."
  ],
  [
    "End-of-Day Nutrition Gain &amp; Health Insights",
    "రోజు ముగింపు పోషకాహార ప్రయోజనాలు & ఆరోగ్య సమాచారం"
  ],
  [
    "Fresh Crisp Apple Slices with pinch of Cinnamon",
    "తాజా యాపిల్ ముక్కలు (దాల్చినచెక్క పొడితో)"
  ],
  [
    "Tap each glass as you drink throughout the day!",
    "రోజంతా నీరు తాగినప్పుడల్లా గ్లాసుపై నొక్కండి!"
  ],
  [
    "Once daily after breakfast (antiplatelet agent)",
    "రోజుకు ఒకసారి అల్పాహారం తర్వాత"
  ],
  [
    "Once daily before breakfast (gastro-protection)",
    "రోజుకు ఒకసారి అల్పాహారానికి ముందు"
  ],
  [
    "Wash hands thoroughly with soap for 20 seconds.",
    "సబ్బుతో కనీసం 20 సెకన్ల పాటు చేతులు శుభ్రంగా కడుక్కోండి."
  ],
  [
    "Prop right leg on pillows when seated/sleeping.",
    "కూర్చున్నప్పుడు/నిద్రించేటప్పుడు కుడి కాలిని దిండ్లపై ఉంచండి."
  ],
  [
    "ORS when experiencing dehydration or fluid loss",
    "డీహైడ్రేషన్ ఉన్నప్పుడు ORS ద్రావణం"
  ],
  [
    "Night antibiotic coverage for incision recovery",
    "గాయం త్వరగా మానడానికి రాత్రి యాంటీబయాటిక్ మోతాదు"
  ],
  [
    "Fortis Heart Institute, Cath Lab OPD, Suite 402",
    "ఫోర్టిస్ హార్ట్ ఇన్‌స్టిట్యూట్, క్యాథ్ ల్యాబ్ ఓపీడీ, సూట్ 402"
  ],
  [
    "Severe Uncontrolled Pain Unrelieved by Medicine",
    "మందులతో తగ్గని తీవ్రమైన నొప్పి"
  ],
  [
    "What You Consumed Today &amp; Nutrients Gained",
    "నేడు మీరు తిన్న ఆహారం & పొందిన పోషకాలు"
  ],
  [
    "Daily Hunger Check: Did you feel hungry today?",
    "రోజువారీ ఆకలి తనిఖీ: ఈరోజు మీకు ఆకలి వేసిందా?"
  ],
  [
    "Meal previews with 1-click equal nutrient swap",
    "1-క్లిక్ సమాన పోషకాల భోజన మార్పు"
  ],
  [
    "Connect Your Phone to MediSync Telegram Alerts",
    "మీ ఫోన్‌ను మెడిసింక్ టెలిగ్రామ్ అలర్ట్‌లకు కనెక్ట్ చేయండి"
  ],
  [
    "Analyzing document layout & clinical tokens...",
    "పత్రం అమరిక & వైద్య వివరాలను విశ్లేషిస్తోంది..."
  ],
  [
    "5. Red-Flag Warning Signs (Return Immediately)",
    "5. ప్రమాద హెచ్చరిక సంకేతాలు (తక్షణమే ఆసుపత్రికి వెళ్ళండి)"
  ],
  [
    "🔍 Can I Eat This? Instant Food Safety Checker",
    "🔍 నేను ఇది తినవచ్చా? తక్షణ ఆహార భద్రతా శోధన"
  ],
  [
    "Oral antibiotic for right foot bacterial ulcer",
    "కుడి పాదపు బ్యాక్టీరియల్ గాయం కోసం యాంటీబయాటిక్"
  ],
  [
    "Phosphoric acid in sodas leaches bone calcium.",
    "సోడాలలోని ఫాస్ఫారిక్ ఆమ్లం ఎముకల నుండి కాల్షియాన్ని తగ్గిస్తుంది."
  ],
  [
    "DAPT (Ticagrelor) • Wrist Care • Low-Salt DASH",
    "DAPT మందులు • మణికట్టు సంరక్షణ • తక్కువ ఉప్పు ఆహారం"
  ],
  [
    "View End-of-Day Nutrition & Deficiency Report",
    "రోజు ముగింపు పోషకాహార & లోపాల నివేదికను చూడండి"
  ],
  [
    "Mid-Morning Refreshment (11:00 AM – 11:30 AM)",
    "మధ్యాహ్నానికి ముందు అల్పాహారం (11:00 AM – 11:30 AM)"
  ],
  [
    "Light on Kidneys • Low Potassium & Phosphorus",
    "కిడ్నీకి తేలిక • తక్కువ పొటాషియం"
  ],
  [
    "MediSync - Your Personal Healthcare Companion",
    "మెడిసింక్ - మీ వ్యక్తిగత ఆరోగ్య సహచరుడు"
  ],
  [
    "Medicine Reminders with Alarm & Tablet Photos",
    "అలారాలు మరియు టాబ్లెట్ ఫోటోలతో మందుల రిమైండర్లు"
  ],
  [
    "Daily Diet Planner with Food Tracking & Swaps",
    "భారతీయ ఆహారం & నీటి ట్రాకర్‌తో రోజువారీ ఆహార ప్రణాళిక"
  ],
  [
    "How Did You Feel Today? (Hunger Recalibrator)",
    "ఈరోజు మీకు ఎలా అనిపించింది? (ఆకలి రీకాలిబ్రేటర్)"
  ],
  [
    "MediSync - Medicine Reminders & Tablet Alarms",
    "మెడిసింక్ - మందుల రిమైండర్లు & అలారాలు"
  ],
  [
    "Web Audio synthesized chime & test alarm demo",
    "శబ్ద అలారం & టెస్ట్ అలారం డెమో"
  ],
  [
    "Or Click a Sample Medicine Strip to Test OCR:",
    "లేదా OCR పరీక్ష కోసం నమూనా మందు స్ట్రిప్‌ను క్లిక్ చేయండి:"
  ],
  [
    "Cover with sterile gauze; keep dry and clean.",
    "శుభ్రమైన గాజ్‌తో కప్పి పొడిగా, శుభ్రంగా ఉంచండి."
  ],
  [
    "Sudden chest tightness or shortness of breath",
    "అకస్మాత్తుగా ఛాతీ బిగుతు లేదా శ్వాస ఆడకపోవడం"
  ],
  [
    "Sudden Shortness of Breath or Chest Tightness",
    "అకస్మాత్తుగా శ్వాస ఆడకపోవడం లేదా ఛాతీ బిగుతు"
  ],
  [
    "Lean Proteins (Dal, Paneer, Steamed Fish/Egg)",
    "తక్కువ కొవ్వు ప్రోటీన్లు (పప్పు, పనీర్, చేప/గుడ్డు)"
  ],
  [
    "General First-Aid & Emergency Action Guidance",
    "సాధారణ ప్రథమ చికిత్స & అత్యవసర సూచనలు"
  ],
  [
    "Find Affordable Generic Medicine Equivalents",
    "సరసమైన జెనెరిక్ మందుల ప్రత్యామ్నాయాలను కనుగొనండి"
  ],
  [
    "Prescription Dosing Schedule & Visual Alarms",
    "మందుల షెడ్యూల్ & దృశ్య అలారాలు"
  ],
  [
    "End-of-day nutrient gain & deficiency report",
    "రోజువారీ పోషకాల లాభం & లోపాల నివేదిక"
  ],
  [
    "Interactive instant food safety query search",
    "తక్షణ ఆహార భద్రతా శోధన"
  ],
  [
    "Instant Optical Character Recognition Engine",
    "తక్షణ ఆప్టికల్ క్యారెక్టర్ రికగ్నిషన్ ఇంజిన్"
  ],
  [
    "Prescribed Activity Restrictions & Durations",
    "సూచించిన విశ్రాంతి & కదలిక నియమాలు"
  ],
  [
    "High fever, often with chills and shivering.",
    "తరచుగా చలి మరియు వణుకుతో కూడిన అధిక జ్వరం."
  ],
  [
    "City General Hospital, OPD Block B, Room 204",
    "సిటీ జనరల్ ఆసుపత్రి, ఓపీడీ బ్లాక్ B, గది 204"
  ],
  [
    "End-of-Day Nutrition Gain & Health Insights",
    "రోజు ముగింపు పోషకాహార ప్రయోజనాలు & ఆరోగ్య సమాచారం"
  ],
  [
    "Very Hungry &amp; Weak (Bohot Zyada Bhookh)",
    "చాలా ఎక్కువ ఆకలి & బలహీనత"
  ],
  [
    "6 peeled soaked almonds and 2 walnut halves",
    "6 నానబెట్టిన బాదం మరియు 2 అక్రోట్ ముక్కలు"
  ],
  [
    "Classic Indian Thali • Wholesome & Balanced",
    "సాంప్రదాయ భారతీయ భోజనం • సమతుల్య ఆహారం"
  ],
  [
    "Very Light on Stomach • Promotes Good Sleep",
    "కడుపుకు చాలా తేలిక • మంచి నిద్రకు సహకారం"
  ],
  [
    "Light Active (Daily Walking / Light Chores)",
    "తేలికపాటి శ్రమ (రోజువారీ నడక / ఇంటి పనులు)"
  ],
  [
    "Interactive \"Can I Eat This?\" query checker",
    "ఇంటరాక్టివ్ \"నేను ఇది తినవచ్చా?\" శోధన"
  ],
  [
    "3-tier Recommended, Limit & Avoid breakdown",
    "తినదగినవి, పరిమితంగా తినాల్సినవి & నివారించాల్సినవి"
  ],
  [
    "Tablet photo presets & custom photo uploads",
    "టాబ్లెట్ ఫోటో ప్రీసెట్లు & ఫోటో అప్‌లోడ్లు"
  ],
  [
    "Generate and print comprehensive Care Sheet",
    "పూర్తి సంరక్షణ పత్రాన్ని (Care Sheet) రూపొందించి ప్రింట్ చేయండి"
  ],
  [
    "No prescriptions scheduled for this window.",
    "ఈ సమయంలో ఎటువంటి మందులు షెడ్యూల్ చేయబడలేదు."
  ],
  [
    "Demonstration data for educational purposes",
    "సమాచార మరియు అవగాహన కోసం ప్రదర్శన డేటా"
  ],
  [
    "Seasonal Health Alerts & Disease Prevention",
    "కాలానుగుణ ఆరోగ్య హెచ్చరికలు & వ్యాధుల నివారణ"
  ],
  [
    "Twice daily after meals (oral antidiabetic)",
    "రోజుకు రెండుసార్లు భోజనం తర్వాత"
  ],
  [
    "Joint stiffness, especially in the morning.",
    "కీళ్ళు బిగుసుకుపోవడం (ముఖ్యంగా ఉదయం వేళ)."
  ],
  [
    "Symptoms may become worse during flare-ups.",
    "వ్యాధి తీవ్రమైనప్పుడు లక్షణాలు పెరగవచ్చు."
  ],
  [
    "After Breakfast (Lifelong Stent Protection)",
    "అల్పాహారం తర్వాత (జీవితాంత స్టెంట్ రక్షణ)"
  ],
  [
    "Incision Redness, Swelling or Foul Drainage",
    "గాయం వద్ద ఎరుపు, వాపు లేదా దుర్వాసన స్రావం"
  ],
  [
    "Specialist Inpatient Treatment & Monitoring",
    "నిపుణుల ఆధ్వర్యంలో చికిత్స & పర్యవేక్షణ"
  ],
  [
    "Prescribed medication per discharge summary",
    "డిశ్చార్జ్ సారాంశం ప్రకారం సూచించిన మందు"
  ],
  [
    "Elective LSCS with Bilateral Tubal Ligation",
    "ఎలెక్టివ్ LSCS (సిజేరియన్) & ట్యూబల్ లిగేషన్"
  ],
  [
    "5 Meds • 3 Port Care • High-Fiber Soft Diet",
    "5 మందులు • 3 పోర్ట్ సంరక్షణ • మెత్తని ఆహారం"
  ],
  [
    "Daily Water Tracker (Pani Peene ka Record)",
    "రోజువారీ నీటి ట్రాకర్ (నీటి రికార్డు)"
  ],
  [
    "What You Consumed Today & Nutrients Gained",
    "నేడు మీరు తిన్న ఆహారం & పొందిన పోషకాలు"
  ],
  [
    "Natural Electrolytes • Hydrating & Cooling",
    "సహజ ఎలక్ట్రోలైట్లు • శరీరానికి చలువ"
  ],
  [
    "High Iron & Protein • Satisfying & Healthy",
    "అధిక ఐరన్ & ప్రోటీన్ • సంపూర్ణ ఆరోగ్యం"
  ],
  [
    "Very Light • Low Potassium for Kidney Care",
    "చాలా తేలిక • కిడ్నీ సంరక్షణకు తక్కువ పొటాషియం"
  ],
  [
    "Extracted care plan & color-coded schedule",
    "సులభమైన సంరక్షణ ప్రణాళిక & మందుల సమయ పట్టిక"
  ],
  [
    "In-browser live preview for PDF and images",
    "PDF మరియు ఫోటోల కోసం తక్షణ ప్రివ్యూ"
  ],
  [
    "Take with a glass of water after breakfast",
    "అల్పాహారం తర్వాత ఒక గ్లాసు మంచి నీటితో వేసుకోండి"
  ],
  [
    "🛡️ Clinical Precautions & Lifestyle Rules",
    "🛡️ వైద్య జాగ్రత్తలు & జీవనశైలి నియమాలు"
  ],
  [
    "📋 Household Seasonal Prevention Checklist",
    "📋 ఇంటి కాలానుగుణ వ్యాధుల నివారణ జాబితా"
  ],
  [
    "Soft rice, khichdi, dal and vegetable soup",
    "మెత్తని అన్నం, కిచిడీ, పప్పు మరియు కూరగాయల సూప్"
  ],
  [
    "Dr. Anita Rao, MS (Podiatric & Wound Care)",
    "డాక్టర్ అనితా రావు, MS (పాదాల & గాయం సంరక్షణ నిపుణులు)"
  ],
  [
    "2D-Echocardiogram & Cardiac Rehabilitation",
    "2D-ఎకోకార్డియోగ్రామ్ & గుండె పునరావాసం"
  ],
  [
    "5. Emergency Red Flags (Call Doctor / 108)",
    "5. అత్యవసర హెచ్చరిక లక్షణాలు (వెంటనే డాక్టర్ / 108 కి కాల్ చేయండి)"
  ],
  [
    "Your Physical Profile &amp; Dietary Habit",
    "మీ శారీరక ప్రొఫైల్ & ఆహారపు అలవాటు"
  ],
  [
    "Tomorrow's Plan Calibrated &amp; Boosted!",
    "రేపటి ప్రణాళిక సర్దుబాటు చేయబడింది & పెంచబడింది!"
  ],
  [
    "Fresh Sweet Papaya Slices (1 Medium Bowl)",
    "తాజా బొప్పాయి ముక్కలు (1 కప్పు)"
  ],
  [
    "1 natural tender coconut (approx. 200 ml)",
    "1 కొబ్బరి బొండం నీరు (సుమారు 200 మి.లీ)"
  ],
  [
    "1 whole ripe guava sliced with black salt",
    "1 జామకాయ ముక్కలు (ఉప్పుతో)"
  ],
  [
    "Controls Blood Pressure • Light & Cooling",
    "రక్తపోటు నియంత్రణ • తేలికపాటి చలువ ఆహారం"
  ],
  [
    "Private • Encrypted • Healthcare Standard",
    "వ్యక్తిగతం • ఎన్‌క్రిప్ట్ చేయబడింది • ఆరోగ్య ప్రమాణాలు"
  ],
  [
    "Step 2: Medical Conditions & Health Goals",
    "దశ 2: వైద్య పరిస్థితులు & ఆరోగ్య లక్ష్యాలు"
  ],
  [
    "Age, height, weight & condition profiling",
    "వయస్సు, ఎత్తు, బరువు & ఆరోగ్య స్థితి ప్రొఫైలింగ్"
  ],
  [
    "Diabetes, BP, Kidney, Heart & Cholesterol",
    "మధుమేహం, బిపి, కిడ్నీ, గుండె & కొలెస్ట్రాల్"
  ],
  [
    "Encrypted organization by category & date",
    "వర్గం & తేదీ వారీగా సురక్షిత నిర్వహణ"
  ],
  [
    "Drag and drop your Discharge Summary here",
    "మీ డిశ్చార్జ్ సారాంశాన్ని ఇక్కడ లాగి వదలండి"
  ],
  [
    "Important Medical & Prescription Guidance",
    "ముఖ్యమైన వైద్య & ప్రిస్క్రిప్షన్ మార్గదర్శకం"
  ],
  [
    "MediSync - User Profile & Health Settings",
    "మెడిసింక్ - వినియోగదారు ప్రొఫైల్ & ఆరోగ్య సెట్టింగ్‌లు"
  ],
  [
    "Weakness, tiredness and loss of appetite.",
    "నీరసం, అలసట మరియు ఆకలి లేకపోవడం."
  ],
  [
    "Warmth or redness around affected joints.",
    "కీళ్ళ చుట్టూ వేడిగా లేదా ఎర్రగా ఉండటం."
  ],
  [
    "Dr. Vikram Joshi, MD (Senior Diabetology)",
    "డాక్టర్ విక్రమ్ జోషి, MD (సీనియర్ మధుమేహ నిపుణులు)"
  ],
  [
    "24-hour peakless basal glucose regulation",
    "24 గంటల పాటు చక్కెర స్థాయిని స్థిరంగా ఉంచే బేసల్ ఇన్సులిన్"
  ],
  [
    "Persistent Vomiting or Inability to Drink",
    "ఆగని వాంతులు లేదా నీరు తాగలేకపోవడం"
  ],
  [
    "Severe Abdominal Rigidity or Rebound Pain",
    "పొట్ట గట్టిపడటం లేదా తీవ్రమైన కడుపు నొప్పి"
  ],
  [
    "Driving & Operating Machinery Restriction",
    "డ్రైవింగ్ & యంత్రాల వినియోగంపై పరిమితి"
  ],
  [
    "We will increase tomorrow's meal plan by",
    "మేము రేపటి భోజన ప్రణాళికను పెంచుతాము"
  ],
  [
    "Adjust Tomorrow's Diet to Satisfy Hunger",
    "ఆకలిని తీర్చడానికి రేపటి ఆహారాన్ని సర్దుబాటు చేయండి"
  ],
  [
    "Today's Prescription Medication Schedule",
    "నేటి సూచించిన మందుల సమయ పట్టిక"
  ],
  [
    "e.g. For blood sugar control after meals",
    "ఉదా. భోజనం తర్వాత షుగర్ నియంత్రణ కోసం"
  ],
  [
    "Optical Scan Verification & Quick Editor",
    "స్కాన్ ధృవీకరణ & తక్షణ ఎడిటర్"
  ],
  [
    "Three times daily after meals for 7 days",
    "7 రోజులు రోజుకు మూడుసార్లు భోజనం తర్వాత"
  ],
  [
    "Reduced flexibility and range of motion.",
    "కీళ్ళ కదలిక తగ్గడం."
  ],
  [
    "Apollo Hospital, Gastro Suite, 2nd Floor",
    "అపోలో ఆసుపత్రి, గ్యాస్ట్రో సూట్, 2వ అంతస్తు"
  ],
  [
    "Relieves surgical port incision soreness",
    "కుట్ల గాయం నొప్పి మరియు మంటను తగ్గిస్తుంది"
  ],
  [
    "Fainting, Extreme Dizziness or Blackouts",
    "స్పృహ తప్పడం, తీవ్రమైన తలతిరగడం"
  ],
  [
    "After Breakfast (Dose 1 of 2 - CRITICAL)",
    "అల్పాహారం తర్వాత (మోతాదు 1 / 2 - అత్యంత ముఖ్యం)"
  ],
  [
    "Dr. Vani Rao & Ortho Rehabilitation Team",
    "డాక్టర్ వాణి రావు & ఆర్థో రీహాబ్ బృందం"
  ],
  [
    "Sudden Shortness of Breath or Chest Pain",
    "అకస్మాత్తుగా శ్వాస ఆడకపోవడం లేదా ఛాతీ నొప్పి"
  ],
  [
    "Primary Consultant Post-Discharge Review",
    "ప్రాథమిక వైద్యుల డిశ్చార్జ్ అనంతర సమీక్ష"
  ],
  [
    "Extreme Dizziness, Fainting or Confusion",
    "తీవ్రమైన తలతిరగడం, స్పృహ తప్పడం లేదా గందరగోళం"
  ],
  [
    "MediSync • Personalized Daily Diet Sheet",
    "మెడిసింక్ • వ్యక్తిగత రోజువారీ ఆహార పట్టిక"
  ],
  [
    "Summary: Gentle Post-Discharge Nutrition",
    "సారాంశం: డిశ్చార్జ్ తర్వాత తేలికపాటి పోషకాహారం"
  ],
  [
    "6 Meds • Saline Dressing • Diabetic Diet",
    "6 మందులు • సెలైన్ డ్రెస్సింగ్ • డయాబెటిక్ ఆహారం"
  ],
  [
    "Rivaroxaban • Cryotherapy • Calcium Diet",
    "రివరోక్సాబాన్ • ఐస్ థెరపీ • కాల్షియం ఆహారం"
  ],
  [
    "Moderately Active (Gym / Yoga 4-5 days)",
    "మధ్యస్థ చురుకుదనం (వారానికి 4-5 రోజులు యోగా/వ్యాయామం)"
  ],
  [
    "Very Hungry & Weak (Bohot Zyada Bhookh)",
    "చాలా ఎక్కువ ఆకలి & బలహీనత"
  ],
  [
    "Satisfying Home Breakfast • High Energy",
    "తృప్తికరమైన ఇంటి అల్పాహారం • అధిక శక్తి"
  ],
  [
    "Understand Hospital Discharge Documents",
    "ఆసుపత్రి డిశ్చార్జ్ పత్రాలను సులభంగా అర్థం చేసుకోండి"
  ],
  [
    "Moderate Active (1 Hour Brisk Exercise)",
    "మధ్యస్థ శ్రమ (1 గంట వ్యాయామం / యోగా)"
  ],
  [
    "Very Active (Physical Labor / Athletes)",
    "అధిక శ్రమ (భారీ శారీరక శ్రమ / క్రీడలు)"
  ],
  [
    "Save Today's Report to MediSync Profile",
    "నేటి నివేదికను ప్రొఫైల్‌లో భద్రపరచండి"
  ],
  [
    "Brand vs Generic price comparison table",
    "బ్రాండ్ vs జెనెరిక్ ధరల పోలిక పట్టిక"
  ],
  [
    "Test the Alarm System with Tablet Photo",
    "టాబ్లెట్ ఫోటోతో అలారం వ్యవస్థను పరీక్షించండి"
  ],
  [
    "Afternoon Schedule (12:00 PM – 5:00 PM)",
    "మధ్యాహ్నం షెడ్యూల్ (12:00 PM – 5:00 PM)"
  ],
  [
    "Available 24 hours a day, 7 days a week",
    "రోజులో 24 గంటలు, వారంలో 7 రోజులు అందుబాటులో ఉంటుంది"
  ],
  [
    "Rice Kanji (Porridge) & Boiled Potatoes",
    "బియ్యం గంజి (జావ) & ఉడికించిన బంగాళాదుంపలు"
  ],
  [
    "Night antibiotic dose for wound healing",
    "గాయం మానడానికి రాత్రి యాంటీబయాటిక్ మోతాదు"
  ],
  [
    "Redness or Foul Drainage from Umbilicus",
    "బొడ్డు వద్ద ఎరుపు లేదా దుర్వాసన గల స్రావం"
  ],
  [
    "No Gas (Flatus) or Bowel Movement > 48h",
    "48 గంటలకు పైగా గ్యాస్ లేదా మల విసర్జన లేకపోవడం"
  ],
  [
    "Pain Radiating to Jaw, Left Arm or Back",
    "దవడ, ఎడమ చేయి లేదా వీపుకు పాకే నొప్పి"
  ],
  [
    "Sudden Inability to Bend or Locked Knee",
    "మోకాలు వంగకపోవడం లేదా బిగుసుకుపోవడం"
  ],
  [
    "Recovery & Healing Milestone Evaluation",
    "కోలుకోవడం & ఆరోగ్య పురోగతి పరీక్ష"
  ],
  [
    "Days 4 – 7: Incision Healing & Mobility",
    "రోజులు 4 – 7: గాయం మానడం & కదలిక"
  ],
  [
    "High Vegetarian Protein • Strong Bones",
    "శాకాహార ప్రోటీన్ • బలమైన ఎముకలు"
  ],
  [
    "Step 3: Your Daily Indian Meal Routine",
    "దశ 3: మీ రోజువారీ భారతీయ భోజన ప్రణాళిక"
  ],
  [
    "Discharge Summary Assistant - MediSync",
    "డిశ్చార్జ్ సారాంశ సహాయకుడు - మెడిసింక్"
  ],
  [
    "e.g. Atorvastatin, Metformin, Dolo 650",
    "ఉదా. Atorvastatin, Metformin, Dolo 650"
  ],
  [
    "MediSync - Seasonal Disease Prevention",
    "మెడిసింక్ - కాలానుగుణ వ్యాధుల నివారణ"
  ],
  [
    "Numbness or Dark Discoloration of Foot",
    "పాదం మొద్దుబారడం లేదా నల్లబడటం"
  ],
  [
    "Dr. Meera Nambiar & Cardiac Rehab Team",
    "డాక్టర్ మీరా నంబియార్ & కార్డియాక్ రీహాబ్ బృందం"
  ],
  [
    "Unusual Bleeding (Gums, Urine, Stools)",
    "అసాధారణ రక్తస్రావం (చిగుళ్ళు, మూత్రం, మలం)"
  ],
  [
    "Advanced Physiotherapy & Gait Analysis",
    "అడ్వాన్స్‌డ్ ఫిజియోథెరపీ & నడక విశ్లేషణ"
  ],
  [
    "Post-Hospitalization Clinical Recovery",
    "ఆసుపత్రి డిశ్చార్జ్ తర్వాత వైద్య సంరక్షణ & కోలుకోవడం"
  ],
  [
    "Clinical Admission & Diagnostic Workup",
    "ఆసుపత్రి చేరిక & రోగనిర్ధారణ పరీక్షలు"
  ],
  [
    "Your Physical Profile & Dietary Habit",
    "మీ శారీరక ప్రొఫైల్ & ఆహారపు అలవాటు"
  ],
  [
    "Sedentary (Desk work / light walking)",
    "తక్కువ శ్రమ (డెస్క్ పని / స్వల్ప నడక)"
  ],
  [
    "Evening Snack (Chai &amp; Light Bite)",
    "సాయంత్రపు స్నాక్ (టీ & తేలికపాటి చిరుతిండి)"
  ],
  [
    "Tomorrow's Plan Calibrated & Boosted!",
    "రేపటి ప్రణాళిక సర్దుబాటు చేయబడింది & పెంచబడింది!"
  ],
  [
    "MediSync - Portal Selection Dashboard",
    "మెడిసింక్ - పోర్టల్ ఎంపిక డ్యాష్‌బోర్డ్"
  ],
  [
    "Sedentary (Desk Job / Little Walking)",
    "శ్రమలేని (డెస్క్ జాబ్ / తక్కువ నడక)"
  ],
  [
    "Savings calculator & medicine scanner",
    "పొదుపు లెక్కింపు & మందుల స్కానర్"
  ],
  [
    "Drag-and-drop reports & prescriptions",
    "నివేదికలు & ప్రిస్క్రిప్షన్లను డ్రాగ్-అండ్-డ్రాప్ చేయండి"
  ],
  [
    "Morning Schedule (6:00 AM – 12:00 PM)",
    "ఉదయం షెడ్యూల్ (6:00 AM – 12:00 PM)"
  ],
  [
    "Raw Document Extracted OCR Transcript",
    "డాక్యుమెంట్ నుండి స్కాన్ చేసిన పూర్తి టెక్స్ట్"
  ],
  [
    "🫀 High Blood Pressure (Hypertension)",
    "🫀 అధిక రక్తపోటు (హైపర్‌టెన్షన్)"
  ],
  [
    "✓ Instant In-Browser Document Preview",
    "✓ తక్షణ ఇన్-బ్రౌజర్ డాక్యుమెంట్ ప్రివ్యూ"
  ],
  [
    "infection spread through night-biting",
    "రాత్రిపూట కుట్టే దోమల ద్వారా వ్యాపించే"
  ],
  [
    "Chest Heaviness or Squeezing Pressure",
    "ఛాతీలో బరువు లేదా పిండినట్లు నొప్పి"
  ],
  [
    "Surgical Staple Removal & Check X-Ray",
    "సర్జికల్ స్టేపుల్స్ తొలగింపు & X-రే పరీక్ష"
  ],
  [
    "Once Daily After Breakfast (CRITICAL)",
    "రోజుకు ఒకసారి అల్పాహారం తర్వాత (అత్యంత ముఖ్యం)"
  ],
  [
    "High Spike in Temperature (> 100.5°F)",
    "అధిక జ్వరం పెరుగుదల (> 100.5°F)"
  ],
  [
    "If Dressing falls off or gets soaked:",
    "డ్రెస్సింగ్ ఊడిపోతే లేదా తడిసిపోతే:"
  ],
  [
    "Non-Vegetarian (Eggs, Chicken, Fish)",
    "మాంసాహారం (గుడ్లు, చికెన్, చేపలు)"
  ],
  [
    "Skipped Meals &amp; Missed Nutrients",
    "తప్పిన భోజనాలు & కోల్పోయిన పోషకాలు"
  ],
  [
    "Full &amp; Energetic (Pet Bhara Hua)",
    "కడుపు నిండి ఉత్సాహంగా (తృప్తిగా)"
  ],
  [
    "1 medium cup freshly cut ripe papaya",
    "1 కప్పు తాజా బొప్పాయి ముక్కలు"
  ],
  [
    "Rich in Calcium & Iron • Bone Health",
    "కాల్షియం & ఐరన్ • ఎముకల బలం"
  ],
  [
    "Brain & Memory • Good Fats for Heart",
    "మెదడు & జ్ఞాపకశక్తి • గుండెకు మేలు చేసే కొవ్వులు"
  ],
  [
    "Quick & Light • High Quality Protein",
    "త్వరిత & తేలికపాటి • ఉత్తమ ప్రోటీన్"
  ],
  [
    "Find Lower-Cost Generic Alternatives",
    "తక్కువ ధర జెనెరిక్ ప్రత్యామ్నాయాలు"
  ],
  [
    "Step 1: Your Profile & Health Target",
    "దశ 1: మీ ప్రొఫైల్ & ఆరోగ్య లక్ష్యం"
  ],
  [
    "Deficiency Alerts & Kitchen Remedies",
    "పోషకాల లోపాలు & వంటింటి చిట్కాలు"
  ],
  [
    "Evening Schedule (5:00 PM – 9:00 PM)",
    "సాయంత్రం షెడ్యూల్ (5:00 PM – 9:00 PM)"
  ],
  [
    "Toll-Free Emergency Medical Response",
    "ఉచిత అత్యవసర వైద్య సేవ"
  ],
  [
    "3. Dietary Guidelines & Restrictions",
    "3. ఆహార నియమాలు & పరిమితులు"
  ],
  [
    "Upload Medicine Strip / Prescription",
    "మందు స్ట్రిప్ / ప్రిస్క్రిప్షన్ అప్‌లోడ్ చేయండి"
  ],
  [
    "Drag & drop medicine packaging photo",
    "మందు ప్యాకేజింగ్ ఫోటోను ఇక్కడ డ్రాగ్ చేయండి"
  ],
  [
    "MediSync - Disease-Based Food Advice",
    "మెడిసింక్ - వ్యాధుల ఆధారిత ఆహార సలహా"
  ],
  [
    "🌱 Non-Alcoholic Fatty Liver (NAFLD)",
    "🌱 ఫ్యాటీ లివర్ (కాలేయ కొవ్వు)"
  ],
  [
    "EXCLUSIVE BREASTFEEDING FOR 6 MONTHS",
    "6 నెలల పాటు కేవలం తల్లిపాలు మాత్రమే పట్టండి"
  ],
  [
    "Once daily at bedtime (subcutaneous)",
    "రోజుకు ఒకసారి రాత్రి పడుకునే ముందు"
  ],
  [
    "Difficulty bending or moving joints.",
    "కీళ్ళను వంచడం లేదా కదపడంలో ఇబ్బంది."
  ],
  [
    "Shortness of Breath or Calf Swelling",
    "శ్వాస ఆడకపోవడం లేదా పిక్క వాపు"
  ],
  [
    "Radial Puncture Swelling or Bleeding",
    "మణికట్టు గాయం వద్ద వాపు లేదా రక్తస్రావం"
  ],
  [
    "Severe Calf Pain, Warmth or Swelling",
    "కాలి పిక్కలో తీవ్రమైన నొప్పి, వేడి లేదా వాపు"
  ],
  [
    "Arterial Vasodilators & Antioxidants",
    "రక్తనాళాలను వెడల్పు చేసే యాంటీఆక్సిడెంట్లు"
  ],
  [
    "General Recovery / Balanced Wellness",
    "సాధారణ కోలుకోవడం / సమతుల్య ఆరోగ్యం"
  ],
  [
    "From Your Official Discharge Summary",
    "మీ అధికారిక డిశ్చార్జ్ సారాంశం నుండి"
  ],
  [
    "A Little Hungry (Thodi Bhookh Lagi)",
    "కొద్దిగా ఆకలి వేసింది"
  ],
  [
    "Morning Breakfast (Subah ka Nashta)",
    "ఉదయం అల్పాహారం (8:00 AM – 9:00 AM)"
  ],
  [
    "Easy to Digest • Light & Energizing",
    "సులభంగా జీర్ణమవుతుంది • తేలికైన & శక్తివంతమైన"
  ],
  [
    "High Protein • Blood Sugar Friendly",
    "అధిక ప్రోటీన్ • షుగర్ రోగులకు అనుకూలం"
  ],
  [
    "Aids Digestion • High Vitamin A & C",
    "జీర్ణక్రియకు సహకారం • విటమిన్ ఎ & సి సమృద్ధి"
  ],
  [
    "Gentle on Kidneys • Crisp & Filling",
    "కిడ్నీకి అనుకూలం • కడుపు నింపే ఆహారం"
  ],
  [
    "High Fiber • Controls Morning Sugar",
    "అధిక పీచు • ఉదయపు షుగర్ నియంత్రణ"
  ],
  [
    "Secure • Private • Cloud Sync Ready",
    "సురక్షితం • వ్యక్తిగతం • క్లౌడ్ సింక్ సిద్ధంగా ఉంది"
  ],
  [
    "Night / Bedtime (9:00 PM – 6:00 AM)",
    "రాత్రి / పడుకునే ముందు (9:00 PM – 6:00 AM)"
  ],
  [
    "Required Tests Before Doctor Visits",
    "డాక్టర్ సందర్శనకు ముందు అవసరమైన పరీక్షలు"
  ],
  [
    "✓ 3-Tier Recommended, Limit & Avoid",
    "✓ తినదగినవి, పరిమితంగా తినాల్సినవి & నివారించాల్సినవి"
  ],
  [
    "🟡 Foods to Limit (Portion Control)",
    "🟡 పరిమితంగా తీసుకోవలసిన ఆహారాలు"
  ],
  [
    "Extracting medical entities (0%)...",
    "వైద్య వివరాలను గుర్తిస్తోంది (0%)..."
  ],
  [
    "Coconut water and other safe fluids",
    "కొబ్బరి నీరు మరియు ఇతర సురక్షిత ద్రవాలు"
  ],
  [
    "Fatigue in some types of arthritis.",
    "కొన్ని రకాల ఆర్థరైటిస్‌లో అలసట."
  ],
  [
    "Chronic Kidney Disease (Renal Care)",
    "దీర్ఘకాలిక కిడ్నీ వ్యాధి (కిడ్నీ సంరక్షణ)"
  ],
  [
    "Sudden Chest Pain or Breathlessness",
    "అకస్మాత్తుగా ఛాతీ నొప్పి లేదా శ్వాస ఆడకపోవడం"
  ],
  [
    "Sudden Breathlessness While Resting",
    "విశ్రాంతిలో ఉన్నప్పుడు అకస్మాత్తుగా ఊపిరి ఆడకపోవడం"
  ],
  [
    "Continuous Drainage Soaking Bandage",
    "కట్టు తడిపేలా నిరంతర స్రావం"
  ],
  [
    "Deep-Fried & Pro-Inflammatory Foods",
    "వేపుళ్ళు & వాపు కలిగించే ఆహారాలు"
  ],
  [
    "4. Scheduled Follow-Up Appointments",
    "4. తదుపరి ఆసుపత్రి సందర్శన తేదీలు"
  ],
  [
    "Manipal Hospital Orthopaedic Center",
    "మణిపాల్ హాస్పిటల్ ఆర్థోపెడిక్ సెంటర్"
  ],
  [
    "Lightly Active (Daily 30 min walk)",
    "తేలికపాటి చురుకుదనం (రోజూ 30 నిమిషాల నడక)"
  ],
  [
    "Vegetarian (Milk, Curd, Ghee, Dal)",
    "శాకాహారం (పాలు, పెరుగు, నెయ్యి, పప్పు)"
  ],
  [
    "Vegan (Plant based only, No Dairy)",
    "వేగన్ (మొక్కల ఆధారిత ఆహారం మాత్రమే)"
  ],
  [
    "Afternoon Lunch (Dopahar ka Khana)",
    "మధ్యాహ్న భోజనం (1:30 PM – 2:30 PM)"
  ],
  [
    "Recommended Tomorrow Calorie Boost",
    "రేపటి కోసం సిఫార్సు చేయబడిన కేలరీల పెంపు"
  ],
  [
    "Zero Oil Crunch • Sustained Energy",
    "నూనె లేని స్నాక్ • స్థిరమైన శక్తి"
  ],
  [
    "Lean Protein • Light & No Bloating",
    "లీన్ ప్రోటీన్ • తేలికగా అరిగే ఆహారం"
  ],
  [
    "Wholesome Lunch (Dopahar ka Khana)",
    "మధ్యాహ్న భోజనం (1:00 PM – 2:00 PM)"
  ],
  [
    "Medicine Reminders & Tablet Alarms",
    "మందుల రిమైండర్లు & టాబ్లెట్ అలారాలు"
  ],
  [
    "Generic Medicine Finder | MediSync",
    "జెనెరిక్ మందుల శోధన | మెడిసింక్"
  ],
  [
    "Open @carebridge_medicinealert_bot",
    "@carebridge_medicinealert_bot తెరవండి"
  ],
  [
    "Cloud Synced • Multi-Device Active",
    "క్లౌడ్ సింక్ చేయబడింది • మల్టీ-డివైస్ సిద్ధం"
  ],
  [
    "Wound Care & Activity Restrictions",
    "గాయం సంరక్షణ & విశ్రాంతి నియమాలు"
  ],
  [
    "Clinical Food & Nutrition Guidance",
    "వ్యాధుల ఆధారిత ఆహార & పోషకాహార మార్గదర్శి"
  ],
  [
    "🦋 Thyroid Disorders (Hypothyroid)",
    "🦋 థైరాయిడ్ సమస్యలు (హైపోథైరాయిడ్)"
  ],
  [
    "Your Personal Healthcare Companion",
    "మీ వ్యక్తిగత ఆరోగ్య సహచరుడు"
  ],
  [
    "Right foot turns purple/black/cold",
    "కుడి పాదం నీలం/నలుపు లేదా చల్లగా మారడం"
  ],
  [
    "Diarrhoea or abdominal discomfort.",
    "విరేచనాలు లేదా కడుపులో అసౌకర్యం."
  ],
  [
    "High Blood Pressure (Hypertension)",
    "అధిక రక్తపోటు (హైపర్‌టెన్షన్)"
  ],
  [
    "Increased Redness, Swelling or Pus",
    "గాయం వద్ద ఎరుపు, వాపు లేదా చీము పెరగడం"
  ],
  [
    "Fever > 101°F (38.3°C) with Chills",
    "జ్వరం > 101°F (38.3°C) తో పాటు వణుకు"
  ],
  [
    "Natural Anti-Inflammatory Boosters",
    "సహజ వాపు నివారణ పదార్థాలు"
  ],
  [
    "Evening Snack (Chai & Light Bite)",
    "సాయంత్రం చిరుతిండి (టీ సమయం 5:00 PM)"
  ],
  [
    "Choose an Indian Dish Alternative",
    "ఒక ప్రత్యామ్నాయ భారతీయ వంటకాన్ని ఎంచుకోండి"
  ],
  [
    "Select an Alternative Indian Meal",
    "మరొక ప్రత్యామ్నాయ భారతీయ భోజనాన్ని ఎంచుకోండి"
  ],
  [
    "Cools Stomach • Natural Probiotic",
    "కడుపుకు చలువ • సహజ ప్రోబయోటిక్"
  ],
  [
    "Healthy Egg Protein • Vitamin B12",
    "గుడ్డు ప్రోటీన్ • విటమిన్ బి12"
  ],
  [
    "Cooling & Light • Keeps BP Normal",
    "చలువ చేసే ఆహారం • బీపీ సాధారణంగా ఉంచుతుంది"
  ],
  [
    "MediSync - Medical Document Vault",
    "మెడిసింక్ - వైద్య రికార్డుల వాల్ట్"
  ],
  [
    "Upload PDF, JPG & Hospital papers",
    "PDF, JPG & ఆసుపత్రి పత్రాలను అప్‌లోడ్ చేయండి"
  ],
  [
    "Jan Aushadhi bioequivalent search",
    "జన్ ఔషధి సమానమైన మందుల శోధన"
  ],
  [
    "Return to MediSync Main Dashboard",
    "మెడిసింక్ ప్రధాన డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి"
  ],
  [
    "Uploaded Document Scanned Preview",
    "అప్‌లోడ్ చేసిన పత్రం ప్రివ్యూ"
  ],
  [
    "Strictly 30 mins BEFORE breakfast",
    "అల్పాహారానికి 30 నిమిషాల ముందు"
  ],
  [
    "Rotate injection sites; Keep cool",
    "ఇంజెక్షన్ స్థలాన్ని మార్చుతూ వేయండి; చల్లగా ఉంచండి"
  ],
  [
    "Medicine Reminders & Audio Alerts",
    "మందుల రిమైండర్లు & వాయిస్ అలారాలు"
  ],
  [
    "📥 Download My Health Data (JSON)",
    "📥 నా ఆరోగ్య డేటాను డౌన్‌లోడ్ చేయండి (JSON)"
  ],
  [
    "Avoid driving for 1 week minimum.",
    "కనీసం 1 వారం పాటు వాహనాలు నడపవద్దు."
  ],
  [
    "080-4567-8900 (Hospital Casualty)",
    "080-4567-8900 (ఆసుపత్రి క్యాజువాలిటీ)"
  ],
  [
    "Browse All 16+ Verified Medicines",
    "అన్ని ధృవీకరించిన మందులను చూడండి"
  ],
  [
    "High Cholesterol (Hyperlipidemia)",
    "అధిక కొలెస్ట్రాల్ (హైపర్‌లిపిడెమియా)"
  ],
  [
    "Jaundice & Hepatitis (Liver Care)",
    "కామెర్లు & హెపటైటిస్ (కాలేయ సంరక్షణ)"
  ],
  [
    "Non-Alcoholic Fatty Liver (NAFLD)",
    "ఫ్యాటీ లివర్ (కాలేయ కొవ్వు)"
  ],
  [
    "Severe Headache or Vision Changes",
    "తీవ్రమైన తలనొప్పి లేదా దృష్టిలో మార్పులు"
  ],
  [
    "Strictly 30 Mins Before Breakfast",
    "తప్పనిసరిగా అల్పాహారానికి 30 నిమిషాల ముందు"
  ],
  [
    "Post-PTCA Cardiology Review & ECG",
    "PTCA తర్వాత కార్డియాలజీ సమీక్ష & ECG"
  ],
  [
    "Dr. Pradeep Shenoy, MS Ortho, MCh",
    "డాక్టర్ ప్రదీప్ షెనాయ్, MS ఆర్థో, MCh"
  ],
  [
    "Days 1 – 3: Acute Recovery & Rest",
    "రోజులు 1 – 3: తక్షణ విశ్రాంతి & కోలుకోవడం"
  ],
  [
    "Week 2 & Beyond: Gradual Normalcy",
    "2వ వారం & ఆ తర్వాత: సాధారణ స్థితికి రావడం"
  ],
  [
    "1. Prescribed Medication Schedule",
    "1. సూచించిన మందుల సమయపట్టిక"
  ],
  [
    "Scheduled Indian Meals & Portions",
    "రోజువారీ భారతీయ భోజన సమయపట్టిక"
  ],
  [
    "Recommended Indian Dish & Portion",
    "సూచించిన భారతీయ వంటకం & పరిమాణం"
  ],
  [
    "Fortis Heart & Vascular Institute",
    "ఫోర్టిస్ హార్ట్ & వాస్కులర్ ఇన్‌స్టిట్యూట్"
  ],
  [
    "Skipped Meals & Missed Nutrients",
    "తప్పిన భోజనాలు & కోల్పోయిన పోషకాలు"
  ],
  [
    "Full & Energetic (Pet Bhara Hua)",
    "కడుపు నిండి ఉత్సాహంగా (తృప్తిగా)"
  ],
  [
    "High Iron & Calcium • Fiber Rich",
    "అధిక ఐరన్ & కాల్షియం • పీచు సమృద్ధి"
  ],
  [
    "Keep me logged in on this device",
    "ఈ పరికరంలో నన్ను లాగిన్ చేసి ఉంచండి"
  ],
  [
    "🌙 Night / Bedtime (9 PM - 6 AM)",
    "🌙 రాత్రి / పడుకునే ముందు (9 PM - 6 AM)"
  ],
  [
    "2. Wound Care & Hygiene Protocol",
    "2. గాయం సంరక్షణ & పరిశుభ్రత నియమాలు"
  ],
  [
    "Bedtime (Subcutaneous injection)",
    "రాత్రి పడుకునే ముందు (ఇంజెక్షన్)"
  ],
  [
    "Find Generic Alternatives & Save",
    "జెనెరిక్ మందుల ప్రత్యామ్నాయాలను కనుగొని పొదుపు చేయండి"
  ],
  [
    "✓ Dual-Condition Conflict Matrix",
    "✓ ద్వంద్వ ఆరోగ్య పరిస్థితుల ఆహార సమన్వయం"
  ],
  [
    "Dual-Condition Dietary Consensus",
    "ద్వంద్వ ఆరోగ్య పరిస్థితుల ఆహార ఏకాభిప్రాయం"
  ],
  [
    "National Health Helpline (MoHFW)",
    "జాతీయ ఆరోగ్య హెల్ప్‌లైన్ (MoHFW)"
  ],
  [
    "Swelling around affected joints.",
    "కీళ్ళ చుట్టూ వాపు."
  ],
  [
    "Surgical Gastroenterology Review",
    "సర్జికల్ గ్యాస్ట్రోఎంటరాలజీ సమీక్ష"
  ],
  [
    "10:00 PM Bedtime with Warm Water",
    "రాత్రి 10:00 పడుకునే ముందు గోరువెచ్చని నీటితో"
  ],
  [
    "Fever > 101°F (38.3°C) or Chills",
    "జ్వరం > 101°F (38.3°C) లేదా వణుకు"
  ],
  [
    "Red Alert — Dial 108 / Emergency",
    "ప్రమాద హెచ్చరిక — వెంటనే 108 / అత్యవసర సేవకు కాల్ చేయండి"
  ],
  [
    "Potassium & Magnesium Vegetables",
    "పొటాషియం & మెగ్నీషియం గల కూరగాయలు"
  ],
  [
    "City General Hospital Casualties",
    "సిటీ జనరల్ ఆసుపత్రి అత్యవసర విభాగం"
  ],
  [
    "100% Everyday Indian Home Meals",
    "100% రోజువారీ భారతీయ ఇంటి భోజనం"
  ],
  [
    "Balanced Calories &amp; Protein",
    "సమతుల్య కేలరీలు & ప్రోటీన్"
  ],
  [
    "1 medium apple sliced with peel",
    "1 యాపిల్ ముక్కలు"
  ],
  [
    "Heart Healthy • Natural Omega-3",
    "గుండెకు రక్షణ • సహజ ఒమేగా-3"
  ],
  [
    "High Fiber • Keeps Sugar Stable",
    "అధిక పీచు • షుగర్ స్థిరంగా ఉంచుతుంది"
  ],
  [
    "Filling & Fresh • Good Vitamins",
    "తాజా ఆహారం • మంచి విటమిన్లు"
  ],
  [
    "Indian Diet & Nutrition Planner",
    "భారతీయ ఆహార & పోషకాహార ప్రణాళిక"
  ],
  [
    "Non-Vegetarian (Chicken & Fish)",
    "మాంసాహారం (చికెన్ & చేపలు)"
  ],
  [
    "Search by brand or salt name...",
    "బ్రాండ్ లేదా సాల్ట్ పేరుతో శోధించండి..."
  ],
  [
    "3️⃣ Automatic reminders active!",
    "3️⃣ ఆటోమేటిక్ రిమైండర్లు ప్రారంభం!"
  ],
  [
    "Clinical Purpose / Doctor Notes",
    "వైద్య ప్రయోజనం / డాక్టర్ గమనికలు"
  ],
  [
    "Confirm & Refresh Recovery Plan",
    "నిర్ధారించి ప్రణాళికను అప్‌డేట్ చేయండి"
  ],
  [
    "All Categories (318+ Medicines)",
    "అన్ని వర్గాలు (318+ మందులు)"
  ],
  [
    "💧 Chronic Kidney Disease (CKD)",
    "💧 దీర్ఘకాలిక కిడ్నీ వ్యాధి (CKD)"
  ],
  [
    "Coconut Water & Electrolyte ORS",
    "కొబ్బరి నీరు & ORS ఎలక్ట్రోలైట్లు"
  ],
  [
    "Thyroid Disorders (Hypothyroid)",
    "థైరాయిడ్ సమస్యలు (హైపోథైరాయిడ్)"
  ],
  [
    "Numbness, Tingling or Foot Drop",
    "పాదం మొద్దుబారడం, తిమ్మిరి లేదా కిందికి వేలాడటం"
  ],
  [
    "— Outpatient Consultation Suite",
    "— ఓపీడీ (OPD) కన్సల్టేషన్ విభాగం"
  ],
  [
    "No Strenuous Lifting or Bending",
    "బరువులు ఎత్తడం లేదా ఎక్కువగా వంగడం నిషేధం"
  ],
  [
    "Steamed Fermented Carbohydrates",
    "ఆవిరిపై ఉడికించిన తేలికపాటి ఆహారం"
  ],
  [
    "Clean Protein for Ulcer Healing",
    "గాయం మానడానికి స్వచ్ఛమైన ప్రోటీన్"
  ],
  [
    "Hormone Balance & Complex Carbs",
    "హార్మోన్ సమతుల్యత & సంక్లిష్ట కార్బోహైడ్రేట్లు"
  ],
  [
    "High Protein • Muscle Strength",
    "అధిక ప్రోటీన్ • కండరాల బలం"
  ],
  [
    "Rich in Fiber • Heart Friendly",
    "పీచు సమృద్ధి • గుండెకు మేలు"
  ],
  [
    "Low Sodium • Heart Safe & Lean",
    "తక్కువ ఉప్పు • గుండెకు సురక్షితం"
  ],
  [
    "🔔 Enable Alarm Sound & Alerts",
    "🔔 అలారం శబ్దం & అలర్ట్‌లను ఆన్ చేయండి"
  ],
  [
    "Uploaded tablet photo attached",
    "అప్‌లోడ్ చేసిన టాబ్లెట్ ఫోటో జతచేయబడింది"
  ],
  [
    "Change Language / భాష మార్చండి",
    "భాష మార్చండి"
  ],
  [
    "👤 Patient Name & Demographics",
    "👤 రోగి పేరు & వివరాలు"
  ],
  [
    "2. Wound Care Protocol (Daily)",
    "2. రోజువారీ గాయం సంరక్షణ పద్ధతి"
  ],
  [
    "📋 Summary (Discharge Summary)",
    "📋 సారాంశం (డిశ్చార్జ్ సారాంశం)"
  ],
  [
    "🔒 256-Bit Cryptographic Vault",
    "🔒 256-బిట్ ఎన్‌క్రిప్టెడ్ సురక్షిత వాల్ట్"
  ],
  [
    "Verified Discharge Medications",
    "ధృవీకరించబడిన డిశ్చార్జ్ మందులు"
  ],
  [
    "AVOID LIFTING OF HEAVY WEIGHTS",
    "బరువైన వస్తువులు ఎత్తవద్దు"
  ],
  [
    "Fever > 101°F or severe chills",
    "జ్వరం > 101°F లేదా తీవ్రమైన వణుకు"
  ],
  [
    "Musculoskeletal & Inflammatory",
    "కీళ్ళు & వాపు సంరక్షణ"
  ],
  [
    "Plenty of clean drinking water",
    "తగినంత శుభ్రమైన తాగునీరు"
  ],
  [
    "PCOD / PCOS (Hormonal Balance)",
    "PCOD / PCOS (హార్మోన్ సమతుల్యత)"
  ],
  [
    "Clean Cardioprotective Protein",
    "గుండెకు రక్షణనిచ్చే స్వచ్ఛమైన ప్రోటీన్"
  ],
  [
    "Ultra-Processed Packaged Foods",
    "ప్యాకెట్ ప్రాసెస్డ్ ఆహారాలు"
  ],
  [
    "Apollo Multispecialty Hospital",
    "అపోలో మల్టీస్పెషాలిటీ ఆసుపత్రి"
  ],
  [
    "High Cholesterol (Heart Care)",
    "అధిక కొలెస్ట్రాల్ (గుండె సంరక్షణ)"
  ],
  [
    "Iron Rich • Wholesome & Quick",
    "ఐరన్ సమృద్ధిగా • సంపూర్ణ & శీఘ్ర పోషకాలు"
  ],
  [
    "Heart Healthy • Rich in Fiber",
    "గుండెకు మేలు • పీచు పదార్థ సమృద్ధి"
  ],
  [
    "Low Sodium • Crispy & Healthy",
    "తక్కువ ఉప్పు • ఆరోగ్యకరమైన స్నాక్"
  ],
  [
    "100% Home Cooked Indian Meals",
    "100% ఇంట్లో వండిన భారతీయ భోజనం"
  ],
  [
    "+ Add Medicine & Tablet Photo",
    "+ కొత్త మందు & ఫోటోను జోడించండి"
  ],
  [
    "📸 Your Uploaded Tablet Photo",
    "📸 మీరు అప్‌లోడ్ చేసిన టాబ్లెట్ ఫోటో"
  ],
  [
    "📷 Upload Custom Tablet Photo",
    "📷 మీ టాబ్లెట్ ఫోటోను అప్‌లోడ్ చేయండి"
  ],
  [
    "Verified Patient Case Details",
    "ధృవీకరించబడిన రోగి కేసు వివరాలు"
  ],
  [
    "Review Red-Flag Warning Signs",
    "హెచ్చరిక సంకేతాలు చూడండి"
  ],
  [
    "MediSync • Patient Care Sheet",
    "మెడిసింక్ • రోగి సంరక్షణ పత్రం"
  ],
  [
    "3. Activity & Movement Limits",
    "3. శారీరక శ్రమ & కదలిక నియమాలు"
  ],
  [
    "4. Scheduled Follow-up Visits",
    "4. డాక్టర్ ఫాలో-అప్ సందర్శనలు"
  ],
  [
    "Upload Medicine Image / Strip",
    "మందు స్ట్రిప్ / ఫోటోను అప్‌లోడ్ చేయండి"
  ],
  [
    "🔴 Foods to Avoid (High Risk)",
    "🔴 పూర్తిగా నివారించవలసిన ఆహారాలు"
  ],
  [
    "Secure Medical Document Vault",
    "సురక్షిత వైద్య రికార్డుల వాల్ట్"
  ],
  [
    "After Breakfast (Dose 1 of 2)",
    "అల్పాహారం తర్వాత (మోతాదు 1 / 2)"
  ],
  [
    "After Breakfast (Dose 1 of 3)",
    "అల్పాహారం తర్వాత (మోతాదు 1 / 3)"
  ],
  [
    "Surgical OPD Port Site Review",
    "సర్జికల్ ఓపీడీ కుట్ల పరిశీలన"
  ],
  [
    "Dr. Rajeshwari Nair, MS, FMAS",
    "డాక్టర్ రాజేశ్వరి నాయర్, MS, FMAS"
  ],
  [
    "Refined White Sugars & Sweets",
    "శుద్ధి చేసిన తెల్ల చక్కెర & స్వీట్లు"
  ],
  [
    "Kidney Friendly (Renal Safe)",
    "కిడ్నీ అనుకూలమైనది (రెనల్ సేఫ్)"
  ],
  [
    "Generate My Indian Diet Plan",
    "నా భారతీయ ఆహార ప్రణాళికను రూపొందించండి"
  ],
  [
    "Today's Indian Meal Schedule",
    "నేటి భారతీయ భోజన షెడ్యూల్"
  ],
  [
    "Night Dinner (Raat ka Khana)",
    "రాత్రి భోజనం (8:00 PM – 9:00 PM)"
  ],
  [
    "Controls Sugar • Healthy Gut",
    "షుగర్ నియంత్రణ • జీర్ణకోశ ఆరోగ్యం"
  ],
  [
    "Very High Fiber • Sugar Safe",
    "అధిక పీచు పదార్థం • షుగర్‌కు సురక్షితం"
  ],
  [
    "Upcoming Review Appointments",
    "రాబోయే వైద్య సమీక్షలు"
  ],
  [
    "Uploaded Reports & Lab Vault",
    "అప్‌లోడ్ చేసిన ల్యాబ్ నివేదికలు"
  ],
  [
    "Affordable Generic Medicines",
    "సరసమైన జెనెరిక్ మందులు"
  ],
  [
    "Bioequivalent Savings Portal",
    "సరసమైన మందుల పొదుపు పోర్టల్"
  ],
  [
    "Edit Clinical Details & Meds",
    "వివరాలు & మందులు మార్చండి"
  ],
  [
    "1. Daily Medication Schedule",
    "1. రోజువారీ మందుల సమయ పట్టిక"
  ],
  [
    "🩺 Key Symptoms to Recognize",
    "🩺 గుర్తించవలసిన ముఖ్య లక్షణాలు"
  ],
  [
    "🫀 High Cholesterol & Lipids",
    "🫀 అధిక కొలెస్ట్రాల్ & లిపిడ్లు"
  ],
  [
    "Strictly Prohibited for Both",
    "రెండింటికీ పూర్తిగా నిషేధించబడినవి"
  ],
  [
    "Cholera & Waterborne Illness",
    "కలరా & నీటి ద్వారా వచ్చే వ్యాధులు"
  ],
  [
    "Heat Exhaustion & Heatstroke",
    "వడదెబ్బ & వేడి అలసట"
  ],
  [
    "Doctor Appointment Reminders",
    "డాక్టర్ అపాయింట్‌మెంట్ రిమైండర్లు"
  ],
  [
    "Inpatient Treatment Rendered",
    "ఆసుపత్రిలో అందించిన చికిత్స"
  ],
  [
    "100% Same Active Composition",
    "100% అదే అసలు కంపోజిషన్"
  ],
  [
    "Cheaper Generic Alternatives",
    "తక్కువ ధర జెనెరిక్ ప్రత్యామ్నాయాలు"
  ],
  [
    "Ripe Bananas & Stewed Apples",
    "పండిన అరటిపండ్లు & ఉడికించిన యాపిల్"
  ],
  [
    "Raw Salads & Unpeeled Fruits",
    "పచ్చి సలాడ్లు & తొక్క తీయని పండ్లు"
  ],
  [
    "Chronic Kidney Disease (CKD)",
    "దీర్ఘకాలిక కిడ్నీ వ్యాధి (CKD)"
  ],
  [
    "Scheduled Clinical Follow-up",
    "నిర్ణయించిన క్లినికల్ ఫాలో-అప్ సందర్శన"
  ],
  [
    "Consistent Medication Timing",
    "మందులు సమయానికి తీసుకోవడం"
  ],
  [
    "Sufficient Daytime Hydration",
    "పగటిపూట తగినంత నీరు తాగడం"
  ],
  [
    "Bioavailable Calcium Sources",
    "సహజ కాల్షియం వనరులు"
  ],
  [
    "Cardioprotective & Good Fats",
    "గుండె రక్షణ & మంచి కొవ్వులు"
  ],
  [
    "Discharge Summary Diet Focus",
    "డిశ్చార్జ్ సారాంశ ఆహార సూచనలు"
  ],
  [
    "Mid-Morning Snack (11:00 AM)",
    "మధ్యాహ్న ముందు చిరుతిండి (ఉదయం 11:00)"
  ],
  [
    "Balanced Calories & Protein",
    "సమతుల్య కేలరీలు & ప్రోటీన్"
  ],
  [
    "Custom Indian Diet Plan for",
    "ప్రత్యేక భారతీయ ఆహార ప్రణాళిక -"
  ],
  [
    "Lean High Protein • Low Fat",
    "లీన్ ప్రోటీన్ • తక్కువ కొవ్వు"
  ],
  [
    "Sugar Friendly & High Fiber",
    "చక్కెర నియంత్రణ & అధిక పీచు"
  ],
  [
    "Healthy Heart Recovery Plan",
    "ఆరోగ్యకరమైన గుండె రికవరీ ప్రణాళిక"
  ],
  [
    "Prescription Pill Reminders",
    "ప్రిస్క్రిప్షన్ మందుల రిమైండర్లు"
  ],
  [
    "Recalibrate Tomorrow's Diet",
    "రేపటి ఆహార ప్రణాళికను సర్దుబాటు చేయండి"
  ],
  [
    "Discharge Summary Assistant",
    "డిశ్చార్జ్ సారాంశ సహాయకుడు"
  ],
  [
    "Demo Alarm Set! Ringing in:",
    "డెమో అలారం సిద్ధం! మోగడానికి:"
  ],
  [
    "🔥 6-Day Consecutive Streak",
    "🔥 6 రోజుల వరుస క్రమబద్ధత"
  ],
  [
    "With tablet photos & alerts",
    "టాబ్లెట్ ఫోటోలు & అలారాలతో"
  ],
  [
    "🚨 MEDICATION ALARM RINGING",
    "🚨 మందుల అలారం మోగుతోంది"
  ],
  [
    "☀️ Afternoon (12 PM - 5 PM)",
    "☀️ మధ్యాహ్నం (12 PM - 5 PM)"
  ],
  [
    "Before Food (Empty Stomach)",
    "భోజనానికి ముందు (ఖాళీ కడుపుతో)"
  ],
  [
    "High-Resolution Tablet View",
    "టాబ్లెట్ పూర్తి స్థాయి చిత్రం"
  ],
  [
    "Important Reference Notice:",
    "ముఖ్యమైన సూచన గమనిక:"
  ],
  [
    "General Clinical Suggestion",
    "సాధారణ వైద్య సలహా"
  ],
  [
    "Universal Emergency Service",
    "సార్వత్రిక అత్యవసర సేవ"
  ],
  [
    "No Matching Medicines Found",
    "సరిపోలిన మందులు కనుగొనబడలేదు"
  ],
  [
    "Safe & Recommended for Both",
    "రెండింటికీ సురక్షితం & సిఫార్సు చేయబడినవి"
  ],
  [
    "Guidance Divergence & Rules",
    "భిన్న నియమాలు & డాక్టర్ సూచనలు"
  ],
  [
    "Seasonal Disease Prevention",
    "కాలానుగుణ వ్యాధుల నివారణ"
  ],
  [
    "Personal Health Information",
    "వ్యక్తిగత ఆరోగ్య సమాచారం"
  ],
  [
    "Portal Preferences & Alerts",
    "పోర్టల్ ప్రాధాన్యతలు & హెచ్చరికలు"
  ],
  [
    "🩺 Clinical Nutrition Guide",
    "🩺 వైద్య పోషకాహార మార్గదర్శి"
  ],
  [
    "Where food advice diverges,",
    "ఆహార సలహాలు వేరుగా ఉన్నప్పుడు,"
  ],
  [
    "Patient Name & Demographics",
    "రోగి పేరు & వివరాలు"
  ],
  [
    "Admission & Discharge Dates",
    "చేరిన మరియు డిశ్చార్జ్ తేదీలు"
  ],
  [
    "Blood thinner / Circulation",
    "రక్తం గడ్డకట్టకుండా / రక్త ప్రసరణ"
  ],
  [
    "Infectious Gastrointestinal",
    "జీర్ణకోశ ఇన్ఫెక్షన్ సంరక్షణ"
  ],
  [
    "Chili, Pepper, Heavy Spices",
    "కారం, మిరియాలు, మసాలా వంటకాలు"
  ],
  [
    "Wound Care Clinic Follow-up",
    "గాయం సంరక్షణ క్లినిక్ ఫాలో-అప్"
  ],
  [
    "Anaerobic antibiotic dose 2",
    "యాంటీబయాటిక్ మోతాదు 2"
  ],
  [
    "Dr. Alok Sengupta, DM, FACC",
    "డాక్టర్ అలోక్ సేన్‌గుప్తా, DM, FACC"
  ],
  [
    "MediSync Specialty Hospital",
    "మెడిసింక్ స్పెషాలిటీ ఆసుపత్రి"
  ],
  [
    "Specialist Follow-up Clinic",
    "నిపుణుల ఫాలో-అప్ క్లినిక్"
  ],
  [
    "Tissue Regeneration Protein",
    "కణజాల పునర్నిర్మాణ ప్రోటీన్"
  ],
  [
    "Fresh Fiber-Rich Vegetables",
    "తాజా పీచు గల కూరగాయలు"
  ],
  [
    "Summary (Discharge Summary)",
    "సారాంశం (డిశ్చార్జ్ సారాంశం)"
  ],
  [
    "Indian Daily Meal Protocol",
    "భారతీయ రోజువారీ భోజన ప్రణాళిక"
  ],
  [
    "Morning Breakfast (Nashta)",
    "ఉదయపు అల్పాహారం (టిఫిన్)"
  ],
  [
    "Wholesome Indian Home Diet",
    "సంపూర్ణ భారతీయ ఇంటి ఆహారం"
  ],
  [
    "Clinical Discharge Summary",
    "వైద్య డిశ్చార్జ్ సారాంశం"
  ],
  [
    "Local Everyday Ingredients",
    "స్థానికంగా లభించే నిత్య ఆహార పదార్థాలు"
  ],
  [
    "Eggetarian (Includes Eggs)",
    "గుడ్లతో కూడిన శాకాహారం"
  ],
  [
    "e.g. 500mg, 1 Tablet, 10ml",
    "ఉదా. 500mg, 1 టాబ్లెట్, 10ml"
  ],
  [
    "Diagnosis & recovery guide",
    "వ్యాధి నిర్ధారణ & కోలుకునే మార్గదర్శి"
  ],
  [
    "Recommended & restrictions",
    "తినదగినవి & నియమాలు"
  ],
  [
    "Instant food safety search",
    "తక్షణ ఆహార భద్రత శోధన"
  ],
  [
    "📋 View Extracted OCR Text",
    "📋 స్కాన్ చేసిన OCR టెక్స్ట్ చూడండి"
  ],
  [
    "Call 108 / 112 Immediately",
    "వెంటనే 108 / 112 కి కాల్ చేయండి"
  ],
  [
    "Secondary Health Condition",
    "రెండవ ఆరోగ్య పరిస్థితి"
  ],
  [
    "🌡️ Typhoid Fever Recovery",
    "🌡️ టైఫాయిడ్ జ్వరం కోలుకోవడం"
  ],
  [
    "Seasonal Health Advisories",
    "కాలానుగుణ ఆరోగ్య సలహాలు"
  ],
  [
    "Primary Clinical Diagnosis",
    "ప్రధాన రోగ నిర్ధారణ"
  ],
  [
    "Rest strictly for 2 weeks.",
    "2 వారాలు పూర్తిగా విశ్రాంతి తీసుకోండి."
  ],
  [
    "⚡ Becosules (Multivitamin)",
    "⚡ Becosules (మల్టీవిటమిన్)"
  ],
  [
    "⚡ Liv 52 (Liver/Digestion)",
    "⚡ Liv 52 (కాలేయం/జీర్ణం)"
  ],
  [
    "Joint pain and tenderness.",
    "కీళ్ళ నొప్పి మరియు తాకితే నొప్పి."
  ],
  [
    "Diabetologist Review Visit",
    "డయాబెటాలజిస్ట్ సమీక్ష సందర్శన"
  ],
  [
    "After Dinner (Dose 2 of 2)",
    "రాత్రి భోజనం తర్వాత (మోతాదు 2 / 2)"
  ],
  [
    "After Dinner (Dose 3 of 3)",
    "రాత్రి భోజనం తర్వాత (మోతాదు 3 / 3)"
  ],
  [
    "Ongoing; keep insulin cool",
    "నిరంతరం; ఇన్సులిన్‌ను చల్లని ప్రదేశంలో (ఫ్రిజ్‌లో) ఉంచండి"
  ],
  [
    "Table Salt & Hidden Sodium",
    "వంట ఉప్పు & దాగి ఉన్న సోడియం"
  ],
  [
    "Slow-Release Complex Carbs",
    "నెమ్మదిగా జీర్ణమయ్యే పిండి పదార్థాలు"
  ],
  [
    "Deep-Fried & Greasy Snacks",
    "వేపుళ్ళు & నూనె చిరుతిళ్ళు"
  ],
  [
    "Discharge Summary Recovery",
    "డిశ్చార్జ్ సారాంశ కోలుకునే ఆహారం"
  ],
  [
    "Condition-Tailored Safety",
    "ఆరోగ్య స్థితికి తగిన భద్రత"
  ],
  [
    "Physical Activity Level *",
    "శారీరక శ్రమ స్థాయి *"
  ],
  [
    "Diabetes (Sugar Friendly)",
    "మధుమేహం (షుగర్ అనుకూలమైనది)"
  ],
  [
    "Blood Pressure (Low Salt)",
    "రక్తపోటు (తక్కువ ఉప్పు)"
  ],
  [
    "Confirm &amp; Track Today",
    "ధృవీకరించి ఈరోజు ట్రాక్ చేయండి"
  ],
  [
    "Save Daily Log to History",
    "రోజువారీ లాగ్‌ను హిస్టరీలో సేవ్ చేయండి"
  ],
  [
    "Evening Snack (Chai-Time)",
    "సాయంత్రం చిరుతిండి (4:30 PM – 5:30 PM)"
  ],
  [
    "Daily Indian Diet Planner",
    "రోజువారీ భారతీయ ఆహార & పోషకాహార ప్రణాళిక"
  ],
  [
    "Simple Health Terminology",
    "సరళమైన ఆరోగ్య వివరణలు"
  ],
  [
    "🥗 Macro & Calorie Engine",
    "🥗 పోషకాహార & క్యాలరీ ఇంజిన్"
  ],
  [
    "Disease-Based Food Advice",
    "వ్యాధుల ఆధారిత ఆహార సలహా"
  ],
  [
    "Speak timetable in Telugu",
    "తెలుగులో టైమ్‌టేబుల్ వినండి"
  ],
  [
    "🔔 Interactive Demo Alarm",
    "🔔 డెమో అలారం పరీక్ష"
  ],
  [
    "🌅 Morning (6 AM - 12 PM)",
    "🌅 ఉదయం (6 AM - 12 PM)"
  ],
  [
    "Scanning package label...",
    "ప్యాకేజీ లేబుల్‌ను స్కాన్ చేస్తోంది..."
  ],
  [
    "Simplified 3-Card Clarity",
    "సులభమైన 3-కార్డ్ స్పష్టత"
  ],
  [
    "❤️ Coronary Heart Disease",
    "❤️ కరోనరీ గుండె జబ్బు"
  ],
  [
    "🦴 Arthritis & Joint Care",
    "🦴 ఆర్థరైటిస్ & కీళ్ల సంరక్షణ"
  ],
  [
    "🗑️ Clear Local Demo Data",
    "🗑️ లోకల్ డెమో డేటాను క్లియర్ చేయండి"
  ],
  [
    "2.4 MB • Ready to analyze",
    "2.4 MB • విశ్లేషణకు సిద్ధం"
  ],
  [
    "Transmitted by day-biting",
    "పగటిపూట కుట్టే"
  ],
  [
    "High Cholesterol & Lipids",
    "అధిక కొలెస్ట్రాల్ & లిపిడ్లు"
  ],
  [
    "Sugar > 300 or < 70 mg/dL",
    "చక్కెర > 300 లేదా < 70 mg/dL"
  ],
  [
    "After Lunch (Dose 2 of 3)",
    "మధ్యాహ్న భోజనం తర్వాత (మోతాదు 2 / 3)"
  ],
  [
    "Dr. Sanjay Menon, MS, DNB",
    "డాక్టర్ సంజయ్ మీనన్, MS, DNB"
  ],
  [
    "After Food (SOS for Pain)",
    "భోజనం తర్వాత (నొప్పి ఉన్నప్పుడు మాత్రమే)"
  ],
  [
    "After Lunch (Dose 1 of 2)",
    "మధ్యాహ్న భోజనం తర్వాత (మోతాదు 1 / 2)"
  ],
  [
    "— Clinical Follow-up Ward",
    "— క్లినికల్ ఫాలో-అప్ వార్డు"
  ],
  [
    "Soluble Beta-Glucan Fiber",
    "కరిగే బీటా-గ్లూకాన్ పీచు"
  ],
  [
    "Carbonated & Fizzy Drinks",
    "సోడాలు & గ్యాస్ పానీయాలు"
  ],
  [
    "Daily Nutritional Targets",
    "రోజువారీ పోషక లక్ష్యాలు"
  ],
  [
    "Non-Vegetarian (Standard)",
    "మాంసాహారం (Non-Veg)"
  ],
  [
    "Hospital Treatment Record",
    "ఆసుపత్రి చికిత్స నివేదిక"
  ],
  [
    "Low Salt & Potassium Rich",
    "తక్కువ ఉప్పు & పొటాషియం సమృద్ధి"
  ],
  [
    "Clinical Hydration Advice",
    "నీటి వినియోగ సలహా"
  ],
  [
    "Already have an account?",
    "ఇప్పటికే ఖాతా ఉందా?"
  ],
  [
    "Emergency Care & Support",
    "అత్యవసర సంరక్షణ & సహాయం"
  ],
  [
    "Daily Lifestyle Activity",
    "రోజువారీ జీవనశైలి శ్రమ"
  ],
  [
    "High Blood Pressure (BP)",
    "అధిక రక్తపోటు (బీపీ)"
  ],
  [
    "Muscle repair & strength",
    "కండరాల పటుత్వం"
  ],
  [
    "🩺 8 Clinical Conditions",
    "🩺 8 ఆరోగ్య పరిస్థితులు"
  ],
  [
    "🌆 Evening (5 PM - 9 PM)",
    "🌆 సాయంత్రం (5 PM - 9 PM)"
  ],
  [
    "📸 Custom Uploaded Photo",
    "📸 అప్‌లోడ్ చేసిన ఫోటో"
  ],
  [
    "✏️ Edit Clinical Details",
    "✏️ వైద్య వివరాలను మార్చండి"
  ],
  [
    "View Scheduled Medicines",
    "మందుల పట్టిక చూడండి"
  ],
  [
    "← Back to All Conditions",
    "← అన్ని పరిస్థితులకు తిరిగి వెళ్లండి"
  ],
  [
    "Primary Health Condition",
    "ప్రధాన ఆరోగ్య పరిస్థితి"
  ],
  [
    "Clinical Nutrition Guide",
    "వైద్య పోషకాహార మార్గదర్శి"
  ],
  [
    "to prevent organ stress.",
    "అవయవాలపై ఒత్తిడి కలగకుండా ఉండేందుకు."
  ],
  [
    "Modal content goes here.",
    "సమాచారం ఇక్కడ చూపబడుతుంది."
  ],
  [
    "Upload Discharge Summary",
    "డిశ్చార్జ్ సారాంశాన్ని అప్‌లోడ్ చేయండి"
  ],
  [
    "⚡ Augmentin (Antibiotic)",
    "⚡ Augmentin (యాంటీబయాటిక్)"
  ],
  [
    "Boiled Egg Whites (Soft)",
    "ఉడికించిన గుడ్డు తెల్లసొన"
  ],
  [
    "Blood Clot / DVT Warning",
    "రక్తం గడ్డకట్టే / DVT హెచ్చరిక"
  ],
  [
    "Mechanical Implant Alert",
    "ఇంప్లాంట్ యాంత్రిక హెచ్చరిక"
  ],
  [
    "Safe Discharge Clearance",
    "సురక్షిత డిశ్చార్జ్ అనుమతి"
  ],
  [
    "Restorative Sleep & Rest",
    "తగినంత నిద్ర & విశ్రాంతి"
  ],
  [
    "Warm Clear Soups & Broth",
    "వేడి తేలికపాటి సూప్‌లు"
  ],
  [
    "Deep-Fried & Spicy Foods",
    "నూనెలో వేయించిన & మసాలా ఆహారాలు"
  ],
  [
    "Sugary Carbonated Drinks",
    "తీపి సోడా పానీయాలు"
  ],
  [
    "Deep-Fried Greasy Snacks",
    "నూనెలో వేయించిన చిరుతిళ్ళు"
  ],
  [
    "Medication Name & Dosage",
    "మందు పేరు & మోతాదు"
  ],
  [
    "Physical Activity Level",
    "శారీరక శ్రమ స్థాయి"
  ],
  [
    "Eggetarian (Veg + Eggs)",
    "ఎగ్జిటేరియన్ (శాకాహారం + గుడ్లు)"
  ],
  [
    "Mid-Morning Refreshment",
    "మధ్యాహ్నానికి ముందు అల్పాహారం (11:00 AM – 11:30 AM)"
  ],
  [
    "Create MediSync Account",
    "మెడిసింక్ ఖాతాను సృష్టించండి"
  ],
  [
    "Generic Medicine Finder",
    "జెనెరిక్ మందుల శోధన"
  ],
  [
    "Print Medicine Schedule",
    "మందుల పట్టికను ప్రింట్ చేయండి"
  ],
  [
    "Complete Registration →",
    "నమోదును పూర్తి చేయండి →"
  ],
  [
    "Loading current date...",
    "ప్రస్తుత తేదీ లోడ్ అవుతోంది..."
  ],
  [
    "MediSync Dashboard Home",
    "మెడిసింక్ డాష్‌బోర్డ్ హోమ్"
  ],
  [
    "Active MediSync Account",
    "చురుకైన మెడిసింక్ ఖాతా"
  ],
  [
    "+ Add Medicine Reminder",
    "+ మందు రిమైండర్ జోడించండి"
  ],
  [
    "✏️ Edit Medicine & Time",
    "✏️ మందు మరియు సమయం మార్చండి"
  ],
  [
    "📸 Tablet / Strip Photo",
    "📸 టాబ్లెట్ / స్ట్రిప్ ఫోటో"
  ],
  [
    "Doctor visit countdowns",
    "డాక్టర్ సందర్శన కౌంట్‌డౌన్"
  ],
  [
    "Visual Recovery Roadmap",
    "కోలుకునే సమయరేఖ"
  ],
  [
    "Hospital Emergency Desk",
    "ఆసుపత్రి అత్యవసర విభాగం"
  ],
  [
    "MODERATE RISK • MONSOON",
    "మధ్యస్థ ప్రమాదం • వర్షాకాలం"
  ],
  [
    "User Profile & Settings",
    "వినియోగదారు ప్రొఫైల్ & సెట్టింగ్‌లు"
  ],
  [
    "found in prescription):",
    "ప్రిస్క్రిప్షన్‌లో కనుగొనబడింది):"
  ],
  [
    "• Prescribed medication",
    "• సూచించిన మందు"
  ],
  [
    "⚡ Shelcal 500 (Calcium)",
    "⚡ Shelcal 500 (కాల్షియం)"
  ],
  [
    "Infectious Febrile Care",
    "జ్వర సంబంధిత సంరక్షణ"
  ],
  [
    "Headache and body pain.",
    "తలనొప్పి మరియు ఒళ్ళు నొప్పులు."
  ],
  [
    "Caffeine (Tea / Coffee)",
    "కెఫీన్ (టీ / కాఫీ)"
  ],
  [
    "Natural Stool Softeners",
    "సహజ మలవిసర్జన సహాయకాలు"
  ],
  [
    "Gas-Producing Crucifers",
    "గ్యాస్ కలిగించే కూరగాయలు"
  ],
  [
    "Low Glycemic Vegetables",
    "తక్కువ గ్లైసెమిక్ కూరగాయలు"
  ],
  [
    "Natural Immune Boosters",
    "సహజ రోగనిరోధక వర్ధకాలు"
  ],
  [
    "Low Oil & Heart Healthy",
    "తక్కువ నూనె & గుండెకు మేలు"
  ],
  [
    "Natural Selenium & Zinc",
    "సహజ సెలీనియం & జింక్"
  ],
  [
    "Evening Snack (5:00 PM)",
    "సాయంత్రం చిరుతిండి (సాయంత్రం 5:00)"
  ],
  [
    "Don't have an account?",
    "ఖాతా లేదా?"
  ],
  [
    "Chronic Kidney Disease",
    "కిడ్నీ రక్షణ (సీకేడీ)"
  ],
  [
    "Overall Adherence Rate",
    "మందులు తీసుకున్న సమయపాలన"
  ],
  [
    "Medical Document Vault",
    "వైద్య రికార్డుల వాల్ట్"
  ],
  [
    "Sign In to Dashboard →",
    "డాష్‌బోర్డ్‌లోకి సైన్ ఇన్ చేయండి →"
  ],
  [
    "🔔 Audio-Visual Alarms",
    "🔔 ఆడియో-విజువల్ అలారాలు"
  ],
  [
    "Seasonal Health Alerts",
    "కాలానుగుణ ఆరోగ్య హెచ్చరికలు"
  ],
  [
    "Live Auto-Alarm Active",
    "లైవ్ ఆటో-అలారం చురుకుగా ఉంది"
  ],
  [
    "Click to enlarge photo",
    "పెద్ద ఫోటో చూడటానికి క్లిక్ చేయండి"
  ],
  [
    "Red flag symptoms & ER",
    "ప్రమాద లక్షణాలు & అత్యవసర సహాయం"
  ],
  [
    "Adaptive High Contrast",
    "అధిక స్పష్టత మోడ్"
  ],
  [
    "Total Knee Replacement",
    "మోకాలి మార్పిడి (ఆర్థో)"
  ],
  [
    "From Discharge Summary",
    "డిశ్చార్జ్ సారాంశం నుండి"
  ],
  [
    "No recent searches yet",
    "ఇటీవలి శోధనలు ఇంకా లేవు"
  ],
  [
    "Prices are approximate",
    "ధరలు సుమారుగా ఇవ్వబడ్డాయి"
  ],
  [
    "Approved Manufacturer:",
    "ఆమోదించబడిన తయారీదారు:"
  ],
  [
    "Diabetes (Blood Sugar)",
    "మధుమేహం (బ్లడ్ షుగర్)"
  ],
  [
    "Arthritis & Joint Care",
    "ఆర్థరైటిస్ & కీళ్ల సంరక్షణ"
  ],
  [
    "✓ End-to-End Encrypted",
    "✓ పూర్తి ఎన్‌క్రిప్షన్ భద్రత"
  ],
  [
    "✓ One-Click CSV Export",
    "✓ 1-క్లిక్ CSV ఎగుమతి"
  ],
  [
    "MODERATE RISK • WINTER",
    "మధ్యస్థ ప్రమాదం • శీతాకాలం"
  ],
  [
    "MODERATE RISK • SUMMER",
    "మధ్యస్థ ప్రమాదం • వేసవి కాలం"
  ],
  [
    "Once daily after lunch",
    "రోజుకు ఒకసారి మధ్యాహ్న భోజనం తర్వాత"
  ],
  [
    "⚡ Meftal-Spas (Cramps)",
    "⚡ Meftal-Spas (కడుపు నొప్పి)"
  ],
  [
    "⚡ Metformin (Diabetes)",
    "⚡ Metformin (షుగర్)"
  ],
  [
    "⚡ Montair LC (Allergy)",
    "⚡ Montair LC (అలర్జీ)"
  ],
  [
    "Muscle and joint pain.",
    "కండరాల మరియు కీళ్ళ నొప్పులు."
  ],
  [
    "Typhoid Fever Recovery",
    "టైఫాయిడ్ జ్వరం కోలుకోవడం"
  ],
  [
    "Coronary Heart Disease",
    "కరోనరీ గుండె జబ్బు"
  ],
  [
    "Local Infection Spread",
    "స్థానిక ఇన్ఫెక్షన్ వ్యాప్తి"
  ],
  [
    "Twice daily continuous",
    "రోజుకు రెండుసార్లు నిరంతరంగా"
  ],
  [
    "As needed for 3-4 days",
    "అవసరమైతే 3-4 రోజులు"
  ],
  [
    "Blood Pressure / Pulse",
    "రక్తపోటు / నాడి"
  ],
  [
    "Prosthetic Joint Alert",
    "కృత్రిమ కీలు హెచ్చరిక"
  ],
  [
    "Gradual Gentle Walking",
    "క్రమంగా తేలికపాటి నడక"
  ],
  [
    "Natural Gut Probiotics",
    "సహజ జీర్ణ ప్రోబయోటిక్స్"
  ],
  [
    "Heavy Legumes & Pulses",
    "భారీ పప్పుధాన్యాలు"
  ],
  [
    "Refined Flours (Maida)",
    "శుద్ధి చేసిన పిండి (మైదా)"
  ],
  [
    "Schedule Slot & Timing",
    "సమయం & ఆహార నియమం"
  ],
  [
    "Water Hydration Target",
    "తాగునీటి లక్ష్యం"
  ],
  [
    "Fever > 101°F (38.3°C)",
    "జ్వరం > 101°F (38.3°C)"
  ],
  [
    "Veg (Lacto-Vegetarian)",
    "శాకాహారం (Veg)"
  ],
  [
    "1-Click Dish Swapping",
    "1-క్లిక్ వంటకం మార్పు"
  ],
  [
    "Normal (Asian Cutoff)",
    "సాధారణ బరువు"
  ],
  [
    "Daily Target Calories",
    "రోజువారీ లక్ష్య కేలరీలు"
  ],
  [
    "Confirm & Track Today",
    "ధృవీకరించి ఈరోజు ట్రాక్ చేయండి"
  ],
  [
    "Smart Food Adjustment",
    "స్మార్ట్ ఆహార సర్దుబాటు"
  ],
  [
    "Instant Review Access",
    "త్వరిత సమీక్ష యాక్సెస్"
  ],
  [
    "Upcoming Appointments",
    "రాబోయే అపాయింట్‌మెంట్లు"
  ],
  [
    "Secure Document Vault",
    "సురక్షిత డాక్యుమెంట్ వాల్ట్"
  ],
  [
    "Vegetarian (Pure Veg)",
    "శాకాహారం (పూర్తి శాకాహారి)"
  ],
  [
    "Heart Health & Stents",
    "గుండె ఆరోగ్యం & స్టెంట్లు"
  ],
  [
    "Strong bones & joints",
    "బలమైన ఎముకలు & కీళ్ళు"
  ],
  [
    "Healthy gut digestion",
    "మంచి జీర్ణక్రియ"
  ],
  [
    "Upload Medical Record",
    "వైద్య రికార్డును అప్‌లోడ్ చేయండి"
  ],
  [
    "or pick preset below:",
    "లేదా క్రింది ప్రీసెట్‌ను ఎంచుకోండి:"
  ],
  [
    "Optical OCR Extracted",
    "OCR ద్వారా గుర్తించబడింది"
  ],
  [
    "Canvas Preprocessing:",
    "చిత్ర శుద్ధీకరణ:"
  ],
  [
    "📋 Clinical Diagnosis",
    "📋 రోగ నిర్ధారణ"
  ],
  [
    "Active Scanned Report",
    "ప్రస్తుత స్కాన్ నివేదిక"
  ],
  [
    "Search Specific Foods",
    "నిర్దిష్ట ఆహారాలను వెతకండి"
  ],
  [
    "Jaundice / Liver Care",
    "కామెర్లు / కాలేయ సంరక్షణ"
  ],
  [
    "🔥 GERD & Acid Reflux",
    "🔥 గ్యాస్ట్రిక్ & యాసిడ్ రిఫ్లక్స్ (GERD)"
  ],
  [
    "Golden Clinical Rule:",
    "ప్రధాన వైద్య నియమం:"
  ],
  [
    "When to see a Doctor:",
    "ఎప్పుడు డాక్టర్‌ను కలవాలి:"
  ],
  [
    "Viral Influenza (Flu)",
    "వైరల్ ఇన్‌ఫ్లుయెంజా (ఫ్లూ)"
  ],
  [
    "Discharge Medications",
    "డిశ్చార్జ్ మందులు"
  ],
  [
    "Prescribed medication",
    "సూచించిన మందు"
  ],
  [
    "City General Hospital",
    "సిటీ జనరల్ ఆసుపత్రి"
  ],
  [
    "Cardiovascular Health",
    "హృదయ ఆరోగ్యం"
  ],
  [
    "Endocrine & Metabolic",
    "ఎండోక్రైన్ & జీవక్రియ"
  ],
  [
    "Emergency Stent Alert",
    "అత్యవసర స్టెంట్ హెచ్చరిక"
  ],
  [
    "Saturated Animal Fats",
    "జంతు కొవ్వులు"
  ],
  [
    "Trans-Fat Fried Foods",
    "ట్రాన్స్-ఫ్యాట్ వేయించిన ఆహారాలు"
  ],
  [
    "Complex Carbohydrates",
    "సంక్లిష్ట పిండి పదార్థాలు"
  ],
  [
    "Vegetarian Only (Veg)",
    "శాకాహారం మాత్రమే (Veg)"
  ],
  [
    "Summary Restrictions:",
    "సారాంశ నియమాలు:"
  ],
  [
    "Dietary Preference *",
    "ఆహార ప్రాధాన్యత *"
  ],
  [
    "General Healthy Diet",
    "సాధారణ ఆరోగ్యకరమైన ఆహారం"
  ],
  [
    "PCOD / PCOS Friendly",
    "పీసీఓడీ / పీసీఓఎస్ అనుకూలమైనది"
  ],
  [
    "Classic Indian Thali",
    "సాంప్రదాయ భారతీయ భోజనం"
  ],
  [
    "Healthcare Companion",
    "ఆరోగ్య సహచరుడు"
  ],
  [
    "No Special Condition",
    "సాధారణ ఆరోగ్యం (ప్రత్యేక సమస్యలు లేవు)"
  ],
  [
    "Hemoglobin & stamina",
    "రక్తకణాలు & శక్తి"
  ],
  [
    "Skipped Meals Today:",
    "ఈరోజు తప్పిపోయిన భోజనం:"
  ],
  [
    "Minimum 6 characters",
    "కనీసం 6 అక్షరాలు"
  ],
  [
    "Welcome to MediSync!",
    "మెడిసింక్‌కు స్వాగతం!"
  ],
  [
    "MediSync Information",
    "మెడిసింక్ సమాచారం"
  ],
  [
    "Sign out of MediSync",
    "మెడిసింక్ నుండి లాగ్ అవుట్ చేయండి"
  ],
  [
    "🏥 Treating Hospital",
    "🏥 చికిత్స చేసిన ఆసుపత్రి"
  ],
  [
    "Dietary Instructions",
    "ఆహార సూచనలు"
  ],
  [
    "🟢 Recommended Foods",
    "🟢 తినదగిన ఆరోగ్యకరమైన ఆహారాలు"
  ],
  [
    "🚨 Emergency Contact",
    "🚨 అత్యవసర సంప్రదింపు వ్యక్తి"
  ],
  [
    "Save Profile Changes",
    "ప్రొఫైల్ మార్పులను సేవ్ చేయండి"
  ],
  [
    "Follow-up & Recovery",
    "ఫాలో-అప్ & రికవరీ"
  ],
  [
    "No standing/walking:",
    "నిలబడటం/నడవడం నిషేధం:"
  ],
  [
    "Original Strip Price",
    "అసలు స్ట్రిప్ ధర"
  ],
  [
    "⚡ Grilinctus (Cough)",
    "⚡ Grilinctus (దగ్గు)"
  ],
  [
    "Nausea and vomiting.",
    "వికారం మరియు వాంతులు."
  ],
  [
    "Antibiotic (Day 1/7)",
    "యాంటీబయాటిక్ (రోజు 1/7)"
  ],
  [
    "Antibiotic (Day 1/5)",
    "యాంటీబయాటిక్ (రోజు 1/5)"
  ],
  [
    "Vascular Bleed Alert",
    "రక్తనాళ స్రావ హెచ్చరిక"
  ],
  [
    "Cholesterol / Plaque",
    "కొలెస్ట్రాల్ / రక్తనాళ రక్షణ"
  ],
  [
    "Surgical Wound Alert",
    "శస్త్రచికిత్స గాయ హెచ్చరిక"
  ],
  [
    "Peroneal Nerve Alert",
    "పెరోనియల్ నరాల హెచ్చరిక"
  ],
  [
    "Neuropathic Recovery",
    "నరాల కోలుకోవడం"
  ],
  [
    "Urgent — Call Clinic",
    "అత్యవసరం — క్లినిక్‌కు కాల్ చేయండి"
  ],
  [
    "Low-Fat Fresh Paneer",
    "తక్కువ కొవ్వు తాజా పనీర్"
  ],
  [
    "Packaged Soft Drinks",
    "ప్యాకెట్ కూల్ డ్రింక్స్"
  ],
  [
    "Selected Conditions:",
    "ఎంచుకున్న ఆరోగ్య పరిస్థితులు:"
  ],
  [
    "Light & Renal Gentle",
    "తేలికపాటి & కిడ్నీలకు సురక్షితం"
  ],
  [
    "High-Fiber Soft Diet",
    "అధిక పీచు మెత్తని ఆహారం"
  ],
  [
    "Sign In to MediSync",
    "మెడిసింక్‌లోకి సైన్ ఇన్ చేయండి"
  ],
  [
    "Vegan (Plant Based)",
    "వీగన్ (మొక్కల ఆధారిత)"
  ],
  [
    "Medications Tracked",
    "ట్రాక్ చేయబడుతున్న మందులు"
  ],
  [
    "Discharge Summaries",
    "డిశ్చార్జ్ సారాంశాలు"
  ],
  [
    "Generic Substitutes",
    "జెనెరిక్ ప్రత్యామ్నాయాలు"
  ],
  [
    "Welcome to MediSync",
    "మెడిసింక్‌కు స్వాగతం"
  ],
  [
    "Create Your Account",
    "మీ ఖాతాను సృష్టించండి"
  ],
  [
    "e.g. Santhosh Kumar",
    "ఉదా. సంతోష్ కుమార్"
  ],
  [
    "View & Edit Profile",
    "ప్రొఫైల్ చూడండి & మార్చండి"
  ],
  [
    "NEXT SCHEDULED DOSE",
    "తదుపరి మందు సమయం"
  ],
  [
    "✓ Take Medicine Now",
    "✓ ఇప్పుడే మందు తీసుకోండి"
  ],
  [
    "Prescribed Dosage *",
    "సూచించిన మోతాదు *"
  ],
  [
    "OCR & document scan",
    "OCR & డాక్యుమెంట్ స్కాన్"
  ],
  [
    "Add Multiple Images",
    "బహుళ చిత్రాలను జోడించండి"
  ],
  [
    "Diabetic Foot Ulcer",
    "మధుమేహ పాద పుండు (Diabetic Foot Ulcer)"
  ],
  [
    "Cardiac Angioplasty",
    "కార్డియాక్ యాంజియోప్లాస్టీ (గుండె)"
  ],
  [
    "Controlled Portions",
    "పరిమిత మోతాదులో"
  ],
  [
    "Ambulance Emergency",
    "అంబులెన్స్ అత్యవసర సేవ"
  ],
  [
    "Search Alternatives",
    "ప్రత్యామ్నాయాలను వెతకండి"
  ],
  [
    "High Blood Pressure",
    "అధిక రక్తపోటు (BP)"
  ],
  [
    "🦟 Malaria Recovery",
    "🦟 మలేరియా కోలుకోవడం"
  ],
  [
    "Vault Storage Quota",
    "వాల్ట్ నిల్వ సామర్థ్యం"
  ],
  [
    "Search documents...",
    "పత్రాలను వెతకండి..."
  ],
  [
    "HIGH RISK • MONSOON",
    "అధిక ప్రమాదం • వర్షాకాలం"
  ],
  [
    "Download Care Sheet",
    "కేర్ షీట్ డౌన్‌లోడ్ చేయండి"
  ],
  [
    "Blood sugar control",
    "రక్తంలో చక్కెర నియంత్రణ"
  ],
  [
    "Excessive sweating.",
    "అధికంగా చెమటలు పట్టడం."
  ],
  [
    "Cardiovascular Care",
    "గుండె సంరక్షణ"
  ],
  [
    "Nutritional Support",
    "పోషక మద్దతు"
  ],
  [
    "Peritonitis Warning",
    "పెరిటోనిటిస్ హెచ్చరిక"
  ],
  [
    "Acute Cardiac Event",
    "తీవ్రమైన గుండె అత్యవసర పరిస్థితి"
  ],
  [
    "Heart Failure Alert",
    "గుండె వైఫల్య హెచ్చరిక"
  ],
  [
    "Bleeding Precaution",
    "రక్తస్రావ జాగ్రత్త"
  ],
  [
    "Lifelong continuous",
    "జీవితాంతం నిరంతరంగా"
  ],
  [
    "12 Months Mandatory",
    "12 నెలలు తప్పనిసరి"
  ],
  [
    "Immediate Attention",
    "తక్షణ వైద్య శ్రద్ధ అవసరం"
  ],
  [
    "Emergency DVT Alert",
    "అత్యవసర DVT హెచ్చరిక"
  ],
  [
    "Table Salt (Sodium)",
    "వంట ఉప్పు (సోడియం)"
  ],
  [
    "Dietary Preference:",
    "ఆహార ప్రాధాన్యత:"
  ],
  [
    "Pre-Bedtime / Night",
    "రాత్రి పడుకునే ముందు"
  ],
  [
    "Breakfast (8:00 AM)",
    "అల్పాహారం (ఉదయం 8:00)"
  ],
  [
    "Motherhood Hospital",
    "మదర్‌హుడ్ ఆసుపత్రి"
  ],
  [
    "Dietary Preference",
    "ఆహార ప్రాధాన్యత"
  ],
  [
    "Heart Disease Care",
    "గుండె జబ్బుల సంరక్షణ"
  ],
  [
    "Active Medications",
    "ప్రస్తుత మందులు"
  ],
  [
    "Upcoming Next Dose",
    "రాబోయే తదుపరి మోతాదు"
  ],
  [
    "Print Health Guide",
    "ఆరోగ్య మార్గదర్శిని ప్రింట్ చేయండి"
  ],
  [
    "MediSync - Sign In",
    "మెడిసింక్ - సైన్ ఇన్"
  ],
  [
    "Daily Diet Planner",
    "రోజువారీ ఆహార ప్రణాళిక"
  ],
  [
    "Medicine Reminders",
    "మందుల రిమైండర్లు"
  ],
  [
    "Malaria Safeguards",
    "మలేరియా జాగ్రత్తలు"
  ],
  [
    "Waterborne Hygiene",
    "నీటి ద్వారా వచ్చే వ్యాధుల జాగ్రత్తలు"
  ],
  [
    "🔊 Voice Timetable",
    "🔊 వాయిస్ టైమ్‌టేబుల్"
  ],
  [
    "1️⃣ Click Open Bot",
    "1️⃣ బాట్ తెరవండి"
  ],
  [
    "+ Add New Medicine",
    "+ కొత్త మందును జోడించండి"
  ],
  [
    "Daypart Schedule *",
    "రోజులో సమయ విభాగం *"
  ],
  [
    "Meal Instruction *",
    "ఆహార సూచన *"
  ],
  [
    "White Round Tablet",
    "తెలుపు గుండ్రని టాబ్లెట్"
  ],
  [
    "Blue-White Capsule",
    "నీలం-తెలుపు క్యాప్సూల్"
  ],
  [
    "Yellow Oval Tablet",
    "పసుపు అండాకార టాబ్లెట్"
  ],
  [
    "Scan Sample Report",
    "నమూనా నివేదికను స్కాన్ చేయండి"
  ],
  [
    "+ Add to Care Plan",
    "+ సంరక్షణ ప్రణాళికలో చేర్చండి"
  ],
  [
    "Clinical Rationale",
    "వైద్య కారణం"
  ],
  [
    "Needs Confirmation",
    "నిర్ధారణ అవసరం"
  ],
  [
    "Neurological Alert",
    "నరాల సంబంధిత హెచ్చరిక"
  ],
  [
    "National Emergency",
    "జాతీయ అత్యవసర సేవ"
  ],
  [
    "Purpose & Duration",
    "ప్రయోజనం & వ్యవధి"
  ],
  [
    "Matching Medicines",
    "సరిపోలిన మందులు"
  ],
  [
    "Vitamins & Calcium",
    "విటమిన్లు & కాల్షియం"
  ],
  [
    "Release Mechanism:",
    "మందు విడుదల విధానం:"
  ],
  [
    "Preferred Language",
    "ఇష్టపడే భాష"
  ],
  [
    "🔑 Change Password",
    "🔑 పాస్‌వర్డ్ మార్చండి"
  ],
  [
    "AVOID CONSTIPATION",
    "మలబద్ధకాన్ని నివారించండి"
  ],
  [
    "Stomach protection",
    "కడుపు రక్షణ (అసిడిటీ నివారణ)"
  ],
  [
    "⚡ Dolo 650 (Fever)",
    "⚡ Dolo 650 (జ్వరం)"
  ],
  [
    "⚡ Pan 40 (Acidity)",
    "⚡ Pan 40 (గ్యాస్ట్రిక్)"
  ],
  [
    "⚡ Telmisartan (BP)",
    "⚡ Telmisartan (బిపి)"
  ],
  [
    "GERD & Acid Reflux",
    "గ్యాస్ట్రిక్ & యాసిడ్ రిఫ్లక్స్ (GERD)"
  ],
  [
    "Glycemic Emergency",
    "గ్లైసెమిక్ అత్యవసర పరిస్థితి"
  ],
  [
    "Bowel Stasis Alert",
    "పేగు కదలిక హెచ్చరిక"
  ],
  [
    "Arrhythmia Warning",
    "గుండె లయ హెచ్చరిక"
  ],
  [
    "Ongoing as advised",
    "వైద్యుల సలహా మేరకు కొనసాగించండి"
  ],
  [
    "Cardiac Remodeling",
    "గుండె కండర పునర్నిర్మాణం"
  ],
  [
    "Blood Clot Defense",
    "రక్తం గడ్డకట్టకుండా రక్షణ"
  ],
  [
    "Antioxidant Spices",
    "యాంటీఆక్సిడెంట్ మసాలాలు"
  ],
  [
    "Primary Diagnosis:",
    "ప్రధాన రోగ నిర్ధారణ:"
  ],
  [
    "Health Conditions",
    "ఆరోగ్య పరిస్థితులు"
  ],
  [
    "Morning Breakfast",
    "ఉదయం అల్పాహారం"
  ],
  [
    "One-Click Login →",
    "వన్-క్లిక్ లాగిన్ →"
  ],
  [
    "Patient Dashboard",
    "రోగి ఆరోగ్య డ్యాష్‌బోర్డ్"
  ],
  [
    "Back to Dashboard",
    "డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి"
  ],
  [
    "CALORIES CONSUMED",
    "తీసుకున్న మొత్తం క్యాలరీలు"
  ],
  [
    "Print Care Advice",
    "ఆహార సలహాను ప్రింట్ చేయండి"
  ],
  [
    "Email or Username",
    "ఇమెయిల్ లేదా వినియోగదారు పేరు"
  ],
  [
    "✨ AI Document OCR",
    "✨ AI డాక్యుమెంట్ OCR"
  ],
  [
    "Viral Flu & Cough",
    "వైరల్ ఫ్లూ & దగ్గు"
  ],
  [
    "🚨 Test Alarm Now",
    "🚨 ఇప్పుడే అలారం టెస్ట్ చేయండి"
  ],
  [
    "WEEKLY COMPLIANCE",
    "వారపు సమయపాలన"
  ],
  [
    "⚡ Send Test Alert",
    "⚡ టెస్ట్ అలర్ట్ పంపండి"
  ],
  [
    "ASSISTANT MODULES",
    "సహాయక విభాగాలు"
  ],
  [
    "Dosing & dayparts",
    "మోతాదు & సమయ విభాగాలు"
  ],
  [
    "View Scanned Text",
    "స్కాన్ చేసిన టెక్స్ట్ చూడండి"
  ],
  [
    "Open My Care Plan",
    "నా సంరక్షణ ప్రణాళిక చూడండి"
  ],
  [
    "Never Skip Meals:",
    "భోజనం ఎప్పుడూ మానకండి:"
  ],
  [
    "Clinical Guidance",
    "వైద్య సలహా"
  ],
  [
    "Food Instructions",
    "ఆహార సూచనలు"
  ],
  [
    "Popular Searches:",
    "ప్రముఖ శోధనలు:"
  ],
  [
    "Gastric & Acidity",
    "గ్యాస్ట్రిక్ & అసిడిటీ"
  ],
  [
    "Choose Image File",
    "చిత్రం ఫైల్ ఎంచుకోండి"
  ],
  [
    "↗ Open in New Tab",
    "↗ కొత్త ట్యాబ్‌లో తెరవండి"
  ],
  [
    "🍂 Active Season:",
    "🍂 ప్రస్తుత కాలం:"
  ],
  [
    "AB Positive (AB+)",
    "ఎబి పాజిటివ్ (AB+)"
  ],
  [
    "Account & Privacy",
    "ఖాతా & గోప్యత"
  ],
  [
    "Medicine Schedule",
    "మందుల షెడ్యూల్"
  ],
  [
    "Treating Hospital",
    "చికిత్స చేసిన ఆసుపత్రి"
  ],
  [
    "Ongoing long-term",
    "దీర్ఘకాలికంగా కొనసాగించాలి"
  ],
  [
    "21 Days Mandatory",
    "21 రోజులు తప్పనిసరి"
  ],
  [
    "Joint Pain Relief",
    "కీళ్ళ నొప్పి నివారణ"
  ],
  [
    "Bone Regeneration",
    "ఎముకల పునర్నిర్మాణం"
  ],
  [
    "Senior Specialist",
    "సీనియర్ వైద్య నిపుణుడు"
  ],
  [
    "Alcohol & Smoking",
    "మద్యం & ధూమపానం"
  ],
  [
    "High-Fiber Fruits",
    "అధిక పీచు గల పండ్లు"
  ],
  [
    "Excess Table Salt",
    "అధిక ఉప్పు"
  ],
  [
    "Caffeine / Coffee",
    "కెఫీన్ / కాఫీ"
  ],
  [
    "Calories & Macros",
    "క్యాలరీలు & పోషకాలు"
  ],
  [
    "Alcohol & Tobacco",
    "మద్యం & పొగాకు"
  ],
  [
    "Discharge Summary",
    "డిశ్చార్జ్ సారాంశం"
  ],
  [
    "Physical Profile",
    "శారీరక ప్రొఫైల్"
  ],
  [
    "Daily Fiber Goal",
    "రోజువారీ ఫైబర్ లక్ష్యం"
  ],
  [
    "High Cholesterol",
    "అధిక కొలెస్ట్రాల్"
  ],
  [
    "Confirm Password",
    "పాస్‌వర్డ్ నిర్ధారణ"
  ],
  [
    "Pre-filled demo:",
    "డెమో వివరాలు:"
  ],
  [
    "Today's Schedule",
    "నేటి షెడ్యూల్"
  ],
  [
    "Log Today's Meal",
    "నేటి భోజనాన్ని నమోదు చేయండి"
  ],
  [
    "IRON & VITAMIN C",
    "ఐరన్ & విటమిన్ సి"
  ],
  [
    "HYDRATION LOGGED",
    "నమోదైన నీటి పరిమాణం"
  ],
  [
    "Search Medicines",
    "మందులను శోధించండి"
  ],
  [
    "Price Comparison",
    "ధరల పోలిక"
  ],
  [
    "Forgot password?",
    "పాస్‌వర్డ్ మర్చిపోయారా?"
  ],
  [
    "🔒 AES-256 Vault",
    "🔒 AES-256 సురక్షిత వాల్ట్"
  ],
  [
    "Manage Documents",
    "పత్రాలను నిర్వహించండి"
  ],
  [
    "MediSync Portals",
    "మెడిసింక్ సేవా విభాగాలు"
  ],
  [
    "ACTIVE MEDICINES",
    "చురుకైన మందులు"
  ],
  [
    "Save & Set Alarm",
    "సేవ్ చేసి అలారం పెట్టండి"
  ],
  [
    "Red Round Tablet",
    "ఎరుపు గుండ్రని టాబ్లెట్"
  ],
  [
    "Lap Appendectomy",
    "ల్యాప్ అపెండెక్టమీ (శస్త్రచికిత్స)"
  ],
  [
    "Daily as advised",
    "డాక్టర్ సూచన ప్రకారం ప్రతిరోజూ"
  ],
  [
    "Emergency Signal",
    "అత్యవసర సంకేతం"
  ],
  [
    "Duration & Notes",
    "వ్యవధి & గమనికలు"
  ],
  [
    "Recent Searches:",
    "ఇటీవలి శోధనలు:"
  ],
  [
    "Typhoid Recovery",
    "టైఫాయిడ్ కోలుకోవడం"
  ],
  [
    "Malaria Recovery",
    "మలేరియా కోలుకోవడం"
  ],
  [
    "Document Preview",
    "డాక్యుమెంట్ ప్రివ్యూ"
  ],
  [
    "🚨 Key Symptoms:",
    "🚨 ముఖ్య లక్షణాలు:"
  ],
  [
    "Registered Email",
    "నమోదైన ఇమెయిల్"
  ],
  [
    "Save Preferences",
    "ప్రాధాన్యతలను సేవ్ చేయండి"
  ],
  [
    "Upload & Summary",
    "అప్‌లోడ్ & సారాంశం"
  ],
  [
    "PLENTY OF FLUIDS",
    "తగినంత నీరు & ద్రవాలు తీసుకోండి"
  ],
  [
    "Price per strip:",
    "స్ట్రిప్ ధర:"
  ],
  [
    "Same Composition",
    "అదే యాక్టివ్ కంపోజిషన్"
  ],
  [
    "Cheapest Generic",
    "అత్యంత చౌకైన జెనెరిక్"
  ],
  [
    "Metabolic Health",
    "జీవక్రియ ఆరోగ్యం"
  ],
  [
    "Hepatic Recovery",
    "కాలేయ కోలుకోవడం"
  ],
  [
    "Gastro Emergency",
    "గ్యాస్ట్రో అత్యవసర పరిస్థితి"
  ],
  [
    "Gastroprotection",
    "కడుపు రక్షణ"
  ],
  [
    "Verified Patient",
    "ధృవీకరించబడిన రోగి"
  ],
  [
    "Whole Wheat Roti",
    "గోధుమ రోటీ"
  ],
  [
    "Dinner (8:00 PM)",
    "రాత్రి భోజనం (రాత్రి 8:00)"
  ],
  [
    "Dr. Thejaswini J",
    "డాక్టర్ తేజస్విని జె"
  ],
  [
    "Thyroid Support",
    "థైరాయిడ్ సంరక్షణ"
  ],
  [
    "Afternoon Lunch",
    "మధ్యాహ్న భోజనం"
  ],
  [
    "Kidney Friendly",
    "కిడ్నీ రక్షణ"
  ],
  [
    "Diet Preference",
    "ఆహార ప్రాధాన్యత"
  ],
  [
    "Type 2 Diabetes",
    "టైప్ 2 మధుమేహం"
  ],
  [
    "Scans & Imaging",
    "స్కాన్లు మరియు ఎక్స్-రేలు"
  ],
  [
    "తెలుగు (Telugu)",
    "తెలుగు (Telugu)"
  ],
  [
    "Create Password",
    "పాస్‌వర్డ్ సృష్టించండి"
  ],
  [
    "Dengue Advisory",
    "డెంగ్యూ హెచ్చరిక"
  ],
  [
    "⏱️ 5s Countdown",
    "⏱️ 5 సెకన్ల కౌంట్‌డౌన్"
  ],
  [
    "Afternoon Doses",
    "మధ్యాహ్నం మోతాదులు"
  ],
  [
    "Scheduled Time:",
    "నిర్ణీత సమయం:"
  ],
  [
    "⏰ Snooze 5 Mins",
    "⏰ 5 నిమిషాలు స్నూజ్"
  ],
  [
    "✕ Dismiss Alarm",
    "✕ అలారం మూసివేయండి"
  ],
  [
    "Medicine Name *",
    "మందు పేరు *"
  ],
  [
    "Select Language",
    "భాషను ఎంచుకోండి"
  ],
  [
    "Add More Images",
    "మరిన్ని చిత్రాలను జోడించండి"
  ],
  [
    "Optical Engine:",
    "ఆప్టికల్ ఇంజిన్:"
  ],
  [
    "Document: Ready",
    "పత్రం: సిద్ధంగా ఉంది"
  ],
  [
    "➕ Add Medicine:",
    "➕ మందును జోడించండి:"
  ],
  [
    "Diet Guidelines",
    "ఆహార నియమాలు"
  ],
  [
    "Menu Suggestion",
    "ఆహార సూచన"
  ],
  [
    "After breakfast",
    "అల్పాహారం తర్వాత"
  ],
  [
    "Tests required:",
    "అవసరమైన పరీక్షలు:"
  ],
  [
    "Bioequivalence:",
    "సమానత్వం (Bioequivalence):"
  ],
  [
    "Doctor Guidance",
    "డాక్టర్ మార్గదర్శకం"
  ],
  [
    "🛡️ Prevention:",
    "🛡️ నివారణ చర్యలు:"
  ],
  [
    "B Positive (B+)",
    "బి పాజిటివ్ (B+)"
  ],
  [
    "O Positive (O+)",
    "ఓ పాజిటివ్ (O+)"
  ],
  [
    "A Positive (A+)",
    "ఎ పాజిటివ్ (A+)"
  ],
  [
    "Can I Eat This?",
    "నేను ఇది తినవచ్చా?"
  ],
  [
    "Foot elevation:",
    "పాదాన్ని ఎత్తులో ఉంచడం:"
  ],
  [
    "Strip quantity:",
    "స్ట్రిప్‌లో సంఖ్య:"
  ],
  [
    "Bedtime Insulin",
    "రాత్రి ఇన్సులిన్"
  ],
  [
    "Infection Alert",
    "ఇన్ఫెక్షన్ హెచ్చరిక"
  ],
  [
    "Port Site Alert",
    "కుట్ల గాయం హెచ్చరిక"
  ],
  [
    "Needs Hydration",
    "ద్రవాల భర్తీ అవసరం"
  ],
  [
    "Summary Source:",
    "సారాంశం ఆధారం:"
  ],
  [
    "Generated Date:",
    "తయారు చేసిన తేదీ:"
  ],
  [
    "Afternoon Snack",
    "సాయంత్రం చిరుతిండి"
  ],
  [
    "Patient Profile",
    "రోగి వివరాలు"
  ],
  [
    "Lunch (1:30 PM)",
    "మధ్యాహ్న భోజనం (మధ్యాహ్నం 1:30)"
  ],
  [
    "Vegetarian Only",
    "శాకాహారం మాత్రమే"
  ],
  [
    "Saline Dressing",
    "సెలైన్ డ్రెస్సింగ్"
  ],
  [
    "Target Protein",
    "లక్ష్య ప్రోటీన్"
  ],
  [
    "Morning Nashta",
    "ఉదయం అల్పాహారం"
  ],
  [
    "Non-Vegetarian",
    "మాంసాహారం"
  ],
  [
    "Thyroid / PCOD",
    "థైరాయిడ్ / పీసీవోడీ"
  ],
  [
    "Healthcare Hub",
    "ఆరోగ్య కేంద్రం"
  ],
  [
    "Create Account",
    "ఖాతాను సృష్టించండి"
  ],
  [
    "Good Afternoon",
    "శుభ మధ్యాహ్నం"
  ],
  [
    "View Care Plan",
    "సంరక్షణ ప్రణాళికను చూడండి"
  ],
  [
    "Take Medicines",
    "మందులు వేసుకోండి"
  ],
  [
    "PROTEIN INTAKE",
    "ప్రోటీన్ పరిమాణం"
  ],
  [
    "CALCIUM LOGGED",
    "కాల్షియం రికార్డు"
  ],
  [
    "Upcoming Doses",
    "రాబోయే మోతాదులు"
  ],
  [
    "Open Assistant",
    "సహాయకుడిని తెరవండి"
  ],
  [
    "Find Medicines",
    "మందులను వెతకండి"
  ],
  [
    "Alarm updated.",
    "అలారం అప్‌డేట్ చేయబడింది."
  ],
  [
    "🔍 Tap to Zoom",
    "🔍 పెద్దదిగా చూడండి"
  ],
  [
    "Show Full Text",
    "పూర్తి టెక్స్ట్ చూడండి"
  ],
  [
    "Hide Full Text",
    "పూర్తి టెక్స్ట్ దాచండి"
  ],
  [
    "Strictly Avoid",
    "పూర్తిగా నివారించండి"
  ],
  [
    "Vascular Alert",
    "రక్తనాళ హెచ్చరిక"
  ],
  [
    "Blood Pressure",
    "రక్తపోటు (BP)"
  ],
  [
    "Allergy & Resp",
    "అలర్జీ & శ్వాసకోశం"
  ],
  [
    "Liver & Kidney",
    "కాలేయం & కిడ్నీ"
  ],
  [
    "Condition Name",
    "వ్యాధి / ఆరోగ్య స్థితి"
  ],
  [
    "Scans & X-Rays",
    "స్కాన్లు & ఎక్స్-రేలు"
  ],
  [
    "Saved to local",
    "లోకల్‌గా సేవ్ చేయబడింది"
  ],
  [
    "Renal Function",
    "కిడ్నీ పనితీరు"
  ],
  [
    "Sugar & Sweets",
    "చక్కెర & స్వీట్లు"
  ],
  [
    "Calorie Target",
    "క్యాలరీల లక్ష్యం"
  ],
  [
    "Protein Target",
    "ప్రోటీన్ లక్ష్యం"
  ],
  [
    "General Health",
    "సాధారణ ఆరోగ్యం"
  ],
  [
    "Age (Years) *",
    "వయస్సు (సంవత్సరాలు) *"
  ],
  [
    "Height (cm) *",
    "ఎత్తు (సెం.మీ) *"
  ],
  [
    "Weight (kg) *",
    "బరువు (కిలోలు) *"
  ],
  [
    "Normal Weight",
    "సాధారణ బరువు"
  ],
  [
    "Mark as Eaten",
    "తిన్నట్లు గుర్తించండి"
  ],
  [
    "Evening Snack",
    "సాయంత్రం చిరుతిండి"
  ],
  [
    "Email Address",
    "ఈమెయిల్ చిరునామా"
  ],
  [
    "Pending Doses",
    "పెండింగ్ మోతాదులు"
  ],
  [
    "Medicine Name",
    "మందు పేరు"
  ],
  [
    "Food Relation",
    "ఆహార సంబంధం"
  ],
  [
    "📥 Export CSV",
    "📥 సీఎస్‌వీ ఎగుమతి"
  ],
  [
    "+ Upload File",
    "+ పత్రాన్ని అప్‌లోడ్ చేయండి"
  ],
  [
    "All Documents",
    "అన్ని పత్రాలు"
  ],
  [
    "Prescriptions",
    "డాక్టర్ ప్రిస్క్రిప్షన్లు"
  ],
  [
    "தமிழ் (Tamil)",
    "தமிழ் (Tamil)"
  ],
  [
    "Set Reminders",
    "రిమైండర్లు సెట్ చేయండి"
  ],
  [
    "96% Adherence",
    "96% క్రమబద్ధత"
  ],
  [
    "Morning Doses",
    "ఉదయం మోతాదులు"
  ],
  [
    "Evening Doses",
    "సాయంత్రం మోతాదులు"
  ],
  [
    "Bedtime Doses",
    "రాత్రి మోతాదులు"
  ],
  [
    "Time of Day *",
    "మందు వేసుకునే సమయం *"
  ],
  [
    "Green Capsule",
    "ఆకుపచ్చ క్యాప్సూల్"
  ],
  [
    "Water Intake:",
    "నీటి పరిమాణం:"
  ],
  [
    "Meal & Timing",
    "భోజనం & సమయం"
  ],
  [
    "Daily Morning",
    "ప్రతిరోజూ ఉదయం"
  ],
  [
    "Safety Status",
    "భద్రతా స్థితి"
  ],
  [
    "Clear history",
    "చరిత్రను క్లియర్ చేయండి"
  ],
  [
    "Blood Thinner",
    "బ్లడ్ థిన్నర్"
  ],
  [
    "Mental Health",
    "మానసిక ఆరోగ్యం"
  ],
  [
    "Kidney Health",
    "కిడ్నీ ఆరోగ్యం"
  ],
  [
    "Download File",
    "ఫైల్ డౌన్‌లోడ్ చేయండి"
  ],
  [
    "Verified User",
    "ధృవీకరించబడిన వినియోగదారు"
  ],
  [
    "Contact Phone",
    "సంప్రదింపు ఫోన్ నంబర్"
  ],
  [
    "Date of Birth",
    "పుట్టిన తేదీ"
  ],
  [
    "Dietary Habit",
    "ఆహారపు అలవాటు"
  ],
  [
    "Warning Signs",
    "హెచ్చరిక సంకేతాలు"
  ],
  [
    "Emergency Hub",
    "అత్యవసర విభాగం"
  ],
  [
    "Digestive Aid",
    "జీర్ణ సహాయకం"
  ],
  [
    "Stent Defense",
    "స్టెంట్ రక్షణ"
  ],
  [
    "High Priority",
    "అత్యధిక ప్రాధాన్యత"
  ],
  [
    "Refined Carbs",
    "శుద్ధి చేసిన పిండి పదార్థాలు"
  ],
  [
    "Spicy Masalas",
    "ఘాటు మసాలాలు"
  ],
  [
    "Patient Name:",
    "రోగి పేరు:"
  ],
  [
    "Taken / Eaten",
    "తిన్నారు"
  ],
  [
    "Age / Gender:",
    "వయస్సు / లింగం:"
  ],
  [
    "Weight / BMI:",
    "బరువు / BMI:"
  ],
  [
    "Oral Solution",
    "తాగే ద్రావణం (సిరప్)"
  ],
  [
    "Diabetic Diet",
    "డయాబెటిక్ ఆహారం"
  ],
  [
    "Low-Salt DASH",
    "తక్కువ ఉప్పు DASH ఆహారం"
  ],
  [
    "Target Carbs",
    "లక్ష్య కార్బోహైడ్రేట్లు"
  ],
  [
    "Healthy Fats",
    "ఆరోగ్యకరమైన కొవ్వులు"
  ],
  [
    "Daily Total:",
    "రోజువారీ మొత్తం:"
  ],
  [
    "Night Dinner",
    "రాత్రి భోజనం"
  ],
  [
    "Heart Health",
    "గుండె ఆరోగ్యం"
  ],
  [
    "Welcome Back",
    "స్వాగతం"
  ],
  [
    "Good Morning",
    "శుభోదయం"
  ],
  [
    "Good Evening",
    "శుభ సాయంత్రం"
  ],
  [
    "Welcome back",
    "తిరిగి స్వాగతం"
  ],
  [
    "FIBER INTAKE",
    "పీచు పదార్థ పరిమాణం"
  ],
  [
    "Missed Doses",
    "తప్పిపోయిన మోతాదులు"
  ],
  [
    "Manufacturer",
    "తయారీదారు"
  ],
  [
    "Close dialog",
    "డైలాగ్ మూసివేయండి"
  ],
  [
    "Food & Water",
    "ఆహారం & నీరు"
  ],
  [
    "Cancel Alarm",
    "అలారం రద్దు చేయి"
  ],
  [
    "Instruction:",
    "సూచన:"
  ],
  [
    "Browse Files",
    "ఫైళ్ళను ఎంచుకోండి"
  ],
  [
    "Collapse All",
    "అన్నీ మూసివేయండి"
  ],
  [
    "After dinner",
    "రాత్రి భోజనం తర్వాత"
  ],
  [
    "Pain & Fever",
    "నొప్పి & జ్వరం"
  ],
  [
    "Dengue Fever",
    "డెంగ్యూ జ్వరం"
  ],
  [
    "Demo Account",
    "డెమో ఖాతా"
  ],
  [
    "Contact Name",
    "పేరు"
  ],
  [
    "My Care Plan",
    "నా సంరక్షణ ప్రణాళిక"
  ],
  [
    "City General",
    "సిటీ జనరల్"
  ],
  [
    "Lipid Health",
    "కొలెస్ట్రాల్ ఆరోగ్యం"
  ],
  [
    "Before Lunch",
    "మధ్యాహ్న భోజనానికి ముందు"
  ],
  [
    "From Report:",
    "నివేదిక ప్రకారం:"
  ],
  [
    "Tea / Coffee",
    "టీ / కాఫీ"
  ],
  [
    "Carbs Target",
    "కార్బోహైడ్రేట్ల లక్ష్యం"
  ],
  [
    "Fiber Target",
    "పీచు పదార్థ లక్ష్యం"
  ],
  [
    "Antiplatelet",
    "రక్తం గడ్డకట్టకుండా కాపాడే మందు"
  ],
  [
    "Focus Foods:",
    "ముఖ్యమైన ఆహారాలు:"
  ],
  [
    "Subcutaneous",
    "చర్మం కింద"
  ],
  [
    "Calcium Diet",
    "కాల్షియం ఆహారం"
  ],
  [
    "Age (Years)",
    "వయస్సు (సంవత్సరాలు)"
  ],
  [
    "Height (cm)",
    "ఎత్తు (సెం.మీ)"
  ],
  [
    "Weight (kg)",
    "బరువు (కిలోలు)"
  ],
  [
    "Underweight",
    "తక్కువ బరువు"
  ],
  [
    "Back to Top",
    "పైకి వెళ్ళండి"
  ],
  [
    "Mid-Morning",
    "మధ్యాహ్నానికి ముందు"
  ],
  [
    "Plan Active",
    "ప్రణాళిక అమలులో ఉంది"
  ],
  [
    "Taken Today",
    "ఈరోజు తీసుకున్నవి"
  ],
  [
    "Before Food",
    "భోజనానికి ముందు"
  ],
  [
    "Lab Reports",
    "ల్యాబ్ పరీక్ష నివేదికలు"
  ],
  [
    "Close modal",
    "మోడల్ మూసివేయండి"
  ],
  [
    "Remember me",
    "నన్ను గుర్తుంచుకోండి"
  ],
  [
    "Expand View",
    "పూర్తి చిత్రం చూడండి"
  ],
  [
    "Twice Daily",
    "రోజుకు రెండుసార్లు"
  ],
  [
    "After lunch",
    "మధ్యాహ్న భోజనం తర్వాత"
  ],
  [
    "Cholesterol",
    "కొలెస్ట్రాల్"
  ],
  [
    "PCOD / PCOS",
    "పీసీఓడీ / పీసీఓఎస్ హార్మోన్ సంరక్షణ"
  ],
  [
    "Green Light",
    "సురక్షిత ఆహారం"
  ],
  [
    "Chikungunya",
    "చికున్‌గున్యా"
  ],
  [
    "Blood Group",
    "రక్త వర్గం"
  ],
  [
    "Normal Diet",
    "సాధారణ ఆహారం"
  ],
  [
    "No driving:",
    "డ్రైవింగ్ చేయవద్దు:"
  ],
  [
    "Circulation",
    "రక్త ప్రసరణ"
  ],
  [
    "After Lunch",
    "మధ్యాహ్న భోజనం తర్వాత"
  ],
  [
    "Pain Relief",
    "నొప్పి నివారణ"
  ],
  [
    "Cooking Oil",
    "వంట నూనె"
  ],
  [
    "Discharged:",
    "డిశ్చార్జ్ తేదీ:"
  ],
  [
    "Fats Target",
    "కొవ్వు లక్ష్యం"
  ],
  [
    "Daily Total",
    "రోజువారీ మొత్తం"
  ],
  [
    "Kidney Care",
    "కిడ్నీ సంరక్షణ"
  ],
  [
    "3 Port Care",
    "3 పోర్ట్ గాయాల సంరక్షణ"
  ],
  [
    "Cryotherapy",
    "ఐస్ థెరపీ"
  ],
  [
    "Overweight",
    "అధిక బరువు"
  ],
  [
    "Replacing:",
    "మారుస్తున్నది:"
  ],
  [
    "Mark Eaten",
    "తినబడింది"
  ],
  [
    "Vegetarian",
    "శాకాహారం"
  ],
  [
    "Eggetarian",
    "ఎగ్జిటేరియన్ (శాకాహారం + గుడ్లు)"
  ],
  [
    "Print Plan",
    "ప్రణాళిక ప్రింట్"
  ],
  [
    "After Food",
    "భోజనం తర్వాత"
  ],
  [
    "Mark Taken",
    "మందు తీసుకున్నారు"
  ],
  [
    "Get Advice",
    "సలహా పొందండి"
  ],
  [
    "High Alert",
    "అధిక హెచ్చరిక"
  ],
  [
    "Precaution",
    "ముందుజాగ్రత్త"
  ],
  [
    "At Bedtime",
    "రాత్రి పడుకునే ముందు"
  ],
  [
    "Expand All",
    "అన్నీ తెరవండి"
  ],
  [
    "Once Daily",
    "రోజుకు ఒకసారి"
  ],
  [
    "Generated:",
    "రూపొందించిన తేదీ:"
  ],
  [
    "MRN / IPD:",
    "MRN / IPD నం:"
  ],
  [
    "Admission:",
    "చేరిన తేదీ:"
  ],
  [
    "Discharge:",
    "డిశ్చార్జ్ తేదీ:"
  ],
  [
    "Diagnosis:",
    "రోగ నిర్ధారణ:"
  ],
  [
    "Antibiotic",
    "యాంటీబయాటిక్"
  ],
  [
    "Antifungal",
    "యాంటీఫంగల్"
  ],
  [
    "Check Food",
    "ఆహారం తనిఖీ చేయండి"
  ],
  [
    "🚪 Log Out",
    "🚪 లాగ్ అవుట్"
  ],
  [
    "WOUND CARE",
    "గాయం సంరక్షణ"
  ],
  [
    "Per Tablet",
    "ఒక్కో టాబ్లెట్ ధర"
  ],
  [
    "White Rice",
    "తెల్ల అన్నం"
  ],
  [
    "Table Salt",
    "వంట ఉప్పు"
  ],
  [
    "Care Sheet",
    "సంరక్షణ పత్రం"
  ],
  [
    "Heart Care",
    "గుండె సంరక్షణ"
  ],
  [
    "Wrist Care",
    "మణికట్టు సంరక్షణ"
  ],
  [
    "Cardiology",
    "హృదయ విభాగం"
  ],
  [
    "Casualties",
    "అత్యవసర విభాగం"
  ],
  [
    "Pick This",
    "ఇది ఎంచుకోండి"
  ],
  [
    "Swap Dish",
    "వంటకం మార్చండి"
  ],
  [
    "Afternoon",
    "మధ్యాహ్నం"
  ],
  [
    "Full Name",
    "పూర్తి పేరు"
  ],
  [
    "Language:",
    "భాష:"
  ],
  [
    "Breakfast",
    "ఉదయం అల్పాహారం"
  ],
  [
    "Frequency",
    "తరచుదనం"
  ],
  [
    "With Food",
    "భోజనంతో పాటు"
  ],
  [
    "Take Dose",
    "మందు తీసుకోండి"
  ],
  [
    "Plan Diet",
    "ఆహార ప్రణాళిక చూడండి"
  ],
  [
    "⏰ Snoozed",
    "⏰ స్నూజ్ చేయబడింది"
  ],
  [
    "Eat Daily",
    "రోజూ తినండి"
  ],
  [
    "Duration:",
    "వ్యవధి:"
  ],
  [
    "Food Item",
    "ఆహార పదార్థం"
  ],
  [
    "Hospital:",
    "ఆసుపత్రి:"
  ],
  [
    "Red Alert",
    "ప్రమాద హెచ్చరిక"
  ],
  [
    "Item Name",
    "వంటకం పేరు"
  ],
  [
    "Insurance",
    "ఆరోగ్య బీమా"
  ],
  [
    "Diet Plan",
    "ఆహార ప్రణాళిక"
  ],
  [
    "Emergency",
    "అత్యవసర పరిస్థితి"
  ],
  [
    "Admitted:",
    "చేరిన తేదీ:"
  ],
  [
    "Meal Slot",
    "భోజన సమయం"
  ],
  [
    "Gender *",
    "లింగం *"
  ],
  [
    "Portion:",
    "పరిమాణం:"
  ],
  [
    "Diabetes",
    "మధుమేహం (షుగర్)"
  ],
  [
    "MediSync",
    "మెడిసింక్"
  ],
  [
    "Password",
    "పాస్‌వర్డ్"
  ],
  [
    "Language",
    "భాష"
  ],
  [
    "View All",
    "అన్నీ చూడండి"
  ],
  [
    "Seasonal",
    "కాలానుగుణ"
  ],
  [
    "✕ Remove",
    "✕ తొలగించు"
  ],
  [
    "Uploaded",
    "అప్‌లోడ్ అయింది"
  ],
  [
    "Purpose:",
    "ప్రయోజనం:"
  ],
  [
    "Special:",
    "ప్రత్యేకం:"
  ],
  [
    "Popular:",
    "ప్రసిద్ధమైనవి:"
  ],
  [
    "Patient:",
    "రోగి:"
  ],
  [
    "Category",
    "వర్గం"
  ],
  [
    "Red Meat",
    "రెడ్ మీట్ (మాంసం)"
  ],
  [
    "Age/Sex:",
    "వయస్సు/లింగం:"
  ],
  [
    "✓ Eaten",
    "✓ పూర్తయింది"
  ],
  [
    "High BP",
    "అధిక రక్తపోటు"
  ],
  [
    "Sign In",
    "సైన్ ఇన్ చేయండి"
  ],
  [
    "Profile",
    "ప్రొఫైల్"
  ],
  [
    "Pending",
    "పెండింగ్‌లో ఉంది"
  ],
  [
    "Savings",
    "పొదుపు"
  ],
  [
    "Privacy",
    "గోప్యత"
  ],
  [
    "Support",
    "సహాయం"
  ],
  [
    "English",
    "English"
  ],
  [
    "General",
    "సాధారణం"
  ],
  [
    "Summary",
    "సారాంశం"
  ],
  [
    "Allowed",
    "తినవచ్చు (సురక్షితం)"
  ],
  [
    "Thyroid",
    "థైరాయిడ్"
  ],
  [
    "Malaria",
    "మలేరియా"
  ],
  [
    "30 Days",
    "30 రోజులు"
  ],
  [
    "10 Days",
    "10 రోజులు"
  ],
  [
    "14 Days",
    "14 రోజులు"
  ],
  [
    "60 Days",
    "60 రోజులు"
  ],
  [
    "Doctor:",
    "వైద్యుడు:"
  ],
  [
    "Morning",
    "ఉదయం"
  ],
  [
    "Evening",
    "సాయంత్రం"
  ],
  [
    "Bedtime",
    "రాత్రి పడుకునే ముందు"
  ],
  [
    "Capsule",
    "క్యాప్సూల్"
  ],
  [
    "Surgery",
    "శస్త్రచికిత్స"
  ],
  [
    "Gender",
    "లింగం"
  ],
  [
    "Logout",
    "లాగ్ అవుట్"
  ],
  [
    "Female",
    "స్త్రీ"
  ],
  [
    "Height",
    "ఎత్తు"
  ],
  [
    "Weight",
    "బరువు"
  ],
  [
    "Dinner",
    "రాత్రి భోజనం"
  ],
  [
    "Dosage",
    "మోతాదు"
  ],
  [
    "Timing",
    "సమయం"
  ],
  [
    "Missed",
    "మిస్సయింది"
  ],
  [
    "Cancel",
    "రద్దు చేయండి"
  ],
  [
    "Delete",
    "తొలగించు"
  ],
  [
    "Remove",
    "తొలగించు"
  ],
  [
    "Search",
    "వెతకండి"
  ],
  [
    "Urgent",
    "అత్యవసరం"
  ],
  [
    "Active",
    "ప్రస్తుత ఫైల్"
  ],
  [
    "Source",
    "మూలం"
  ],
  [
    "Step 1",
    "దశ 1"
  ],
  [
    "Step 2",
    "దశ 2"
  ],
  [
    "Step 3",
    "దశ 3"
  ],
  [
    "Step 4",
    "దశ 4"
  ],
  [
    "3 Days",
    "3 రోజులు"
  ],
  [
    "Fruits",
    "పండ్లు"
  ],
  [
    "Label:",
    "పేరు:"
  ],
  [
    "Status",
    "స్థితి"
  ],
  [
    "Tablet",
    "మాత్ర"
  ],
  [
    "Obese",
    "స్థూలకాయం"
  ],
  [
    "Vegan",
    "వేగన్ (మొక్కల ఆధారిత ఆహారం)"
  ],
  [
    "Close",
    "మూసివేయండి"
  ],
  [
    "Lunch",
    "మధ్యాహ్న భోజనం"
  ],
  [
    "Eaten",
    "తినబడింది"
  ],
  [
    "Taken",
    "పూర్తయింది"
  ],
  [
    "About",
    "గురించి"
  ],
  [
    "Terms",
    "నిబంధనలు"
  ],
  [
    "Other",
    "ఇతర"
  ],
  [
    "Diet:",
    "ఆహారం:"
  ],
  [
    "Syrup",
    "సిరప్"
  ],
  [
    "Ortho",
    "ఆర్థో"
  ],
  [
    "Male",
    "పురుషుడు"
  ],
  [
    "User",
    "వినియోగదారు"
  ],
  [
    "Save",
    "సేవ్ చేయండి"
  ],
  [
    "Edit",
    "మార్చండి"
  ],
  [
    "Age",
    "వయస్సు"
  ]
];

  const DICT_TE_MAP = {
  "Disclaimer: MediSync is an informational and organizational wellness suite designed to assist patients in navigating healthcare details. It does not replace emergency clinical diagnosis, prescription alterations, or physician consultations. In life-threatening emergencies, please call your local emergency department immediately.": "గమనిక: మెడిసింక్ కేవలం సమాచార మరియు ఆరోగ్య నిర్వహణ సహాయం కోసం మాత్రమే. ఇది డాక్టర్ సలహాకు లేదా అత్యవసర వైద్య చికిత్సకు ప్రత్యామ్నాయం కాదు. అత్యవసర పరిస్థితుల్లో వెంటనే ఆసుపత్రిని లేదా 108/112 ను సంప్రదించండి.",
  "This summary assistant is designed to simplify your hospital discharge records. Translation & interpretations are for reference only. Always adhere strictly to your attending physician's printed advice.": "ఈ సారాంశ సహాయకుడు మీ ఆసుపత్రి డిశ్చార్జ్ రికార్డులను సులభంగా అర్థం చేసుకోవడానికి మాత్రమే. అనువాదం కేవలం సూచనార్థం. ఎల్లప్పుడూ మీ డాక్టర్ ఇచ్చిన ముద్రిత సలహాను మాత్రమే అనుసరించండి.",
  "Enter any prescribed brand name or generic active salt in the search box above, or click one of the popular clinical chips below to compare authentic Jan Aushadhi generic equivalents and save up to 85%:": "ధృవీకరించిన జన్ ఔషధి జెనెరిక్ మందులను పోల్చి 85% వరకు పొదుపు చేయడానికి పైన బ్రాండ్ పేరు లేదా సాల్ట్ పేరును టైప్ చేయండి:",
  "Healthy, practical, everyday home-cooked Indian meals tailored to your health conditions (Diabetes, Blood Pressure, Thyroid, Heart, etc.). Simple ingredients, easy terminology, and balanced nutrients.": "మీ ఆరోగ్య పరిస్థితులకు (మధుమేహం, రక్తపోటు, థైరాయిడ్, గుండె, మొదలైనవి) అనుకూలమైన ఆరోగ్యకరమైన, ఆచరణాత్మకమైన, రోజువారీ ఇంట్లో వండిన భారతీయ భోజనం. సాధారణ పదార్థాలు, సులభమైన పదాలు మరియు సమతుల్య పోషకాలు.",
  "Securely store, organize, preview, and manage your clinical records, hospital discharge summaries, laboratory reports, doctor prescriptions, and insurance claims in one central location.": "మీ వైద్య రికార్డులు, డిశ్చార్జ్ సారాంశాలు, ల్యాబ్ నివేదికలు, ప్రిస్క్రిప్షన్లు మరియు బీమా పత్రాలను ఒకే సురక్షిత ప్రదేశంలో భద్రపరచండి, చూడండి మరియు నిర్వహించండి.",
  "Explore scientifically verified, educational food guidelines for specific chronic health conditions. Check individual food safety or compare dual health conditions side-by-side.": "ప్రత్యేక ఆరోగ్య పరిస్థితుల కోసం ధృవీకరించిన ఆహార మార్గదర్శకాలను చూడండి లేదా రెండు వ్యాధులను కలిపి పోల్చుకోండి.",
  "Hospital care stabilizes the acute medical condition; strict adherence to this post-discharge regimen at home ensures permanent recovery and prevents hospital readmission.": "ఆసుపత్రి చికిత్స తక్షణ సమస్యను స్థిరపరుస్తుంది; ఇంట్లో ఈ డిశ్చార్జ్ నియమాలను కచ్చితంగా పాటించడం వల్ల శాశ్వతంగా కోలుకుని మళ్లీ ఆసుపత్రిలో చేరే పరిస్థితి రాదు.",
  "Managing multiple health conditions? Select two conditions to instantly see what is safe for both, what must be avoided, and clear clinician rules for conflicting foods:": "ఒకటి కంటే ఎక్కువ ఆరోగ్య సమస్యలు ఉన్నాయా? రెండింటికీ సురక్షితమైన ఆహారం మరియు నివారించాల్సిన వాటిని తెలుసుకోవడానికి రెండు పరిస్థితులను ఎంచుకోండి:",
  "Stay ahead of weather-triggered illnesses, vector-borne infections, and seasonal risks with verified prevention protocols, self-care checklists, and emergency guidance.": "వాతావరణ మార్పుల వల్ల వచ్చే వ్యాధులు, దోమల ద్వారా వచ్చే ఇన్ఫెక్షన్లు మరియు కాలానుగుణ ప్రమాదాల నుండి ముందస్తు నివారణ పద్ధతులతో సురక్షితంగా ఉండండి.",
  "MediSync operates with client-side encrypted local storage in demonstration mode. No unencrypted personal medical data is transmitted to unauthorized external servers.": "మెడిసింక్ మీ బ్రౌజర్‌లో సురక్షిత లోకల్ స్టోరేజ్‌తో పనిచేస్తుంది. అనుమతి లేని బాహ్య సర్వర్లకు ఎటువంటి వ్యక్తిగత వైద్య సమాచారం పంపబడదు.",
  "Throbbing ache, tightness, or spreading heat in your left or right calf muscles. This is a critical sign of Deep Vein Thrombosis (blood clot). Call 108 immediately.": "ఎడమ లేదా కుడి పిక్కలో కొట్టే నొప్పి, బిగుతు లేదా వేడి DVT (రక్తం గడ్డకట్టడం) కు తీవ్రమైన సంకేతం కావచ్చు. వెంటనే 108 కి కాల్ చేయండి.",
  "Search any branded medication to discover certified bioequivalent generic options with the exact same active salt, dosage, and efficacy at up to 80% lower cost.": "80% వరకు తక్కువ ధరలో సమానమైన సామర్థ్యం, మోతాదు & యాక్టివ్ సాల్ట్ ఉన్న ధృవీకరించిన జెనెరిక్ మందులను కనుగొనండి.",
  "Central crushing chest pain, heaviness like an elephant sitting on your chest lasting >5 minutes. Take Sorbitrate under tongue and CALL 108 / 112 immediately.": "ఛాతీ మధ్యభాగంలో 5 నిమిషాలకు పైగా తీవ్రమైన బరువు లేదా నొప్పి వస్తే నాలుక కింద సార్బిట్రేట్ వేసుకుని వెంటనే 108 / 112 కి కాల్ చేయండి.",
  "Never miss a dose. Track medications by exact administration times, preview verified tablet photos, and test the realistic audible alarm with pill visuals.": "మోతాదును ఎప్పుడూ మరచిపోవద్దు. ఖచ్చితమైన సమయాలను ట్రాక్ చేయండి, టాబ్లెట్ ఫోటోలను చూడండి మరియు అలారంలను తనిఖీ చేయండి.",
  "Upload a photo of your tablet strip, bottle label, or prescription. Our simulated OCR engine extracts the active drug salt and finds cost-saving generics.": "మీ టాబ్లెట్ స్ట్రిప్, సీసా లేదా ప్రిస్క్రిప్షన్ ఫోటో అప్‌లోడ్ చేయండి. మా OCR ఇంజిన్ మందులోని సాల్ట్‌ను గుర్తించి తక్కువ ధర జెనెరిక్ మందులను చూపిస్తుంది.",
  "Understand hospital discharge documents, prescribed medicines, dietary instructions, recovery guidance, and follow-up information in simple language.": "ఆసుపత్రి డిశ్చార్జ్ పత్రాలు, సూచించిన మందులు, ఆహార నియమాలు, కోలుకునే సూచనలు మరియు ఫాలో-అప్ సమాచారాన్ని సులభమైన భాషలో అర్థం చేసుకోండి.",
  "— Maximum Retail Prices (MRP) and discounted rates may fluctuate across individual pharmacy chains, Jan Aushadhi Kendras, and regional territories.": "— MRP మరియు రాయితీ ధరలు ప్రాంతం మరియు జన్ ఔషధి కేంద్రాలను బట్టి మారవచ్చు.",
  "Wound Dressing: Clean right foot ulcer with sterile normal saline daily. Apply prescribed Betadine and Mupirocin ointment. Keep dry and covered.": "గాయం డ్రెస్సింగ్: రోజూ కుడి పాదపు గాయాన్ని స్టెరైల్ నార్మల్ సెలైన్‌తో శుభ్రం చేసి బెటాడిన్, ముపిరోసిన్ ఆయింట్‌మెంట్ రాసి పొడిగా కప్పి ఉంచండి.",
  "— Never alter ongoing prescription dosages, formulation types (e.g. sustained release), or salt compounds without certified clinical oversight.": "— వైద్యుల పర్యవేక్షణ లేకుండా మోతాదును లేదా మందుల రకాన్ని ఎప్పుడూ మార్చవద్దు.",
  "Heart-Healthy Fats & Soluble Fiber: Consume oats, walnuts, garlic, and steamed fish/egg whites; completely eliminate butter and fried snacks.": "గుండెకు మేలు చేసే కొవ్వులు & పీచు: ఓట్స్, వాల్‌నట్స్, వెల్లుల్లి, ఉడికించిన చేప/గుడ్డు తెల్లసొన తీసుకోండి; వెన్న & వేపుళ్ళు పూర్తిగా మానేయండి.",
  "Bone & Tissue Regeneration Diet: High elemental calcium (milk, curd, paneer, ragi) and vitamin D3 to accelerate prosthetic osseointegration.": "ఎముకల పునర్నిర్మాణ ఆహారం: కృత్రిమ కీలు బలంగా కలవడానికి పాలు, పెరుగు, పనీర్, రాగులు మరియు విటమిన్ D3 తీసుకోండి.",
  "Upload your hospital discharge summary (PDF or image). Our clinical engine will extract key medications, diet, and wound care instructions.": "మీ ఆసుపత్రి డిశ్చార్జ్ పత్రాలను (PDF లేదా ఫోటో) అప్‌లోడ్ చేయండి. మందులు, ఆహారం మరియు గాయం సంరక్షణ వివరాలు స్వయంచాలకంగా చూపబడతాయి.",
  "Persistent high body temperature or teeth-chattering chills suggests infection of the prosthetic joint requiring immediate IV antibiotics.": "అధిక జ్వరం లేదా తీవ్రమైన వణుకు కృత్రిమ కీలు ఇన్ఫెక్షన్‌ను సూచిస్తుంది; తక్షణ ఐవీ యాంటీబయాటిక్స్ అవసరం.",
  "Do not wash or apply new ointments at home on the morning of this visit; clinic staff will remove old dressing under sterile conditions.": "పరీక్షకు వచ్చే రోజు ఉదయం ఇంట్లో గాయాన్ని కడగడం లేదా ఆయింట్‌మెంట్ రాయడం చేయవద్దు; క్లినిక్ సిబ్బంది పాత డ్రెస్సింగ్‌ను సురక్షితంగా తొలగిస్తారు.",
  "Anti-Inflammatory Healing: Turmeric milk, ginger, green leafy vegetables, steamed fish, and ample proteins to rebuild quadriceps muscle.": "వాపు తగ్గించే పోషకాహారం: కండరాల బలానికి పసుపు పాలు, అల్లం, ఆకుకూరలు, ఉడికించిన చేప మరియు తగినంత ప్రోటీన్ తీసుకోండి.",
  "Physical Activity Restriction: Avoid strenuous physical lifting (>5 kg), vigorous exercise, or prolonged dependent standing for 14 days.": "శారీరక పరిమితులు: 14 రోజులు 5 కిలోలకు మించిన బరువులు ఎత్తడం, కఠిన వ్యాయామం లేదా ఎక్కువసేపు నిలబడటం మానుకోండి.",
  "Protein for Ulcer Healing: Daily intake of dal, boiled egg whites, or low-fat paneer to provide building blocks for tissue granulation.": "గాయం మానడానికి ప్రోటీన్: కణజాలం త్వరగా మానడానికి రోజూ పప్పు, ఉడికించిన గుడ్డు తెల్లసొన లేదా తక్కువ కొవ్వు పనీర్ తీసుకోండి.",
  "Primary Angioplasty (PTCA): Emergency coronary angiogram executed via right radial artery showing 95% thrombotic occlusion of mid-LAD.": "ప్రాథమిక యాంజియోప్లాస్టీ (PTCA): కుడి మణికట్టు ధమని ద్వారా చేసిన యాంజియోగ్రామ్‌లో 95% రక్తనాళ అవరోధం గుర్తించబడింది.",
  "Bone Integration & Calcium: Drink low-fat milk/curd, eat ragi (finger millet), and take prescribed calcium for titanium implant union.": "ఎముకల బలానికి కాల్షియం: తక్కువ కొవ్వు పాలు/పెరుగు, రాగులు మరియు వైద్యులు సూచించిన కాల్షియం మాత్రలు తీసుకోండి.",
  "Dry Dressing Rule: Strictly keep waterproof dressing completely dry. No immersion in bath or direct water jets until staples removed.": "పొడి డ్రెస్సింగ్ నియమం: స్టేపుల్స్ తొలగించే వరకు వాటర్‌ప్రూఫ్ డ్రెస్సింగ్‌ను పూర్తిగా పొడిగా ఉంచండి; నీటిలో తడపకండి.",
  "Adequate Daytime Hydration: Drink 2 to 2.5 liters of clean filtered water throughout daytime; avoid sugary sodas and packaged syrups.": "పగటిపూట తగినంత నీరు: పగటిపూట 2 నుండి 2.5 లీటర్ల శుభ్రమైన నీరు తాగండి; తీపి సోడాలు, ప్యాకెట్ జ్యూస్‌లు మానేయండి.",
  "High body temperature, persistent shivering, or chills indicates systemic spread of infection requiring prompt medical reassessment.": "అధిక జ్వరం, వణుకు లేదా చలి ఇన్ఫెక్షన్ శరీరంలో వ్యాపిస్తున్నట్లు సూచిస్తుంది; తక్షణ వైద్య పరీక్ష అవసరం.",
  "Spreading warmth, throbbing pain, foul-smelling yellow/green drainage, or swelling extending up the ankle from the right foot ulcer.": "కుడి పాదపు గాయం వద్ద వేడి, తీవ్రమైన నొప్పి, దుర్వాసనతో పసుపు/ఆకుపచ్చ చీము కారడం లేదా చీలమండ వరకు వాపు వ్యాపించడం.",
  "Choose a service to manage your healthcare needs, understand medical information, plan your diet, and organise your health records.": "మీ ఆరోగ్య అవసరాలను నిర్వహించుకోవడానికి, వైద్య సమాచారాన్ని అర్థం చేసుకోవడానికి, ఆహార ప్రణాళిక రూపొందించడానికి మరియు ఆరోగ్య రికార్డులను భద్రపరుచుకోవడానికి ఒక సేవను ఎంచుకోండి.",
  "Hydration & Cooking: Drink 2 to 3 liters of filtered water daily; eliminate fried and deep-oily foods; restrict sodium/salt intake.": "నీరు & వంట నియమాలు: రోజుకు 2-3 లీటర్ల శుభ్రమైన నీరు తాగండి; నూనెలో వేయించిన పదార్థాలు మానేసి ఉప్పును తగ్గించండి.",
  "Physical Activity: Light walking encouraged. Strictly no lifting objects heavier than 4 kg (e.g. buckets, heavy bags) for 3 weeks.": "శారీరక శ్రమ: తేలికపాటి నడక మంచిది. 3 వారాల పాటు 4 కిలోల కంటే ఎక్కువ బరువు (బకెట్లు, సంచులు) ఎత్తకండి.",
  "Zero Saturated & Trans Fats: Completely eliminate red meat, deep-fried snacks, butter, whole milk, and commercial bakery products.": "కొవ్వు రహిత ఆహారం: రెడ్ మీట్, నూనెలో వేయించిన చిరుతిళ్ళు, వెన్న, ఫుల్ క్రీమ్ పాలు మరియు బేకరీ ఉత్పత్తులను పూర్తిగా మానేయండి.",
  "Strict Glycemic Control: Zero refined sugars, sweets, or sweetened beverages. Keep post-meal blood sugar strictly under 180 mg/dL.": "కఠిన చక్కెర నియంత్రణ: చక్కెర, స్వీట్లు మరియు తీపి పానీయాలు మానేయండి. భోజనం తర్వాత చక్కెర 180 mg/dL లోపు ఉంచండి.",
  "Soft Easily Digestible Foods: Warm clear soups, steamed idli, vegetable khichdi, and soft moong dal during the first 5 to 7 days.": "తేలికపాటి మెత్తని ఆహారం: మొదటి 5-7 రోజులు వేడి సూప్‌లు, ఆవిరి ఇడ్లీ, కూరగాయల కిచిడీ మరియు మెత్తని పెసరపప్పు తీసుకోండి.",
  "Explore educational food guidance for supported health conditions and check available recommendations for individual food items.": "వివిధ ఆరోగ్య పరిస్థితులకు సరిపోయే ఆహార మార్గదర్శకాలను చూడండి మరియు ప్రతి ఆహార పదార్థం సురక్షితమో కాదో తెలుసుకోండి.",
  "Post-operative soft diet: Consume light, non-greasy foods such as warm vegetable khichdi, clear soups, idli, and steamed apples.": "శస్త్రచికిత్స తర్వాత మెత్తని ఆహారం: నూనె లేని తేలికపాటి కూరగాయల కిచిడీ, సూప్‌లు, ఇడ్లీ మరియు ఉడికించిన యాపిల్ తీసుకోండి.",
  "Stent Implantation: Successful deployment of Resolute Onyx 3.0 x 28mm drug-eluting stent (DES) with TIMI-3 distal flow achieved.": "స్టెంట్ అమరిక: 3.0 x 28mm డ్రగ్-ఎల్యూటింగ్ స్టెంట్ విజయవంతంగా అమర్చి TIMI-3 రక్త ప్రసరణ పునరుద్ధరించబడింది.",
  "Surgical Incision Staples: Keep the operative staple line strictly dry and clean. Protect with plastic wrap during sponge baths.": "శస్త్రచికిత్స స్టేపుల్స్: కుట్ల భాగాన్ని పూర్తిగా పొడిగా, శుభ్రంగా ఉంచండి. స్పాంజ్ బాత్ సమయంలో ప్లాస్టిక్ కవర్‌తో రక్షించండి.",
  "Limb Straining Restriction: Avoid pushing or lifting heavy objects with the access arm or bending sharply at the hip for 5 days.": "అవయవ జాగ్రత్తలు: 5 రోజుల పాటు ఆ చేతితో బరువులు నెట్టడం/ఎత్తడం లేదా తుంటిని తీవ్రంగా వంచడం చేయవద్దు.",
  "Gut Microbiome Recovery: Fresh curd and buttermilk daily to restore beneficial intestinal flora altered by surgical antibiotics.": "పేగు ఆరోగ్యం: యాంటీబయాటిక్స్ తర్వాత జీర్ణశక్తి పునరుద్ధరణకు రోజూ తాజా పెరుగు మరియు మజ్జిగ తీసుకోండి.",
  "Cold Therapy: Apply cryo-cuff or ice pack (wrapped in towel) over left knee for 20 minutes every 3-4 hours to control swelling.": "ఐస్ థెరపీ: వాపు తగ్గడానికి ప్రతి 3-4 గంటలకు 20 నిమిషాలు టవల్‌లో చుట్టిన ఐస్ ప్యాక్‌ను మోకాలిపై ఉంచండి.",
  "High-Fiber Complex Carbohydrates: Whole wheat phulka, broken wheat daliya, and green leafy vegetables (spinach, methi, gourds).": "పీచు గల పిండి పదార్థాలు: గోధుమ ఫుల్కా, గోధుమ రవ్వ (దలియా), పాలకూర, మెంతికూర మరియు సొరకాయ/బీరకాయ తీసుకోండి.",
  "Kidney Care: Fluid is medically moderated to 5 glasses (1,250 ml) to prevent fluid overload. Follow your doctor's prescription.": "కిడ్నీ సంరక్షణ: ద్రవ భారం తగ్గించడానికి నీరు 5 గ్లాసులకు (1,250 మి.లీ) పరిమితం చేయబడింది. మీ వైద్యుల సలహా పాటించండి.",
  "Upload, organise, search, preview, and manage medical reports, prescriptions, discharge summaries, and other health documents.": "వైద్య నివేదికలు, ప్రిస్క్రిప్షన్లు, డిశ్చార్జ్ సారాంశాలు మరియు ఇతర ఆరోగ్య పత్రాలను అప్‌లోడ్ చేయండి, వెతకండి, చూడండి మరియు భద్రపరచండి.",
  "Dangerously high blood glucose (>300) risks ketoacidosis. Extremely low sugar (<70) causes shakiness, confusion, and fainting.": "రక్తంలో చక్కెర చాలా ఎక్కువైతే (>300) కీటోఅసిడోసిస్ ప్రమాదం; చాలా తగ్గితే (<70) వణుకు, గందరగోళం మరియు స్పృహ తప్పవచ్చు.",
  "Strictly avoid: Carbonated sodas, gas-producing foods (beans, raw cabbage, cauliflower), spicy curries, and deep-fried snacks.": "ఖచ్చితంగా మానేయాల్సినవి: సోడాలు, గ్యాస్ కలిగించే చిక్కుళ్ళు, పచ్చి క్యాబేజీ, కాలిఫ్లవర్, మసాలా కూరలు మరియు వేపుళ్ళు.",
  "Constipation Prevention: High fiber (prunes, oats, papaya, dal) and plenty of water to offset immobility and pain medications.": "మలబద్ధక నివారణ: కదలిక తగ్గడం మరియు మందుల వల్ల మలబద్ధకం రాకుండా ఓట్స్, బొప్పాయి, పప్పులు మరియు తగినంత నీరు తీసుకోండి.",
  "Mobility & Dressing: Inspect dressing daily for strike-through leakage. Keep operative limb elevated on pillows while resting.": "కదలిక & డ్రెస్సింగ్: రోజూ డ్రెస్సింగ్‌పై తడి లేదా రక్తం ఉందో లేదో చూడండి. విశ్రాంతి సమయంలో కాలిని దిండ్లపై ఎత్తుగా ఉంచండి.",
  "© 2026 MediSync Healthcare System • Generic Medicine & Bioequivalence Finder • Powered by CDSCO & Jan Aushadhi Public Catalog": "© 2026 మెడిసింక్ హెల్త్‌కేర్ సిస్టమ్ • జెనెరిక్ మందుల శోధన • CDSCO & జన్ ఔషధి డేటా ఆధారితం",
  "Tightness, crushing pressure in the chest, pain radiating to the left arm or jaw, or unexplained sudden difficulty breathing.": "ఛాతీ బిగుతుగా పట్టేయడం, ఎడమ చేయి లేదా దవడకు నొప్పి పాకడం లేదా అకస్మాత్తుగా ఊపిరి ఆడకపోవడం.",
  "Yellow, cloudy, foul-smelling, or continuous bloody fluid leaking from the knee incision soaking through the silver dressing.": "మోకాలి గాయం నుండి పసుపు, దుర్వాసన గల ద్రవం లేదా రక్తం సిల్వర్ డ్రెస్సింగ్‌ను తడుపుతూ కారడం.",
  "Collagen & Muscle Repair: Consume boiled egg whites, lean fish, and moong dal to accelerate quadriceps muscle reconditioning.": "కండరాల పునర్నిర్మాణం: కాలి కండరాలు బలపడటానికి ఉడికించిన గుడ్డు తెల్లసొన, చేప మరియు పెసరపప్పు తీసుకోండి.",
  "Strict Low-Sodium DASH Diet: Restrict table salt to <2g per day (<1/2 teaspoon). Prohibit pickles, papads, and canned foods.": "తక్కువ ఉప్పు DASH ఆహారం: రోజుకు ఉప్పు 2 గ్రా లోపు (అర చెంచా కన్నా తక్కువ) తీసుకోండి. పచ్చళ్ళు, అప్పడాలు, క్యాన్డ్ ఫుడ్స్ నివారించండి.",
  "Balanced Convalescent Nutrition: Eat small, frequent, nutrient-dense meals rich in protein and fiber to accelerate recovery.": "సమతుల్య పోషకాహారం: త్వరగా కోలుకోవడానికి ప్రోటీన్ & పీచు ఎక్కువగా ఉన్న చిన్న భోజనాలను తరచుగా తీసుకోండి.",
  "Enter your details to generate a clinically customized daily Indian meal routine with balanced macros and kitchen remedies.": "సమతుల్య పోషకాలు మరియు వంటింటి చిట్కాలతో కూడిన రోజువారీ భారతీయ భోజన ప్రణాళిక కోసం మీ వివరాలను నమోదు చేయండి.",
  "Portal Incisions: 3 small port sites (umbilicus, left lower abdomen, suprapubic). Keep waterproof dressings completely dry.": "శస్త్రచికిత్స కుట్లు: పొట్టపై 3 చిన్న పోర్ట్ గాయాల వాటర్‌ప్రూఫ్ డ్రెస్సింగ్‌ను పూర్తిగా పొడిగా ఉంచండి.",
  "Radial Inspection: Check right wrist daily for expanding swelling, purple bruising, or numbness in the thumb/index fingers.": "మణికట్టు పరిశీలన: కుడి మణికట్టు వద్ద వాపు, నీలిరంగు చారలు లేదా బొటనవేలు/చూపుడు వేలు మొద్దుబారడం రోజూ గమనించండి.",
  "Surgical Incision: 20 cm anterior midline left knee incision closed with 22 surgical clips/staples. Silver dressing intact.": "శస్త్రచికిత్స గాయం: ఎడమ మోకాలిపై 22 సర్జికల్ స్టేపుల్స్ వేసి సిల్వర్ డ్రెస్సింగ్‌తో కప్పబడి ఉంది.",
  "Swelling Management: Apply ice packs for 15-20 minutes thrice daily above operative knee/joint to minimize dependent edema.": "వాపు నియంత్రణ: వాపు తగ్గడానికి రోజుకు 3 సార్లు 15-20 నిమిషాలు మోకాలు/కీలుపై ఐస్ ప్యాక్ ఉంచండి.",
  "Low-Sodium Swelling Control: Keep table salt strictly low to prevent fluid accumulation and swelling in the operative limb.": "వాపు తగ్గించే తక్కువ ఉప్పు ఆహారం: కాలిలో నీరు చేరకుండా మరియు వాపు తగ్గడానికి ఉప్పును చాలా తక్కువగా వాడండి.",
  "Use mosquito netting and insect repellents during twilight hours. Arrange rapid diagnostic testing if cyclic chills occur.": "సాయంత్రం వేళల్లో దోమతెరలు మరియు నివారణ మందులు వాడండి. చలి జ్వరం వస్తే వెంటనే పరీక్ష చేయించుకోండి.",
  "Surgical Arthroplasty: Left Total Knee Replacement with cemented cruciate-retaining prosthetic implant executed on Oct 05.": "మోకాలి మార్పిడి శస్త్రచికిత్స: అక్టోబర్ 5న ఎడమ మోకాలికి ప్రొస్థెటిక్ ఇంప్లాంట్ అమర్చబడింది.",
  "Difficulty breathing, rapid heart rate, or sharp chest pain that worsens on deep breathing (Pulmonary Embolism emergency).": "ఊపిరి తీసుకోవడం కష్టం కావడం, గుండె వేగంగా కొట్టుకోవడం లేదా లోతుగా ఊపిరి పీల్చినప్పుడు పదునైన ఛాతీ నొప్పి.",
  "Create a daily meal plan based on dietary preferences, food allergies, lifestyle, and relevant user-provided information.": "మీ ఆహారపు అలవాట్లు, అలర్జీలు, జీవనశైలి మరియు ఆరోగ్య వివరాల ఆధారంగా రోజువారీ భోజన ప్రణాళికను రూపొందించండి.",
  "Waking up gasping for air, inability to lie flat without coughing, or severe shortness of breath during minimal movement.": "ఊపిరి కోసం నిద్రలో మేల్కొనడం, పడుకుంటే దగ్గు రావడం లేదా కొద్దిపాటి కదలికకే తీవ్ర శ్వాస ఇబ్బంది.",
  "Puncture Site Vigilance: Check access site twice daily for hematoma, hard lump, active bleeding, or sudden discoloration.": "గాయం పర్యవేక్షణ: రోజుకు రెండుసార్లు రక్తపు గడ్డ, వాపు, రక్తస్రావం లేదా రంగు మార్పు ఉందేమో పరీక్షించండి.",
  "Ulcer Dressing Protocol: Clean foot ulcer with sterile normal saline only. Apply prescribed antimicrobial dressing daily.": "గాయం డ్రెస్సింగ్: పాదపు గాయాన్ని స్టెరైల్ నార్మల్ సెలైన్‌తో మాత్రమే శుభ్రం చేసి, రోజూ వైద్యులు సూచించిన ఆయింట్‌మెంట్ రాసి కట్టండి.",
  "Gas & Bloating Prevention: Strictly avoid carbonated sodas, raw cabbage, cauliflower, rajma, and deep-fried spicy snacks.": "గ్యాస్ & ఉబ్బరం నివారణ: సోడాలు, పచ్చి క్యాబేజీ, కాలిఫ్లవర్, రాజ్మా మరియు మసాలా వేపుళ్ళు ఖచ్చితంగా మానేయండి.",
  "DVT Prophylaxis & Walking: Intermittent pneumatic calf pumps in ward; assisted ambulation with walker achieved on Day 3.": "DVT నివారణ & నడక: పిక్క పంపులు వాడుతూ 3వ రోజున వాకర్ సాయంతో నడక ప్రారంభించబడింది.",
  "Sheath Access Puncture Site: Keep groin (femoral) or wrist (radial) puncture site dry, clean, and bandaged for 48 hours.": "పంక్చర్ గాయం: గజ్జ లేదా మణికట్టు వద్ద ఉన్న గాయాన్ని 48 గంటల పాటు పొడిగా, శుభ్రంగా బ్యాండేజ్‌లో ఉంచండి.",
  "Hand Hygiene: Wash hands thoroughly with antiseptic soap for 20 seconds before touching dressings or applying ointments.": "చేతుల శుభ్రత: డ్రెస్సింగ్ తాకడానికి లేదా ఆయింట్‌మెంట్ రాయడానికి ముందు 20 సెకన్లు సబ్బుతో చేతులు శుభ్రంగా కడుక్కోండి.",
  "Avoid Pro-Inflammatory Foods: Avoid excessive table salt, deep-fried greasy snacks, and heavily processed refined maida.": "మంట కలిగించే ఆహారాలకు దూరంగా ఉండండి: అధిక ఉప్పు, నూనె వేపుళ్ళు మరియు శుద్ధి చేసిన మైదా పదార్థాలను మానేయండి.",
  "Surgical Hydration Rule: Aim for 2 to 2.5 Liters of water daily to flush surgical metabolites and support wound healing.": "శస్త్రచికిత్స నీటి నియమం: గాయాలు త్వరగా మానడానికి రోజుకు 2 నుండి 2.5 లీటర్ల నీరు తాగండి.",
  "Based on your profile, here is your customized 5-meal schedule for today. Click 'Swap Dish' if you want an alternative:": "మీ ప్రొఫైల్ ఆధారంగా నేటి 5-భోజనాల షెడ్యూల్ ఇక్కడ ఉంది. వేరే వంటకం కోసం 'వంటకం మార్చండి' నొక్కండి:",
  "Drink boiled or certified filtered water. Avoid raw street snacks and unpeeled fruits to prevent acute gastroenteritis.": "కాచి చల్లార్చిన లేదా శుభ్రమైన ఫిల్టర్ నీటిని మాత్రమే తాగండి. బయటి ఆహారానికి దూరంగా ఉండండి.",
  "Anti-inflammatory, omega-3 and calcium-rich nutrition to ease joint swelling, morning stiffness, and painful flare-ups.": "కీళ్ళ వాపు, నొప్పి మరియు బిగుసుదనాన్ని తగ్గించే ఒమేగా-3 & కాల్షియం ఆహారం.",
  "Sudden blurry vision, double vision, loss of peripheral sight, intense unusual headache, dizziness, or loss of balance.": "అకస్మాత్తుగా మసకబారిన చూపు, రెండు చిత్రాలుగా కనిపించడం, తీవ్రమైన తలనొప్పి, తలతిరగడం లేదా సమతుల్యత కోల్పోవడం.",
  "Increasing localized heat, spreading perimeter erythema, separation of wound edges, or yellow/green purulent discharge.": "గాయం వద్ద వేడి పెరగడం, చుట్టూ ఎరుపు వ్యాపించడం, కుట్లు విడిపోవడం లేదా పసుపు/ఆకుపచ్చ చీము కారడం.",
  "Sudden loss of feeling in your left foot, cold bluish toes, or inability to lift your left foot up at the ankle joint.": "ఎడమ పాదంలో స్పర్శ కోల్పోవడం, చల్లటి నీలం వేళ్ళు లేదా పాదాన్ని పైకి ఎత్తలేకపోవడం.",
  "Laparoscopic Port Care: Keep 3 to 4 port dressings completely sterile and dry. Do not peel waterproof adhesive strips.": "లాపరోస్కోపిక్ పోర్ట్ సంరక్షణ: 3-4 పోర్ట్ డ్రెస్సింగ్‌లను పూర్తిగా శుభ్రంగా, పొడిగా ఉంచండి. వాటర్‌ప్రూఫ్ టేప్‌లను తీయకండి.",
  "using healthy Indian snacks like roasted makhana, boiled chana, or curd to keep you comfortable without sugar spikes.": "షుగర్ పెరగకుండా మిమ్మల్ని సౌకర్యవంతంగా ఉంచడానికి వేయించిన మఖానా, ఉడకబెట్టిన శనగలు లేదా పెరుగు వంటి ఆరోగ్యకరమైన చిరుతిళ్లు జోడించబడతాయి.",
  "Explore generic medicine alternatives, compare verified medicine information, and review available price differences.": "జెనెరిక్ మందుల ప్రత్యామ్నాయాలను కనుగొనండి, ధృవీకరించిన మందుల సమాచారాన్ని సరిపోల్చండి మరియు ధరల తేడాలను చూడండి.",
  "Frequent handwashing and wearing masks in congested clinics lowers transmission. Stay well-hydrated with warm broths.": "తరచుగా చేతులు కడుక్కోవడం మరియు రద్దీగా ఉండే ప్రదేశాల్లో మాస్క్ ధరించడం ద్వారా వ్యాప్తిని తగ్గించవచ్చు.",
  "Right foot or toes turning purple, bluish, black, or suddenly cold and pale, indicating arterial blood flow blockage.": "కుడి పాదం లేదా వేళ్లు ఊదా, నీలం, నలుపు రంగులోకి మారడం లేదా చల్లగా అవ్వడం రక్త ప్రసరణ ఆటంకాలకు సంకేతం.",
  "Bathing: Sponge bath only for first 5 days. Do not submerge in tub or direct shower jet until surgical clips checked.": "స్నానం: మొదటి 5 రోజులు స్పాంజ్ బాత్ మాత్రమే చేయండి. క్లిప్‌లు తొలగించే వరకు షవర్ లేదా టబ్‌లో తడపకండి.",
  "Hydration Rule: Aim for 2 to 2.5 Liters of water daily. Keep a dedicated water bottle and sip steadily between meals.": "నీటి నియమం: రోజుకు 2 నుండి 2.5 లీటర్ల నీరు తాగండి. ప్రత్యేక బాటిల్ ఉంచుకుని భోజనాల మధ్యలో కొద్దికొద్దిగా తాగండి.",
  "Continuous Passive Motion (CPM): Initiated on Day 2; achieved 90-degree left knee active flexion prior to discharge.": "CPM ఫిజియోథెరపీ: 2వ రోజున ప్రారంభించి డిశ్చార్జ్ నాటికి మోకాలు 90 డిగ్రీలు వంగడం సాధించబడింది.",
  "Incision Inspection: Inspect port sites daily for spreading perimeter redness, localized heat, or purulent drainage.": "గాయం పరిశీలన: రోజూ పోర్ట్ గాయాల చుట్టూ ఎరుపు, వేడి లేదా చీము ఉందేమో గమనించండి.",
  "High fiber & hydration: Drink 2.5 to 3 liters of fluids daily to avoid constipation and pressure on port incisions.": "పీచు పదార్థం & నీరు: మలబద్ధకం మరియు కుట్లపై ఒత్తిడి తగ్గించడానికి రోజుకు 2.5-3 లీటర్ల ద్రవాలు తాగండి.",
  "Test active knee flexion (>100°), evaluate quadriceps strength, and transition from walker to single walking stick.": "మోకాలు వంగడం (>100°), కండరాల బలం పరీక్షించి వాకర్ నుండి చేతికర్రకు మార్చడం.",
  "Daily Foot Inspection: Check entire foot, web spaces between toes, and opposite foot daily using a handheld mirror.": "రోజువారీ పాదాల పరీక్ష: అద్దం సహాయంతో రోజూ పాదాలను, కాలి వేళ్ళ మధ్య భాగాలను గమనించండి.",
  "Verify or update the extracted fields below. Edits synchronize immediately with all 7 post-discharge care modules.": "క్రింది వివరాలను సరిచూసి అవసరమైతే మార్చండి. మార్పులు అన్ని 7 సంరక్షణ విభాగాలలో వెంటనే అప్‌డేట్ అవుతాయి.",
  "— The comparative pricing and bioequivalence data provided here are curated for reference and healthcare literacy.": "— ఇక్కడ చూపిన ధరలు మరియు సమాచారం కేవలం సూచన కోసం మాత్రమే.",
  "Repeated vomiting or inability to keep water down can point to postoperative paralytic ileus or bowel obstruction.": "తరచుగా వాంతులు కావడం శస్త్రచికిత్స తర్వాత పేగుల కదలిక మందగించడాన్ని సూచించవచ్చు.",
  "Vitals normalized, oral feeding and mobility established, and personalized outpatient recovery regimen formulated.": "బీపీ, పల్స్ సాధారణ స్థితికి చేరుకుని ఆహారం, కదలికలు మెరుగైనందున ఇంటి సంరక్షణ ప్రణాళికతో డిశ్చార్జ్ చేయబడింది.",
  "Eliminate stagnant water around plant pots and coolers. Monitor for acute fever, joint ache, or platelet changes.": "పూల కుండీలు మరియు కూలర్ల చుట్టూ నిలిచి ఉన్న నీటిని తొలగించండి. తీవ్ర జ్వరం, కీళ్ల నొప్పులు లేదా ప్లేట్‌లెట్ల తగ్గుదలపై గమనించండి.",
  "Strict Low-Sodium DASH Diet: Total salt consumption strictly limited under 2 grams/day (less than half teaspoon).": "కఠినమైన తక్కువ ఉప్పు DASH ఆహారం: రోజువారీ ఉప్పు 2 గ్రాముల లోపు (అర చెంచా కంటే తక్కువ) పరిమితం చేయండి.",
  "Intensive Care Monitoring: 48-hour continuous cardiac telemetry in CCU; post-PCI Echocardiogram confirmed EF 48%.": "ఐసీయూ పర్యవేక్షణ: CCU లో 48 గంటల నిరంతర గుండె పర్యవేక్షణ; ఎకో పరీక్షలో EF 48% నిర్ధారించబడింది.",
  "Because you take dual blood thinners, watch for black tarry stools, coughing blood, or uncontrollable nosebleeds.": "రక్తం పలచబరిచే రెండు మందులు వాడుతున్నందున నల్లటి మలం, దగ్గులో రక్తం లేదా ఆగని ముక్కు రక్తస్రావం గమనించండి.",
  "Strict Off-Loading: Never walk barefoot. Use diabetic off-loading footwear or padded heel protector at all times.": "పాదాల రక్షణ: ఎప్పుడూ చెప్పులు లేకుండా నడవకండి. ఎల్లప్పుడూ డయాబెటిక్ రక్షణ చెప్పులు ధరించండి.",
  "Hydration Balance: Drink 1.8 to 2.2 liters of water evenly throughout the day; avoid excessive fluid overloading.": "ద్రవ సమతుల్యత: రోజంతా సమానంగా 1.8 నుండి 2.2 లీటర్ల నీరు తాగండి; ఒకేసారి అధిక నీరు తాగకండి.",
  "Second specialist milestone checkup, suture / staple removal if applicable, progressive return to light routines.": "రెండవ నిపుణుల పరీక్ష, అవసరమైతే కుట్లు/స్టేపుల్స్ తొలగింపు మరియు నెమ్మదిగా రోజువారీ పనులు ప్రారంభించడం.",
  "Surgical Intervention: Sharp bedside wound debridement of right foot ulcer to remove non-viable necrotic slough.": "శస్త్రచికిత్స సంరక్షణ: కుడి పాదపు గాయం నుండి నిర్జీవ కణజాలాన్ని తొలగించి శుభ్రం చేయడం జరిగింది.",
  "Expanding pulsatile swelling, sudden bleeding, or severe purple discoloration at your right wrist puncture site.": "కుడి మణికట్టు గాయం వద్ద పెరుగుతున్న వాపు, రక్తస్రావం లేదా తీవ్రమైన ఊదా రంగు మార్పు.",
  "Closed-Suction Drainage: Hemovac wound drain monitored and safely removed on Post-Op Day 2 (total output 180ml).": "డ్రెయిన్ తొలగింపు: హీమోవాక్ డ్రెయిన్ 2వ రోజున సురక్షితంగా తొలగించబడింది (మొత్తం స్రావం 180 మి.లీ).",
  "Inability to straighten or bend your knee accompanied by acute agonizing pain or sensation of joint dislocation.": "మోకాలిని నిటారుగా లేదా వంచలేకపోవడం మరియు తీవ్రమైన నొప్పితో కీలు జారినట్లు అనిపించడం.",
  "Orthopedic Hydration Rule: Drink 2 to 2.5 Liters of water daily to maintain circulatory flow in recovering limb.": "ఆర్థోపెడిక్ నీటి నియమం: కోలుకుంటున్న కాలిలో రక్త ప్రసరణ కోసం రోజుకు 2 నుండి 2.5 లీటర్ల నీరు తాగండి.",
  "Hygiene & Sponge Baths: Take gentle sponge baths; do not submerge incisions in bathtubs or buckets for 10 days.": "స్నాన నియమాలు: 10 రోజులు స్పాంజ్ బాత్ చేయండి; గాయాలను టబ్ లేదా బకెట్ నీటిలో తడపకండి.",
  "Hygiene & Dressing Care: Inspect recovery site daily in good light. Keep area strictly clean, sterile, and dry.": "పరిశుభ్రత & డ్రెస్సింగ్ సంరక్షణ: రోజూ మంచి వెలుతురులో గాయాన్ని గమనిస్తూ శుభ్రంగా, పొడిగా ఉంచండి.",
  "Upload discharge papers or doctor prescriptions to extract dosing tables, dietary restrictions, and red flags.": "మందుల పట్టికలు, ఆహార నియమాలు మరియు హెచ్చరికలను పొందడానికి డిశ్చార్జ్ పత్రాలను అప్‌లోడ్ చేయండి.",
  "Peritoneal Lavage: Thorough pelvic and right iliac fossa irrigation with warm sterile saline to clear exudate.": "పొట్ట శుభ్రత: స్టెరైల్ సెలైన్‌తో కడుపు లోపలి భాగాన్ని శుభ్రం చేసి ద్రవాలను తొలగించడం జరిగింది.",
  "High temperature indicates potential internal pelvic collection or port infection requiring urgent ultrasound.": "అధిక జ్వరం లోపలి ఇన్ఫెక్షన్ లేదా కుట్ల వద్ద చీమును సూచించవచ్చు; తక్షణ అల్ట్రాసౌండ్ పరీక్ష అవసరం.",
  "Persistent fever, shaking chills, or profuse sweating indicating possible surgical site or systemic infection.": "నిరంతర జ్వరం, వణుకు లేదా అధిక చెమటలు శస్త్రచికిత్స గాయం లేదా శరీర ఇన్ఫెక్షన్‌ను సూచిస్తాయి.",
  "Disclaimer: Follow your treating physician or clinical dietitian's individualized fluid and salt restrictions.": "గమనిక: ద్రవాలు మరియు ఉప్పు పరిమితుల విషయంలో మీ వైద్యులు లేదా డైటీషియన్ సలహాను తప్పనిసరిగా పాటించండి.",
  "Strict diabetic diet: Strictly avoid refined white sugar, traditional sweets, white polished rice, and maida.": "కఠినమైన డయాబెటిక్ ఆహారం: తెల్ల చక్కెర, స్వీట్లు, పాలిష్ చేసిన తెల్ల బియ్యం మరియు మైదాను పూర్తిగా మానేయండి.",
  "Heart-Healthy Foods: Include steamed greens, oats, walnuts, almonds, flaxseeds, garlic, and fresh vegetables.": "గుండెకు మేలు చేసే ఆహారం: ఆవిరిపై ఉడికించిన ఆకుకూరలు, ఓట్స్, వాల్‌నట్స్, బాదం, అవిసె గింజలు, వెల్లుల్లి మరియు తాజా కూరగాయలు తీసుకోండి.",
  "Take prescribed medicines exactly as scheduled. Never skip doses or stop prematurely without doctor guidance.": "సూచించిన మందులను సమయానికి తీసుకోండి. వైద్యుల సలహా లేకుండా మోతాదులు మానవద్దు లేదా మధ్యలో ఆపవద్దు.",
  "Diabetic Hydration Rule: 2.5 Liters of water daily. Hydration helps kidneys flush excess circulating glucose.": "డయాబెటిక్ నీటి నియమం: అదనపు చక్కెరను బయటకు పంపడానికి రోజుకు 2.5 లీటర్ల నీరు తాగండి.",
  "Strictly forbidden — constricts microvascular blood supply and dangerous interaction with recovery medicines.": "పూర్తిగా నిషేధం — సూక్ష్మ రక్తనాళాలను కుదించి మందులతో ప్రమాదకరంగా పనిచేస్తుంది.",
  "Hydration-focused, light, easily digestible high-nutrition diet for fever recovery and strength restoration.": "జ్వరం నుండి కోలుకోవడానికి మరియు బలం పెరగడానికి సులభంగా జీర్ణమయ్యే పోషకాహారం & ద్రవాలు.",
  "Surgical Procedure: Emergency 3-port laparoscopic appendectomy performed under general anesthesia on Oct 10.": "శస్త్రచికిత్స విధానం: అక్టోబర్ 10న జనరల్ అనస్థీషియాతో అత్యవసర 3-పోర్ట్ లాపరోస్కోపిక్ అపెండెక్టమీ చేయబడింది.",
  "Sudden lightheadedness when standing up, cold clammy skin, or altered mental clarity indicating hypotension.": "లేచి నిలబడినప్పుడు తలతిరగడం, చల్లటి చెమటలు లేదా తక్కువ బీపీ వల్ల గందరగోళం ఏర్పడటం.",
  "Search branded medicines to discover approved, bio-equivalent generic alternatives at up to 80% lower cost.": "80% వరకు తక్కువ ధరలో ఆమోదించబడిన జెనెరిక్ ప్రత్యామ్నాయాలను కనుగొనడానికి బ్రాండెడ్ మందులను శోధించండి.",
  "Dietary management targeting post-prandial glycemic control, low glycemic index foods, and fiber stability.": "భోజనం తర్వాత రక్తంలో చక్కెర నియంత్రణ, తక్కువ గ్లైసెమిక్ ఆహారం మరియు పీచు సమతుల్యత కోసం ఆహార మార్గదర్శి.",
  "Where food advice diverges, the stricter medical limitation always takes priority to prevent organ stress.": "రెండు వ్యాధుల ఆహార నియమాలు భిన్నంగా ఉన్నప్పుడు, అవయవాల రక్షణ కోసం కఠినమైన నియమానికే ప్రాధాన్యత ఇవ్వబడుతుంది.",
  "Activity Rest: Avoid prolonged standing or walking for 2 weeks. Elevate right foot. No driving for 1 week.": "విశ్రాంతి: 2 వారాలు ఎక్కువసేపు నిలబడటం లేదా నడవడం చేయవద్దు. కుడి పాదాన్ని ఎత్తులో ఉంచండి. వారం రోజులు డ్రైవింగ్ చేయవద్దు.",
  "IV Antibiotics: Piperacillin-Tazobactam administered for 5 full days to combat deep soft-tissue infection.": "ఐవీ యాంటీబయాటిక్స్: కణజాల ఇన్ఫెక్షన్ తగ్గించడానికి 5 రోజులు పైపెరాసిలిన్-టాజోబాక్టమ్ ఇంజెక్షన్ ఇవ్వబడింది.",
  "Painless removal of 22 surgical staples, clinical check of knee wound closure, review check digital X-ray.": "22 సర్జికల్ స్టేపుల్స్ తొలగింపు, మోకాలి గాయం పరిశీలన మరియు డిజిటల్ X-రే సమీక్ష.",
  "Confirm that the generic carries the exact same therapeutic salt, strength, and chemical bioavailability.": "జెనెరిక్ మందులో అసలు మందుతో సమానమైన సాల్ట్, శక్తి ఉన్నాయని నిర్ధారించుకోండి.",
  "Right Arm Precautions: Strictly avoid lifting anything heavier than 3 kg with your right hand for 7 days.": "కుడి చేయి జాగ్రత్తలు: 7 రోజుల పాటు కుడి చేతితో 3 కిలోల కంటే ఎక్కువ బరువు ఎత్తకండి.",
  "Sudden loss of balance, cold clammy sweats, heart racing uncontrollably (>120 bpm) or dropping (<50 bpm).": "చల్లటి చెమటలు, గుండె వేగంగా (>120) లేదా చాలా నెమ్మదిగా (<50) కొట్టుకోవడం లేదా కళ్ళు తిరగడం.",
  "Administered targeted therapies, monitored vital signs round-the-clock, and confirmed clinical stability.": "నిర్దిష్ట మందులు అందించి, 24 గంటల పాటు ప్రాణాధార సూచికలను పర్యవేక్షించి స్థిరత్వం నిర్ధారించబడింది.",
  "Bottle gourd (lauki), ridge gourd, spinach, carrots, green beans — easy to digest, prevents constipation.": "సొరకాయ, బీరకాయ, పాలకూర, క్యారెట్, బీన్స్ — సులభంగా జీర్ణమై మలబద్ధకాన్ని నివారిస్తాయి.",
  "Personalized Indian home meals (Idli, Poha, Khichdi, Phulka) matched to your specific health conditions.": "మీ ఆరోగ్య పరిస్థితికి సరిపోయే ఇంటి భోజనం (ఇడ్లీ, పోహా, కిచిడీ, పుల్కా) ప్రణాళిక.",
  "Organise prescribed medicine schedules and use reminders to help follow existing treatment instructions.": "సూచించిన మందుల సమయాలను క్రమబద్ధీకరించండి మరియు సమయానికి మందులు వేసుకోవడానికి రిమైండర్లను ఉపయోగించండి.",
  "Focuses on the DASH dietary pattern: low sodium, elevated potassium, magnesium, and vascular relaxation.": "తక్కువ ఉప్పు, తగినంత పొటాషియం & మెగ్నీషియంతో రక్తపోటు నియంత్రించే DASH ఆహార విధానం.",
  "Clinical inspection of right foot ulcer granulation, dressing change, and evaluate infection resolution.": "కుడి పాదపు గాయం మానడం పరిశీలించడం, డ్రెస్సింగ్ మార్చడం మరియు ఇన్ఫెక్షన్ తగ్గినదా లేదా పరీక్షించడం.",
  "Complete your HbA1c blood test 24-48 hours before this visit. Bring your daily blood sugar log notebook.": "ఈ సందర్శనకు 24-48 గంటల ముందు HbA1c రక్త పరీక్ష చేయించి, రోజువారీ షుగర్ రికార్డు పుస్తకాన్ని తీసుకురండి.",
  "Mobilization: Early ambulation initiated on Post-Operative Day 1 with oral sips of water tolerated well.": "కదలిక & ఆహారం: శస్త్రచికిత్స జరిగిన మరుసటి రోజే నడిపించి నోటి ద్వారా నీరు ఇవ్వడం జరిగింది.",
  "Whole wheat phulkas, broken wheat daliya, brown rice — sustained glucose release without energy crashes.": "గోధుమ ఫుల్కాలు, గోధుమ రవ్వ, బ్రౌన్ రైస్ — రోజంతా స్థిరమైన శక్తిని అందిస్తాయి.",
  "Traditional sweets, pastries, candy, sugary sodas — suppresses immune response and delays wound healing.": "స్వీట్లు, పేస్ట్రీలు, తీపి సోడాలు — రోగనిరోధక శక్తిని తగ్గించి గాయాలు మానడాన్ని ఆలస్యం చేస్తాయి.",
  "High fever (104°F), retro-orbital eye pain, severe joint & muscle aches, petechial rash, low platelets.": "అధిక జ్వరం (104°F), కళ్ళ వెనుక నొప్పి, తీవ్రమైన కీళ్ళు & కండరాల నొప్పులు, చర్మంపై దద్దుర్లు, తక్కువ ప్లేట్‌లెట్లు.",
  "Measure Left Ventricular Ejection Fraction (LVEF) recovery and begin structured cardiac rehab exercise.": "గుండె పంపింగ్ సామర్థ్యం (LVEF) మెరుగుదలను కొలిచి క్రమబద్ధమైన కార్డియాక్ వ్యాయామాలు ప్రారంభించడం.",
  "Take short 5-minute indoor walks every 2 hours to stimulate venous circulation and prevent blood clots.": "రక్త ప్రసరణ మెరుగుపడటానికి మరియు రక్తం గడ్డకట్టకుండా ప్రతి 2 గంటలకు 5 నిమిషాలు ఇంట్లో మెల్లగా నడవండి.",
  "Cardiac Hydration Rule: Maintain 1.8 to 2.2 Liters daily. Sip water steadily throughout daylight hours.": "గుండె నీటి నియమం: రోజుకు 1.8 నుండి 2.2 లీటర్ల నీరు పగటిపూట మెల్లగా త్రాగండి.",
  "A healthy diet should never leave you starving, weak, or craving snacks. Tell us how your energy felt:": "ఆరోగ్యకరమైన ఆహారం మిమ్మల్ని ఎప్పుడూ ఆకలితో, బలహీనంగా ఉంచకూడదు. మీ శక్తి స్థాయి ఎలా ఉందో తెలపండి:",
  "Clinical summary, recovery roadmap & medications below are extracted directly from your uploaded file.": "క్రింది వైద్య సారాంశం, కోలుకునే మార్గదర్శి & మందులు మీ అప్‌లోడ్ చేసిన పత్రం నుండి తీసుకోబడ్డాయి.",
  "Sudden chest heaviness or one-sided calf pain/tightness requires immediate evaluation for blood clots.": "అకస్మాత్తుగా ఛాతీ బరువు లేదా ఒకవైపు కాలి పిక్కలో నొప్పి/వాపు రక్తం గడ్డకట్టే ప్రమాదానికి పరీక్ష అవసరం.",
  "Take all your morning medications on schedule. Bring your daily blood pressure and pulse log notebook.": "మీ ఉదయం మందులన్నీ సమయానికి వేసుకోండి. రోజువారీ బీపీ మరియు నాడి రికార్డు పుస్తకాన్ని తీసుకురండి.",
  "Search any branded medication to discover identical generic alternatives and save up to 80% on costs.": "సరిసమానమైన జెనెరిక్ మందులను కనుగొని ఖర్చులో 80% వరకు ఆదా చేసుకోండి.",
  "Reduces LDL and triglycerides while elevating protective HDL using soluble viscous fiber and sterols.": "చెడు కొలెస్ట్రాల్ (LDL) తగ్గించి మంచి కొలెస్ట్రాల్ (HDL) పెంచే ఆరోగ్యకరమైన ఆహార మార్గదర్శి.",
  "Final post-op abdominal assessment, review histopathology report of excised appendix, clear exercise.": "తుది పొట్ట పరీక్ష, బయాప్సీ నివేదిక సమీక్ష మరియు వ్యాయామానికి అనుమతి ఇవ్వడం.",
  "If essential nutrients fall below daily requirements, specific fatigue or health issues can develop:": "అవసరమైన పోషకాలు రోజువారీ అవసరాల కంటే తగ్గితే అలసట లేదా ఆరోగ్య సమస్యలు రావచ్చు:",
  "Tight band feeling around chest radiating to left arm, neck or jaw, accompanied by profuse sweating.": "ఛాతీ చుట్టూ బలంగా పట్టేసినట్లు ఉండి ఎడమ చేయి, మెడ లేదా దవడకు పాకుతూ అధిక చెమటలు పట్టడం.",
  "Avoid lifting objects heavier than 5 kg, sudden jerking movements, or prolonged bending for 2 weeks.": "2 వారాల పాటు 5 కిలోల కంటే ఎక్కువ బరువు ఎత్తడం, ఆకస్మిక కదలికలు లేదా ఎక్కువసేపు వంగడం చేయవద్దు.",
  "Meal frequency: Consume 5 to 6 small, evenly spaced meals to prevent post-prandial glycemic spikes.": "భోజన సమయాలు: రక్తంలో చక్కెర పెరగకుండా రోజుకు 5 నుండి 6 చిన్న భాగాలుగా సమాన వ్యవధిలో ఆహారం తీసుకోండి.",
  "Take your pain medication 1 hour before arrival. Wear loose pants or a skirt with easy knee access.": "ఆసుపత్రికి 1 గంట ముందు నొప్పి మందు వేసుకోండి. మోకాలిని సులభంగా చూపించే వదులైన దుస్తులు ధరించండి.",
  "Never apply unprescribed homemade pastes, powders, or hot water bags directly onto healing tissues.": "వైద్యులు చెప్పని ఇంటి లేపనాలు, పొడులు లేదా వేడి నీటి బ్యాగులను నేరుగా మానుతున్న గాయంపై పెట్టకండి.",
  "Moong dal, masoor dal, low-fat paneer, boiled egg whites — provides amino acids for tissue healing.": "పెసరపప్పు, మసూర్ పప్పు, పనీర్, ఉడికించిన గుడ్డు తెల్లసొన — గాయం మానడానికి అమైనో ఆమ్లాలు అందిస్తాయి.",
  "Instant noodles, chips, preserved canned meats — high in chemical preservatives and saturated fats.": "ఇన్‌స్టంట్ నూడుల్స్, చిప్స్, నిల్వ ఆహారాలు — హానికర రసాయనాలు & కొవ్వులు ఎక్కువగా ఉంటాయి.",
  "MediSync Universal Healthcare Portal • Discharge Summary Assistant • Confidential Medical Document": "మెడిసింక్ యూనివర్సల్ హెల్త్‌కేర్ పోర్టల్ • డిశ్చార్జ్ సారాంశ సహాయకుడు • గోప్యమైన వైద్య పత్రం",
  "Evaluate 3-week glycemic trends, review HbA1c test result, and adjust Metformin & Insulin dosages.": "3 వారాల చక్కెర స్థాయిలు, HbA1c నివేదికను పరిశీలించి మెట్‌ఫార్మిన్ & ఇన్సులిన్ మోతాదులను సరిచేయడం.",
  "Keep dressings intact. Do not apply lotions, turmeric, or powders on the incisions before arrival.": "డ్రెస్సింగ్ అలాగే ఉంచండి. ఆసుపత్రికి వచ్చే ముందు గాయాలపై లోషన్లు, పసుపు లేదా పొడులు రాయకండి.",
  "Inability to tolerate oral fluids or keep prescribed oral medications down for more than 12 hours.": "12 గంటలకు పైగా నీరు లేదా మందులు కడుపులో నిలవకుండా వాంతులు కావడం.",
  "Keep the wound site clean and completely dry. Protect with waterproof barrier during sponge baths.": "గాయం భాగాన్ని శుభ్రంగా, పూర్తిగా పొడిగా ఉంచండి. స్పాంజ్ బాత్ సమయంలో వాటర్‌ప్రూఫ్ కవర్ వాడండి.",
  "Store prescriptions, lab reports, ECGs, and scans safely with encrypted offline and cloud access.": "ప్రిస్క్రిప్షన్లు, ల్యాబ్ రిపోర్టులు, ఈసీజీలు మరియు స్కాన్‌లను సురక్షితంగా భద్రపరచండి.",
  "Protects cardiac arteries from atherosclerosis, reduces inflammation, and regulates blood lipids.": "గుండె రక్తనాళాలను రక్షించి, వాపు తగ్గించి కొవ్వు స్థాయిలను నియంత్రించే ఆహారం.",
  "Expanding warmth, redness, or yellow/green foul fluid oozing from the belly button port incision.": "బొడ్డు కుట్టు వద్ద వేడి, ఎరుపు లేదా పసుపు/ఆకుపచ్చ దుర్వాసన గల ద్రవం కారడం.",
  "Gently inspect the dressing daily for any fresh bleeding, moisture leakage, or loosening of tape.": "రక్తస్రావం, తడి కారడం లేదా టేప్ ఊడిపోవడం ఉందో లేదో రోజూ మెల్లగా డ్రెస్సింగ్‌ను పరిశీలించండి.",
  "Resting 12-lead ECG, radial artery pulse check, blood pressure review, evaluate DAPT compliance.": "12-లీడ్ ECG పరీక్ష, మణికట్టు నాడి తనిఖీ, రక్తపోటు సమీక్ష మరియు మందుల క్రమబద్ధత పరిశీలన.",
  "Comprehensive recovery assessment, physical rehabilitation clearance, and return-to-work review.": "సంపూర్ణ కోలుకునే పరీక్ష, శారీరక పునరావాస అనుమతి మరియు సాధారణ పనులకు తిరిగి వెళ్ళే సమీక్ష.",
  "Severe throbbing pain in the calf muscle, swelling behind knee, or pain on flexing toes upwards.": "కాలి పిక్క కండరంలో తీవ్రమైన నొప్పి, మోకాలి వెనుక వాపు లేదా కాలి వేళ్ళను పైకి వంచితే నొప్పి.",
  "Wash hands thoroughly with antiseptic soap for at least 20 seconds before touching any dressing.": "ఏదైనా డ్రెస్సింగ్ తాకే ముందు యాంటీసెప్టిక్ సబ్బుతో కనీసం 20 సెకన్లు చేతులు శుభ్రంగా కడుక్కోండి.",
  "Samosas, pakoras, oily gravies — causes bloating, acid reflux, and systemic inflammatory spikes.": "సమోసాలు, పకోడీలు, నూనె గ్రేవీలు — కడుపు ఉబ్బరం, ఎసిడిటీ మరియు మంటను కలిగిస్తాయి.",
  "Direct contact with verified cardiologists, nephrologists, and 24x7 emergency helpline numbers.": "ధృవీకరించబడిన వైద్యులు మరియు 24x7 అత్యవసర హెల్ప్‌లైన్ నంబర్లతో ప్రత్యక్ష సంప్రదింపులు.",
  "Sudden board-like hardness or escalating abdominal cramps much worse than initial surgery pain.": "పొట్ట బోర్డులా గట్టిగా మారడం లేదా శస్త్రచికిత్స నొప్పి కంటే ఎక్కువగా కడుపులో నొప్పి పెరగడం.",
  "Limit to 1 small cup per day; excessive caffeine leaches hydration and causes sleep disruption.": "రోజుకు 1 చిన్న కప్పుకు పరిమితం చేయండి; అధిక కెఫీన్ నిద్రలేమిని కలిగిస్తుంది.",
  "Target: 8 Glasses (2,000 ml). Dynamically adjusted for your diet, weight &amp; health profile.": "లక్ష్యం: 8 గ్లాసులు (2,000 మి.లీ). మీ ఆహారం, బరువు & ఆరోగ్య ప్రొఫైల్ ఆధారంగా సర్దుబాటు చేయబడింది.",
  "Evaluate recovery progress, wound healing status, and review response to prescribed medicines.": "కోలుకునే ప్రగతి, గాయం మానడం మరియు మందుల ప్రభావాన్ని సమీక్షించడం.",
  "Sudden sharp exacerbation of pain at surgical site or new severe abdominal / chest discomfort.": "శస్త్రచికిత్స భాగంలో అకస్మాత్తుగా పదునైన నొప్పి లేదా కడుపు/ఛాతీలో కొత్తగా తీవ్రమైన అసౌకర్యం.",
  "Thorough evaluation, laboratory investigations, and immediate inpatient medical stabilization.": "సంపూర్ణ వైద్య పరిశీలన, ప్రయోగశాల పరీక్షలు మరియు తక్షణ ఆసుపత్రి చికిత్స అందించబడింది.",
  "Do not drive motorized vehicles or operate heavy equipment until fully cleared by your doctor.": "వైద్యులు పూర్తి అనుమతి ఇచ్చే వరకు వాహనాలు నడపకండి లేదా భారీ యంత్రాలను ఉపయోగించకండి.",
  "Supports PDF, JPG, PNG, DOCX up to 10 MB per file. Stored with local cryptographic integrity.": "PDF, JPG, PNG, DOCX (గరిష్టంగా 10 MB) ఫైళ్ళకు మద్దతు ఉంటుంది. సురక్షితంగా భద్రపరచబడతాయి.",
  "Drink 3-4 liters water/ORS daily, avoid outdoor exposure between 12-4 PM, wear light cottons.": "రోజూ 3-4 లీటర్ల నీరు/ORS తాగండి, మధ్యాహ్నం 12-4 మధ్య ఎండలో తిరగకండి, తేలికపాటి కాటన్ దుస్తులు ధరించండి.",
  "Inspect 3 port incisions, remove sterile waterproof dressings, verify internal wound healing.": "3 కుట్ల గాయాలను పరిశీలించి, వాటర్‌ప్రూఫ్ డ్రెస్సింగ్‌ను తొలగించి మానే స్థితిని తనిఖీ చేయడం.",
  "Never miss a scheduled dose. Visual pill alarms, audio alerts, and food timing instructions.": "మోతాదును ఎప్పుడూ మరచిపోవద్దు. ఫోటో అలారాలు, ఆడియో హెచ్చరికలు మరియు సమయ సూచనలు.",
  "Summary of consumed meals, nutrient coverage, and kitchen remedies for any missing vitamins:": "తీసుకున్న భోజనం, పోషకాల లభ్యత మరియు విటమిన్ల లోపాల కోసం వంటింటి చిట్కాలు:",
  "✨ All care modules, medication timelines & diet below dynamically generated from this report": "✨ క్రింది సంరక్షణ విభాగాలు, మందుల సమయం & ఆహార నియమాలు ఈ నివేదిక నుండి రూపొందించబడ్డాయి",
  "Post-Op Antibiotics: IV Ceftriaxone 1g and IV Metronidazole 500mg administered for 48 hours.": "యాంటీబయాటిక్స్: 48 గంటల పాటు ఐవీ సెఫ్ట్రియాక్సోన్ 1 గ్రా మరియు మెట్రోనిడజోల్ 500 మి.గ్రా ఇవ్వబడ్డాయి.",
  "Pain spreading upwards to the neck, throat, jaw, teeth, left shoulder, or down the left arm.": "మెడ, గొంతు, దవడ, దంతాలు, ఎడమ భుజం లేదా ఎడమ చేయి కిందికి నొప్పి పాకడం.",
  "Prioritize 8 hours of quiet sleep. Cellular repair and immune defense peak during deep rest.": "రోజుకు 8 గంటల ప్రశాంతమైన నిద్రకు ప్రాధాన్యత ఇవ్వండి. లోతైన విశ్రాంతిలో గాయాలు త్వరగా మానుతాయి.",
  "Reduced post-procedure tenderness, increased gentle indoor steps, first clinic review visit.": "నొప్పి తగ్గుముఖం పట్టడం, ఇంట్లో మెల్లగా నడవడం మరియు మొదటి క్లినిక్ సమీక్ష సందర్శన.",
  "Spinach, methi, bottle gourd, ridge gourd, bitter gourd (karela) — maintains steady glucose.": "పాలకూర, మెంతికూర, సొరకాయ, బీరకాయ, కాకరకాయ — రక్తంలో చక్కెరను స్థిరంగా ఉంచుతాయి.",
  "In-Hospital Monitoring: Blood glucose monitored every 6 hours (q6h) with insulin titration.": "ఆసుపత్రి పర్యవేక్షణ: ప్రతి 6 గంటలకు రక్తంలో చక్కెర పరీక్ష చేసి ఇన్సులిన్ మోతాదు సరిచేయబడింది.",
  "White bread, biscuits, bakery products, instant noodles — causes immediate glycemic spikes.": "తెల్ల బ్రెడ్, బిస్కెట్లు, బేకరీ పదార్థాలు, నూడుల్స్ — వెంటనే చక్కెర స్థాయిని పెంచుతాయి.",
  "Target: 8 Glasses (2,000 ml). Dynamically adjusted for your diet, weight & health profile.": "లక్ష్యం: 8 గ్లాసులు (2,000 మి.లీ). మీ ఆహారం, బరువు & ఆరోగ్య ప్రొఫైల్ ఆధారంగా సర్దుబాటు చేయబడింది.",
  "Clear flowerpot/cooler water weekly, apply DEET mosquito repellents, sleep under bed nets.": "పూల కుండీలు/కూలర్ల నీటిని వారానికి ఒకసారి మార్చండి, దోమల మందులు వాడండి, దోమతెరలో నిద్రించండి.",
  "Severe bilateral joint stiffness, high fever, macular skin rash, morning wrist/ankle pain.": "రెండు వైపులా కీళ్ళు బిగుసుకోవడం, అధిక జ్వరం, చర్మంపై దద్దుర్లు, ఉదయం మణికట్టు/చీలమండ నొప్పి.",
  "Strict vector control, eliminate stagnant water in tires/pots, use outdoor mosquito coils.": "టైర్లు/కుండీలలో నీరు నిలవకుండా చూడండి, దోమల నివారణ చర్యలు తీసుకోండి.",
  "Radial Hemostasis: TR-band radial compression device successfully weaned without hematoma.": "రక్తస్రావ నియంత్రణ: ఎటువంటి రక్తపు గడ్డ లేకుండా మణికట్టు TR-బ్యాండ్ సురక్షితంగా తొలగించబడింది.",
  "Drink clean, warm or filtered water steadily to help kidneys eliminate metabolic residues.": "శరీర వ్యర్థాలు బయటకు వెళ్ళడానికి రోజంతా శుభ్రమైన, గోరువెచ్చని లేదా ఫిల్టర్ నీరు తాగండి.",
  "Soft, bland, calorie-dense foods that avoid irritating inflamed intestinal Peyer patches.": "పేగులకు చికాకు కలగకుండా సులభంగా జీర్ణమయ్యే మెత్తని, పోషకమైన ఆహారం.",
  "Basal Insulin: Insulin Glargine 20 units initiated at bedtime for glycemic stabilization.": "బేసల్ ఇన్సులిన్: చక్కెర స్థాయిలను స్థిరపరచడానికి రాత్రిపూట 20 యూనిట్ల ఇన్సులిన్ గ్లాజిన్ ప్రారంభించబడింది.",
  "Bring your printed Care Sheet, original discharge summary, and current medication strips.": "మీ ప్రింట్ చేసిన కేర్ షీట్, అసలు డిశ్చార్జ్ సారాంశం మరియు ప్రస్తుతం వాడుతున్న మందుల స్ట్రిప్‌లను తీసుకురండి.",
  "Maximum bed rest, strict adherence to medication schedule, light easily digestible meals.": "పూర్తి విశ్రాంతి, సమయానికి మందులు మరియు తేలికగా జీర్ణమయ్యే ఆహారం తీసుకోండి.",
  "Fresh curd, light buttermilk — restores beneficial flora altered by surgical antibiotics.": "తాజా పెరుగు, పలుచని మజ్జిగ — యాంటీబయాటిక్స్ వల్ల తగ్గిన మంచి బ్యాక్టీరియాను పునరుద్ధరిస్తాయి.",
  "Keep under 1 teaspoon (<5g) per day to prevent fluid retention and blood pressure surges.": "నీరు చేరకుండా మరియు రక్తపోటు పెరగకుండా రోజుకు 1 చెంచా (<5 గ్రా) లోపు ఉంచండి.",
  "Receive instant medicine reminder messages on Telegram even when this website is closed.": "ఈ వెబ్‌సైట్ మూసివేసినా కూడా టెలిగ్రామ్‌లో తక్షణ మందుల రిమైండర్ సందేశాలను పొందండి.",
  "Foods beneficial for one issue but restricted in the other, with simple consensus rules:": "ఒక వ్యాధికి మేలు చేసి మరొక దానికి పరిమితి ఉన్న ఆహారాలపై స్పష్టమైన నియమాలు:",
  "Drink only rolling-boiled water, avoid roadside ice/cut fruits, consume warm home meals.": "కాచి చల్లార్చిన నీటిని మాత్రమే తాగండి, బయటి ఐస్/కట్ ఫ్రూట్స్ మానండి, వేడి ఇంటి భోజనం తినండి.",
  "Foot Safety: Never walk barefoot under any circumstances. Wear cushioned, soft footwear.": "పాదాల రక్షణ: ఎట్టి పరిస్థితుల్లోనూ చెప్పులు లేకుండా నడవకండి. మెత్తని కుషన్ చెప్పులు ధరించండి.",
  "Severe Tricompartmental Osteoarthritis Left Knee, s/p Left Total Knee Arthroplasty (TKA)": "ఎడమ మోకాలి తీవ్రమైన ఆస్టియో ఆర్థరైటిస్ (సంపూర్ణ మోకాలి మార్పిడి శస్త్రచికిత్స తర్వాత)",
  "Greasy curries, red chili, deep-fried snacks — slows gastric emptying and causes nausea.": "నూనె కూరలు, కారం, వేపుళ్ళు — జీర్ణాన్ని మందగించి వికారం కలిగిస్తాయి.",
  "Turmeric with warm water, fresh ginger tea, amla / lemon for vitamin C collagen support.": "గోరువెచ్చని పసుపు నీరు, అల్లం టీ, ఉసిరి/నిమ్మకాయ — విటమిన్ C ద్వారా కణజాల మరమ్మతుకు సహాయపడతాయి.",
  "Keep spices mild to prevent gastric irritation while on oral post-discharge antibiotics.": "యాంటీబయాటిక్స్ వాడుతున్నప్పుడు కడుపులో మంట రాకుండా మసాలాలను తగ్గించండి.",
  "Diabetes Support: Hydration boosted to 9-10 glasses to assist natural glucose clearance.": "మధుమేహ మద్దతు: చక్కెర నియంత్రణ కోసం నీరు 9-10 గ్లాసులకు పెంచబడింది.",
  "Check whether your prescription specifies sustained release (SR/XR) or enteric coating.": "మీ ప్రిస్క్రిప్షన్‌లో SR/XR లేదా ఎంటరిక్ కోటింగ్ సూచించబడిందో లేదో తనిఖీ చేయండి.",
  "Use insecticide-treated bed nets (ITNs), install window wire meshes, wear long sleeves.": "దోమతెరలు వాడండి, కిటికీలకు మెష్ అమర్చుకోండి, పూర్తి చేతుల దుస్తులు ధరించండి.",
  "Receive the annual seasonal influenza vaccine (especially seniors & diabetic patients).": "వార్షిక ఫ్లూ టీకా వేయించుకోండి (ముఖ్యంగా వృద్ధులు & మధుమేహ రోగులు).",
  "Reverses hyperinsulinemia, reduces systemic inflammation, and balances androgen levels.": "ఇన్సులిన్ సమతుల్యతను మెరుగుపరిచి, హార్మోన్లను సమన్వయం చేసే ఆహారం.",
  "Type 2 Diabetes Mellitus with Diabetic Foot Ulcer (Right Foot - Grade 2 Meggitt-Wagner)": "టైప్ 2 డయాబెటిస్ మెల్లిటస్ మరియు డయాబెటిక్ ఫుట్ అల్సర్ (కుడి పాదం - గ్రేడ్ 2)",
  "Discharge Summary Recovery: Hydration boosted to support healing & fluid replenishment.": "డిశ్చార్జ్ సారాంశం: త్వరగా కోలుకోవడానికి మరియు ద్రవ భర్తీ కోసం నీటి లక్ష్యం పెంచబడింది.",
  "Invalid file type or size exceeded. Please choose a valid PDF, JPG, or PNG up to 10MB.": "సరైన PDF, JPG లేదా PNG (గరిష్టంగా 10 MB) ఫైల్‌ను ఎంచుకోండి.",
  "Controlled protein, low potassium, phosphorus restriction, and tailored fluid balance.": "పరిమిత ప్రోటీన్, తక్కువ పొటాషియం & ఫాస్పరస్ నియంత్రణతో కిడ్నీ సంరక్షణ ఆహారం.",
  "Complete routine blood investigations (CBC / Metabolic Panel) 24 hours prior to visit.": "సందర్శనకు 24 గంటల ముందు సాధారణ రక్త పరీక్షలు (CBC / మెటబాలిక్ ప్యానెల్) పూర్తి చేయండి.",
  "Samosas, pakoras, bakery cookies, pastries — causes arterial endothelial inflammation.": "సమోసాలు, పకోడీలు, బేకరీ బిస్కెట్లు, పేస్ట్రీలు — రక్తనాళాల్లో వాపును కలిగిస్తాయి.",
  "Low-fat cow milk, fresh curd, ragi (finger millet) — essential for implant-bone union.": "తక్కువ కొవ్వు పాలు, తాజా పెరుగు, రాగులు — కీలు ఎముకలో బలంగా కలవడానికి అవసరం.",
  "Spikes lower limb edema and worsens calf/ankle swelling. Avoid salty snacks and chips.": "కాళ్ళు & చీలమండల వాపును పెంచుతుంది. ఉప్పు చిరుతిళ్ళు మరియు చిప్స్ మానేయండి.",
  "Completely forbidden: sweets, desserts, pastries, jaggery, honey, sugary fruit juices.": "పూర్తిగా నిషేధం: స్వీట్లు, పేస్ట్రీలు, బెల్లం, తేనె మరియు తీపి పండ్ల రసాలు.",
  "Dizziness, headache, muscle cramps, intense thirst, confusion, cessation of sweating.": "తలతిరగడం, తలనొప్పి, కండరాల నొప్పులు, తీవ్రమైన దాహం, అయోమయం, చెమట ఆగిపోవడం.",
  "Papaya, stewed prunes, apples — prevents constipation from immobility and analgesics.": "బొప్పాయి, యాపిల్, ఎండు ద్రాక్ష — మందుల వల్ల వచ్చే మలబద్ధకాన్ని నివారిస్తాయి.",
  "Hyperthermia caused by prolonged exposure to high ambient temperatures and humidity.": "ఎండలో ఎక్కువసేపు ఉండటం వల్ల శరీర ఉష్ణోగ్రత ప్రమాదకరంగా పెరగడం.",
  "Difficulty breathing, pain on deep inspiration, rapid heart rate, or coughing blood.": "శ్వాస తీసుకోవడం కష్టం కావడం, లోతుగా ఊపిరి పీల్చినప్పుడు నొప్పి, గుండె దడ లేదా దగ్గులో రక్తం.",
  "Steamed idli, soft vegetable khichdi — non-irritating to recovering digestive tract.": "ఆవిరి ఇడ్లీ, మెత్తని కూరగాయల కిచిడీ — కోలుకుంటున్న జీర్ణాశయానికి చికాకు కలిగించవు.",
  "Ensure the generic is manufactured under WHO-GMP or Jan Aushadhi quality standards.": "WHO-GMP లేదా జన్ ఔషధి నాణ్యతా ప్రమాణాలతో తయారైన మందును ఎంచుకోండి.",
  "Severe bloating without ability to pass gas indicates delayed intestinal awakening.": "గ్యాస్ రాకుండా పొట్ట తీవ్రంగా ఉబ్బడం పేగుల కదలిక ఆలస్యమైనట్లు సూచిస్తుంది.",
  "Strictly < 1/2 teaspoon (<2g) per day. No pickles, papads, chips, or salted butter.": "రోజుకు అర చెంచా (<2 గ్రా) లోపు ఉంచండి. పచ్చళ్ళు, అప్పడాలు, చిప్స్, ఉప్పు వెన్న మానేయండి.",
  "Gentle, easily digestible carbohydrates, minimal hepatic workload, high hydration.": "కాలేయంపై భారం లేకుండా సులభంగా జీర్ణమయ్యే ఆహారం & తగినంత నీరు.",
  "Fresh garlic, spinach, walnuts, pomegranate — promotes coronary artery elasticity.": "తాజా వెల్లుల్లి, పాలకూర, వాల్‌నట్స్, దానిమ్మ — గుండె రక్తనాళాల ఆరోగ్యాన్ని మెరుగుపరుస్తాయి.",
  "Boiled egg whites, yellow moong dal, low-fat paneer, tofu — repairs collagen skin.": "ఉడికించిన గుడ్డు తెల్లసొన, పెసరపప్పు, తక్కువ కొవ్వు పనీర్, టోఫు — చర్మ కణజాలాన్ని మరమ్మతు చేస్తాయి.",
  "Airborne respiratory virus spreading through droplets and enclosed indoor crowds.": "గాలి మరియు రద్దీగా ఉండే ప్రదేశాలలో తుంపరల ద్వారా వ్యాపించే శ్వాసకోశ వైరస్.",
  "Sudden fever, dry barking cough, sore throat, severe body ache, nasal congestion.": "అకస్మాత్తుగా జ్వరం, పొడి దగ్గు, గొంతు నొప్పి, తీవ్రమైన ఒళ్ళు నొప్పులు, ముక్కు దిబ్బడ.",
  "Calms nerve sensitivity around joint incision and promotes deep restorative sleep": "కీలు చుట్టూ నరాల మంటను తగ్గించి ప్రశాంతమైన నిద్రకు సహాయపడుతుంది",
  "Continue prescribed medications and attend scheduled outpatient follow-up visits.": "సూచించిన మందులను కొనసాగిస్తూ నిర్ణయించిన ఫాలో-అప్ సందర్శనలకు తప్పక హాజరవ్వండి.",
  "Keep dressing sterile, dry, and clean. Return if signs of local infection appear.": "డ్రెస్సింగ్‌ను శుభ్రంగా, పొడిగా ఉంచండి. ఇన్ఫెక్షన్ లక్షణాలు కనిపిస్తే వెంటనే ఆసుపత్రికి రండి.",
  "Strictly prohibited — triggers severe arrhythmias and blood pressure instability.": "పూర్తిగా నిషేధం — గుండె లయ అస్తవ్యస్తం కావడానికి మరియు రక్తపోటు పెరగడానికి కారణమవుతాయి.",
  "Light vegetable clear broth, strained moong soup — gentle on intestinal motility.": "కూరగాయల సూప్, వడకట్టిన పెసర కట్టు — జీర్ణాశయానికి ఎంతో తేలికగా ఉంటాయి.",
  "Ripe papaya, stewed apples — prevents post-operative straining without laxatives.": "పండిన బొప్పాయి, ఉడికించిన యాపిల్ — మలబద్ధకాన్ని సహజంగా నివారిస్తాయి.",
  "Boiled egg whites, steamed fish, moong dal — rebuilds quadriceps muscle strength.": "ఉడికించిన గుడ్డు తెల్లసొన, చేప, పెసరపప్పు — కాలి కండరాల శక్తిని పెంచుతాయి.",
  "Samosas, puris, fried chips — triggers inflammation and impairs microcirculation.": "సమోసాలు, పూరీలు, చిప్స్ — శరీరంలో మంటను పెంచి రక్త ప్రసరణను దెబ్బతీస్తాయి.",
  "Annual flu vaccination, mask in crowded spaces, frequent 20-second hand washing.": "ఫ్లూ టీకా, రద్దీ ప్రదేశాల్లో మాస్క్ ధరించడం, 20 సెకన్ల పాటు సబ్బుతో చేతులు కడుక్కోవడం.",
  "Radial Access Site: Right wrist puncture wound. Keep clean and dry for 48 hours.": "మణికట్టు గాయం: కుడి మణికట్టు వద్ద ఉన్న చిన్న గాయాన్ని 48 గంటల పాటు శుభ్రంగా, పొడిగా ఉంచండి.",
  "Based on the meals ticked as eaten today, here is your real nutritional intake:": "ఈరోజు తిన్నట్లు గుర్తించిన భోజనాల ఆధారంగా మీ నిజమైన పోషకాహార పరిమాణం ఇక్కడ ఉంది:",
  "2 phulkas (no oil) + 1 katori moong dal + 1 katori bhindi + 1 small katori dahi": "2 పుల్కాలు + 1 కప్పు పెసరపప్పు + బెండకాయ కూర + పెరుగు",
  "Upload your own photo of the medicine strip/tablet, or pick a realistic preset:": "మీ మందు స్ట్రిప్/టాబ్లెట్ ఫోటోను అప్‌లోడ్ చేయండి లేదా క్రింది నమూనాను ఎంచుకోండి:",
  "Search by brand name or generic name... (e.g., Dolo, Paracetamol, Azithromycin)": "బ్రాండ్ లేదా జెనెరిక్ పేరుతో వెతకండి... (ఉదా. Dolo, Paracetamol)",
  "Bacterial contamination of drinking water and street food after heavy rainfall.": "భారీ వర్షాల తర్వాత కలుషిత నీరు మరియు వీధి ఆహారం ద్వారా సంక్రమించే బాక్టీరియల్ ఇన్ఫెక్షన్.",
  "Acute Anterior STEMI, s/p Primary PTCA with Drug-Eluting Stent (DES) to Mid-LAD": "తీవ్రమైన గుండెపోటు (మిడ్-LAD ధమనిలో డ్రగ్-ఎల్యూటింగ్ స్టెంట్ అమర్చిన ప్రాథమిక PTCA తర్వాత)",
  "Steamed lauki, ridge gourd, carrots, beans — assists blood pressure regulation.": "సొరకాయ, బీరకాయ, క్యారెట్లు, బీన్స్ — రక్తపోటు నియంత్రణకు సహాయపడతాయి.",
  "Warm turmeric milk (haldi doodh), ginger tea — reduces joint swelling and pain.": "గోరువెచ్చని పసుపు పాలు, అల్లం టీ — కీళ్ళ వాపు మరియు నొప్పిని తగ్గిస్తాయి.",
  "Impairs osteoblast bone ingrowth and dangerously interacts with anticoagulants.": "ఎముక పెరుగుదలను అడ్డుకుని రక్తం పలచబరిచే మందులతో ప్రమాదకరంగా ప్రతిస్పందిస్తుంది.",
  "Heart & BP Safety: Hydration balanced to 7-8 glasses to prevent cardiac strain.": "గుండె & బీపీ రక్షణ: గుండెపై భారం తగ్గడానికి నీరు 7-8 గ్లాసులకు సమన్వయం చేయబడింది.",
  "Hormone-balancing complex grains, clean protein &amp; anti-inflammatory herbs.": "హార్మోన్ల సమతుల్యతకు సంక్లిష్ట ధాన్యాలు, స్వచ్ఛమైన ప్రోటీన్ & వాపు తగ్గించే మూలికలు.",
  "Shaking rigors (chills), high fever cycles, profuse sweating, fatigue, anemia.": "వణుకుతో కూడిన చలి, విడతలుగా అధిక జ్వరం, అధిక చెమట, అలసట, రక్తహీనత.",
  "Viral illness characterized by debilitating polyarthralgia and joint swelling.": "తీవ్రమైన కీళ్ళ నొప్పులు & వాపు కలిగించే వైరల్ జ్వరం.",
  "Bring your printed Care Sheet, original discharge file, and medication strips.": "మీ ప్రింట్ చేసిన కేర్ షీట్, అసలు డిశ్చార్జ్ ఫైల్ మరియు మందుల స్ట్రిప్‌లను తీసుకురండి.",
  "Colas, sparkling sodas — causes sharp stomach distension and port suture pain.": "కోలాలు, సోడాలు — కడుపు ఉబ్బరాన్ని పెంచి కుట్ల వద్ద తీవ్ర నొప్పిని కలిగిస్తాయి.",
  "Raw cabbage, cauliflower, broccoli, radish — causes severe abdominal bloating.": "పచ్చి క్యాబేజీ, కాలిఫ్లవర్, బ్రోకలీ, ముల్లంగి — తీవ్రమైన కడుపు ఉబ్బరానికి దారితీస్తాయి.",
  "Nutrient-rich foods that actively benefit both conditions with zero conflict:": "రెండు ఆరోగ్య పరిస్థితులకు ఎటువంటి ఇబ్బంది లేకుండా మేలు చేసే పోషకాహారం:",
  "Select diet automatically based on your uploaded or active Discharge Summary.": "మీరు అప్‌లోడ్ చేసిన లేదా చురుకుగా ఉన్న డిశ్చార్జ్ సారాంశం ఆధారంగా ఆహార ప్రణాళికను స్వయంచాలకంగా ఎంచుకోండి.",
  "High-intensity statin; lowers LDL cholesterol and stabilizes coronary plaques": "చెడు కొలెస్ట్రాల్ (LDL) తగ్గించి గుండె రక్తనాళాలను స్థిరపరిచే స్టాటిన్",
  "Strict bed rest / light indoor activities as tolerated. Avoid heavy exertion.": "పూర్తి విశ్రాంతి / శరీరం సహకరించేంత తేలికపాటి ఇంటి పనులు మాత్రమే చేయండి. ఎక్కువ శ్రమ పడకండి.",
  "Limit to 1 small cup per day; excess caffeine can elevate resting pulse rate.": "రోజుకు 1 చిన్న కప్పుకు పరిమితం చేయండి; అధిక కెఫీన్ నాడి వేగాన్ని పెంచుతుంది.",
  "Rajma, chole, whole chana — dense oligosaccharides that cause painful cramps.": "రాజ్మా, చోలే, శనగలు — జీర్ణం కాక కడుపులో నొప్పిని కలిగిస్తాయి.",
  "Limit to 1 small cup daily as excess caffeine increases urinary calcium loss.": "రోజుకు 1 చిన్న కప్పుకు పరిమితం చేయండి; అధిక కెఫీన్ కాల్షియం నష్టాన్ని పెంచుతుంది.",
  "Cinnamon, methi seed water, turmeric — improves cellular insulin sensitivity.": "దాల్చినచెక్క, మెంతుల నీరు, పసుపు — ఇన్సులిన్ పనితీరును మెరుగుపరుస్తాయి.",
  "Limit to 1 portion of low-GI fruit (apple, guava, papaya) earlier in the day.": "పగటిపూట తక్కువ-GI గల యాపిల్, జామ లేదా బొప్పాయి 1 భాగానికి పరిమితం చేయండి.",
  "Keep oral rehydration salts (ORS) and a digital thermometer stocked at home.": "ఇంట్లో ఎల్లప్పుడూ ORS ప్యాకెట్లు మరియు డిజిటల్ థర్మామీటర్ అందుబాటులో ఉంచుకోండి.",
  "Protects stomach from post-operative anti-inflammatory and pain medications": "శస్త్రచికిత్స తర్వాత మంట & నొప్పి మందుల నుండి కడుపును రక్షిస్తుంది",
  "Promotes bone mineralization and rapid integration of titanium knee implant": "ఎముకలు బలపడి టైటానియం మోకాలి ఇంప్లాంట్ త్వరగా కలవడానికి తోడ్పడుతుంది",
  "Hormone-balancing complex grains, clean protein & anti-inflammatory herbs.": "హార్మోన్ల సమతుల్యతకు సంక్లిష్ట ధాన్యాలు, స్వచ్ఛమైన ప్రోటీన్ & వాపు తగ్గించే మూలికలు.",
  "Select all that apply to tailor foods specifically for your health safety:": "మీ ఆరోగ్య భద్రతకు అనుగుణంగా ఆహారాన్ని సిద్ధం చేయడానికి వర్తించే వాటిని ఎంచుకోండి:",
  "Inability to walk or perform daily activities due to acute joint swelling.": "కీళ్ళ వాపు వల్ల నడవలేకపోవడం లేదా రోజువారీ పనులు చేయలేకపోవడం.",
  "Broad-spectrum cephalosporin antibiotic preventing surgical site infection": "శస్త్రచికిత్స గాయం వద్ద ఇన్ఫెక్షన్ రాకుండా నివారించే యాంటీబయాటిక్",
  "Essential oral anticoagulant preventing Deep Vein Thrombosis (blood clots)": "కాలి నరాల్లో రక్తం గడ్డకట్టకుండా (DVT) నివారించే ముఖ్యమైన మందు",
  "Controls joint aching to allow comfortable morning physiotherapy exercises": "ఉదయం ఫిజియోథెరపీ వ్యాయామాలు సౌకర్యవంతంగా చేయడానికి కీళ్ళ నొప్పిని తగ్గిస్తుంది",
  "Follow-up review in 7 to 10 days with updated clinical laboratory reports.": "కొత్త రక్త పరీక్ష నివేదికలతో 7 నుండి 10 రోజుల్లో ఫాలో-అప్ సమీక్షకు రండి.",
  "Foods unticked in your schedule that caused missing calories or vitamins:": "మీ షెడ్యూల్‌లో గుర్తు పెట్టని ఆహారాలు, దీని వలన కేలరీలు లేదా విటమిన్లు తగ్గాయి:",
  "Cravings between lunch and dinner. Add healthy high-fiber roasted snacks.": "మధ్యాహ్నం మరియు రాత్రి భోజనం మధ్య ఆకలి వేసింది. అధిక ఫైబర్ గల వేయించిన చిరుతిళ్లను చేర్చండి.",
  "2 Soft Whole Wheat Phulkas + Yellow Moong Dal + Bhindi Sabzi + Fresh Curd": "2 మెత్తని పుల్కాలు + పెసరపప్పు + బెండకాయ కూర + తాజా పెరుగు",
  "2 gluten-free millet rotis with cooling bottle gourd dal & fresh beetroot": "చల్లదనాన్నిచ్చే సొరకాయ పప్పు & తాజా బీట్‌రూట్‌తో 2 చిరుధాన్యాల రోటీలు",
  "Or Select Sample Discharge Cases (Test Real-Time OCR & Plan Preparation):": "లేదా నమూనా డిశ్చార్జ్ కేసులను ఎంచుకోండి:",
  "Profuse watery diarrhea (\"rice-water stools\"), rapid dehydration, nausea.": "తీవ్రమైన నీళ్ళ విరేచనాలు, వేగంగా నీరసం & డీహైడ్రేషన్, వికారం.",
  "Red meat, full-cream dairy, ghee, butter — accelerates plaque deposition.": "రెడ్ మీట్, ఫుల్ క్రీమ్ పాలు, నెయ్యి, వెన్న — రక్తనాళాల్లో కొవ్వు పేరుకుపోవడాన్ని పెంచుతాయి.",
  "Body temperature > 104°F, confusion, loss of consciousness, or seizures.": "శరీర ఉష్ణోగ్రత > 104°F, స్పృహ తప్పడం లేదా మూర్ఛ రావడం.",
  "Introduce from Day 4; chew slowly and ensure rotis are soft without oil.": "4వ రోజు నుండి ప్రారంభించండి; నూనె లేకుండా మెత్తని రోటీలను బాగా నమిలి తినండి.",
  "Whole wheat phulka, daliya, rolled oats — avoids post-meal sugar spikes.": "గోధుమ ఫుల్కా, గోధుమ రవ్వ, ఓట్స్ — భోజనం తర్వాత చక్కెర పెరగకుండా కాపాడుతాయి.",
  "2 phulkas with 100g tender chicken in onion-tomato-ginger gravy + salad": "ఉల్లి-టమోటా-అల్లం గ్రేవీలో 100 గ్రా మృదువైన చికెన్ కూరతో 2 ఫుల్కాలు + సలాడ్",
  "Empty and dry all air coolers, plant saucers, and discarded containers.": "ఎయిర్ కూలర్లు, పూల కుండీల కింద ప్లేట్లు మరియు ఖాళీ డబ్బాలలో నీరు లేకుండా ఎప్పటికప్పుడు ఆరబెట్టండి.",
  "Oatmeal, barley, brown rice — traps and eliminates bad LDL cholesterol.": "ఓట్స్, బార్లీ, బ్రౌన్ రైస్ — చెడు LDL కొలెస్ట్రాల్‌ను తగ్గిస్తాయి.",
  "Steamed Rice + Palak Dal (Spinach Lentils) + Carrot Beans Sabzi + Curd": "అన్నం + పాలకూర పప్పు + క్యారెట్ బీన్స్ కూర + పెరుగు",
  "Sleep under insecticide-treated bed nets or keep window meshes sealed.": "దోమతెరలు వాడండి లేదా కిటికీలకు మెష్ తలుపులు మూసి ఉంచండి.",
  "Patient successfully stabilized and cleared for planned home recovery.": "రోగి ఆరోగ్యం స్థిరపడి ఇంట్లో కోలుకోవడానికి అనుమతించబడింది.",
  "Instant sugar surges that paralyze white blood cell infection control.": "చక్కెరను అకస్మాత్తుగా పెంచి తెల్ల రక్త కణాల రోగనిరోధక శక్తిని బలహీనపరుస్తాయి.",
  "Limit white rice; prefer brown or red rice in small measured portions.": "తెల్ల అన్నం తగ్గించి తక్కువ పరిమాణంలో బ్రౌన్ లేదా రెడ్ రైస్ తీసుకోండి.",
  "Spiced Buttermilk (Chaas / Majjiga) with Roasted Jeera & Curry Leaves": "మసాలా మజ్జిగ (జీలకర్ర మరియు కరివేపాకుతో)",
  "1 medium bowl rice + generous palak dal + steamed carrot beans + dahi": "1 గిన్నె అన్నం + పాలకూర పప్పు + క్యారెట్ బీన్స్ కూర + పెరుగు",
  "Foods that aggravate blood sugar, blood pressure, or vascular health:": "రక్తంలో చక్కెర, రక్తపోటు లేదా ఆరోగ్యాన్ని దెబ్బతీసే ఆహారాలు:",
  "Beta-blocker reducing myocardial oxygen demand and stabilizing rhythm": "గుండె పనిభారం తగ్గించి గుండె లయను స్థిరపరిచే మందు",
  "Control portion size to avoid weight gain stressing recovering joint.": "బరువు పెరిగి కీలుపై ఒత్తిడి పడకుండా తక్కువ పరిమాణంలో తీసుకోండి.",
  "2 Phulkas + Low-Fat Paneer Bhurji + Toor Dal + Sliced Cucumber Salad": "2 పుల్కాలు + పనీర్ భూర్జీ + కందిపప్పు + కీరదోస సలాడ్",
  "1 bowl steamed rice with 1 piece fish in light curry + cabbage sabzi": "తేలికపాటి చేపల పులుసులో 1 ముక్క + క్యాబేజీ కూరతో 1 కప్పు ఆవిరి అన్నం",
  "1 soft phulka with generous light moong soup & crunchy roasted papad": "తేలికపాటి పెసర సూప్ & కాల్చిన అప్పడంతో 1 మెత్తని ఫుల్కా",
  "Notify regarding follow-ups extracted from your discharge summaries.": "డిశ్చార్జ్ సారాంశం నుండి డాక్టర్ పునఃపరిశీలన తేదీలను గుర్తుచేస్తుంది.",
  "Bring your 4-wheeled walker and supportive closed-toe walking shoes.": "మీ 4-చక్రాల వాకర్ మరియు పట్టు గల నడక షూలను తీసుకురండి.",
  "1 Soft Phulka + Large Bowl of Yellow Moong Dal Soup + Roasted Papad": "1 పుల్కా + పెద్ద గిన్నెడు పెసరపప్పు సూప్ + వేయించిన అప్పడం",
  "1 fish fillet lightly spiced with turmeric & pepper + 1 roti & soup": "పసుపు & మిరియాలతో తేలికగా వండిన 1 చేప ముక్క + 1 రోటీ & సూప్",
  "Inability to retain fluids, sunken eyes, dry mouth, or tachycardia.": "నీరు నిలవకపోవడం, లోతుకు పోయిన కళ్ళు, నోరు ఎండిపోవడం లేదా వేగవంతమైన గుండె స్పందన.",
  "Receive popups and voice alerts for scheduled prescription dosages.": "సూచించిన మందుల సమయాలకు పాప్‌అప్ మరియు వాయిస్ అలారాలను పొందండి.",
  "Acute Suppurative Appendicitis s/p 3-Port Laparoscopic Appendectomy": "తీవ్రమైన అపెండిసైటిస్ (3-పోర్ట్ లాపరోస్కోపిక్ అపెండెక్టమీ శస్త్రచికిత్స తర్వాత)",
  "Protects stomach lining from post-surgical antibiotics & analgesics": "శస్త్రచికిత్స తర్వాత యాంటీబయాటిక్స్ & నొప్పి మందుల నుండి కడుపు పొరను రక్షిస్తుంది",
  "Antiplatelet agent preventing blood clot formation inside the stent": "స్టెంట్ లోపల రక్తం గడ్డకట్టకుండా నిరోధించే మందు",
  "ACE inhibitor protecting heart muscle remodeling after heart attack": "గుండెపోటు తర్వాత గుండె కండరాన్ని బలోపేతం చేసే ACE ఇన్హిబిటర్",
  "Low sugar, low GI carbs, and high fiber to prevent glucose spikes.": "గ్లూకోజ్ పెరగకుండా నిరోధించడానికి తక్కువ చక్కెర, తక్కువ జీఐ కార్బోహైడ్రేట్లు మరియు అధిక ఫైబర్.",
  "Rich in natural selenium, zinc, and iodine for healthy metabolism.": "ఆరోగ్యకరమైన జీవక్రియ కోసం సహజ సెలీనియం, జింక్ మరియు అయోడిన్ సమృద్ధిగా ఉంటాయి.",
  "Steamed White Rice + Mild Yellow Moong Dal + Sautéed Gourd (Lauki)": "తెల్ల అన్నం + పెసరపప్పు + తేలికపాటి సొరకాయ కూర",
  "2 eggs scrambled with onions, tomatoes & green coriander + 2 rotis": "ఉల్లిపాయ, టమోటా & కొత్తిమీరతో చేసిన 2 గుడ్ల బుర్జీ + 2 రోటీలు",
  "Supported formats: PDF, JPG, JPEG, PNG, TXT (Max file size: 10 MB)": "మద్దతు ఫార్మాట్లు: PDF, JPG, JPEG, PNG, TXT (గరిష్ట సైజు: 10 MB)",
  "Demo OCR: Simulates optical packaging recognition & salt detection": "డెమో OCR: మందు ప్యాకేజింగ్ & సాల్ట్‌ను గుర్తిస్తుంది",
  "Boil drinking water for at least 3-5 minutes during monsoon weeks.": "వర్షాకాలంలో తాగునీటిని కనీసం 3-5 నిమిషాలు బాగా మరిగించి తాగండి.",
  "Protein-rich foods such as eggs, dal, curd and well-cooked chicken": "గుడ్లు, పప్పు, పెరుగు మరియు బాగా ఉడికించిన చికెన్ వంటి ప్రోటీన్ ఆహారం",
  "Gastric mucosal protection; prevents antibiotic stomach irritation": "కడుపు పొర రక్షణ; యాంటీబయాటిక్స్ వల్ల వచ్చే అసిడిటీని నివారిస్తుంది",
  "Boiled egg whites, steamed fish, moong dal — low in saturated fat.": "ఉడికించిన గుడ్డు తెల్లసొన, ఆవిరిపై ఉడికించిన చేప, పెసరపప్పు — తక్కువ కొవ్వు గల ప్రోటీన్.",
  "2 Soft Phulkas + Home-Style Chicken Curry (Low Oil) + Green Salad": "2 పుల్కాలు + ఇంటి చికెన్ కర్రీ (తక్కువ నూనె) + సలాడ్",
  "2 Boiled Egg Curry + 2 Whole Wheat Phulkas + Cucumber Onion Salad": "2 ఉడకబెట్టిన గుడ్ల కూర + 2 పుల్కాలు + ఉల్లిపాయ సలాడ్",
  "2 rotis with 75g crumbled paneer tossed with tomatoes & fresh dal": "2 రోటీలు + పనీర్ భూర్జీ + పప్పు",
  "Key Questions to Ask Your Pharmacist Before Purchasing a Generic:": "జెనెరిక్ మందు కొనుగోలు చేసే ముందు ఫార్మసిస్ట్‌ను అడగవలసిన ముఖ్య ప్రశ్నలు:",
  "Gentle on kidneys with controlled potassium, salt &amp; protein.": "నియంత్రిత పొటాషియం, ఉప్పు & ప్రోటీన్‌తో మూత్రపిండాలపై భారం లేకుండా సున్నితంగా ఉంటుంది.",
  "2 Jowar / Bajra Rotis + Lauki (Gourd) Chana Dal + Beetroot Salad": "2 జొన్న / సజ్జ రొట్టెలు + సొరకాయ పప్పు + బీట్‌రూట్ సలాడ్",
  "Vegetable Dalia (Broken Wheat Khichdi) with Carrots, Peas & Curd": "గోధుమ రవ్వ కిచిడీ (క్యారెట్లు, బఠానీలు మరియు పెరుగు)",
  "1 medium bowl tempered with mustard seeds, curry leaves & ginger": "1 గిన్నె ఉప్మా (ఆవాలు, కరివేపాకు, అల్లం తిరగమాతతో)",
  "1 bowl warm comforting khichdi tempered with cumin & 1 bowl curd": "జీలకర్ర తాలింపు పెట్టిన 1 కప్పు వేడి కిచిడీ & 1 కప్పు పెరుగు",
  "Search food (e.g. Banana, Rice, Milk, Egg, Salt, Mango, Curd)...": "ఆహారం వెతకండి (ఉదా. అరటిపండు, అన్నం, పాలు, గుడ్డు, పెరుగు)...",
  "Limit white rice and maida; substitute with whole wheat phulkas.": "తెల్ల అన్నం & మైదా తగ్గించి గోధుమ ఫుల్కాలు తీసుకోండి.",
  "Low sodium, high potassium vegetables to keep BP in safe range.": "బీపీని సురక్షిత పరిధిలో ఉంచడానికి తక్కువ సోడియం, అధిక పొటాషియం కూరగాయలు.",
  "Felt completely satisfied. Keep tomorrow's meal portions as is.": "పూర్తిగా సంతృప్తిగా ఉంది. రేపటి భోజన పరిమాణాన్ని అలాగే ఉంచండి.",
  "Soft Steamed Idlis (3 pcs) + Vegetable Sambar + Coconut Chutney": "మెత్తని ఇడ్లీలు (3) + కూరగాయల సాంబార్ + కొబ్బరి చట్నీ",
  "2 Boiled Eggs with Black Pepper & 2 Whole Wheat Phulkas / Toast": "2 ఉడకబెట్టిన గుడ్లు (మిరియాల పొడితో) + 2 పుల్కాలు",
  "Light Steamed Fish (100g) + 1 Soft Phulka + Warm Moong Dal Soup": "ఆవిరి చేప (100 గ్రా) + 1 పుల్కా + పెసరపప్పు సూప్",
  "Controlled protein, regulated potassium & strict sodium balance": "పరిమిత ప్రొటీన్, నియంత్రిత పొటాషియం మరియు తక్కువ సోడియం",
  "Click ✎ to edit medicine/timing or ✕ to remove • Real-time sync": "మందు/సమయాన్ని మార్చడానికి ✎ క్లిక్ చేయండి లేదా తొలగించడానికి ✕ నొక్కండి",
  "Persistent vomiting, mucosal gum bleeding, or extreme lethargy.": "ఆగని వాంతులు, చిగుళ్ళ నుండి రక్తస్రావం లేదా తీవ్రమైన నీరసం.",
  "Shortness of breath, chest pressure, or fever lasting > 4 days.": "శ్వాస తీసుకోవడంలో ఇబ్బంది, ఛాతీలో బరువు లేదా 4 రోజులకు పైగా జ్వరం.",
  "Max 1 small cup daily; excess caffeine triggers hyper-motility.": "రోజుకు గరిష్టంగా 1 చిన్న కప్పు; అధిక కెఫీన్ కడుపులో చికాకు కలిగిస్తుంది.",
  "Fresh Methi (Fenugreek) Thepla / Rotis (2 pcs) with Fresh Curd": "మెంతి రోటీ / తెప్లా (2) + తాజా పెరుగు",
  "Steamed Rice + Home-Style Fish Curry + Cabbage Poriyal / Sabzi": "అన్నం + చేపల పులుసు + క్యాబేజీ కూర",
  "Boiled Sprouted Moong Chaat with Cucumber, Onion & Fresh Lemon": "మొలకెత్తిన పెసల చాట్ (కీరదోస, ఉల్లిపాయ, నిమ్మరసంతో)",
  "Spiced chicken breast cooked on tawa with 1 roti & clear broth": "పెనంపై కాల్చిన మసాలా చికెన్ బ్రెస్ట్‌తో 1 రోటీ & తేలికపాటి సూప్",
  "DASH dietary principles with low sodium & potassium rich foods": "తక్కువ ఉప్పు, పొటాషియం సమృద్ధిగా ఉండే బీపీ నియంత్రణ ఆహారం",
  "Apollo Multispecialty Hospital, Surgical OPD Block 3, Room 308": "అపోలో మల్టీస్పెషాలిటీ ఆసుపత్రి, సర్జికల్ ఓపీడీ బ్లాక్ 3, గది 308",
  "2 Soft Phulkas + Home-style Palak Paneer (Low Oil) + Warm Dal": "2 పుల్కాలు + పాలక్ పనీర్ (తక్కువ నూనె) + వేడి పప్పు",
  "1 medium plate with green peas, onions, peanuts & lemon juice": "1 ప్లేట్ పోహా (బఠానీలు, ఉల్లిపాయలు, నిమ్మరసంతో)",
  "2 golden crepes made from soaked moong dal with green chutney": "2 పెసరపప్పు దోశలు/చిల్లా + పచ్చడి",
  "2 soft whole wheat methi rotis with 1 small katori fresh dahi": "2 మెంతి రోటీలు + 1 చిన్న కప్పు పెరుగు",
  "1 cup steamed sprouts with chopped tomatoes, cucumber & lemon": "తరిగిన టమోటా, దోసకాయ & నిమ్మరసంతో 1 కప్పు ఉడికించిన మొలకలు",
  "2 slices whole grain bread with fresh cucumber, tomato & mint": "తాజా దోసకాయ, టమోటా & పుదీనాతో 2 హోల్ గ్రెయిన్ బ్రెడ్ ముక్కలు",
  "Antiplatelet agent; maintains blood flow to lower extremities": "రక్తం గడ్డకట్టకుండా కాళ్ళకు రక్త ప్రసరణ సజావుగా ఉంచుతుంది",
  "Night joint comfort allowing peaceful sleep without stiffness": "బిగుతు లేకుండా రాత్రి ప్రశాంతమైన నిద్ర కోసం కీళ్ళ నొప్పి నివారణ",
  "Gentle on kidneys with controlled potassium, salt & protein.": "నియంత్రిత పొటాషియం, ఉప్పు & ప్రోటీన్‌తో మూత్రపిండాలపై భారం లేకుండా సున్నితంగా ఉంటుంది.",
  "Handful of Soaked Almonds (6 pcs Badam) & 2 Walnuts (Akhrot)": "నానబెట్టిన బాదం (6) మరియు 2 అక్రోట్ ముక్కలు",
  "Whole Wheat Cucumber-Tomato Sandwich with Green Mint Chutney": "గోధుమ బ్రెడ్ శాండ్‌విచ్ (కీరదోస, టమాటా, పుదీనా చట్నీ)",
  "Soft Yellow Moong Dal Khichdi + 1 tsp Pure Ghee + Fresh Curd": "మెత్తని పెసరపప్పు కిచిడీ + 1 స్పూన్ నెయ్యి + పెరుగు",
  "Tawa Grilled Chicken (100g) + 1 Phulka + Warm Clear Veg Soup": "గ్రిల్డ్ చికెన్ (100 గ్రా) + 1 పుల్కా + వెజ్ సూప్",
  "1 bowl soft rice with light moong dal and bottle gourd sabzi": "తేలికపాటి పెసరపప్పు మరియు సొరకాయ కూరతో 1 కప్పు మెత్తని అన్నం",
  "Fever with shivering, dark colored urine, or yellowing eyes.": "వణుకుతో జ్వరం, ముదురు రంగు మూత్రం లేదా కళ్ళు పచ్చబడటం.",
  "Apply Betadine around edges and Mupirocin ointment on ulcer.": "అంచుల చుట్టూ బెటాడిన్ మరియు గాయంపై ముపిరోసిన్ ఆయింట్‌మెంట్ రాయండి.",
  "Stool softener; prevents straining and protects port sutures": "మలబద్ధకాన్ని నివారించి కుట్లపై ఒత్తిడి పడకుండా రక్షిస్తుంది",
  "Energy felt low. Need more wholesome roti/dal portion size.": "శక్తి తక్కువగా అనిపించింది. మరింత రోటీ/పప్పు పరిమాణం అవసరం.",
  "Yellow Moong Dal Chilla (2 pcs) with Mint Coriander Chutney": "పెసరపప్పు చిల్లా (2) + పుదీనా కొత్తిమీర చట్నీ",
  "Ragi (Finger Millet) Dosa (2 pcs) with Tomato Onion Chutney": "రాగి దోశ (2) + టమాటా ఉల్లిపాయ చట్నీ",
  "3 medium steamed idlis with 1 bowl sambar & 1 spoon chutney": "3 ఇడ్లీలు + 1 గిన్నె సాంబార్ + 1 స్పూన్ చట్నీ",
  "1 bowl wholesome cracked wheat with vegetables & small curd": "కూరగాయలతో చేసిన 1 కప్పు గోధుమ రవ్వ & చిన్న కప్పు పెరుగు",
  "Upload Hospital Discharge Report (PDF, Image Scan, or OCR):": "ఆసుపత్రి డిశ్చార్జ్ నివేదికను అప్‌లోడ్ చేయండి (PDF, ఫోటో లేదా OCR):",
  "Hospital Emergency: +91 80 2345 6789 | Ambulance: 108 / 112": "ఆసుపత్రి అత్యవసర నంబర్: +91 80 2345 6789 | అంబులెన్స్: 108 / 112",
  "Complete HbA1c test and bring your 4-times daily sugar log.": "HbA1c పరీక్ష చేయించి రోజువారీ షుగర్ రికార్డును తీసుకురండి.",
  "Midday antibiotic dose maintaining therapeutic blood levels": "రక్తంలో ఔషధ స్థాయిని నిలకడగా ఉంచే మధ్యాహ్న యాంటీబయాటిక్ మోతాదు",
  "Fortis Heart Institute, Non-Invasive Cardiac Lab, 1st Floor": "ఫోర్టిస్ హార్ట్ ఇన్‌స్టిట్యూట్, నాన్-ఇన్వేసివ్ కార్డియాక్ ల్యాబ్, 1వ అంతస్తు",
  "Manipal Hospital Orthopaedic Center, Joint Clinic Suite 101": "మణిపాల్ హాస్పిటల్ ఆర్థోపెడిక్ సెంటర్, జాయింట్ క్లినిక్ సూట్ 101",
  "Keep under 1 teaspoon (<5g/day) to prevent lower leg edema.": "కాళ్ళ వాపు రాకుండా రోజుకు 1 చెంచా (<5 గ్రా) లోపు ఉంచండి.",
  "Crispy Roasted Makhana (Foxnuts) with Turmeric & Rock Salt": "వేయించిన పూల్ మఖానా (పసుపు మరియు ఉప్పుతో)",
  "Roasted Bengal Gram (Bhuna Chana) + Hot Adrak (Ginger) Tea": "వేయించిన శనగలు + వేడి అల్లం టీ",
  "2 Soft Phulkas + Lauki (Bottle Gourd) Dal + Cucumber Salad": "2 పుల్కాలు + సొరకాయ పప్పు + కీరదోస సలాడ్",
  "Small bowl of roasted chana with hot ginger tea (no sugar)": "చక్కెర లేని వేడి అల్లం టీతో చిన్న కప్పు వేయించిన శనగలు",
  "Low glycemic index foods to prevent post-meal sugar spikes": "భోజనం తర్వాత షుగర్ పెరగకుండా నియంత్రించే తక్కువ గ్లైసెమిక్ ఆహారం",
  "Select any preset to scan & prepare all 7 clinical modules": "మొత్తం 7 సంరక్షణ విభాగాలను చూడటానికి నమూనాను ఎంచుకోండి",
  "Bring your official histopathology lab biopsy report copy.": "మీ అధికారిక హిస్టోపాథాలజీ బయాప్సీ నివేదిక కాపీని తీసుకురండి.",
  "Prevents gastric bleeding while taking dual blood thinners": "రక్తం పలచబరిచే మందుల వల్ల కడుపులో రక్తస్రావం రాకుండా రక్షిస్తుంది",
  "No medical issues. Standard wholesome balanced nutrition.": "ఎటువంటి వైద్య సమస్యలు లేవు. ప్రామాణిక పోషక సమతుల్య ఆహారం.",
  "Important Vitamin &amp; Mineral Alerts (Deficiency Risks)": "ముఖ్యమైన విటమిన్ & ఖనిజ హెచ్చరికలు (లోపాల ప్రమాదాలు)",
  "Vegetable Poha with Roasted Peanuts, Curry Leaves & Lemon": "కూరగాయల పోహా (వేరుశనగలు, కరివేపాకు, నిమ్మరసంతో)",
  "2 warm phulkas with gentle bottle gourd dal & fresh salad": "తేలికపాటి సొరకాయ పప్పు & తాజా సలాడ్‌తో 2 వేడి ఫుల్కాలు",
  "I felt completely satisfied and energetic (Maintain plan)": "నేను పూర్తిగా సంతృప్తిగా, ఉత్సాహంగా ఉన్నాను (ప్రణాళిక కొనసాగించండి)",
  "Personalized Post-Discharge Recovery & Medication Roadmap": "డిశ్చార్జ్ తర్వాత కోలుకోవడం & మందుల సమగ్ర మార్గదర్శి",
  "Always consult your doctor or pharmacist before switching": "మందులు మార్చే ముందు ఎల్లప్పుడూ మీ డాక్టర్ లేదా ఫార్మసిస్ట్‌ను సంప్రదించండి",
  "Increased redness, heat, swelling, or foul pus from wound": "గాయం ఎర్రబడటం, వేడి, వాపు లేదా చీము కారడం",
  "Zinc, Vitamin C & B-complex for wound tissue regeneration": "గాయం కణజాలం త్వరగా మానడానికి జింక్, విటమిన్ C & B-కాంప్లెక్స్",
  "Manipal Hospital, Rehabilitation & Hydrotherapy Gymnasium": "మణిపాల్ ఆసుపత్రి, రీహాబిలిటేషన్ & హైడ్రోథెరపీ వ్యాయామశాల",
  "Used to calculate your daily calorie and protein targets": "మీ రోజువారీ కేలరీలు మరియు ప్రోటీన్ లక్ష్యాలను లెక్కించడానికి ఉపయోగించబడుతుంది",
  "Masala Egg Bhurji (2 Eggs) with 2 Soft Whole Wheat Rotis": "మసాలా ఎగ్ భూర్జీ (2 గుడ్లు) + 2 మెత్తని గోధుమ రోటీలు",
  "2 whole eggs sprinkled with roasted jeera & black pepper": "2 గుడ్లు (జీలకర్ర, మిరియాల పొడితో)",
  "1 full bowl roasted with a drop of ghee & pinch of haldi": "చిటికెడు పసుపు, చుక్క నెయ్యితో వేయించిన 1 పూర్తి కప్పు",
  "Zero trans-fats, high soluble fiber, and heart-safe fats": "కొలెస్ట్రాల్ రహిత, అధిక పీచు మరియు గుండెకు మేలు చేసే కొవ్వులు",
  "Drag and drop your medical files here or click to browse": "మీ వైద్య ఫైళ్ళను ఇక్కడ లాగి వదలండి లేదా బ్రౌజ్ చేయండి",
  "4 daypart timelines (Morning, Afternoon, Evening, Night)": "4 సమయ విభాగాలు (ఉదయం, మధ్యాహ్నం, సాయంత్రం, రాత్రి)",
  "Search Across 318+ Verified Medications & Bioequivalents": "318+ ధృవీకరించిన మందులు & జెనెరిక్ ప్రత్యామ్నాయాలలో వెతకండి",
  "Select a Condition to View Comprehensive Dietary Advice:": "పూర్తి ఆహార సలహా చూడటానికి ఆరోగ్య పరిస్థితిని ఎంచుకోండి:",
  "Combined Guidance: Type 2 Diabetes + High Blood Pressure": "సంయుక్త మార్గదర్శకం: టైప్ 2 మధుమేహం + అధిక రక్తపోటు",
  "Get updates when high-risk monsoon/summer diseases peak.": "వర్షాకాలం/వేసవిలో వ్యాధులు పెరిగేటప్పుడు ముందస్తు సూచనలు పొందండి.",
  "Never walk barefoot; wear soft diabetic footwear always.": "ఎప్పుడూ చెప్పులు లేకుండా నడవకండి; మెత్తని డయాబెటిక్ చెప్పులు ధరించండి.",
  "Fresh fruits such as bananas, apples, papaya and oranges": "అరటిపండు, యాపిల్, బొప్పాయి మరియు నారింజ వంటి తాజా పండ్లు",
  "Anaerobic antibiotic eliminating deep abdominal bacteria": "పొట్ట లోపలి బ్యాక్టీరియాను తొలగించే యాంటీబయాటిక్",
  "Potent P2Y12 inhibitor preventing acute stent thrombosis": "స్టెంట్‌లో తక్షణ రక్తం గడ్డకట్టడాన్ని నిరోధించే ముఖ్యమైన మందు",
  "Limit olive/mustard oil to max 2 teaspoons (10ml) daily.": "రోజుకు గరిష్టంగా 2 చెంచాల (10 మి.లీ) ఆలివ్/ఆవ నూనె మాత్రమే వాడండి.",
  "Meals are automatically filtered to protect your health": "మీ ఆరోగ్యాన్ని కాపాడటానికి భోజనం స్వయంచాలకంగా ఫిల్టర్ చేయబడుతుంది",
  "Low saturated fats, no deep frying, high soluble fiber.": "తక్కువ సంతృప్త కొవ్వులు, వేయించినవి లేవు, అధిక కరిగే ఫైబర్.",
  "Warm Steamed Sweet Corn with Lemon Juice & Black Pepper": "ఉడికించిన స్వీట్ కార్న్ (నిమ్మరసం, మిరియాల పొడితో)",
  "2 crispy dark millet dosas with homemade tomato chutney": "2 రాగి దోశలు + టమాటా చట్నీ",
  "Scrambled eggs tossed with onions, tomatoes & coriander": "ఎగ్ భూర్జీ (ఉల్లిపాయలు, టమాటాలు, కొత్తిమీరతో)",
  "1 large glass freshly churned with roasted cumin & mint": "1 పెద్ద గ్లాసు మజ్జిగ (జీలకర్ర మరియు పుదీనాతో)",
  "I was still very hungry (Add +250 kcal snacks tomorrow)": "నాకు ఇంకా చాలా ఆకలిగా ఉంది (రేపు +250 క్యాలరీల స్నాక్ జోడించండి)",
  "AI Clinical Document Decoder & Post-Discharge Navigator": "వైద్య పత్రాల సరళీకరణ మరియు సంరక్షణ మార్గదర్శి",
  "Trans-fats that delay prosthetic joint tissue recovery.": "కృత్రిమ కీలు కణజాలం కోలుకోవడాన్ని ఆలస్యం చేసే ట్రాన్స్-ఫ్యాట్ పదార్థాలు.",
  "High purines and saturated fats; prefer plant proteins.": "అధిక ప్యూరిన్లు & కొవ్వులు ఉంటాయి; శాఖాహార ప్రోటీన్లను ఎంచుకోండి.",
  "Select Health Conditions (For Safe Food Customization)": "ఆరోగ్య పరిస్థితులను ఎంచుకోండి (సురక్షిత ఆహార అనుకూలీకరణ కోసం)",
  "Oats & Vegetable Upma with Carrots, Beans & Green Peas": "ఓట్స్ వెజిటబుల్ ఉప్మా (క్యారెట్లు, బీన్స్ మరియు బఠానీలతో)",
  "2 hard boiled eggs in mild home curry with 2 hot rotis": "తేలికపాటి ఇంటి మసాలాలో ఉడికించిన 2 కోడిగుడ్ల కూరతో 2 వేడి రోటీలు",
  "1 small bowl steamed corn seasoned with lemon & pepper": "నిమ్మరసం & మిరియాల పొడి వేసిన 1 చిన్న కప్పు ఉడికించిన మొక్కజొన్న గింజలు",
  "Sign in to access your health dashboard and reminders.": "మీ ఆరోగ్య డ్యాష్‌బోర్డ్ మరియు మందుల రిమైండర్‌లను చూడటానికి లాగిన్ చేయండి.",
  "I agree to MediSync Health Data Terms & Privacy Policy": "నేను మెడిసింక్ ఆరోగ్య డేటా నిబంధనలు మరియు గోప్యతా విధానానికి అంగీకరిస్తున్నాను",
  "Metabolism balancing, selenium & iodine rich nutrition": "జీవక్రియ సమతుల్యత, సెలీనియం మరియు అయోడిన్ పోషకాహారం",
  "Join MediSync to manage your personal & family health.": "మీ వ్యక్తిగత & కుటుంబ ఆరోగ్యాన్ని నిర్వహించుకోవడానికి మెడిసింక్‌లో చేరండి.",
  "Drag & Drop Clinical Documents Here or Click to Browse": "మీ వైద్య పత్రాలను ఇక్కడ లాగి వదలండి లేదా బ్రౌజ్ చేయడానికి క్లిక్ చేయండి",
  "mosquitoes breeding in stagnant freshwater containers.": "నిలిచిన మంచి నీటిలో పెరిగే దోమల ద్వారా వ్యాపిస్తుంది.",
  "Avoid raw unpeeled street vegetables and roadside ice.": "బయట తొక్క తీయని పచ్చి కూరగాయలు మరియు రోడ్డు పక్కన ఐస్ తీసుకోకండి.",
  "Cooked vegetables such as carrots, spinach and pumpkin": "బాగా ఉడికించిన క్యారెట్, పాలకూర మరియు గుమ్మడికాయ",
  "Midday pain relief for afternoon mobilization and rest": "మధ్యాహ్నం నడక మరియు విశ్రాంతికి నొప్పి నివారణ",
  "Chest Heaviness, Squeezing Pain or Shortness of Breath": "ఛాతీలో బరువు, పిండినట్లు నొప్పి లేదా శ్వాస ఆడకపోవడం",
  "Light home meals, healthy fats (nuts/seeds), low oil.": "తేలికపాటి ఇంటి భోజనం, ఆరోగ్యకరమైన కొవ్వులు (గింజలు/విత్తనాలు), తక్కువ నూనె.",
  "Important Vitamin & Mineral Alerts (Deficiency Risks)": "ముఖ్యమైన విటమిన్ & ఖనిజ హెచ్చరికలు (లోపాల ప్రమాదాలు)",
  "Analyzing medicine salts & bioequivalent databases...": "మందుల సాల్ట్స్ & జెనెరిక్ డేటాబేస్‌ను విశ్లేషిస్తోంది...",
  "the stricter medical limitation always takes priority": "కఠినమైన వైద్య పరిమితికే ఎల్లప్పుడూ ప్రాధాన్యత ఉంటుంది",
  "Gently clean ulcer with sterile Normal Saline (0.9%).": "నార్మల్ సెలైన్ (0.9%) తో గాయాన్ని మృదువుగా శుభ్రం చేయండి.",
  "Controls nocturnal and morning baseline blood glucose": "రాత్రి మరియు ఉదయపు రక్తంలో చక్కెర స్థాయిలను నియంత్రిస్తుంది",
  "Fresh Pink Guava Slices with a pinch of Chaat Masala": "తాజా జామకాయ ముక్కలు (చాట్ మసాలాతో)",
  "2 Soft Phulkas + 2 Egg Bhurji with Tomatoes & Onions": "2 పుల్కాలు + ఎగ్ భూర్జీ (టమాటాలు & ఉల్లిపాయలు)",
  "Access your 6 healthcare portals and health records.": "మీ 6 ఆరోగ్య సేవా విభాగాలు మరియు వైద్య రికార్డులను ఉపయోగించుకోండి.",
  "Post-Monsoon & Autumn Health Advisory (India Region)": "వర్షాకాల అనంతర & శరదృతువు ఆరోగ్య హెచ్చరిక (భారతదేశం)",
  "Maintains 24-hour continuous antiplatelet protection": "24 గంటల నిరంతర యాంటీప్లేట్‌లెట్ రక్షణను అందిస్తుంది",
  "Red-Flag Warning Signs - When to Seek Immediate Care": "ప్రమాద హెచ్చరిక సంకేతాలు - తక్షణమే ఆసుపత్రికి వెళ్ళండి",
  "Tailored Indian Diet Plan for Vegetarian • Diabetes": "శాకాహారం • మధుమేహం కోసం ప్రత్యేక భారతీయ ఆహార ప్రణాళిక",
  "Fresh Tender Coconut Water (Nariyal Pani / Elaneer)": "తాజా కొబ్బరి బొండం నీరు (సహజ ఎలక్ట్రోలైట్లు)",
  "I felt too full / heavy (Reduce -150 kcal tomorrow)": "కడుపు చాలా నిండుగా/బరువుగా ఉంది (రేపు -150 క్యాలరీలు తగ్గించండి)",
  "Wear comfortable walking clothes and flat sneakers.": "నడవడానికి సౌకర్యవంతమైన దుస్తులు మరియు ఫ్లాట్ షూస్ ధరించండి.",
  "2 phulkas with pureed spinach & fresh paneer cubes": "పాలకూర గ్రేవీ & తాజా పనీర్ ముక్కలతో 2 ఫుల్కాలు",
  "Personalized Daily Indian Diet & Nutrition Planner": "వ్యక్తిగతీకరించిన రోజువారీ భారతీయ ఆహార ప్రణాళిక",
  "Wholesome home diet for general vitality & fitness": "సాధారణ ఆరోగ్యం మరియు ఉల్లాసం కోసం సమతుల్య ఇంటి భోజనం",
  "Step 4: End-of-Day Nutritional & Deficiency Report": "దశ 4: రోజు ముగింపు పోషకాహార & లోపాల నివేదిక",
  "View End-of-Day Nutrition &amp; Deficiency Report": "రోజు ముగింపు పోషకాహార & లోపాల నివేదికను వీక్షించండి",
  "Anti-inflammatory home meals for cardiac recovery": "గుండె కోలుకోవడానికి సహకరించే తేలికపాటి ఇంటి భోజనం",
  "Verbatim text recognized from discharge paperwork": "డిశ్చార్జ్ పత్రం నుండి గుర్తించబడిన అసలు టెక్స్ట్",
  "or browse files from your device (PNG, JPG, WebP)": "లేదా మీ పరికరం నుండి ఫైల్ ఎంచుకోండి (PNG, JPG, WebP)",
  "2026 MediSync. Your Personal Healthcare Companion": "2026 మెడిసింక్. మీ వ్యక్తిగత ఆరోగ్య సహచరుడు",
  "City General Hospital, Endocrine Clinic, Room 112": "సిటీ జనరల్ ఆసుపత్రి, ఎండోక్రైన్ క్లినిక్, గది 112",
  "Oral blood sugar regulation & insulin sensitivity": "నోటి ద్వారా చక్కెర నియంత్రణ & ఇన్సులిన్ పనితీరు మెరుగుదల",
  "After Dinner (Dose 2 of 2 - Exactly 12h interval)": "రాత్రి భోజనం తర్వాత (మోతాదు 2 / 2 - సరిగ్గా 12 గంటల తేడాతో)",
  "Sudden Calf Pain, Redness or Hardness (DVT Alert)": "అకస్మాత్తుగా పిక్క నొప్పి, ఎరుపు లేదా గట్టిపడటం (DVT హెచ్చరిక)",
  "Persistent Vomiting or Inability to Retain Fluids": "ఆగని వాంతులు లేదా ద్రవాలు నిలవకపోవడం",
  "Daily Indian Diet & Therapeutic Nutrition Roadmap": "రోజువారీ భారతీయ ఆహారం & ఆరోగ్య పోషకాహార మార్గదర్శి",
  "Very Active (Heavy manual work / intense sports)": "అధిక చురుకుదనం (కఠిన శారీరక శ్రమ / క్రీడలు)",
  "Pick any equally healthy Indian home dish below:": "క్రింది సమాన ఆరోగ్యకరమైన భారతీయ ఇంటి వంటకాల నుండి ఏదైనా ఎంచుకోండి:",
  "Your Comprehensive Personal Healthcare Companion": "మీ సమగ్ర వ్యక్తిగత ఆరోగ్య మరియు సంరక్షణ సహచరుడు",
  "MediSync - Indian Daily Diet & Nutrition Planner": "మెడిసింక్ - రోజువారీ భారతీయ ఆహార & పోషకాహార ప్రణాళిక",
  "10:00 PM Bedtime (Abdomen or Thigh, rotate site)": "రాత్రి 10:00 పడుకునే ముందు (పొత్తికడుపు లేదా తొడ భాగంలో స్థలం మారుస్తూ)",
  "Acceptable in small portions from Day 5 onwards.": "5వ రోజు నుండి చిన్న భాగాలుగా తీసుకోవచ్చు.",
  "End-of-Day Nutrition Gain &amp; Health Insights": "రోజు ముగింపు పోషకాహార ప్రయోజనాలు & ఆరోగ్య సమాచారం",
  "Fresh Crisp Apple Slices with pinch of Cinnamon": "తాజా యాపిల్ ముక్కలు (దాల్చినచెక్క పొడితో)",
  "Tap each glass as you drink throughout the day!": "రోజంతా నీరు తాగినప్పుడల్లా గ్లాసుపై నొక్కండి!",
  "Once daily after breakfast (antiplatelet agent)": "రోజుకు ఒకసారి అల్పాహారం తర్వాత",
  "Once daily before breakfast (gastro-protection)": "రోజుకు ఒకసారి అల్పాహారానికి ముందు",
  "Wash hands thoroughly with soap for 20 seconds.": "సబ్బుతో కనీసం 20 సెకన్ల పాటు చేతులు శుభ్రంగా కడుక్కోండి.",
  "Prop right leg on pillows when seated/sleeping.": "కూర్చున్నప్పుడు/నిద్రించేటప్పుడు కుడి కాలిని దిండ్లపై ఉంచండి.",
  "ORS when experiencing dehydration or fluid loss": "డీహైడ్రేషన్ ఉన్నప్పుడు ORS ద్రావణం",
  "Night antibiotic coverage for incision recovery": "గాయం త్వరగా మానడానికి రాత్రి యాంటీబయాటిక్ మోతాదు",
  "Fortis Heart Institute, Cath Lab OPD, Suite 402": "ఫోర్టిస్ హార్ట్ ఇన్‌స్టిట్యూట్, క్యాథ్ ల్యాబ్ ఓపీడీ, సూట్ 402",
  "Severe Uncontrolled Pain Unrelieved by Medicine": "మందులతో తగ్గని తీవ్రమైన నొప్పి",
  "What You Consumed Today &amp; Nutrients Gained": "నేడు మీరు తిన్న ఆహారం & పొందిన పోషకాలు",
  "Daily Hunger Check: Did you feel hungry today?": "రోజువారీ ఆకలి తనిఖీ: ఈరోజు మీకు ఆకలి వేసిందా?",
  "Meal previews with 1-click equal nutrient swap": "1-క్లిక్ సమాన పోషకాల భోజన మార్పు",
  "Connect Your Phone to MediSync Telegram Alerts": "మీ ఫోన్‌ను మెడిసింక్ టెలిగ్రామ్ అలర్ట్‌లకు కనెక్ట్ చేయండి",
  "Analyzing document layout & clinical tokens...": "పత్రం అమరిక & వైద్య వివరాలను విశ్లేషిస్తోంది...",
  "5. Red-Flag Warning Signs (Return Immediately)": "5. ప్రమాద హెచ్చరిక సంకేతాలు (తక్షణమే ఆసుపత్రికి వెళ్ళండి)",
  "🔍 Can I Eat This? Instant Food Safety Checker": "🔍 నేను ఇది తినవచ్చా? తక్షణ ఆహార భద్రతా శోధన",
  "Oral antibiotic for right foot bacterial ulcer": "కుడి పాదపు బ్యాక్టీరియల్ గాయం కోసం యాంటీబయాటిక్",
  "Phosphoric acid in sodas leaches bone calcium.": "సోడాలలోని ఫాస్ఫారిక్ ఆమ్లం ఎముకల నుండి కాల్షియాన్ని తగ్గిస్తుంది.",
  "DAPT (Ticagrelor) • Wrist Care • Low-Salt DASH": "DAPT మందులు • మణికట్టు సంరక్షణ • తక్కువ ఉప్పు ఆహారం",
  "View End-of-Day Nutrition & Deficiency Report": "రోజు ముగింపు పోషకాహార & లోపాల నివేదికను చూడండి",
  "Mid-Morning Refreshment (11:00 AM – 11:30 AM)": "మధ్యాహ్నానికి ముందు అల్పాహారం (11:00 AM – 11:30 AM)",
  "Light on Kidneys • Low Potassium & Phosphorus": "కిడ్నీకి తేలిక • తక్కువ పొటాషియం",
  "MediSync - Your Personal Healthcare Companion": "మెడిసింక్ - మీ వ్యక్తిగత ఆరోగ్య సహచరుడు",
  "Medicine Reminders with Alarm & Tablet Photos": "అలారాలు మరియు టాబ్లెట్ ఫోటోలతో మందుల రిమైండర్లు",
  "Daily Diet Planner with Food Tracking & Swaps": "భారతీయ ఆహారం & నీటి ట్రాకర్‌తో రోజువారీ ఆహార ప్రణాళిక",
  "How Did You Feel Today? (Hunger Recalibrator)": "ఈరోజు మీకు ఎలా అనిపించింది? (ఆకలి రీకాలిబ్రేటర్)",
  "MediSync - Medicine Reminders & Tablet Alarms": "మెడిసింక్ - మందుల రిమైండర్లు & అలారాలు",
  "Web Audio synthesized chime & test alarm demo": "శబ్ద అలారం & టెస్ట్ అలారం డెమో",
  "Or Click a Sample Medicine Strip to Test OCR:": "లేదా OCR పరీక్ష కోసం నమూనా మందు స్ట్రిప్‌ను క్లిక్ చేయండి:",
  "Cover with sterile gauze; keep dry and clean.": "శుభ్రమైన గాజ్‌తో కప్పి పొడిగా, శుభ్రంగా ఉంచండి.",
  "Sudden chest tightness or shortness of breath": "అకస్మాత్తుగా ఛాతీ బిగుతు లేదా శ్వాస ఆడకపోవడం",
  "Sudden Shortness of Breath or Chest Tightness": "అకస్మాత్తుగా శ్వాస ఆడకపోవడం లేదా ఛాతీ బిగుతు",
  "Lean Proteins (Dal, Paneer, Steamed Fish/Egg)": "తక్కువ కొవ్వు ప్రోటీన్లు (పప్పు, పనీర్, చేప/గుడ్డు)",
  "General First-Aid & Emergency Action Guidance": "సాధారణ ప్రథమ చికిత్స & అత్యవసర సూచనలు",
  "Find Affordable Generic Medicine Equivalents": "సరసమైన జెనెరిక్ మందుల ప్రత్యామ్నాయాలను కనుగొనండి",
  "Prescription Dosing Schedule & Visual Alarms": "మందుల షెడ్యూల్ & దృశ్య అలారాలు",
  "End-of-day nutrient gain & deficiency report": "రోజువారీ పోషకాల లాభం & లోపాల నివేదిక",
  "Interactive instant food safety query search": "తక్షణ ఆహార భద్రతా శోధన",
  "Instant Optical Character Recognition Engine": "తక్షణ ఆప్టికల్ క్యారెక్టర్ రికగ్నిషన్ ఇంజిన్",
  "Prescribed Activity Restrictions & Durations": "సూచించిన విశ్రాంతి & కదలిక నియమాలు",
  "High fever, often with chills and shivering.": "తరచుగా చలి మరియు వణుకుతో కూడిన అధిక జ్వరం.",
  "City General Hospital, OPD Block B, Room 204": "సిటీ జనరల్ ఆసుపత్రి, ఓపీడీ బ్లాక్ B, గది 204",
  "End-of-Day Nutrition Gain & Health Insights": "రోజు ముగింపు పోషకాహార ప్రయోజనాలు & ఆరోగ్య సమాచారం",
  "Very Hungry &amp; Weak (Bohot Zyada Bhookh)": "చాలా ఎక్కువ ఆకలి & బలహీనత",
  "6 peeled soaked almonds and 2 walnut halves": "6 నానబెట్టిన బాదం మరియు 2 అక్రోట్ ముక్కలు",
  "Classic Indian Thali • Wholesome & Balanced": "సాంప్రదాయ భారతీయ భోజనం • సమతుల్య ఆహారం",
  "Very Light on Stomach • Promotes Good Sleep": "కడుపుకు చాలా తేలిక • మంచి నిద్రకు సహకారం",
  "Light Active (Daily Walking / Light Chores)": "తేలికపాటి శ్రమ (రోజువారీ నడక / ఇంటి పనులు)",
  "Interactive \"Can I Eat This?\" query checker": "ఇంటరాక్టివ్ \"నేను ఇది తినవచ్చా?\" శోధన",
  "3-tier Recommended, Limit & Avoid breakdown": "తినదగినవి, పరిమితంగా తినాల్సినవి & నివారించాల్సినవి",
  "Tablet photo presets & custom photo uploads": "టాబ్లెట్ ఫోటో ప్రీసెట్లు & ఫోటో అప్‌లోడ్లు",
  "Generate and print comprehensive Care Sheet": "పూర్తి సంరక్షణ పత్రాన్ని (Care Sheet) రూపొందించి ప్రింట్ చేయండి",
  "No prescriptions scheduled for this window.": "ఈ సమయంలో ఎటువంటి మందులు షెడ్యూల్ చేయబడలేదు.",
  "Demonstration data for educational purposes": "సమాచార మరియు అవగాహన కోసం ప్రదర్శన డేటా",
  "Seasonal Health Alerts & Disease Prevention": "కాలానుగుణ ఆరోగ్య హెచ్చరికలు & వ్యాధుల నివారణ",
  "Twice daily after meals (oral antidiabetic)": "రోజుకు రెండుసార్లు భోజనం తర్వాత",
  "Joint stiffness, especially in the morning.": "కీళ్ళు బిగుసుకుపోవడం (ముఖ్యంగా ఉదయం వేళ).",
  "Symptoms may become worse during flare-ups.": "వ్యాధి తీవ్రమైనప్పుడు లక్షణాలు పెరగవచ్చు.",
  "After Breakfast (Lifelong Stent Protection)": "అల్పాహారం తర్వాత (జీవితాంత స్టెంట్ రక్షణ)",
  "Incision Redness, Swelling or Foul Drainage": "గాయం వద్ద ఎరుపు, వాపు లేదా దుర్వాసన స్రావం",
  "Specialist Inpatient Treatment & Monitoring": "నిపుణుల ఆధ్వర్యంలో చికిత్స & పర్యవేక్షణ",
  "Prescribed medication per discharge summary": "డిశ్చార్జ్ సారాంశం ప్రకారం సూచించిన మందు",
  "Elective LSCS with Bilateral Tubal Ligation": "ఎలెక్టివ్ LSCS (సిజేరియన్) & ట్యూబల్ లిగేషన్",
  "5 Meds • 3 Port Care • High-Fiber Soft Diet": "5 మందులు • 3 పోర్ట్ సంరక్షణ • మెత్తని ఆహారం",
  "Daily Water Tracker (Pani Peene ka Record)": "రోజువారీ నీటి ట్రాకర్ (నీటి రికార్డు)",
  "What You Consumed Today & Nutrients Gained": "నేడు మీరు తిన్న ఆహారం & పొందిన పోషకాలు",
  "Natural Electrolytes • Hydrating & Cooling": "సహజ ఎలక్ట్రోలైట్లు • శరీరానికి చలువ",
  "High Iron & Protein • Satisfying & Healthy": "అధిక ఐరన్ & ప్రోటీన్ • సంపూర్ణ ఆరోగ్యం",
  "Very Light • Low Potassium for Kidney Care": "చాలా తేలిక • కిడ్నీ సంరక్షణకు తక్కువ పొటాషియం",
  "Extracted care plan & color-coded schedule": "సులభమైన సంరక్షణ ప్రణాళిక & మందుల సమయ పట్టిక",
  "In-browser live preview for PDF and images": "PDF మరియు ఫోటోల కోసం తక్షణ ప్రివ్యూ",
  "Take with a glass of water after breakfast": "అల్పాహారం తర్వాత ఒక గ్లాసు మంచి నీటితో వేసుకోండి",
  "🛡️ Clinical Precautions & Lifestyle Rules": "🛡️ వైద్య జాగ్రత్తలు & జీవనశైలి నియమాలు",
  "📋 Household Seasonal Prevention Checklist": "📋 ఇంటి కాలానుగుణ వ్యాధుల నివారణ జాబితా",
  "Soft rice, khichdi, dal and vegetable soup": "మెత్తని అన్నం, కిచిడీ, పప్పు మరియు కూరగాయల సూప్",
  "Dr. Anita Rao, MS (Podiatric & Wound Care)": "డాక్టర్ అనితా రావు, MS (పాదాల & గాయం సంరక్షణ నిపుణులు)",
  "2D-Echocardiogram & Cardiac Rehabilitation": "2D-ఎకోకార్డియోగ్రామ్ & గుండె పునరావాసం",
  "5. Emergency Red Flags (Call Doctor / 108)": "5. అత్యవసర హెచ్చరిక లక్షణాలు (వెంటనే డాక్టర్ / 108 కి కాల్ చేయండి)",
  "Your Physical Profile &amp; Dietary Habit": "మీ శారీరక ప్రొఫైల్ & ఆహారపు అలవాటు",
  "Tomorrow's Plan Calibrated &amp; Boosted!": "రేపటి ప్రణాళిక సర్దుబాటు చేయబడింది & పెంచబడింది!",
  "Fresh Sweet Papaya Slices (1 Medium Bowl)": "తాజా బొప్పాయి ముక్కలు (1 కప్పు)",
  "1 natural tender coconut (approx. 200 ml)": "1 కొబ్బరి బొండం నీరు (సుమారు 200 మి.లీ)",
  "1 whole ripe guava sliced with black salt": "1 జామకాయ ముక్కలు (ఉప్పుతో)",
  "Controls Blood Pressure • Light & Cooling": "రక్తపోటు నియంత్రణ • తేలికపాటి చలువ ఆహారం",
  "Private • Encrypted • Healthcare Standard": "వ్యక్తిగతం • ఎన్‌క్రిప్ట్ చేయబడింది • ఆరోగ్య ప్రమాణాలు",
  "Step 2: Medical Conditions & Health Goals": "దశ 2: వైద్య పరిస్థితులు & ఆరోగ్య లక్ష్యాలు",
  "Age, height, weight & condition profiling": "వయస్సు, ఎత్తు, బరువు & ఆరోగ్య స్థితి ప్రొఫైలింగ్",
  "Diabetes, BP, Kidney, Heart & Cholesterol": "మధుమేహం, బిపి, కిడ్నీ, గుండె & కొలెస్ట్రాల్",
  "Encrypted organization by category & date": "వర్గం & తేదీ వారీగా సురక్షిత నిర్వహణ",
  "Drag and drop your Discharge Summary here": "మీ డిశ్చార్జ్ సారాంశాన్ని ఇక్కడ లాగి వదలండి",
  "Important Medical & Prescription Guidance": "ముఖ్యమైన వైద్య & ప్రిస్క్రిప్షన్ మార్గదర్శకం",
  "MediSync - User Profile & Health Settings": "మెడిసింక్ - వినియోగదారు ప్రొఫైల్ & ఆరోగ్య సెట్టింగ్‌లు",
  "Weakness, tiredness and loss of appetite.": "నీరసం, అలసట మరియు ఆకలి లేకపోవడం.",
  "Warmth or redness around affected joints.": "కీళ్ళ చుట్టూ వేడిగా లేదా ఎర్రగా ఉండటం.",
  "Dr. Vikram Joshi, MD (Senior Diabetology)": "డాక్టర్ విక్రమ్ జోషి, MD (సీనియర్ మధుమేహ నిపుణులు)",
  "24-hour peakless basal glucose regulation": "24 గంటల పాటు చక్కెర స్థాయిని స్థిరంగా ఉంచే బేసల్ ఇన్సులిన్",
  "Persistent Vomiting or Inability to Drink": "ఆగని వాంతులు లేదా నీరు తాగలేకపోవడం",
  "Severe Abdominal Rigidity or Rebound Pain": "పొట్ట గట్టిపడటం లేదా తీవ్రమైన కడుపు నొప్పి",
  "Driving & Operating Machinery Restriction": "డ్రైవింగ్ & యంత్రాల వినియోగంపై పరిమితి",
  "We will increase tomorrow's meal plan by": "మేము రేపటి భోజన ప్రణాళికను పెంచుతాము",
  "Adjust Tomorrow's Diet to Satisfy Hunger": "ఆకలిని తీర్చడానికి రేపటి ఆహారాన్ని సర్దుబాటు చేయండి",
  "Today's Prescription Medication Schedule": "నేటి సూచించిన మందుల సమయ పట్టిక",
  "e.g. For blood sugar control after meals": "ఉదా. భోజనం తర్వాత షుగర్ నియంత్రణ కోసం",
  "Optical Scan Verification & Quick Editor": "స్కాన్ ధృవీకరణ & తక్షణ ఎడిటర్",
  "Three times daily after meals for 7 days": "7 రోజులు రోజుకు మూడుసార్లు భోజనం తర్వాత",
  "Reduced flexibility and range of motion.": "కీళ్ళ కదలిక తగ్గడం.",
  "Apollo Hospital, Gastro Suite, 2nd Floor": "అపోలో ఆసుపత్రి, గ్యాస్ట్రో సూట్, 2వ అంతస్తు",
  "Relieves surgical port incision soreness": "కుట్ల గాయం నొప్పి మరియు మంటను తగ్గిస్తుంది",
  "Fainting, Extreme Dizziness or Blackouts": "స్పృహ తప్పడం, తీవ్రమైన తలతిరగడం",
  "After Breakfast (Dose 1 of 2 - CRITICAL)": "అల్పాహారం తర్వాత (మోతాదు 1 / 2 - అత్యంత ముఖ్యం)",
  "Dr. Vani Rao & Ortho Rehabilitation Team": "డాక్టర్ వాణి రావు & ఆర్థో రీహాబ్ బృందం",
  "Sudden Shortness of Breath or Chest Pain": "అకస్మాత్తుగా శ్వాస ఆడకపోవడం లేదా ఛాతీ నొప్పి",
  "Primary Consultant Post-Discharge Review": "ప్రాథమిక వైద్యుల డిశ్చార్జ్ అనంతర సమీక్ష",
  "Extreme Dizziness, Fainting or Confusion": "తీవ్రమైన తలతిరగడం, స్పృహ తప్పడం లేదా గందరగోళం",
  "MediSync • Personalized Daily Diet Sheet": "మెడిసింక్ • వ్యక్తిగత రోజువారీ ఆహార పట్టిక",
  "Summary: Gentle Post-Discharge Nutrition": "సారాంశం: డిశ్చార్జ్ తర్వాత తేలికపాటి పోషకాహారం",
  "6 Meds • Saline Dressing • Diabetic Diet": "6 మందులు • సెలైన్ డ్రెస్సింగ్ • డయాబెటిక్ ఆహారం",
  "Rivaroxaban • Cryotherapy • Calcium Diet": "రివరోక్సాబాన్ • ఐస్ థెరపీ • కాల్షియం ఆహారం",
  "Moderately Active (Gym / Yoga 4-5 days)": "మధ్యస్థ చురుకుదనం (వారానికి 4-5 రోజులు యోగా/వ్యాయామం)",
  "Very Hungry & Weak (Bohot Zyada Bhookh)": "చాలా ఎక్కువ ఆకలి & బలహీనత",
  "Satisfying Home Breakfast • High Energy": "తృప్తికరమైన ఇంటి అల్పాహారం • అధిక శక్తి",
  "Understand Hospital Discharge Documents": "ఆసుపత్రి డిశ్చార్జ్ పత్రాలను సులభంగా అర్థం చేసుకోండి",
  "Moderate Active (1 Hour Brisk Exercise)": "మధ్యస్థ శ్రమ (1 గంట వ్యాయామం / యోగా)",
  "Very Active (Physical Labor / Athletes)": "అధిక శ్రమ (భారీ శారీరక శ్రమ / క్రీడలు)",
  "Save Today's Report to MediSync Profile": "నేటి నివేదికను ప్రొఫైల్‌లో భద్రపరచండి",
  "Brand vs Generic price comparison table": "బ్రాండ్ vs జెనెరిక్ ధరల పోలిక పట్టిక",
  "Test the Alarm System with Tablet Photo": "టాబ్లెట్ ఫోటోతో అలారం వ్యవస్థను పరీక్షించండి",
  "Afternoon Schedule (12:00 PM – 5:00 PM)": "మధ్యాహ్నం షెడ్యూల్ (12:00 PM – 5:00 PM)",
  "Available 24 hours a day, 7 days a week": "రోజులో 24 గంటలు, వారంలో 7 రోజులు అందుబాటులో ఉంటుంది",
  "Rice Kanji (Porridge) & Boiled Potatoes": "బియ్యం గంజి (జావ) & ఉడికించిన బంగాళాదుంపలు",
  "Night antibiotic dose for wound healing": "గాయం మానడానికి రాత్రి యాంటీబయాటిక్ మోతాదు",
  "Redness or Foul Drainage from Umbilicus": "బొడ్డు వద్ద ఎరుపు లేదా దుర్వాసన గల స్రావం",
  "No Gas (Flatus) or Bowel Movement > 48h": "48 గంటలకు పైగా గ్యాస్ లేదా మల విసర్జన లేకపోవడం",
  "Pain Radiating to Jaw, Left Arm or Back": "దవడ, ఎడమ చేయి లేదా వీపుకు పాకే నొప్పి",
  "Sudden Inability to Bend or Locked Knee": "మోకాలు వంగకపోవడం లేదా బిగుసుకుపోవడం",
  "Recovery & Healing Milestone Evaluation": "కోలుకోవడం & ఆరోగ్య పురోగతి పరీక్ష",
  "Days 4 – 7: Incision Healing & Mobility": "రోజులు 4 – 7: గాయం మానడం & కదలిక",
  "High Vegetarian Protein • Strong Bones": "శాకాహార ప్రోటీన్ • బలమైన ఎముకలు",
  "Step 3: Your Daily Indian Meal Routine": "దశ 3: మీ రోజువారీ భారతీయ భోజన ప్రణాళిక",
  "Discharge Summary Assistant - MediSync": "డిశ్చార్జ్ సారాంశ సహాయకుడు - మెడిసింక్",
  "e.g. Atorvastatin, Metformin, Dolo 650": "ఉదా. Atorvastatin, Metformin, Dolo 650",
  "MediSync - Seasonal Disease Prevention": "మెడిసింక్ - కాలానుగుణ వ్యాధుల నివారణ",
  "Numbness or Dark Discoloration of Foot": "పాదం మొద్దుబారడం లేదా నల్లబడటం",
  "Dr. Meera Nambiar & Cardiac Rehab Team": "డాక్టర్ మీరా నంబియార్ & కార్డియాక్ రీహాబ్ బృందం",
  "Unusual Bleeding (Gums, Urine, Stools)": "అసాధారణ రక్తస్రావం (చిగుళ్ళు, మూత్రం, మలం)",
  "Advanced Physiotherapy & Gait Analysis": "అడ్వాన్స్‌డ్ ఫిజియోథెరపీ & నడక విశ్లేషణ",
  "Post-Hospitalization Clinical Recovery": "ఆసుపత్రి డిశ్చార్జ్ తర్వాత వైద్య సంరక్షణ & కోలుకోవడం",
  "Clinical Admission & Diagnostic Workup": "ఆసుపత్రి చేరిక & రోగనిర్ధారణ పరీక్షలు",
  "Your Physical Profile & Dietary Habit": "మీ శారీరక ప్రొఫైల్ & ఆహారపు అలవాటు",
  "Sedentary (Desk work / light walking)": "తక్కువ శ్రమ (డెస్క్ పని / స్వల్ప నడక)",
  "Evening Snack (Chai &amp; Light Bite)": "సాయంత్రపు స్నాక్ (టీ & తేలికపాటి చిరుతిండి)",
  "Tomorrow's Plan Calibrated & Boosted!": "రేపటి ప్రణాళిక సర్దుబాటు చేయబడింది & పెంచబడింది!",
  "MediSync - Portal Selection Dashboard": "మెడిసింక్ - పోర్టల్ ఎంపిక డ్యాష్‌బోర్డ్",
  "Sedentary (Desk Job / Little Walking)": "శ్రమలేని (డెస్క్ జాబ్ / తక్కువ నడక)",
  "Savings calculator & medicine scanner": "పొదుపు లెక్కింపు & మందుల స్కానర్",
  "Drag-and-drop reports & prescriptions": "నివేదికలు & ప్రిస్క్రిప్షన్లను డ్రాగ్-అండ్-డ్రాప్ చేయండి",
  "Morning Schedule (6:00 AM – 12:00 PM)": "ఉదయం షెడ్యూల్ (6:00 AM – 12:00 PM)",
  "Raw Document Extracted OCR Transcript": "డాక్యుమెంట్ నుండి స్కాన్ చేసిన పూర్తి టెక్స్ట్",
  "🫀 High Blood Pressure (Hypertension)": "🫀 అధిక రక్తపోటు (హైపర్‌టెన్షన్)",
  "✓ Instant In-Browser Document Preview": "✓ తక్షణ ఇన్-బ్రౌజర్ డాక్యుమెంట్ ప్రివ్యూ",
  "infection spread through night-biting": "రాత్రిపూట కుట్టే దోమల ద్వారా వ్యాపించే",
  "Chest Heaviness or Squeezing Pressure": "ఛాతీలో బరువు లేదా పిండినట్లు నొప్పి",
  "Surgical Staple Removal & Check X-Ray": "సర్జికల్ స్టేపుల్స్ తొలగింపు & X-రే పరీక్ష",
  "Once Daily After Breakfast (CRITICAL)": "రోజుకు ఒకసారి అల్పాహారం తర్వాత (అత్యంత ముఖ్యం)",
  "High Spike in Temperature (> 100.5°F)": "అధిక జ్వరం పెరుగుదల (> 100.5°F)",
  "Non-Vegetarian (Eggs, Chicken, Fish)": "మాంసాహారం (గుడ్లు, చికెన్, చేపలు)",
  "Skipped Meals &amp; Missed Nutrients": "తప్పిన భోజనాలు & కోల్పోయిన పోషకాలు",
  "Full &amp; Energetic (Pet Bhara Hua)": "కడుపు నిండి ఉత్సాహంగా (తృప్తిగా)",
  "1 medium cup freshly cut ripe papaya": "1 కప్పు తాజా బొప్పాయి ముక్కలు",
  "Rich in Calcium & Iron • Bone Health": "కాల్షియం & ఐరన్ • ఎముకల బలం",
  "Brain & Memory • Good Fats for Heart": "మెదడు & జ్ఞాపకశక్తి • గుండెకు మేలు చేసే కొవ్వులు",
  "Quick & Light • High Quality Protein": "త్వరిత & తేలికపాటి • ఉత్తమ ప్రోటీన్",
  "Find Lower-Cost Generic Alternatives": "తక్కువ ధర జెనెరిక్ ప్రత్యామ్నాయాలు",
  "Step 1: Your Profile & Health Target": "దశ 1: మీ ప్రొఫైల్ & ఆరోగ్య లక్ష్యం",
  "Deficiency Alerts & Kitchen Remedies": "పోషకాల లోపాలు & వంటింటి చిట్కాలు",
  "Evening Schedule (5:00 PM – 9:00 PM)": "సాయంత్రం షెడ్యూల్ (5:00 PM – 9:00 PM)",
  "Toll-Free Emergency Medical Response": "ఉచిత అత్యవసర వైద్య సేవ",
  "3. Dietary Guidelines & Restrictions": "3. ఆహార నియమాలు & పరిమితులు",
  "Upload Medicine Strip / Prescription": "మందు స్ట్రిప్ / ప్రిస్క్రిప్షన్ అప్‌లోడ్ చేయండి",
  "Drag & drop medicine packaging photo": "మందు ప్యాకేజింగ్ ఫోటోను ఇక్కడ డ్రాగ్ చేయండి",
  "MediSync - Disease-Based Food Advice": "మెడిసింక్ - వ్యాధుల ఆధారిత ఆహార సలహా",
  "🌱 Non-Alcoholic Fatty Liver (NAFLD)": "🌱 ఫ్యాటీ లివర్ (కాలేయ కొవ్వు)",
  "EXCLUSIVE BREASTFEEDING FOR 6 MONTHS": "6 నెలల పాటు కేవలం తల్లిపాలు మాత్రమే పట్టండి",
  "Once daily at bedtime (subcutaneous)": "రోజుకు ఒకసారి రాత్రి పడుకునే ముందు",
  "Difficulty bending or moving joints.": "కీళ్ళను వంచడం లేదా కదపడంలో ఇబ్బంది.",
  "Shortness of Breath or Calf Swelling": "శ్వాస ఆడకపోవడం లేదా పిక్క వాపు",
  "Radial Puncture Swelling or Bleeding": "మణికట్టు గాయం వద్ద వాపు లేదా రక్తస్రావం",
  "Severe Calf Pain, Warmth or Swelling": "కాలి పిక్కలో తీవ్రమైన నొప్పి, వేడి లేదా వాపు",
  "Arterial Vasodilators & Antioxidants": "రక్తనాళాలను వెడల్పు చేసే యాంటీఆక్సిడెంట్లు",
  "General Recovery / Balanced Wellness": "సాధారణ కోలుకోవడం / సమతుల్య ఆరోగ్యం",
  "From Your Official Discharge Summary": "మీ అధికారిక డిశ్చార్జ్ సారాంశం నుండి",
  "A Little Hungry (Thodi Bhookh Lagi)": "కొద్దిగా ఆకలి వేసింది",
  "Morning Breakfast (Subah ka Nashta)": "ఉదయం అల్పాహారం (8:00 AM – 9:00 AM)",
  "Easy to Digest • Light & Energizing": "సులభంగా జీర్ణమవుతుంది • తేలికైన & శక్తివంతమైన",
  "High Protein • Blood Sugar Friendly": "అధిక ప్రోటీన్ • షుగర్ రోగులకు అనుకూలం",
  "Aids Digestion • High Vitamin A & C": "జీర్ణక్రియకు సహకారం • విటమిన్ ఎ & సి సమృద్ధి",
  "Gentle on Kidneys • Crisp & Filling": "కిడ్నీకి అనుకూలం • కడుపు నింపే ఆహారం",
  "High Fiber • Controls Morning Sugar": "అధిక పీచు • ఉదయపు షుగర్ నియంత్రణ",
  "Secure • Private • Cloud Sync Ready": "సురక్షితం • వ్యక్తిగతం • క్లౌడ్ సింక్ సిద్ధంగా ఉంది",
  "Night / Bedtime (9:00 PM – 6:00 AM)": "రాత్రి / పడుకునే ముందు (9:00 PM – 6:00 AM)",
  "Required Tests Before Doctor Visits": "డాక్టర్ సందర్శనకు ముందు అవసరమైన పరీక్షలు",
  "✓ 3-Tier Recommended, Limit & Avoid": "✓ తినదగినవి, పరిమితంగా తినాల్సినవి & నివారించాల్సినవి",
  "🟡 Foods to Limit (Portion Control)": "🟡 పరిమితంగా తీసుకోవలసిన ఆహారాలు",
  "Extracting medical entities (0%)...": "వైద్య వివరాలను గుర్తిస్తోంది (0%)...",
  "Coconut water and other safe fluids": "కొబ్బరి నీరు మరియు ఇతర సురక్షిత ద్రవాలు",
  "Fatigue in some types of arthritis.": "కొన్ని రకాల ఆర్థరైటిస్‌లో అలసట.",
  "Chronic Kidney Disease (Renal Care)": "దీర్ఘకాలిక కిడ్నీ వ్యాధి (కిడ్నీ సంరక్షణ)",
  "Sudden Chest Pain or Breathlessness": "అకస్మాత్తుగా ఛాతీ నొప్పి లేదా శ్వాస ఆడకపోవడం",
  "Sudden Breathlessness While Resting": "విశ్రాంతిలో ఉన్నప్పుడు అకస్మాత్తుగా ఊపిరి ఆడకపోవడం",
  "Continuous Drainage Soaking Bandage": "కట్టు తడిపేలా నిరంతర స్రావం",
  "Deep-Fried & Pro-Inflammatory Foods": "వేపుళ్ళు & వాపు కలిగించే ఆహారాలు",
  "4. Scheduled Follow-Up Appointments": "4. తదుపరి ఆసుపత్రి సందర్శన తేదీలు",
  "Manipal Hospital Orthopaedic Center": "మణిపాల్ హాస్పిటల్ ఆర్థోపెడిక్ సెంటర్",
  "Lightly Active (Daily 30 min walk)": "తేలికపాటి చురుకుదనం (రోజూ 30 నిమిషాల నడక)",
  "Vegetarian (Milk, Curd, Ghee, Dal)": "శాకాహారం (పాలు, పెరుగు, నెయ్యి, పప్పు)",
  "Vegan (Plant based only, No Dairy)": "వేగన్ (మొక్కల ఆధారిత ఆహారం మాత్రమే)",
  "Afternoon Lunch (Dopahar ka Khana)": "మధ్యాహ్న భోజనం (1:30 PM – 2:30 PM)",
  "Recommended Tomorrow Calorie Boost": "రేపటి కోసం సిఫార్సు చేయబడిన కేలరీల పెంపు",
  "Zero Oil Crunch • Sustained Energy": "నూనె లేని స్నాక్ • స్థిరమైన శక్తి",
  "Lean Protein • Light & No Bloating": "లీన్ ప్రోటీన్ • తేలికగా అరిగే ఆహారం",
  "Wholesome Lunch (Dopahar ka Khana)": "మధ్యాహ్న భోజనం (1:00 PM – 2:00 PM)",
  "Medicine Reminders & Tablet Alarms": "మందుల రిమైండర్లు & టాబ్లెట్ అలారాలు",
  "Generic Medicine Finder | MediSync": "జెనెరిక్ మందుల శోధన | మెడిసింక్",
  "Open @carebridge_medicinealert_bot": "@carebridge_medicinealert_bot తెరవండి",
  "Cloud Synced • Multi-Device Active": "క్లౌడ్ సింక్ చేయబడింది • మల్టీ-డివైస్ సిద్ధం",
  "Wound Care & Activity Restrictions": "గాయం సంరక్షణ & విశ్రాంతి నియమాలు",
  "Clinical Food & Nutrition Guidance": "వ్యాధుల ఆధారిత ఆహార & పోషకాహార మార్గదర్శి",
  "🦋 Thyroid Disorders (Hypothyroid)": "🦋 థైరాయిడ్ సమస్యలు (హైపోథైరాయిడ్)",
  "Your Personal Healthcare Companion": "మీ వ్యక్తిగత ఆరోగ్య సహచరుడు",
  "Right foot turns purple/black/cold": "కుడి పాదం నీలం/నలుపు లేదా చల్లగా మారడం",
  "Diarrhoea or abdominal discomfort.": "విరేచనాలు లేదా కడుపులో అసౌకర్యం.",
  "High Blood Pressure (Hypertension)": "అధిక రక్తపోటు (హైపర్‌టెన్షన్)",
  "Increased Redness, Swelling or Pus": "గాయం వద్ద ఎరుపు, వాపు లేదా చీము పెరగడం",
  "Fever > 101°F (38.3°C) with Chills": "జ్వరం > 101°F (38.3°C) తో పాటు వణుకు",
  "Natural Anti-Inflammatory Boosters": "సహజ వాపు నివారణ పదార్థాలు",
  "Evening Snack (Chai & Light Bite)": "సాయంత్రం చిరుతిండి (టీ సమయం 5:00 PM)",
  "Choose an Indian Dish Alternative": "ఒక ప్రత్యామ్నాయ భారతీయ వంటకాన్ని ఎంచుకోండి",
  "Select an Alternative Indian Meal": "మరొక ప్రత్యామ్నాయ భారతీయ భోజనాన్ని ఎంచుకోండి",
  "Cools Stomach • Natural Probiotic": "కడుపుకు చలువ • సహజ ప్రోబయోటిక్",
  "Healthy Egg Protein • Vitamin B12": "గుడ్డు ప్రోటీన్ • విటమిన్ బి12",
  "Cooling & Light • Keeps BP Normal": "చలువ చేసే ఆహారం • బీపీ సాధారణంగా ఉంచుతుంది",
  "MediSync - Medical Document Vault": "మెడిసింక్ - వైద్య రికార్డుల వాల్ట్",
  "Upload PDF, JPG & Hospital papers": "PDF, JPG & ఆసుపత్రి పత్రాలను అప్‌లోడ్ చేయండి",
  "Jan Aushadhi bioequivalent search": "జన్ ఔషధి సమానమైన మందుల శోధన",
  "Return to MediSync Main Dashboard": "మెడిసింక్ ప్రధాన డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి",
  "Uploaded Document Scanned Preview": "అప్‌లోడ్ చేసిన పత్రం ప్రివ్యూ",
  "Strictly 30 mins BEFORE breakfast": "అల్పాహారానికి 30 నిమిషాల ముందు",
  "Rotate injection sites; Keep cool": "ఇంజెక్షన్ స్థలాన్ని మార్చుతూ వేయండి; చల్లగా ఉంచండి",
  "Medicine Reminders & Audio Alerts": "మందుల రిమైండర్లు & వాయిస్ అలారాలు",
  "📥 Download My Health Data (JSON)": "📥 నా ఆరోగ్య డేటాను డౌన్‌లోడ్ చేయండి (JSON)",
  "Avoid driving for 1 week minimum.": "కనీసం 1 వారం పాటు వాహనాలు నడపవద్దు.",
  "080-4567-8900 (Hospital Casualty)": "080-4567-8900 (ఆసుపత్రి క్యాజువాలిటీ)",
  "Browse All 16+ Verified Medicines": "అన్ని ధృవీకరించిన మందులను చూడండి",
  "High Cholesterol (Hyperlipidemia)": "అధిక కొలెస్ట్రాల్ (హైపర్‌లిపిడెమియా)",
  "Jaundice & Hepatitis (Liver Care)": "కామెర్లు & హెపటైటిస్ (కాలేయ సంరక్షణ)",
  "Non-Alcoholic Fatty Liver (NAFLD)": "ఫ్యాటీ లివర్ (కాలేయ కొవ్వు)",
  "Severe Headache or Vision Changes": "తీవ్రమైన తలనొప్పి లేదా దృష్టిలో మార్పులు",
  "Strictly 30 Mins Before Breakfast": "తప్పనిసరిగా అల్పాహారానికి 30 నిమిషాల ముందు",
  "Post-PTCA Cardiology Review & ECG": "PTCA తర్వాత కార్డియాలజీ సమీక్ష & ECG",
  "Dr. Pradeep Shenoy, MS Ortho, MCh": "డాక్టర్ ప్రదీప్ షెనాయ్, MS ఆర్థో, MCh",
  "Days 1 – 3: Acute Recovery & Rest": "రోజులు 1 – 3: తక్షణ విశ్రాంతి & కోలుకోవడం",
  "Week 2 & Beyond: Gradual Normalcy": "2వ వారం & ఆ తర్వాత: సాధారణ స్థితికి రావడం",
  "1. Prescribed Medication Schedule": "1. సూచించిన మందుల సమయపట్టిక",
  "Scheduled Indian Meals & Portions": "రోజువారీ భారతీయ భోజన సమయపట్టిక",
  "Recommended Indian Dish & Portion": "సూచించిన భారతీయ వంటకం & పరిమాణం",
  "Fortis Heart & Vascular Institute": "ఫోర్టిస్ హార్ట్ & వాస్కులర్ ఇన్‌స్టిట్యూట్",
  "Skipped Meals & Missed Nutrients": "తప్పిన భోజనాలు & కోల్పోయిన పోషకాలు",
  "Full & Energetic (Pet Bhara Hua)": "కడుపు నిండి ఉత్సాహంగా (తృప్తిగా)",
  "High Iron & Calcium • Fiber Rich": "అధిక ఐరన్ & కాల్షియం • పీచు సమృద్ధి",
  "Keep me logged in on this device": "ఈ పరికరంలో నన్ను లాగిన్ చేసి ఉంచండి",
  "🌙 Night / Bedtime (9 PM - 6 AM)": "🌙 రాత్రి / పడుకునే ముందు (9 PM - 6 AM)",
  "2. Wound Care & Hygiene Protocol": "2. గాయం సంరక్షణ & పరిశుభ్రత నియమాలు",
  "Bedtime (Subcutaneous injection)": "రాత్రి పడుకునే ముందు (ఇంజెక్షన్)",
  "Find Generic Alternatives & Save": "జెనెరిక్ మందుల ప్రత్యామ్నాయాలను కనుగొని పొదుపు చేయండి",
  "✓ Dual-Condition Conflict Matrix": "✓ ద్వంద్వ ఆరోగ్య పరిస్థితుల ఆహార సమన్వయం",
  "Dual-Condition Dietary Consensus": "ద్వంద్వ ఆరోగ్య పరిస్థితుల ఆహార ఏకాభిప్రాయం",
  "National Health Helpline (MoHFW)": "జాతీయ ఆరోగ్య హెల్ప్‌లైన్ (MoHFW)",
  "Swelling around affected joints.": "కీళ్ళ చుట్టూ వాపు.",
  "Surgical Gastroenterology Review": "సర్జికల్ గ్యాస్ట్రోఎంటరాలజీ సమీక్ష",
  "10:00 PM Bedtime with Warm Water": "రాత్రి 10:00 పడుకునే ముందు గోరువెచ్చని నీటితో",
  "Fever > 101°F (38.3°C) or Chills": "జ్వరం > 101°F (38.3°C) లేదా వణుకు",
  "Red Alert — Dial 108 / Emergency": "ప్రమాద హెచ్చరిక — వెంటనే 108 / అత్యవసర సేవకు కాల్ చేయండి",
  "Potassium & Magnesium Vegetables": "పొటాషియం & మెగ్నీషియం గల కూరగాయలు",
  "100% Everyday Indian Home Meals": "100% రోజువారీ భారతీయ ఇంటి భోజనం",
  "Balanced Calories &amp; Protein": "సమతుల్య కేలరీలు & ప్రోటీన్",
  "1 medium apple sliced with peel": "1 యాపిల్ ముక్కలు",
  "Heart Healthy • Natural Omega-3": "గుండెకు రక్షణ • సహజ ఒమేగా-3",
  "High Fiber • Keeps Sugar Stable": "అధిక పీచు • షుగర్ స్థిరంగా ఉంచుతుంది",
  "Filling & Fresh • Good Vitamins": "తాజా ఆహారం • మంచి విటమిన్లు",
  "Indian Diet & Nutrition Planner": "భారతీయ ఆహార & పోషకాహార ప్రణాళిక",
  "Non-Vegetarian (Chicken & Fish)": "మాంసాహారం (చికెన్ & చేపలు)",
  "Search by brand or salt name...": "బ్రాండ్ లేదా సాల్ట్ పేరుతో శోధించండి...",
  "3️⃣ Automatic reminders active!": "3️⃣ ఆటోమేటిక్ రిమైండర్లు ప్రారంభం!",
  "Clinical Purpose / Doctor Notes": "వైద్య ప్రయోజనం / డాక్టర్ గమనికలు",
  "Confirm & Refresh Recovery Plan": "నిర్ధారించి ప్రణాళికను అప్‌డేట్ చేయండి",
  "All Categories (318+ Medicines)": "అన్ని వర్గాలు (318+ మందులు)",
  "💧 Chronic Kidney Disease (CKD)": "💧 దీర్ఘకాలిక కిడ్నీ వ్యాధి (CKD)",
  "Coconut Water & Electrolyte ORS": "కొబ్బరి నీరు & ORS ఎలక్ట్రోలైట్లు",
  "Thyroid Disorders (Hypothyroid)": "థైరాయిడ్ సమస్యలు (హైపోథైరాయిడ్)",
  "Numbness, Tingling or Foot Drop": "పాదం మొద్దుబారడం, తిమ్మిరి లేదా కిందికి వేలాడటం",
  "— Outpatient Consultation Suite": "— ఓపీడీ (OPD) కన్సల్టేషన్ విభాగం",
  "No Strenuous Lifting or Bending": "బరువులు ఎత్తడం లేదా ఎక్కువగా వంగడం నిషేధం",
  "Steamed Fermented Carbohydrates": "ఆవిరిపై ఉడికించిన తేలికపాటి ఆహారం",
  "Clean Protein for Ulcer Healing": "గాయం మానడానికి స్వచ్ఛమైన ప్రోటీన్",
  "Hormone Balance & Complex Carbs": "హార్మోన్ సమతుల్యత & సంక్లిష్ట కార్బోహైడ్రేట్లు",
  "High Protein • Muscle Strength": "అధిక ప్రోటీన్ • కండరాల బలం",
  "Rich in Fiber • Heart Friendly": "పీచు సమృద్ధి • గుండెకు మేలు",
  "Low Sodium • Heart Safe & Lean": "తక్కువ ఉప్పు • గుండెకు సురక్షితం",
  "🔔 Enable Alarm Sound & Alerts": "🔔 అలారం శబ్దం & అలర్ట్‌లను ఆన్ చేయండి",
  "Uploaded tablet photo attached": "అప్‌లోడ్ చేసిన టాబ్లెట్ ఫోటో జతచేయబడింది",
  "Change Language / భాష మార్చండి": "భాష మార్చండి",
  "👤 Patient Name & Demographics": "👤 రోగి పేరు & వివరాలు",
  "2. Wound Care Protocol (Daily)": "2. రోజువారీ గాయం సంరక్షణ పద్ధతి",
  "📋 Summary (Discharge Summary)": "📋 సారాంశం (డిశ్చార్జ్ సారాంశం)",
  "🔒 256-Bit Cryptographic Vault": "🔒 256-బిట్ ఎన్‌క్రిప్టెడ్ సురక్షిత వాల్ట్",
  "Verified Discharge Medications": "ధృవీకరించబడిన డిశ్చార్జ్ మందులు",
  "AVOID LIFTING OF HEAVY WEIGHTS": "బరువైన వస్తువులు ఎత్తవద్దు",
  "Fever > 101°F or severe chills": "జ్వరం > 101°F లేదా తీవ్రమైన వణుకు",
  "Musculoskeletal & Inflammatory": "కీళ్ళు & వాపు సంరక్షణ",
  "Plenty of clean drinking water": "తగినంత శుభ్రమైన తాగునీరు",
  "PCOD / PCOS (Hormonal Balance)": "PCOD / PCOS (హార్మోన్ సమతుల్యత)",
  "Clean Cardioprotective Protein": "గుండెకు రక్షణనిచ్చే స్వచ్ఛమైన ప్రోటీన్",
  "Ultra-Processed Packaged Foods": "ప్యాకెట్ ప్రాసెస్డ్ ఆహారాలు",
  "Apollo Multispecialty Hospital": "అపోలో మల్టీస్పెషాలిటీ ఆసుపత్రి",
  "High Cholesterol (Heart Care)": "అధిక కొలెస్ట్రాల్ (గుండె సంరక్షణ)",
  "Iron Rich • Wholesome & Quick": "ఐరన్ సమృద్ధిగా • సంపూర్ణ & శీఘ్ర పోషకాలు",
  "Heart Healthy • Rich in Fiber": "గుండెకు మేలు • పీచు పదార్థ సమృద్ధి",
  "Low Sodium • Crispy & Healthy": "తక్కువ ఉప్పు • ఆరోగ్యకరమైన స్నాక్",
  "100% Home Cooked Indian Meals": "100% ఇంట్లో వండిన భారతీయ భోజనం",
  "+ Add Medicine & Tablet Photo": "+ కొత్త మందు & ఫోటోను జోడించండి",
  "📸 Your Uploaded Tablet Photo": "📸 మీరు అప్‌లోడ్ చేసిన టాబ్లెట్ ఫోటో",
  "📷 Upload Custom Tablet Photo": "📷 మీ టాబ్లెట్ ఫోటోను అప్‌లోడ్ చేయండి",
  "Verified Patient Case Details": "ధృవీకరించబడిన రోగి కేసు వివరాలు",
  "Review Red-Flag Warning Signs": "హెచ్చరిక సంకేతాలు చూడండి",
  "MediSync • Patient Care Sheet": "మెడిసింక్ • రోగి సంరక్షణ పత్రం",
  "3. Activity & Movement Limits": "3. శారీరక శ్రమ & కదలిక నియమాలు",
  "4. Scheduled Follow-up Visits": "4. డాక్టర్ ఫాలో-అప్ సందర్శనలు",
  "Upload Medicine Image / Strip": "మందు స్ట్రిప్ / ఫోటోను అప్‌లోడ్ చేయండి",
  "🔴 Foods to Avoid (High Risk)": "🔴 పూర్తిగా నివారించవలసిన ఆహారాలు",
  "Secure Medical Document Vault": "సురక్షిత వైద్య రికార్డుల వాల్ట్",
  "After Breakfast (Dose 1 of 2)": "అల్పాహారం తర్వాత (మోతాదు 1 / 2)",
  "After Breakfast (Dose 1 of 3)": "అల్పాహారం తర్వాత (మోతాదు 1 / 3)",
  "Surgical OPD Port Site Review": "సర్జికల్ ఓపీడీ కుట్ల పరిశీలన",
  "Dr. Rajeshwari Nair, MS, FMAS": "డాక్టర్ రాజేశ్వరి నాయర్, MS, FMAS",
  "Refined White Sugars & Sweets": "శుద్ధి చేసిన తెల్ల చక్కెర & స్వీట్లు",
  "Kidney Friendly (Renal Safe)": "కిడ్నీ అనుకూలమైనది (రెనల్ సేఫ్)",
  "Generate My Indian Diet Plan": "నా భారతీయ ఆహార ప్రణాళికను రూపొందించండి",
  "Today's Indian Meal Schedule": "నేటి భారతీయ భోజన షెడ్యూల్",
  "Night Dinner (Raat ka Khana)": "రాత్రి భోజనం (8:00 PM – 9:00 PM)",
  "Controls Sugar • Healthy Gut": "షుగర్ నియంత్రణ • జీర్ణకోశ ఆరోగ్యం",
  "Very High Fiber • Sugar Safe": "అధిక పీచు పదార్థం • షుగర్‌కు సురక్షితం",
  "Upcoming Review Appointments": "రాబోయే వైద్య సమీక్షలు",
  "Uploaded Reports & Lab Vault": "అప్‌లోడ్ చేసిన ల్యాబ్ నివేదికలు",
  "Affordable Generic Medicines": "సరసమైన జెనెరిక్ మందులు",
  "Bioequivalent Savings Portal": "సరసమైన మందుల పొదుపు పోర్టల్",
  "Edit Clinical Details & Meds": "వివరాలు & మందులు మార్చండి",
  "1. Daily Medication Schedule": "1. రోజువారీ మందుల సమయ పట్టిక",
  "🩺 Key Symptoms to Recognize": "🩺 గుర్తించవలసిన ముఖ్య లక్షణాలు",
  "🫀 High Cholesterol & Lipids": "🫀 అధిక కొలెస్ట్రాల్ & లిపిడ్లు",
  "Strictly Prohibited for Both": "రెండింటికీ పూర్తిగా నిషేధించబడినవి",
  "Cholera & Waterborne Illness": "కలరా & నీటి ద్వారా వచ్చే వ్యాధులు",
  "Heat Exhaustion & Heatstroke": "వడదెబ్బ & వేడి అలసట",
  "Doctor Appointment Reminders": "డాక్టర్ అపాయింట్‌మెంట్ రిమైండర్లు",
  "Inpatient Treatment Rendered": "ఆసుపత్రిలో అందించిన చికిత్స",
  "100% Same Active Composition": "100% అదే అసలు కంపోజిషన్",
  "Cheaper Generic Alternatives": "తక్కువ ధర జెనెరిక్ ప్రత్యామ్నాయాలు",
  "Ripe Bananas & Stewed Apples": "పండిన అరటిపండ్లు & ఉడికించిన యాపిల్",
  "Raw Salads & Unpeeled Fruits": "పచ్చి సలాడ్లు & తొక్క తీయని పండ్లు",
  "Chronic Kidney Disease (CKD)": "దీర్ఘకాలిక కిడ్నీ వ్యాధి (CKD)",
  "Scheduled Clinical Follow-up": "నిర్ణయించిన క్లినికల్ ఫాలో-అప్ సందర్శన",
  "Consistent Medication Timing": "మందులు సమయానికి తీసుకోవడం",
  "Sufficient Daytime Hydration": "పగటిపూట తగినంత నీరు తాగడం",
  "Bioavailable Calcium Sources": "సహజ కాల్షియం వనరులు",
  "Cardioprotective & Good Fats": "గుండె రక్షణ & మంచి కొవ్వులు",
  "Discharge Summary Diet Focus": "డిశ్చార్జ్ సారాంశ ఆహార సూచనలు",
  "Mid-Morning Snack (11:00 AM)": "మధ్యాహ్న ముందు చిరుతిండి (ఉదయం 11:00)",
  "Balanced Calories & Protein": "సమతుల్య కేలరీలు & ప్రోటీన్",
  "Custom Indian Diet Plan for": "ప్రత్యేక భారతీయ ఆహార ప్రణాళిక -",
  "Lean High Protein • Low Fat": "లీన్ ప్రోటీన్ • తక్కువ కొవ్వు",
  "Sugar Friendly & High Fiber": "చక్కెర నియంత్రణ & అధిక పీచు",
  "Healthy Heart Recovery Plan": "ఆరోగ్యకరమైన గుండె రికవరీ ప్రణాళిక",
  "Prescription Pill Reminders": "ప్రిస్క్రిప్షన్ మందుల రిమైండర్లు",
  "Recalibrate Tomorrow's Diet": "రేపటి ఆహార ప్రణాళికను సర్దుబాటు చేయండి",
  "Discharge Summary Assistant": "డిశ్చార్జ్ సారాంశ సహాయకుడు",
  "Demo Alarm Set! Ringing in:": "డెమో అలారం సిద్ధం! మోగడానికి:",
  "🔥 6-Day Consecutive Streak": "🔥 6 రోజుల వరుస క్రమబద్ధత",
  "With tablet photos & alerts": "టాబ్లెట్ ఫోటోలు & అలారాలతో",
  "🚨 MEDICATION ALARM RINGING": "🚨 మందుల అలారం మోగుతోంది",
  "☀️ Afternoon (12 PM - 5 PM)": "☀️ మధ్యాహ్నం (12 PM - 5 PM)",
  "Before Food (Empty Stomach)": "భోజనానికి ముందు (ఖాళీ కడుపుతో)",
  "High-Resolution Tablet View": "టాబ్లెట్ పూర్తి స్థాయి చిత్రం",
  "Important Reference Notice:": "ముఖ్యమైన సూచన గమనిక:",
  "General Clinical Suggestion": "సాధారణ వైద్య సలహా",
  "Universal Emergency Service": "సార్వత్రిక అత్యవసర సేవ",
  "No Matching Medicines Found": "సరిపోలిన మందులు కనుగొనబడలేదు",
  "Safe & Recommended for Both": "రెండింటికీ సురక్షితం & సిఫార్సు చేయబడినవి",
  "Guidance Divergence & Rules": "భిన్న నియమాలు & డాక్టర్ సూచనలు",
  "Seasonal Disease Prevention": "కాలానుగుణ వ్యాధుల నివారణ",
  "Personal Health Information": "వ్యక్తిగత ఆరోగ్య సమాచారం",
  "Portal Preferences & Alerts": "పోర్టల్ ప్రాధాన్యతలు & హెచ్చరికలు",
  "🩺 Clinical Nutrition Guide": "🩺 వైద్య పోషకాహార మార్గదర్శి",
  "Where food advice diverges,": "ఆహార సలహాలు వేరుగా ఉన్నప్పుడు,",
  "Patient Name & Demographics": "రోగి పేరు & వివరాలు",
  "Admission & Discharge Dates": "చేరిన మరియు డిశ్చార్జ్ తేదీలు",
  "Blood thinner / Circulation": "రక్తం గడ్డకట్టకుండా / రక్త ప్రసరణ",
  "Infectious Gastrointestinal": "జీర్ణకోశ ఇన్ఫెక్షన్ సంరక్షణ",
  "Chili, Pepper, Heavy Spices": "కారం, మిరియాలు, మసాలా వంటకాలు",
  "Wound Care Clinic Follow-up": "గాయం సంరక్షణ క్లినిక్ ఫాలో-అప్",
  "Anaerobic antibiotic dose 2": "యాంటీబయాటిక్ మోతాదు 2",
  "Dr. Alok Sengupta, DM, FACC": "డాక్టర్ అలోక్ సేన్‌గుప్తా, DM, FACC",
  "MediSync Specialty Hospital": "మెడిసింక్ స్పెషాలిటీ ఆసుపత్రి",
  "Specialist Follow-up Clinic": "నిపుణుల ఫాలో-అప్ క్లినిక్",
  "Tissue Regeneration Protein": "కణజాల పునర్నిర్మాణ ప్రోటీన్",
  "Fresh Fiber-Rich Vegetables": "తాజా పీచు గల కూరగాయలు",
  "Summary (Discharge Summary)": "సారాంశం (డిశ్చార్జ్ సారాంశం)",
  "Indian Daily Meal Protocol": "భారతీయ రోజువారీ భోజన ప్రణాళిక",
  "Morning Breakfast (Nashta)": "ఉదయపు అల్పాహారం (టిఫిన్)",
  "Wholesome Indian Home Diet": "సంపూర్ణ భారతీయ ఇంటి ఆహారం",
  "Clinical Discharge Summary": "వైద్య డిశ్చార్జ్ సారాంశం",
  "Local Everyday Ingredients": "స్థానికంగా లభించే నిత్య ఆహార పదార్థాలు",
  "Eggetarian (Includes Eggs)": "గుడ్లతో కూడిన శాకాహారం",
  "e.g. 500mg, 1 Tablet, 10ml": "ఉదా. 500mg, 1 టాబ్లెట్, 10ml",
  "Diagnosis & recovery guide": "వ్యాధి నిర్ధారణ & కోలుకునే మార్గదర్శి",
  "Recommended & restrictions": "తినదగినవి & నియమాలు",
  "Instant food safety search": "తక్షణ ఆహార భద్రత శోధన",
  "📋 View Extracted OCR Text": "📋 స్కాన్ చేసిన OCR టెక్స్ట్ చూడండి",
  "Call 108 / 112 Immediately": "వెంటనే 108 / 112 కి కాల్ చేయండి",
  "Secondary Health Condition": "రెండవ ఆరోగ్య పరిస్థితి",
  "🌡️ Typhoid Fever Recovery": "🌡️ టైఫాయిడ్ జ్వరం కోలుకోవడం",
  "Seasonal Health Advisories": "కాలానుగుణ ఆరోగ్య సలహాలు",
  "Primary Clinical Diagnosis": "ప్రధాన రోగ నిర్ధారణ",
  "Rest strictly for 2 weeks.": "2 వారాలు పూర్తిగా విశ్రాంతి తీసుకోండి.",
  "⚡ Becosules (Multivitamin)": "⚡ Becosules (మల్టీవిటమిన్)",
  "⚡ Liv 52 (Liver/Digestion)": "⚡ Liv 52 (కాలేయం/జీర్ణం)",
  "Joint pain and tenderness.": "కీళ్ళ నొప్పి మరియు తాకితే నొప్పి.",
  "Diabetologist Review Visit": "డయాబెటాలజిస్ట్ సమీక్ష సందర్శన",
  "After Dinner (Dose 2 of 2)": "రాత్రి భోజనం తర్వాత (మోతాదు 2 / 2)",
  "After Dinner (Dose 3 of 3)": "రాత్రి భోజనం తర్వాత (మోతాదు 3 / 3)",
  "Ongoing; keep insulin cool": "నిరంతరం; ఇన్సులిన్‌ను చల్లని ప్రదేశంలో (ఫ్రిజ్‌లో) ఉంచండి",
  "Table Salt & Hidden Sodium": "వంట ఉప్పు & దాగి ఉన్న సోడియం",
  "Slow-Release Complex Carbs": "నెమ్మదిగా జీర్ణమయ్యే పిండి పదార్థాలు",
  "Deep-Fried & Greasy Snacks": "వేపుళ్ళు & నూనె చిరుతిళ్ళు",
  "Discharge Summary Recovery": "డిశ్చార్జ్ సారాంశ కోలుకునే ఆహారం",
  "Condition-Tailored Safety": "ఆరోగ్య స్థితికి తగిన భద్రత",
  "Physical Activity Level *": "శారీరక శ్రమ స్థాయి *",
  "Diabetes (Sugar Friendly)": "మధుమేహం (షుగర్ అనుకూలమైనది)",
  "Blood Pressure (Low Salt)": "రక్తపోటు (తక్కువ ఉప్పు)",
  "Confirm &amp; Track Today": "ధృవీకరించి ఈరోజు ట్రాక్ చేయండి",
  "Save Daily Log to History": "రోజువారీ లాగ్‌ను హిస్టరీలో సేవ్ చేయండి",
  "Evening Snack (Chai-Time)": "సాయంత్రం చిరుతిండి (4:30 PM – 5:30 PM)",
  "Daily Indian Diet Planner": "రోజువారీ భారతీయ ఆహార & పోషకాహార ప్రణాళిక",
  "Simple Health Terminology": "సరళమైన ఆరోగ్య వివరణలు",
  "🥗 Macro & Calorie Engine": "🥗 పోషకాహార & క్యాలరీ ఇంజిన్",
  "Disease-Based Food Advice": "వ్యాధుల ఆధారిత ఆహార సలహా",
  "Speak timetable in Telugu": "తెలుగులో టైమ్‌టేబుల్ వినండి",
  "🔔 Interactive Demo Alarm": "🔔 డెమో అలారం పరీక్ష",
  "🌅 Morning (6 AM - 12 PM)": "🌅 ఉదయం (6 AM - 12 PM)",
  "Scanning package label...": "ప్యాకేజీ లేబుల్‌ను స్కాన్ చేస్తోంది...",
  "Simplified 3-Card Clarity": "సులభమైన 3-కార్డ్ స్పష్టత",
  "❤️ Coronary Heart Disease": "❤️ కరోనరీ గుండె జబ్బు",
  "🦴 Arthritis & Joint Care": "🦴 ఆర్థరైటిస్ & కీళ్ల సంరక్షణ",
  "🗑️ Clear Local Demo Data": "🗑️ లోకల్ డెమో డేటాను క్లియర్ చేయండి",
  "2.4 MB • Ready to analyze": "2.4 MB • విశ్లేషణకు సిద్ధం",
  "Transmitted by day-biting": "పగటిపూట కుట్టే",
  "High Cholesterol & Lipids": "అధిక కొలెస్ట్రాల్ & లిపిడ్లు",
  "Sugar > 300 or < 70 mg/dL": "చక్కెర > 300 లేదా < 70 mg/dL",
  "After Lunch (Dose 2 of 3)": "మధ్యాహ్న భోజనం తర్వాత (మోతాదు 2 / 3)",
  "Dr. Sanjay Menon, MS, DNB": "డాక్టర్ సంజయ్ మీనన్, MS, DNB",
  "After Food (SOS for Pain)": "భోజనం తర్వాత (నొప్పి ఉన్నప్పుడు మాత్రమే)",
  "After Lunch (Dose 1 of 2)": "మధ్యాహ్న భోజనం తర్వాత (మోతాదు 1 / 2)",
  "— Clinical Follow-up Ward": "— క్లినికల్ ఫాలో-అప్ వార్డు",
  "Soluble Beta-Glucan Fiber": "కరిగే బీటా-గ్లూకాన్ పీచు",
  "Carbonated & Fizzy Drinks": "సోడాలు & గ్యాస్ పానీయాలు",
  "Daily Nutritional Targets": "రోజువారీ పోషక లక్ష్యాలు",
  "Non-Vegetarian (Standard)": "మాంసాహారం (Non-Veg)",
  "Hospital Treatment Record": "ఆసుపత్రి చికిత్స నివేదిక",
  "Low Salt & Potassium Rich": "తక్కువ ఉప్పు & పొటాషియం సమృద్ధి",
  "Clinical Hydration Advice": "నీటి వినియోగ సలహా",
  "Already have an account?": "ఇప్పటికే ఖాతా ఉందా?",
  "Emergency Care & Support": "అత్యవసర సంరక్షణ & సహాయం",
  "Daily Lifestyle Activity": "రోజువారీ జీవనశైలి శ్రమ",
  "High Blood Pressure (BP)": "అధిక రక్తపోటు (బీపీ)",
  "Muscle repair & strength": "కండరాల పటుత్వం",
  "🩺 8 Clinical Conditions": "🩺 8 ఆరోగ్య పరిస్థితులు",
  "🌆 Evening (5 PM - 9 PM)": "🌆 సాయంత్రం (5 PM - 9 PM)",
  "📸 Custom Uploaded Photo": "📸 అప్‌లోడ్ చేసిన ఫోటో",
  "✏️ Edit Clinical Details": "✏️ వైద్య వివరాలను మార్చండి",
  "View Scheduled Medicines": "మందుల పట్టిక చూడండి",
  "← Back to All Conditions": "← అన్ని పరిస్థితులకు తిరిగి వెళ్లండి",
  "Primary Health Condition": "ప్రధాన ఆరోగ్య పరిస్థితి",
  "Clinical Nutrition Guide": "వైద్య పోషకాహార మార్గదర్శి",
  "to prevent organ stress.": "అవయవాలపై ఒత్తిడి కలగకుండా ఉండేందుకు.",
  "Modal content goes here.": "సమాచారం ఇక్కడ చూపబడుతుంది.",
  "Upload Discharge Summary": "డిశ్చార్జ్ సారాంశాన్ని అప్‌లోడ్ చేయండి",
  "⚡ Augmentin (Antibiotic)": "⚡ Augmentin (యాంటీబయాటిక్)",
  "Boiled Egg Whites (Soft)": "ఉడికించిన గుడ్డు తెల్లసొన",
  "Blood Clot / DVT Warning": "రక్తం గడ్డకట్టే / DVT హెచ్చరిక",
  "Mechanical Implant Alert": "ఇంప్లాంట్ యాంత్రిక హెచ్చరిక",
  "Safe Discharge Clearance": "సురక్షిత డిశ్చార్జ్ అనుమతి",
  "Restorative Sleep & Rest": "తగినంత నిద్ర & విశ్రాంతి",
  "Warm Clear Soups & Broth": "వేడి తేలికపాటి సూప్‌లు",
  "Deep-Fried & Spicy Foods": "నూనెలో వేయించిన & మసాలా ఆహారాలు",
  "Sugary Carbonated Drinks": "తీపి సోడా పానీయాలు",
  "Deep-Fried Greasy Snacks": "నూనెలో వేయించిన చిరుతిళ్ళు",
  "Medication Name & Dosage": "మందు పేరు & మోతాదు",
  "Physical Activity Level": "శారీరక శ్రమ స్థాయి",
  "Eggetarian (Veg + Eggs)": "ఎగ్జిటేరియన్ (శాకాహారం + గుడ్లు)",
  "Mid-Morning Refreshment": "మధ్యాహ్నానికి ముందు అల్పాహారం (11:00 AM – 11:30 AM)",
  "Create MediSync Account": "మెడిసింక్ ఖాతాను సృష్టించండి",
  "Generic Medicine Finder": "జెనెరిక్ మందుల శోధన",
  "Print Medicine Schedule": "మందుల పట్టికను ప్రింట్ చేయండి",
  "Complete Registration →": "నమోదును పూర్తి చేయండి →",
  "Loading current date...": "ప్రస్తుత తేదీ లోడ్ అవుతోంది...",
  "MediSync Dashboard Home": "మెడిసింక్ డాష్‌బోర్డ్ హోమ్",
  "Active MediSync Account": "చురుకైన మెడిసింక్ ఖాతా",
  "+ Add Medicine Reminder": "+ మందు రిమైండర్ జోడించండి",
  "✏️ Edit Medicine & Time": "✏️ మందు మరియు సమయం మార్చండి",
  "📸 Tablet / Strip Photo": "📸 టాబ్లెట్ / స్ట్రిప్ ఫోటో",
  "Doctor visit countdowns": "డాక్టర్ సందర్శన కౌంట్‌డౌన్",
  "Visual Recovery Roadmap": "కోలుకునే సమయరేఖ",
  "Hospital Emergency Desk": "ఆసుపత్రి అత్యవసర విభాగం",
  "MODERATE RISK • MONSOON": "మధ్యస్థ ప్రమాదం • వర్షాకాలం",
  "User Profile & Settings": "వినియోగదారు ప్రొఫైల్ & సెట్టింగ్‌లు",
  "found in prescription):": "ప్రిస్క్రిప్షన్‌లో కనుగొనబడింది):",
  "• Prescribed medication": "• సూచించిన మందు",
  "⚡ Shelcal 500 (Calcium)": "⚡ Shelcal 500 (కాల్షియం)",
  "Infectious Febrile Care": "జ్వర సంబంధిత సంరక్షణ",
  "Headache and body pain.": "తలనొప్పి మరియు ఒళ్ళు నొప్పులు.",
  "Caffeine (Tea / Coffee)": "కెఫీన్ (టీ / కాఫీ)",
  "Natural Stool Softeners": "సహజ మలవిసర్జన సహాయకాలు",
  "Gas-Producing Crucifers": "గ్యాస్ కలిగించే కూరగాయలు",
  "Low Glycemic Vegetables": "తక్కువ గ్లైసెమిక్ కూరగాయలు",
  "Natural Immune Boosters": "సహజ రోగనిరోధక వర్ధకాలు",
  "Low Oil & Heart Healthy": "తక్కువ నూనె & గుండెకు మేలు",
  "Natural Selenium & Zinc": "సహజ సెలీనియం & జింక్",
  "Evening Snack (5:00 PM)": "సాయంత్రం చిరుతిండి (సాయంత్రం 5:00)",
  "Don't have an account?": "ఖాతా లేదా?",
  "Chronic Kidney Disease": "కిడ్నీ రక్షణ (సీకేడీ)",
  "Overall Adherence Rate": "మందులు తీసుకున్న సమయపాలన",
  "Medical Document Vault": "వైద్య రికార్డుల వాల్ట్",
  "Sign In to Dashboard →": "డాష్‌బోర్డ్‌లోకి సైన్ ఇన్ చేయండి →",
  "🔔 Audio-Visual Alarms": "🔔 ఆడియో-విజువల్ అలారాలు",
  "Seasonal Health Alerts": "కాలానుగుణ ఆరోగ్య హెచ్చరికలు",
  "Live Auto-Alarm Active": "లైవ్ ఆటో-అలారం చురుకుగా ఉంది",
  "Click to enlarge photo": "పెద్ద ఫోటో చూడటానికి క్లిక్ చేయండి",
  "Red flag symptoms & ER": "ప్రమాద లక్షణాలు & అత్యవసర సహాయం",
  "Adaptive High Contrast": "అధిక స్పష్టత మోడ్",
  "Total Knee Replacement": "మోకాలి మార్పిడి (ఆర్థో)",
  "From Discharge Summary": "డిశ్చార్జ్ సారాంశం నుండి",
  "No recent searches yet": "ఇటీవలి శోధనలు ఇంకా లేవు",
  "Prices are approximate": "ధరలు సుమారుగా ఇవ్వబడ్డాయి",
  "Approved Manufacturer:": "ఆమోదించబడిన తయారీదారు:",
  "Diabetes (Blood Sugar)": "మధుమేహం (బ్లడ్ షుగర్)",
  "Arthritis & Joint Care": "ఆర్థరైటిస్ & కీళ్ల సంరక్షణ",
  "✓ End-to-End Encrypted": "✓ పూర్తి ఎన్‌క్రిప్షన్ భద్రత",
  "✓ One-Click CSV Export": "✓ 1-క్లిక్ CSV ఎగుమతి",
  "MODERATE RISK • WINTER": "మధ్యస్థ ప్రమాదం • శీతాకాలం",
  "MODERATE RISK • SUMMER": "మధ్యస్థ ప్రమాదం • వేసవి కాలం",
  "Once daily after lunch": "రోజుకు ఒకసారి మధ్యాహ్న భోజనం తర్వాత",
  "⚡ Meftal-Spas (Cramps)": "⚡ Meftal-Spas (కడుపు నొప్పి)",
  "⚡ Metformin (Diabetes)": "⚡ Metformin (షుగర్)",
  "⚡ Montair LC (Allergy)": "⚡ Montair LC (అలర్జీ)",
  "Muscle and joint pain.": "కండరాల మరియు కీళ్ళ నొప్పులు.",
  "Typhoid Fever Recovery": "టైఫాయిడ్ జ్వరం కోలుకోవడం",
  "Coronary Heart Disease": "కరోనరీ గుండె జబ్బు",
  "Local Infection Spread": "స్థానిక ఇన్ఫెక్షన్ వ్యాప్తి",
  "Twice daily continuous": "రోజుకు రెండుసార్లు నిరంతరంగా",
  "As needed for 3-4 days": "అవసరమైతే 3-4 రోజులు",
  "Blood Pressure / Pulse": "రక్తపోటు / నాడి",
  "Prosthetic Joint Alert": "కృత్రిమ కీలు హెచ్చరిక",
  "Gradual Gentle Walking": "క్రమంగా తేలికపాటి నడక",
  "Natural Gut Probiotics": "సహజ జీర్ణ ప్రోబయోటిక్స్",
  "Heavy Legumes & Pulses": "భారీ పప్పుధాన్యాలు",
  "Refined Flours (Maida)": "శుద్ధి చేసిన పిండి (మైదా)",
  "Schedule Slot & Timing": "సమయం & ఆహార నియమం",
  "Water Hydration Target": "తాగునీటి లక్ష్యం",
  "Fever > 101°F (38.3°C)": "జ్వరం > 101°F (38.3°C)",
  "Veg (Lacto-Vegetarian)": "శాకాహారం (Veg)",
  "1-Click Dish Swapping": "1-క్లిక్ వంటకం మార్పు",
  "Normal (Asian Cutoff)": "సాధారణ బరువు",
  "Daily Target Calories": "రోజువారీ లక్ష్య కేలరీలు",
  "Confirm & Track Today": "ధృవీకరించి ఈరోజు ట్రాక్ చేయండి",
  "Smart Food Adjustment": "స్మార్ట్ ఆహార సర్దుబాటు",
  "Instant Review Access": "త్వరిత సమీక్ష యాక్సెస్",
  "Upcoming Appointments": "రాబోయే అపాయింట్‌మెంట్లు",
  "Secure Document Vault": "సురక్షిత డాక్యుమెంట్ వాల్ట్",
  "Vegetarian (Pure Veg)": "శాకాహారం (పూర్తి శాకాహారి)",
  "Heart Health & Stents": "గుండె ఆరోగ్యం & స్టెంట్లు",
  "Strong bones & joints": "బలమైన ఎముకలు & కీళ్ళు",
  "Healthy gut digestion": "మంచి జీర్ణక్రియ",
  "Upload Medical Record": "వైద్య రికార్డును అప్‌లోడ్ చేయండి",
  "or pick preset below:": "లేదా క్రింది ప్రీసెట్‌ను ఎంచుకోండి:",
  "Optical OCR Extracted": "OCR ద్వారా గుర్తించబడింది",
  "Canvas Preprocessing:": "చిత్ర శుద్ధీకరణ:",
  "📋 Clinical Diagnosis": "📋 రోగ నిర్ధారణ",
  "Active Scanned Report": "ప్రస్తుత స్కాన్ నివేదిక",
  "Search Specific Foods": "నిర్దిష్ట ఆహారాలను వెతకండి",
  "Jaundice / Liver Care": "కామెర్లు / కాలేయ సంరక్షణ",
  "🔥 GERD & Acid Reflux": "🔥 గ్యాస్ట్రిక్ & యాసిడ్ రిఫ్లక్స్ (GERD)",
  "Golden Clinical Rule:": "ప్రధాన వైద్య నియమం:",
  "When to see a Doctor:": "ఎప్పుడు డాక్టర్‌ను కలవాలి:",
  "Viral Influenza (Flu)": "వైరల్ ఇన్‌ఫ్లుయెంజా (ఫ్లూ)",
  "Discharge Medications": "డిశ్చార్జ్ మందులు",
  "Prescribed medication": "సూచించిన మందు",
  "City General Hospital": "సిటీ జనరల్ ఆసుపత్రి",
  "Cardiovascular Health": "హృదయ ఆరోగ్యం",
  "Endocrine & Metabolic": "ఎండోక్రైన్ & జీవక్రియ",
  "Emergency Stent Alert": "అత్యవసర స్టెంట్ హెచ్చరిక",
  "Saturated Animal Fats": "జంతు కొవ్వులు",
  "Trans-Fat Fried Foods": "ట్రాన్స్-ఫ్యాట్ వేయించిన ఆహారాలు",
  "Complex Carbohydrates": "సంక్లిష్ట పిండి పదార్థాలు",
  "Vegetarian Only (Veg)": "శాకాహారం మాత్రమే (Veg)",
  "Summary Restrictions:": "సారాంశ నియమాలు:",
  "Dietary Preference *": "ఆహార ప్రాధాన్యత *",
  "General Healthy Diet": "సాధారణ ఆరోగ్యకరమైన ఆహారం",
  "PCOD / PCOS Friendly": "పీసీఓడీ / పీసీఓఎస్ అనుకూలమైనది",
  "Classic Indian Thali": "సాంప్రదాయ భారతీయ భోజనం",
  "Healthcare Companion": "ఆరోగ్య సహచరుడు",
  "No Special Condition": "సాధారణ ఆరోగ్యం (ప్రత్యేక సమస్యలు లేవు)",
  "Hemoglobin & stamina": "రక్తకణాలు & శక్తి",
  "Skipped Meals Today:": "ఈరోజు తప్పిపోయిన భోజనం:",
  "Minimum 6 characters": "కనీసం 6 అక్షరాలు",
  "Welcome to MediSync!": "మెడిసింక్‌కు స్వాగతం!",
  "MediSync Information": "మెడిసింక్ సమాచారం",
  "Sign out of MediSync": "మెడిసింక్ నుండి లాగ్ అవుట్ చేయండి",
  "🏥 Treating Hospital": "🏥 చికిత్స చేసిన ఆసుపత్రి",
  "Dietary Instructions": "ఆహార సూచనలు",
  "🟢 Recommended Foods": "🟢 తినదగిన ఆరోగ్యకరమైన ఆహారాలు",
  "🚨 Emergency Contact": "🚨 అత్యవసర సంప్రదింపు వ్యక్తి",
  "Save Profile Changes": "ప్రొఫైల్ మార్పులను సేవ్ చేయండి",
  "Follow-up & Recovery": "ఫాలో-అప్ & రికవరీ",
  "No standing/walking:": "నిలబడటం/నడవడం నిషేధం:",
  "Original Strip Price": "అసలు స్ట్రిప్ ధర",
  "⚡ Grilinctus (Cough)": "⚡ Grilinctus (దగ్గు)",
  "Nausea and vomiting.": "వికారం మరియు వాంతులు.",
  "Antibiotic (Day 1/7)": "యాంటీబయాటిక్ (రోజు 1/7)",
  "Antibiotic (Day 1/5)": "యాంటీబయాటిక్ (రోజు 1/5)",
  "Vascular Bleed Alert": "రక్తనాళ స్రావ హెచ్చరిక",
  "Cholesterol / Plaque": "కొలెస్ట్రాల్ / రక్తనాళ రక్షణ",
  "Surgical Wound Alert": "శస్త్రచికిత్స గాయ హెచ్చరిక",
  "Peroneal Nerve Alert": "పెరోనియల్ నరాల హెచ్చరిక",
  "Neuropathic Recovery": "నరాల కోలుకోవడం",
  "Urgent — Call Clinic": "అత్యవసరం — క్లినిక్‌కు కాల్ చేయండి",
  "Low-Fat Fresh Paneer": "తక్కువ కొవ్వు తాజా పనీర్",
  "Packaged Soft Drinks": "ప్యాకెట్ కూల్ డ్రింక్స్",
  "Selected Conditions:": "ఎంచుకున్న ఆరోగ్య పరిస్థితులు:",
  "Light & Renal Gentle": "తేలికపాటి & కిడ్నీలకు సురక్షితం",
  "High-Fiber Soft Diet": "అధిక పీచు మెత్తని ఆహారం",
  "Sign In to MediSync": "మెడిసింక్‌లోకి సైన్ ఇన్ చేయండి",
  "Vegan (Plant Based)": "వీగన్ (మొక్కల ఆధారిత)",
  "Medications Tracked": "ట్రాక్ చేయబడుతున్న మందులు",
  "Discharge Summaries": "డిశ్చార్జ్ సారాంశాలు",
  "Generic Substitutes": "జెనెరిక్ ప్రత్యామ్నాయాలు",
  "Welcome to MediSync": "మెడిసింక్‌కు స్వాగతం",
  "Create Your Account": "మీ ఖాతాను సృష్టించండి",
  "e.g. Santhosh Kumar": "ఉదా. సంతోష్ కుమార్",
  "View & Edit Profile": "ప్రొఫైల్ చూడండి & మార్చండి",
  "NEXT SCHEDULED DOSE": "తదుపరి మందు సమయం",
  "✓ Take Medicine Now": "✓ ఇప్పుడే మందు తీసుకోండి",
  "Prescribed Dosage *": "సూచించిన మోతాదు *",
  "OCR & document scan": "OCR & డాక్యుమెంట్ స్కాన్",
  "Add Multiple Images": "బహుళ చిత్రాలను జోడించండి",
  "Diabetic Foot Ulcer": "మధుమేహ పాద పుండు (Diabetic Foot Ulcer)",
  "Cardiac Angioplasty": "కార్డియాక్ యాంజియోప్లాస్టీ (గుండె)",
  "Controlled Portions": "పరిమిత మోతాదులో",
  "Ambulance Emergency": "అంబులెన్స్ అత్యవసర సేవ",
  "Search Alternatives": "ప్రత్యామ్నాయాలను వెతకండి",
  "High Blood Pressure": "అధిక రక్తపోటు (BP)",
  "🦟 Malaria Recovery": "🦟 మలేరియా కోలుకోవడం",
  "Vault Storage Quota": "వాల్ట్ నిల్వ సామర్థ్యం",
  "Search documents...": "పత్రాలను వెతకండి...",
  "HIGH RISK • MONSOON": "అధిక ప్రమాదం • వర్షాకాలం",
  "Download Care Sheet": "కేర్ షీట్ డౌన్‌లోడ్ చేయండి",
  "Blood sugar control": "రక్తంలో చక్కెర నియంత్రణ",
  "Excessive sweating.": "అధికంగా చెమటలు పట్టడం.",
  "Cardiovascular Care": "గుండె సంరక్షణ",
  "Nutritional Support": "పోషక మద్దతు",
  "Peritonitis Warning": "పెరిటోనిటిస్ హెచ్చరిక",
  "Acute Cardiac Event": "తీవ్రమైన గుండె అత్యవసర పరిస్థితి",
  "Heart Failure Alert": "గుండె వైఫల్య హెచ్చరిక",
  "Bleeding Precaution": "రక్తస్రావ జాగ్రత్త",
  "Lifelong continuous": "జీవితాంతం నిరంతరంగా",
  "12 Months Mandatory": "12 నెలలు తప్పనిసరి",
  "Immediate Attention": "తక్షణ వైద్య శ్రద్ధ అవసరం",
  "Emergency DVT Alert": "అత్యవసర DVT హెచ్చరిక",
  "Table Salt (Sodium)": "వంట ఉప్పు (సోడియం)",
  "Dietary Preference:": "ఆహార ప్రాధాన్యత:",
  "Pre-Bedtime / Night": "రాత్రి పడుకునే ముందు",
  "Breakfast (8:00 AM)": "అల్పాహారం (ఉదయం 8:00)",
  "Motherhood Hospital": "మదర్‌హుడ్ ఆసుపత్రి",
  "Dietary Preference": "ఆహార ప్రాధాన్యత",
  "Heart Disease Care": "గుండె జబ్బుల సంరక్షణ",
  "Active Medications": "ప్రస్తుత మందులు",
  "Upcoming Next Dose": "రాబోయే తదుపరి మోతాదు",
  "Print Health Guide": "ఆరోగ్య మార్గదర్శిని ప్రింట్ చేయండి",
  "MediSync - Sign In": "మెడిసింక్ - సైన్ ఇన్",
  "Daily Diet Planner": "రోజువారీ ఆహార ప్రణాళిక",
  "Medicine Reminders": "మందుల రిమైండర్లు",
  "Malaria Safeguards": "మలేరియా జాగ్రత్తలు",
  "Waterborne Hygiene": "నీటి ద్వారా వచ్చే వ్యాధుల జాగ్రత్తలు",
  "🔊 Voice Timetable": "🔊 వాయిస్ టైమ్‌టేబుల్",
  "1️⃣ Click Open Bot": "1️⃣ బాట్ తెరవండి",
  "+ Add New Medicine": "+ కొత్త మందును జోడించండి",
  "Daypart Schedule *": "రోజులో సమయ విభాగం *",
  "Meal Instruction *": "ఆహార సూచన *",
  "White Round Tablet": "తెలుపు గుండ్రని టాబ్లెట్",
  "Blue-White Capsule": "నీలం-తెలుపు క్యాప్సూల్",
  "Yellow Oval Tablet": "పసుపు అండాకార టాబ్లెట్",
  "Scan Sample Report": "నమూనా నివేదికను స్కాన్ చేయండి",
  "+ Add to Care Plan": "+ సంరక్షణ ప్రణాళికలో చేర్చండి",
  "Clinical Rationale": "వైద్య కారణం",
  "Needs Confirmation": "నిర్ధారణ అవసరం",
  "Neurological Alert": "నరాల సంబంధిత హెచ్చరిక",
  "National Emergency": "జాతీయ అత్యవసర సేవ",
  "Purpose & Duration": "ప్రయోజనం & వ్యవధి",
  "Matching Medicines": "సరిపోలిన మందులు",
  "Vitamins & Calcium": "విటమిన్లు & కాల్షియం",
  "Release Mechanism:": "మందు విడుదల విధానం:",
  "Preferred Language": "ఇష్టపడే భాష",
  "🔑 Change Password": "🔑 పాస్‌వర్డ్ మార్చండి",
  "AVOID CONSTIPATION": "మలబద్ధకాన్ని నివారించండి",
  "Stomach protection": "కడుపు రక్షణ (అసిడిటీ నివారణ)",
  "⚡ Dolo 650 (Fever)": "⚡ Dolo 650 (జ్వరం)",
  "⚡ Pan 40 (Acidity)": "⚡ Pan 40 (గ్యాస్ట్రిక్)",
  "⚡ Telmisartan (BP)": "⚡ Telmisartan (బిపి)",
  "GERD & Acid Reflux": "గ్యాస్ట్రిక్ & యాసిడ్ రిఫ్లక్స్ (GERD)",
  "Glycemic Emergency": "గ్లైసెమిక్ అత్యవసర పరిస్థితి",
  "Bowel Stasis Alert": "పేగు కదలిక హెచ్చరిక",
  "Arrhythmia Warning": "గుండె లయ హెచ్చరిక",
  "Ongoing as advised": "వైద్యుల సలహా మేరకు కొనసాగించండి",
  "Cardiac Remodeling": "గుండె కండర పునర్నిర్మాణం",
  "Blood Clot Defense": "రక్తం గడ్డకట్టకుండా రక్షణ",
  "Antioxidant Spices": "యాంటీఆక్సిడెంట్ మసాలాలు",
  "Primary Diagnosis:": "ప్రధాన రోగ నిర్ధారణ:",
  "Health Conditions": "ఆరోగ్య పరిస్థితులు",
  "Morning Breakfast": "ఉదయం అల్పాహారం",
  "One-Click Login →": "వన్-క్లిక్ లాగిన్ →",
  "Patient Dashboard": "రోగి ఆరోగ్య డ్యాష్‌బోర్డ్",
  "Back to Dashboard": "డాష్‌బోర్డ్‌కు తిరిగి వెళ్లండి",
  "CALORIES CONSUMED": "తీసుకున్న మొత్తం క్యాలరీలు",
  "Print Care Advice": "ఆహార సలహాను ప్రింట్ చేయండి",
  "Email or Username": "ఇమెయిల్ లేదా వినియోగదారు పేరు",
  "✨ AI Document OCR": "✨ AI డాక్యుమెంట్ OCR",
  "Viral Flu & Cough": "వైరల్ ఫ్లూ & దగ్గు",
  "🚨 Test Alarm Now": "🚨 ఇప్పుడే అలారం టెస్ట్ చేయండి",
  "WEEKLY COMPLIANCE": "వారపు సమయపాలన",
  "⚡ Send Test Alert": "⚡ టెస్ట్ అలర్ట్ పంపండి",
  "ASSISTANT MODULES": "సహాయక విభాగాలు",
  "Dosing & dayparts": "మోతాదు & సమయ విభాగాలు",
  "View Scanned Text": "స్కాన్ చేసిన టెక్స్ట్ చూడండి",
  "Open My Care Plan": "నా సంరక్షణ ప్రణాళిక చూడండి",
  "Never Skip Meals:": "భోజనం ఎప్పుడూ మానకండి:",
  "Clinical Guidance": "వైద్య సలహా",
  "Food Instructions": "ఆహార సూచనలు",
  "Popular Searches:": "ప్రముఖ శోధనలు:",
  "Gastric & Acidity": "గ్యాస్ట్రిక్ & అసిడిటీ",
  "Choose Image File": "చిత్రం ఫైల్ ఎంచుకోండి",
  "↗ Open in New Tab": "↗ కొత్త ట్యాబ్‌లో తెరవండి",
  "🍂 Active Season:": "🍂 ప్రస్తుత కాలం:",
  "AB Positive (AB+)": "ఎబి పాజిటివ్ (AB+)",
  "Account & Privacy": "ఖాతా & గోప్యత",
  "Medicine Schedule": "మందుల షెడ్యూల్",
  "Treating Hospital": "చికిత్స చేసిన ఆసుపత్రి",
  "Ongoing long-term": "దీర్ఘకాలికంగా కొనసాగించాలి",
  "21 Days Mandatory": "21 రోజులు తప్పనిసరి",
  "Joint Pain Relief": "కీళ్ళ నొప్పి నివారణ",
  "Bone Regeneration": "ఎముకల పునర్నిర్మాణం",
  "Senior Specialist": "సీనియర్ వైద్య నిపుణుడు",
  "Alcohol & Smoking": "మద్యం & ధూమపానం",
  "High-Fiber Fruits": "అధిక పీచు గల పండ్లు",
  "Excess Table Salt": "అధిక ఉప్పు",
  "Caffeine / Coffee": "కెఫీన్ / కాఫీ",
  "Calories & Macros": "క్యాలరీలు & పోషకాలు",
  "Alcohol & Tobacco": "మద్యం & పొగాకు",
  "Discharge Summary": "డిశ్చార్జ్ సారాంశం",
  "Physical Profile": "శారీరక ప్రొఫైల్",
  "Daily Fiber Goal": "రోజువారీ ఫైబర్ లక్ష్యం",
  "High Cholesterol": "అధిక కొలెస్ట్రాల్",
  "Confirm Password": "పాస్‌వర్డ్ నిర్ధారణ",
  "Pre-filled demo:": "డెమో వివరాలు:",
  "Today's Schedule": "నేటి షెడ్యూల్",
  "Log Today's Meal": "నేటి భోజనాన్ని నమోదు చేయండి",
  "IRON & VITAMIN C": "ఐరన్ & విటమిన్ సి",
  "HYDRATION LOGGED": "నమోదైన నీటి పరిమాణం",
  "Search Medicines": "మందులను శోధించండి",
  "Price Comparison": "ధరల పోలిక",
  "Forgot password?": "పాస్‌వర్డ్ మర్చిపోయారా?",
  "🔒 AES-256 Vault": "🔒 AES-256 సురక్షిత వాల్ట్",
  "Manage Documents": "పత్రాలను నిర్వహించండి",
  "MediSync Portals": "మెడిసింక్ సేవా విభాగాలు",
  "ACTIVE MEDICINES": "చురుకైన మందులు",
  "Save & Set Alarm": "సేవ్ చేసి అలారం పెట్టండి",
  "Red Round Tablet": "ఎరుపు గుండ్రని టాబ్లెట్",
  "Lap Appendectomy": "ల్యాప్ అపెండెక్టమీ (శస్త్రచికిత్స)",
  "Daily as advised": "డాక్టర్ సూచన ప్రకారం ప్రతిరోజూ",
  "Emergency Signal": "అత్యవసర సంకేతం",
  "Duration & Notes": "వ్యవధి & గమనికలు",
  "Recent Searches:": "ఇటీవలి శోధనలు:",
  "Typhoid Recovery": "టైఫాయిడ్ కోలుకోవడం",
  "Malaria Recovery": "మలేరియా కోలుకోవడం",
  "Document Preview": "డాక్యుమెంట్ ప్రివ్యూ",
  "🚨 Key Symptoms:": "🚨 ముఖ్య లక్షణాలు:",
  "Registered Email": "నమోదైన ఇమెయిల్",
  "Save Preferences": "ప్రాధాన్యతలను సేవ్ చేయండి",
  "Upload & Summary": "అప్‌లోడ్ & సారాంశం",
  "PLENTY OF FLUIDS": "తగినంత నీరు & ద్రవాలు తీసుకోండి",
  "Price per strip:": "స్ట్రిప్ ధర:",
  "Same Composition": "అదే యాక్టివ్ కంపోజిషన్",
  "Cheapest Generic": "అత్యంత చౌకైన జెనెరిక్",
  "Metabolic Health": "జీవక్రియ ఆరోగ్యం",
  "Hepatic Recovery": "కాలేయ కోలుకోవడం",
  "Gastro Emergency": "గ్యాస్ట్రో అత్యవసర పరిస్థితి",
  "Gastroprotection": "కడుపు రక్షణ",
  "Verified Patient": "ధృవీకరించబడిన రోగి",
  "Whole Wheat Roti": "గోధుమ రోటీ",
  "Dinner (8:00 PM)": "రాత్రి భోజనం (రాత్రి 8:00)",
  "Dr. Thejaswini J": "డాక్టర్ తేజస్విని జె",
  "Thyroid Support": "థైరాయిడ్ సంరక్షణ",
  "Afternoon Lunch": "మధ్యాహ్న భోజనం",
  "Kidney Friendly": "కిడ్నీ రక్షణ",
  "Diet Preference": "ఆహార ప్రాధాన్యత",
  "Type 2 Diabetes": "టైప్ 2 మధుమేహం",
  "Scans & Imaging": "స్కాన్లు మరియు ఎక్స్-రేలు",
  "తెలుగు (Telugu)": "తెలుగు (Telugu)",
  "Create Password": "పాస్‌వర్డ్ సృష్టించండి",
  "Dengue Advisory": "డెంగ్యూ హెచ్చరిక",
  "⏱️ 5s Countdown": "⏱️ 5 సెకన్ల కౌంట్‌డౌన్",
  "Afternoon Doses": "మధ్యాహ్నం మోతాదులు",
  "Scheduled Time:": "నిర్ణీత సమయం:",
  "⏰ Snooze 5 Mins": "⏰ 5 నిమిషాలు స్నూజ్",
  "✕ Dismiss Alarm": "✕ అలారం మూసివేయండి",
  "Medicine Name *": "మందు పేరు *",
  "Select Language": "భాషను ఎంచుకోండి",
  "Add More Images": "మరిన్ని చిత్రాలను జోడించండి",
  "Optical Engine:": "ఆప్టికల్ ఇంజిన్:",
  "Document: Ready": "పత్రం: సిద్ధంగా ఉంది",
  "➕ Add Medicine:": "➕ మందును జోడించండి:",
  "Diet Guidelines": "ఆహార నియమాలు",
  "Menu Suggestion": "ఆహార సూచన",
  "After breakfast": "అల్పాహారం తర్వాత",
  "Tests required:": "అవసరమైన పరీక్షలు:",
  "Bioequivalence:": "సమానత్వం (Bioequivalence):",
  "Doctor Guidance": "డాక్టర్ మార్గదర్శకం",
  "🛡️ Prevention:": "🛡️ నివారణ చర్యలు:",
  "B Positive (B+)": "బి పాజిటివ్ (B+)",
  "O Positive (O+)": "ఓ పాజిటివ్ (O+)",
  "A Positive (A+)": "ఎ పాజిటివ్ (A+)",
  "Can I Eat This?": "నేను ఇది తినవచ్చా?",
  "Foot elevation:": "పాదాన్ని ఎత్తులో ఉంచడం:",
  "Strip quantity:": "స్ట్రిప్‌లో సంఖ్య:",
  "Bedtime Insulin": "రాత్రి ఇన్సులిన్",
  "Infection Alert": "ఇన్ఫెక్షన్ హెచ్చరిక",
  "Port Site Alert": "కుట్ల గాయం హెచ్చరిక",
  "Needs Hydration": "ద్రవాల భర్తీ అవసరం",
  "Summary Source:": "సారాంశం ఆధారం:",
  "Generated Date:": "తయారు చేసిన తేదీ:",
  "Afternoon Snack": "సాయంత్రం చిరుతిండి",
  "Patient Profile": "రోగి వివరాలు",
  "Lunch (1:30 PM)": "మధ్యాహ్న భోజనం (మధ్యాహ్నం 1:30)",
  "Vegetarian Only": "శాకాహారం మాత్రమే",
  "Saline Dressing": "సెలైన్ డ్రెస్సింగ్",
  "Target Protein": "లక్ష్య ప్రోటీన్",
  "Morning Nashta": "ఉదయం అల్పాహారం",
  "Non-Vegetarian": "మాంసాహారం",
  "Thyroid / PCOD": "థైరాయిడ్ / పీసీవోడీ",
  "Healthcare Hub": "ఆరోగ్య కేంద్రం",
  "Create Account": "ఖాతాను సృష్టించండి",
  "Good Afternoon": "శుభ మధ్యాహ్నం",
  "View Care Plan": "సంరక్షణ ప్రణాళికను చూడండి",
  "Take Medicines": "మందులు వేసుకోండి",
  "PROTEIN INTAKE": "ప్రోటీన్ పరిమాణం",
  "CALCIUM LOGGED": "కాల్షియం రికార్డు",
  "Upcoming Doses": "రాబోయే మోతాదులు",
  "Open Assistant": "సహాయకుడిని తెరవండి",
  "Find Medicines": "మందులను వెతకండి",
  "Alarm updated.": "అలారం అప్‌డేట్ చేయబడింది.",
  "🔍 Tap to Zoom": "🔍 పెద్దదిగా చూడండి",
  "Show Full Text": "పూర్తి టెక్స్ట్ చూడండి",
  "Hide Full Text": "పూర్తి టెక్స్ట్ దాచండి",
  "Strictly Avoid": "పూర్తిగా నివారించండి",
  "Vascular Alert": "రక్తనాళ హెచ్చరిక",
  "Blood Pressure": "రక్తపోటు (BP)",
  "Allergy & Resp": "అలర్జీ & శ్వాసకోశం",
  "Liver & Kidney": "కాలేయం & కిడ్నీ",
  "Condition Name": "వ్యాధి / ఆరోగ్య స్థితి",
  "Scans & X-Rays": "స్కాన్లు & ఎక్స్-రేలు",
  "Saved to local": "లోకల్‌గా సేవ్ చేయబడింది",
  "Renal Function": "కిడ్నీ పనితీరు",
  "Sugar & Sweets": "చక్కెర & స్వీట్లు",
  "Calorie Target": "క్యాలరీల లక్ష్యం",
  "Protein Target": "ప్రోటీన్ లక్ష్యం",
  "General Health": "సాధారణ ఆరోగ్యం",
  "Age (Years) *": "వయస్సు (సంవత్సరాలు) *",
  "Height (cm) *": "ఎత్తు (సెం.మీ) *",
  "Weight (kg) *": "బరువు (కిలోలు) *",
  "Normal Weight": "సాధారణ బరువు",
  "Mark as Eaten": "తిన్నట్లు గుర్తించండి",
  "Evening Snack": "సాయంత్రం చిరుతిండి",
  "Email Address": "ఈమెయిల్ చిరునామా",
  "Pending Doses": "పెండింగ్ మోతాదులు",
  "Medicine Name": "మందు పేరు",
  "Food Relation": "ఆహార సంబంధం",
  "📥 Export CSV": "📥 సీఎస్‌వీ ఎగుమతి",
  "+ Upload File": "+ పత్రాన్ని అప్‌లోడ్ చేయండి",
  "All Documents": "అన్ని పత్రాలు",
  "Prescriptions": "డాక్టర్ ప్రిస్క్రిప్షన్లు",
  "தமிழ் (Tamil)": "தமிழ் (Tamil)",
  "Set Reminders": "రిమైండర్లు సెట్ చేయండి",
  "96% Adherence": "96% క్రమబద్ధత",
  "Morning Doses": "ఉదయం మోతాదులు",
  "Evening Doses": "సాయంత్రం మోతాదులు",
  "Bedtime Doses": "రాత్రి మోతాదులు",
  "Time of Day *": "మందు వేసుకునే సమయం *",
  "Green Capsule": "ఆకుపచ్చ క్యాప్సూల్",
  "Water Intake:": "నీటి పరిమాణం:",
  "Meal & Timing": "భోజనం & సమయం",
  "Daily Morning": "ప్రతిరోజూ ఉదయం",
  "Safety Status": "భద్రతా స్థితి",
  "Clear history": "చరిత్రను క్లియర్ చేయండి",
  "Blood Thinner": "బ్లడ్ థిన్నర్",
  "Mental Health": "మానసిక ఆరోగ్యం",
  "Kidney Health": "కిడ్నీ ఆరోగ్యం",
  "Download File": "ఫైల్ డౌన్‌లోడ్ చేయండి",
  "Verified User": "ధృవీకరించబడిన వినియోగదారు",
  "Contact Phone": "సంప్రదింపు ఫోన్ నంబర్",
  "Date of Birth": "పుట్టిన తేదీ",
  "Dietary Habit": "ఆహారపు అలవాటు",
  "Warning Signs": "హెచ్చరిక సంకేతాలు",
  "Emergency Hub": "అత్యవసర విభాగం",
  "Digestive Aid": "జీర్ణ సహాయకం",
  "Stent Defense": "స్టెంట్ రక్షణ",
  "High Priority": "అత్యధిక ప్రాధాన్యత",
  "Refined Carbs": "శుద్ధి చేసిన పిండి పదార్థాలు",
  "Spicy Masalas": "ఘాటు మసాలాలు",
  "Patient Name:": "రోగి పేరు:",
  "Taken / Eaten": "తిన్నారు",
  "Age / Gender:": "వయస్సు / లింగం:",
  "Weight / BMI:": "బరువు / BMI:",
  "Oral Solution": "తాగే ద్రావణం (సిరప్)",
  "Diabetic Diet": "డయాబెటిక్ ఆహారం",
  "Low-Salt DASH": "తక్కువ ఉప్పు DASH ఆహారం",
  "Target Carbs": "లక్ష్య కార్బోహైడ్రేట్లు",
  "Healthy Fats": "ఆరోగ్యకరమైన కొవ్వులు",
  "Daily Total:": "రోజువారీ మొత్తం:",
  "Night Dinner": "రాత్రి భోజనం",
  "Heart Health": "గుండె ఆరోగ్యం",
  "Welcome Back": "స్వాగతం",
  "Good Morning": "శుభోదయం",
  "Good Evening": "శుభ సాయంత్రం",
  "Welcome back": "తిరిగి స్వాగతం",
  "FIBER INTAKE": "పీచు పదార్థ పరిమాణం",
  "Missed Doses": "తప్పిపోయిన మోతాదులు",
  "Manufacturer": "తయారీదారు",
  "Close dialog": "డైలాగ్ మూసివేయండి",
  "Food & Water": "ఆహారం & నీరు",
  "Cancel Alarm": "అలారం రద్దు చేయి",
  "Instruction:": "సూచన:",
  "Browse Files": "ఫైళ్ళను ఎంచుకోండి",
  "Collapse All": "అన్నీ మూసివేయండి",
  "After dinner": "రాత్రి భోజనం తర్వాత",
  "Pain & Fever": "నొప్పి & జ్వరం",
  "Dengue Fever": "డెంగ్యూ జ్వరం",
  "Demo Account": "డెమో ఖాతా",
  "Contact Name": "పేరు",
  "My Care Plan": "నా సంరక్షణ ప్రణాళిక",
  "City General": "సిటీ జనరల్",
  "Lipid Health": "కొలెస్ట్రాల్ ఆరోగ్యం",
  "Before Lunch": "మధ్యాహ్న భోజనానికి ముందు",
  "From Report:": "నివేదిక ప్రకారం:",
  "Tea / Coffee": "టీ / కాఫీ",
  "Carbs Target": "కార్బోహైడ్రేట్ల లక్ష్యం",
  "Fiber Target": "పీచు పదార్థ లక్ష్యం",
  "Antiplatelet": "రక్తం గడ్డకట్టకుండా కాపాడే మందు",
  "Focus Foods:": "ముఖ్యమైన ఆహారాలు:",
  "Subcutaneous": "చర్మం కింద",
  "Calcium Diet": "కాల్షియం ఆహారం",
  "Age (Years)": "వయస్సు (సంవత్సరాలు)",
  "Height (cm)": "ఎత్తు (సెం.మీ)",
  "Weight (kg)": "బరువు (కిలోలు)",
  "Underweight": "తక్కువ బరువు",
  "Back to Top": "పైకి వెళ్ళండి",
  "Mid-Morning": "మధ్యాహ్నానికి ముందు",
  "Plan Active": "ప్రణాళిక అమలులో ఉంది",
  "Taken Today": "ఈరోజు తీసుకున్నవి",
  "Before Food": "భోజనానికి ముందు",
  "Lab Reports": "ల్యాబ్ పరీక్ష నివేదికలు",
  "Close modal": "మోడల్ మూసివేయండి",
  "Remember me": "నన్ను గుర్తుంచుకోండి",
  "Expand View": "పూర్తి చిత్రం చూడండి",
  "Twice Daily": "రోజుకు రెండుసార్లు",
  "After lunch": "మధ్యాహ్న భోజనం తర్వాత",
  "Cholesterol": "కొలెస్ట్రాల్",
  "PCOD / PCOS": "పీసీఓడీ / పీసీఓఎస్ హార్మోన్ సంరక్షణ",
  "Green Light": "సురక్షిత ఆహారం",
  "Chikungunya": "చికున్‌గున్యా",
  "Blood Group": "రక్త వర్గం",
  "Normal Diet": "సాధారణ ఆహారం",
  "No driving:": "డ్రైవింగ్ చేయవద్దు:",
  "Circulation": "రక్త ప్రసరణ",
  "After Lunch": "మధ్యాహ్న భోజనం తర్వాత",
  "Pain Relief": "నొప్పి నివారణ",
  "Cooking Oil": "వంట నూనె",
  "Discharged:": "డిశ్చార్జ్ తేదీ:",
  "Fats Target": "కొవ్వు లక్ష్యం",
  "Daily Total": "రోజువారీ మొత్తం",
  "Kidney Care": "కిడ్నీ సంరక్షణ",
  "3 Port Care": "3 పోర్ట్ గాయాల సంరక్షణ",
  "Cryotherapy": "ఐస్ థెరపీ",
  "Overweight": "అధిక బరువు",
  "Replacing:": "మారుస్తున్నది:",
  "Mark Eaten": "తినబడింది",
  "Vegetarian": "శాకాహారం",
  "Eggetarian": "ఎగ్జిటేరియన్ (శాకాహారం + గుడ్లు)",
  "Print Plan": "ప్రణాళిక ప్రింట్",
  "After Food": "భోజనం తర్వాత",
  "Mark Taken": "మందు తీసుకున్నారు",
  "Get Advice": "సలహా పొందండి",
  "High Alert": "అధిక హెచ్చరిక",
  "Precaution": "ముందుజాగ్రత్త",
  "At Bedtime": "రాత్రి పడుకునే ముందు",
  "Expand All": "అన్నీ తెరవండి",
  "Once Daily": "రోజుకు ఒకసారి",
  "Generated:": "రూపొందించిన తేదీ:",
  "MRN / IPD:": "MRN / IPD నం:",
  "Admission:": "చేరిన తేదీ:",
  "Discharge:": "డిశ్చార్జ్ తేదీ:",
  "Diagnosis:": "రోగ నిర్ధారణ:",
  "Antibiotic": "యాంటీబయాటిక్",
  "Antifungal": "యాంటీఫంగల్",
  "Check Food": "ఆహారం తనిఖీ చేయండి",
  "🚪 Log Out": "🚪 లాగ్ అవుట్",
  "WOUND CARE": "గాయం సంరక్షణ",
  "Per Tablet": "ఒక్కో టాబ్లెట్ ధర",
  "White Rice": "తెల్ల అన్నం",
  "Table Salt": "వంట ఉప్పు",
  "Care Sheet": "సంరక్షణ పత్రం",
  "Heart Care": "గుండె సంరక్షణ",
  "Wrist Care": "మణికట్టు సంరక్షణ",
  "Cardiology": "హృదయ విభాగం",
  "Pick This": "ఇది ఎంచుకోండి",
  "Swap Dish": "వంటకం మార్చండి",
  "Afternoon": "మధ్యాహ్నం",
  "Full Name": "పూర్తి పేరు",
  "Language:": "భాష:",
  "Breakfast": "ఉదయం అల్పాహారం",
  "Frequency": "తరచుదనం",
  "With Food": "భోజనంతో పాటు",
  "Take Dose": "మందు తీసుకోండి",
  "Plan Diet": "ఆహార ప్రణాళిక చూడండి",
  "⏰ Snoozed": "⏰ స్నూజ్ చేయబడింది",
  "Eat Daily": "రోజూ తినండి",
  "Duration:": "వ్యవధి:",
  "Food Item": "ఆహార పదార్థం",
  "Hospital:": "ఆసుపత్రి:",
  "Red Alert": "ప్రమాద హెచ్చరిక",
  "Item Name": "వంటకం పేరు",
  "Insurance": "ఆరోగ్య బీమా",
  "Diet Plan": "ఆహార ప్రణాళిక",
  "Emergency": "అత్యవసర పరిస్థితి",
  "Admitted:": "చేరిన తేదీ:",
  "Meal Slot": "భోజన సమయం",
  "Gender *": "లింగం *",
  "Portion:": "పరిమాణం:",
  "Diabetes": "మధుమేహం (షుగర్)",
  "MediSync": "మెడిసింక్",
  "Password": "పాస్‌వర్డ్",
  "Language": "భాష",
  "View All": "అన్నీ చూడండి",
  "Seasonal": "కాలానుగుణ",
  "✕ Remove": "✕ తొలగించు",
  "Uploaded": "అప్‌లోడ్ అయింది",
  "Purpose:": "ప్రయోజనం:",
  "Special:": "ప్రత్యేకం:",
  "Popular:": "ప్రసిద్ధమైనవి:",
  "Patient:": "రోగి:",
  "Category": "వర్గం",
  "Red Meat": "రెడ్ మీట్ (మాంసం)",
  "Age/Sex:": "వయస్సు/లింగం:",
  "✓ Eaten": "✓ పూర్తయింది",
  "High BP": "అధిక రక్తపోటు",
  "Sign In": "సైన్ ఇన్ చేయండి",
  "Profile": "ప్రొఫైల్",
  "Pending": "పెండింగ్‌లో ఉంది",
  "Savings": "పొదుపు",
  "Privacy": "గోప్యత",
  "Support": "సహాయం",
  "English": "English",
  "General": "సాధారణం",
  "Summary": "సారాంశం",
  "Allowed": "తినవచ్చు (సురక్షితం)",
  "Thyroid": "థైరాయిడ్",
  "Malaria": "మలేరియా",
  "30 Days": "30 రోజులు",
  "10 Days": "10 రోజులు",
  "14 Days": "14 రోజులు",
  "60 Days": "60 రోజులు",
  "Doctor:": "వైద్యుడు:",
  "Morning": "ఉదయం",
  "Evening": "సాయంత్రం",
  "Bedtime": "రాత్రి పడుకునే ముందు",
  "Capsule": "క్యాప్సూల్",
  "Surgery": "శస్త్రచికిత్స",
  "Gender": "లింగం",
  "Logout": "లాగ్ అవుట్",
  "Female": "స్త్రీ",
  "Height": "ఎత్తు",
  "Weight": "బరువు",
  "Dinner": "రాత్రి భోజనం",
  "Dosage": "మోతాదు",
  "Timing": "సమయం",
  "Missed": "మిస్సయింది",
  "Cancel": "రద్దు చేయండి",
  "Delete": "తొలగించు",
  "Remove": "తొలగించు",
  "Search": "వెతకండి",
  "Urgent": "అత్యవసరం",
  "Active": "ప్రస్తుత ఫైల్",
  "Source": "మూలం",
  "Step 1": "దశ 1",
  "Step 2": "దశ 2",
  "Step 3": "దశ 3",
  "Step 4": "దశ 4",
  "3 Days": "3 రోజులు",
  "Fruits": "పండ్లు",
  "Label:": "పేరు:",
  "Status": "స్థితి",
  "Tablet": "మాత్ర",
  "Obese": "స్థూలకాయం",
  "Vegan": "వేగన్ (మొక్కల ఆధారిత ఆహారం)",
  "Close": "మూసివేయండి",
  "Lunch": "మధ్యాహ్న భోజనం",
  "Eaten": "తినబడింది",
  "Taken": "పూర్తయింది",
  "About": "గురించి",
  "Terms": "నిబంధనలు",
  "Other": "ఇతర",
  "Diet:": "ఆహారం:",
  "Syrup": "సిరప్",
  "Ortho": "ఆర్థో",
  "Male": "పురుషుడు",
  "User": "వినియోగదారు",
  "Save": "సేవ్ చేయండి",
  "Edit": "మార్చండి",
  "Age": "వయస్సు",
  "If Blood Sugar drops below 70 mg/dL (Hypoglycemia):": "రక్తంలో చక్కెర 70 mg/dL కంటే తగ్గితే (హైపోగ్లైసీమియా):",
  "Immediately consume 15 grams of fast-acting sugar (e.g., 3 teaspoons of sugar dissolved in water, or 1/2 cup fruit juice). Rest for 15 minutes and re-check blood sugar. Repeat if still below 70 mg/dL. Notify doctor.": "వెంటనే 15 గ్రాముల చక్కెర (నీటిలో 3 చెంచాల చక్కెర లేదా అర కప్పు పండ్ల రసం) తీసుకోండి. 15 నిమిషాలు విశ్రాంతి తీసుకుని మళ్ళీ చక్కెర పరీక్షించండి. ఇంకా 70 కన్నా తక్కువుంటే మళ్ళీ తీసుకొని డాక్టర్‌కు తెలియజేయండి.",
  "If Dressing falls off or gets soaked:": "డ్రెస్సింగ్ ఊడిపోతే లేదా తడిసిపోతే:",
  "Do not panic. Clean your hands, gently rinse with sterile saline, re-apply prescribed ointment, cover with clean sterile gauze, and keep your foot elevated.": "కంగారు పడకండి. చేతులు శుభ్రంగా కడుక్కుని, నార్మల్ సెలైన్‌తో కడిగి, వైద్యులు సూచించిన ఆయింట్‌మెంట్ రాసి, శుభ్రమైన గాజ్‌తో కప్పి పాదాన్ని ఎత్తులో ఉంచండి.",
  "City General Hospital Casualties": "సిటీ జనరల్ ఆసుపత్రి అత్యవసర విభాగం",
  "Casualties": "అత్యవసర విభాగం"
};

  // Precompile word-boundary-safe phrase matchers so short English tokens never corrupt inside longer words
  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  const COMPILED_TE = SORTED_TE.map(([enKey, teVal]) => {
    if (enKey.length <= 16) {
      const startsWord = /^[A-Za-z0-9]/.test(enKey);
      const endsWord = /[A-Za-z0-9]$/.test(enKey);
      const pattern = (startsWord ? '(?<![A-Za-z])' : '') + escapeRegex(enKey) + (endsWord ? '(?![A-Za-z])' : '');
      try {
        return [enKey, teVal, new RegExp(pattern, 'g')];
      } catch (e) {
        return [enKey, teVal, null];
      }
    }
    return [enKey, teVal, null];
  });

  function getCurrentLanguage() {
    let lang = localStorage.getItem(STORAGE_KEY) || 'en';
    if (lang === 'hi' || !SUPPORTED_LANGS.includes(lang)) {
      lang = 'en';
      try { localStorage.setItem(STORAGE_KEY, 'en'); } catch (e) {}
    }
    return lang;
  }

  // --- Dynamic Regex Template Matchers for Compound Sentences & Units ---
  function applyDynamicTemplates(text, lang) {
    if (lang !== 'te' || !text) return text;

    text = text.replace(/Custom Indian Diet Plan for/gi, 'ప్రత్యేక భారతీయ ఆహార ప్రణాళిక -');
    text = text.replace(/Daily Total:\s*~?(\d+(?:,\d+)?)\s*kcal/gi, 'రోజువారీ మొత్తం: ~$1 క్యాలరీలు');
    text = text.replace(/Daily Total:/gi, 'రోజువారీ మొత్తం:');
    text = text.replace(/Portion:\s*/gi, 'పరిమాణం: ');
    text = text.replace(/Target:\s*(\d+)\s*Glasses\s*\(([\d,]+)\s*ml\)\.\s*Dynamically adjusted for your\s*(\d+)\s*kg weight,\s*(?:(\w+)\s+)?diet & health profile\./gi, 'లక్ష్యం: $1 గ్లాసులు ($2 మి.లీ). మీ $3 కిలోల బరువు, ఆహార అలవాటు & ఆరోగ్య స్థితి ఆధారంగా లెక్కించబడింది.');
    text = text.replace(/Target:\s*(\d+)\s*Glasses\s*\(([\d,]+)\s*ml\)/gi, 'లక్ష్యం: $1 గ్లాసులు ($2 మి.లీ)');
    text = text.replace(/Dynamically adjusted for your\s*(\d+)\s*kg weight,\s*(?:(\w+)\s+)?diet & health profile\./gi, 'మీ $1 కిలోల బరువు, ఆహార అలవాటు & ఆరోగ్య స్థితి ఆధారంగా లెక్కించబడింది.');
    text = text.replace(/High Protein Diet Hydration:\s*\+1 Glass added for\s*(?:non-vegetarian|egg)\s*protein digestion\./gi, 'అధిక ప్రోటీన్ ఆహార హైడ్రేషన్: ప్రోటీన్ జీర్ణక్రియ కోసం +1 గ్లాసు నీరు జోడించబడింది.');
    text = text.replace(/Diet Applied From Discharge Summary\s*\(([^)]+)\):/gi, 'డిశ్చార్జ్ సారాంశం ($1) ఆధారిత ఆహారం:');
    text = text.replace(/Linked:\s*/gi, 'అనుసంధానం: ');
    text = text.replace(/\bSummary \(([^)]+)\)/gi, 'సారాంశం ($1)');
    text = text.replace(/(\d+)\s*\/\s*(\d+)\s*Glasses\s*\(([\d,]+)\s*ml\)/gi, '$1 / $2 గ్లాసులు ($3 మి.లీ)');
    text = text.replace(/(\d+)\s*of\s*(\d+)\s*Glasses\s*consumed/gi, '$1 / $2 గ్లాసులు తాగబడింది');
    text = text.replace(/(\d+)\s*Glasses/gi, '$1 గ్లాసులు');
    text = text.replace(/~?(\d+(?:,\d+)?)\s*kcal/gi, '~$1 క్యాలరీలు');
    text = text.replace(/(\d+)\s*g\s*protein/gi, '$1 గ్రా ప్రోటీన్');
    text = text.replace(/(\d+)\s*g\s*carbs/gi, '$1 గ్రా కార్బోహైడ్రేట్లు');
    text = text.replace(/(\d+)\s*g\s*fat/gi, '$1 గ్రా కొవ్వు');
    text = text.replace(/(\d+)\s*g\s*fiber/gi, '$1 గ్రా పీచు');
    text = text.replace(/(\d+)\s*pcs/gi, '$1 ముక్కలు');
    text = text.replace(/Mark as Eaten/gi, 'తిన్నట్లు గుర్తించండి');
    text = text.replace(/✓ Eaten/gi, '✓ పూర్తయింది');
    text = text.replace(/Swap Dish/gi, 'వంటకం మార్చండి');

    // Dynamic OCR Guidance, Care Sheet, Reminders, Vault & Diet Patterns
    text = text.replace(/Understanding your condition:\s*(.+)/gi, 'మీ ఆరోగ్య పరిస్థితి వివరాలు: $1');
    text = text.replace(/Your discharge summary from (.+?) records that you were treated for (.+?)\. This personalized care plan guides your recovery at home so your body can rebuild strength, prevent complications, and safely return to normal life\./gi, '$1 ఆసుపత్రి డిశ్చార్జ్ సారాంశం ప్రకారం మీకు $2 చికిత్స అందించబడింది. మీరు ఇంట్లో సురక్షితంగా కోలుకుని త్వరగా సాధారణ జీవితానికి తిరిగి రావడానికి ఈ ప్రత్యేక సంరక్షణ ప్రణాళిక సహాయపడుతుంది.');
    text = text.replace(/Hospital Record Verified:\s*Treated at (.+?) for patient ([^.]+)\./gi, 'ధృవీకరించబడిన ఆసుపత్రి నివేదిక: $1 వద్ద రోగి $2 కు చికిత్స అందించబడింది.');
    text = text.replace(/Primary Clinical Presentation:\s*Documented diagnosis of "([^"]+)"\.\s*Patient underwent in-hospital clinical evaluation and monitoring\./gi, 'ప్రధాన రోగ నిర్ధారణ: "$1". రోగికి ఆసుపత్రిలో సమగ్ర వైద్య పరీక్షలు మరియు పర్యవేక్షణ జరిగింది.');
    text = text.replace(/Therapeutic Regimen Administered:\s*Structured outpatient prescription established with (\d+) post-discharge medications \(([^)]+)\)\./gi, 'చికిత్స విధానం: డిశ్చార్జ్ తర్వాత తీసుకోవలసిన $1 మందులతో ($2) క్రమబద్ధమైన ప్రిస్క్రిప్షన్ రూపొందించబడింది.');
    text = text.replace(/Discharge Readiness & Clearance:\s*Vitals stabilized; cleared by (.+?) for supervised home recovery and outpatient follow-up\./gi, 'డిశ్చార్జ్ అనుమతి: ఆరోగ్య సూచికలు స్థిరంగా ఉన్నాయి; $1 గారు ఇంట్లో సంరక్షణ మరియు తదుపరి పరీక్షల కోసం డిశ్చార్జ్ చేశారు.');
    text = text.replace(/Hospital Treatment Record\s*(\d+)/gi, 'ఆసుపత్రి చికిత్స నివేదిక $1');
    text = text.replace(/(\d+)\s*Days?\s*Course(?:\s*\(Do NOT skip!\))?/gi, '$1 రోజుల కోర్సు (మానకండి!)');
    text = text.replace(/(\d+)\s*Days?\s*Mandatory/gi, '$1 రోజులు తప్పనిసరి');
    text = text.replace(/(\d+)\s*Months?\s*Mandatory/gi, '$1 నెలలు తప్పనిసరి');
    text = text.replace(/(\d+)\s*Days?\s*\(Continuous\)/gi, '$1 రోజులు (నిరంతరంగా)');
    text = text.replace(/(\d+)\s*Days?\s*\(Minimum\)/gi, '$1 రోజులు (కనీసం)');
    text = text.replace(/(\d+)\s*Days?/gi, '$1 రోజులు');
    text = text.replace(/for\s*(\d+)\s*days?/gi, '$1 రోజుల పాటు');
    text = text.replace(/(\d+)\s*Weeks?\s*Minimum/gi, 'కనీసం $1 వారాలు');
    text = text.replace(/(\d+)\s*Weeks?/gi, '$1 వారాలు');
    text = text.replace(/(\d+)\s*Months?/gi, '$1 నెలలు');
    text = text.replace(/\b(\d+)\s*(?:yrs|Years?)\b/gi, '$1 సం.');
    const MONTH_TE_MAP = { jan:'జనవరి', january:'జనవరి', feb:'ఫిబ్రవరి', february:'ఫిబ్రవరి', mar:'మార్చి', march:'మార్చి', apr:'ఏప్రిల్', april:'ఏప్రిల్', may:'మే', jun:'జూన్', june:'జూన్', jul:'జూలై', july:'జూలై', aug:'ఆగస్టు', august:'ఆగస్టు', sep:'సెప్టెంబర్', sept:'సెప్టెంబర్', september:'సెప్టెంబర్', oct:'అక్టోబర్', october:'అక్టోబర్', nov:'నవంబర్', november:'నవంబర్', dec:'డిసెంబర్', december:'డిసెంబర్' };
    text = text.replace(/\b(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+(\d{1,2})(?:,\s*(\d{4}))?\b/gi, function(_, mo, dy, yr) {
      return (MONTH_TE_MAP[mo.toLowerCase()] || mo) + ' ' + dy + (yr ? ', ' + yr : '');
    });
    text = text.replace(/\bat\s+(\d{1,2}:\d{2}\s*(?:AM|PM))\b/gi, '$1 వద్ద');
    text = text.replace(/\bDuration:\s*/gi, 'వ్యవధి: ');
    text = text.replace(/\bDay\s*(\d+)\s*of\s*(\d+)\b/gi, 'రోజు $1 / $2');
    text = text.replace(/\bDay\s*(\d+)\s*\/\s*(\d+)\b/gi, 'రోజు $1/$2');
    text = text.replace(/\bDose\s*(\d+)\s*of\s*(\d+)\b/gi, 'మోతాదు $1 / $2');
    text = text.replace(/Once Daily After Breakfast\s*\(CRITICAL\)/gi, 'రోజుకు ఒకసారి అల్పాహారం తర్వాత (అత్యంత ముఖ్యం)');
    text = text.replace(/Once daily(?:\s+continuous)?/gi, 'రోజుకు ఒకసారి');
    text = text.replace(/Twice daily(?:\s+continuous)?/gi, 'రోజుకు రెండుసార్లు');
    text = text.replace(/Three times daily/gi, 'రోజుకు మూడుసార్లు');
    text = text.replace(/Four times daily/gi, 'రోజుకు నాలుగుసార్లు');
    text = text.replace(/Morning Dose\s*\((\d+)\/(\d+)\)/gi, 'ఉదయం మోతాదు ($1/$2)');
    text = text.replace(/Afternoon Dose\s*\((\d+)\/(\d+)\)/gi, 'మధ్యాహ్నం మోతాదు ($1/$2)');
    text = text.replace(/Evening Dose\s*\((\d+)\/(\d+)\)/gi, 'సాయంత్రం మోతాదు ($1/$2)');
    text = text.replace(/Bedtime Dose\s*\((\d+)\/(\d+)\)/gi, 'రాత్రి మోతాదు ($1/$2)');
    text = text.replace(/(\d+(?:\.\d+)?)\s*MB\s*of\s*(\d+(?:\.\d+)?)\s*MB\s*Used\s*\((\d+)\s*Active Files?\)/gi, '$2 MB లో $1 MB వినియోగం ($3 ఫైళ్ళు)');
    text = text.replace(/View Scheduled Medicines\s*\((\d+)\)/gi, 'మందుల పట్టిక చూడండి ($1)');
    text = text.replace(/Browse Full Food Database\s*\(([^)]+)\)/gi, 'పూర్తి ఆహార డేటాబేస్ ($1)');
    text = text.replace(/Uploaded Document Scanned Preview:\s*(.+)/gi, 'అప్‌లోడ్ చేసిన పత్రం ప్రివ్యూ: $1');
    text = text.replace(/Uploaded Document Active:\s*(.+)/gi, 'ప్రస్తుత పత్రం: $1');
    text = text.replace(/Sample Meal Plan for\s+(.+?)\s*\(Strictly adhering to restrictions\)/gi, '$1 గారి కోసం నమూనా ఆహార పట్టిక (నియమాల ప్రకారం)');
    text = text.replace(/Save\s*(\d+)%/gi, '$1% పొదుపు');
    text = text.replace(/\b(\d+)\s*Tablets?\b/gi, '$1 టాబ్లెట్లు');
    text = text.replace(/\b(\d+)\s*Capsules?\b/gi, '$1 క్యాప్సూల్స్');
    text = text.replace(/\b(\d+)\s*Prescriptions?\b/gi, '$1 మందులు');
    text = text.replace(/\b(\d+)\s*Meds\b/gi, '$1 మందులు');
    text = text.replace(/\b(\d+)\s*Visits\b/gi, '$1 సందర్శనలు');
    text = text.replace(/\b(\d+)\s*Options\b/gi, '$1 విభాగాలు');
    text = text.replace(/\b(\d+)\s*Found\b/gi, '$1 దొరికాయి');
    text = text.replace(/\b(\d+)\s*Items\b/gi, '$1 పదార్థాలు');
    text = text.replace(/\bBefore Breakfast\b/gi, 'అల్పాహారానికి ముందు');
    text = text.replace(/\bAfter Breakfast\b/gi, 'అల్పాహారం తర్వాత');
    text = text.replace(/\bBefore Lunch\b/gi, 'మధ్యాహ్న భోజనానికి ముందు');
    text = text.replace(/\bAfter Lunch\b/gi, 'మధ్యాహ్న భోజనం తర్వాత');
    text = text.replace(/\bBefore Dinner\b/gi, 'రాత్రి భోజనానికి ముందు');
    text = text.replace(/\bAfter Dinner\b/gi, 'రాత్రి భోజనం తర్వాత');
    text = text.replace(/\bBefore Food\b/gi, 'భోజనానికి ముందు');
    text = text.replace(/\bAfter Food\b/gi, 'భోజనం తర్వాత');
    text = text.replace(/\bWith Food\b/gi, 'భోజనంతో పాటు');
    text = text.replace(/\bAt Bedtime\b/gi, 'రాత్రి పడుకునే ముందు');
    text = text.replace(/\bEmpty Stomach\b/gi, 'ఖాళీ కడుపుతో');
    text = text.replace(/\bMark Taken\b/g, 'తీసుకున్నాను');
    text = text.replace(/\bEdit\b/g, 'మార్చండి');

    return text;
  }

  function translateStringValue(rawText, lang) {
    if (!rawText || lang !== 'te') return rawText;
    const trimmed = rawText.trim();
    if (!trimmed) return rawText;
    const collapsed = trimmed.replace(/\s+/g, ' ');

    if (DICT_TE_MAP[trimmed]) {
      return rawText.replace(trimmed, DICT_TE_MAP[trimmed]);
    }
    if (DICT_TE_MAP[collapsed]) {
      return rawText.replace(trimmed, DICT_TE_MAP[collapsed]);
    }

    // 1. Long compound phrases (>18 chars)
    let current = collapsed;
    let replaced = false;
    for (let i = 0; i < COMPILED_TE.length; i++) {
      const [enKey, trVal, re] = COMPILED_TE[i];
      if (enKey.length <= 18) continue;
      if (re) {
        if (re.test(current)) {
          re.lastIndex = 0;
          current = current.replace(re, trVal);
          replaced = true;
        }
      } else if (current.includes(enKey)) {
        current = current.split(enKey).join(trVal);
        replaced = true;
      }
    }

    // 2. Dynamic regex templates before short tokens (so "6 Active Files" isn't split by "Active")
    const afterTemplates = applyDynamicTemplates(current, lang);
    if (afterTemplates !== current) {
      current = afterTemplates;
      replaced = true;
    }

    // 3. Short phrases & words (<=18 chars, word-boundary protected)
    for (let i = 0; i < COMPILED_TE.length; i++) {
      const [enKey, trVal, re] = COMPILED_TE[i];
      if (enKey.length < 2 || enKey.length > 18) continue;
      if (re) {
        if (re.test(current)) {
          re.lastIndex = 0;
          current = current.replace(re, trVal);
          replaced = true;
        }
      } else if (current.includes(enKey)) {
        current = current.split(enKey).join(trVal);
        replaced = true;
      }
    }

    if (replaced || current !== collapsed) {
      return rawText.replace(trimmed, current);
    }
    return rawText;
  }

  // --- Core Recursive DOM Translator ---
  let isTranslating = false;

  function translateDomNodes(rootNode, lang) {
    if (!rootNode || isTranslating) return;
    isTranslating = true;

    try {
      const isEnglish = (lang === 'en');

      // Translate <title> when scanning full body/document
      if (rootNode === document.body && document.title) {
        if (!document.__carenest_orig_doc_title) {
          document.__carenest_orig_doc_title = document.title;
        }
        document.title = isEnglish
          ? document.__carenest_orig_doc_title
          : translateStringValue(document.__carenest_orig_doc_title, lang);
      }

      // 1. Text Nodes Walker
      const walker = document.createTreeWalker(
        rootNode,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: function (node) {
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            if (['SCRIPT', 'STYLE', 'CODE', 'PRE', 'OPTION'].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
            if (parent.tagName === 'BUTTON' && parent.children.length === 0) return NodeFilter.FILTER_REJECT;
            if (parent.closest && (parent.closest('#carenest-lang-toggle') || parent.closest('.carenest-lang-toggle'))) {
              return NodeFilter.FILTER_REJECT;
            }
            if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
          }
        },
        false
      );

      let textNode;
      while ((textNode = walker.nextNode())) {
        if (!textNode.__carenest_orig) {
          textNode.__carenest_orig = textNode.nodeValue;
        }

        if (isEnglish) {
          if (textNode.__carenest_orig) {
            textNode.nodeValue = textNode.__carenest_orig;
          }
        } else {
          const translated = translateStringValue(textNode.__carenest_orig, lang);
          if (translated !== textNode.__carenest_orig) {
            textNode.nodeValue = translated;
          }
        }
      }

      // 2. Select Options
      const scope = rootNode.querySelectorAll ? rootNode : document;
      scope.querySelectorAll('option').forEach(opt => {
        if (opt.closest && (opt.closest('#languageSelect') || opt.closest('#pref-lang'))) return;
        if (!opt.__carenest_orig) opt.__carenest_orig = opt.innerText;
        if (isEnglish) {
          opt.innerText = opt.__carenest_orig;
        } else {
          opt.innerText = translateStringValue(opt.__carenest_orig, lang);
        }
      });

      // 3. Placeholders, Titles, Aria-Labels & Direct Leaf Buttons
      scope.querySelectorAll('input[placeholder], textarea[placeholder], [title], [aria-label], button').forEach(el => {
        if (el.closest && (el.closest('#carenest-lang-toggle') || el.closest('.carenest-lang-toggle'))) return;

        if (el.placeholder) {
          if (!el.__carenest_orig_ph) el.__carenest_orig_ph = el.placeholder;
          el.placeholder = isEnglish
            ? el.__carenest_orig_ph
            : translateStringValue(el.__carenest_orig_ph, lang);
        }

        if (el.title) {
          if (!el.__carenest_orig_title) el.__carenest_orig_title = el.title;
          el.title = isEnglish
            ? el.__carenest_orig_title
            : translateStringValue(el.__carenest_orig_title, lang);
        }

        const ariaLabel = el.getAttribute('aria-label');
        if (ariaLabel) {
          if (!el.__carenest_orig_aria) el.__carenest_orig_aria = ariaLabel;
          const nextAria = isEnglish
            ? el.__carenest_orig_aria
            : translateStringValue(el.__carenest_orig_aria, lang);
          if (nextAria !== ariaLabel) el.setAttribute('aria-label', nextAria);
        }

        if (el.tagName === 'BUTTON' && el.children.length === 0) {
          if (!el.__carenest_orig_btn) el.__carenest_orig_btn = el.innerText;
          el.innerText = isEnglish
            ? el.__carenest_orig_btn
            : translateStringValue(el.__carenest_orig_btn, lang);
        }
      });
    } finally {
      isTranslating = false;
    }
  }

  // --- Export Global Helpers for Dynamic Pages ---
  window.applyCareNestTranslations = function () {
    const lang = getCurrentLanguage();
    if (lang !== 'en') {
      translateDomNodes(document.body, lang);
    }
  };

  window.translateCareNestText = function (text) {
    const lang = getCurrentLanguage();
    if (lang === 'en' || text == null) return text;
    return translateStringValue(String(text), lang);
  };

  window.translateCareNestSubtree = function (el) {
    const lang = getCurrentLanguage();
    if (el && lang !== 'en') {
      translateDomNodes(el, lang);
    }
  };

  // --- Global Language Switch Function ---
  window.changeCareNestLanguage = function (lang) {
    if (lang === 'hi' || !SUPPORTED_LANGS.includes(lang)) lang = 'en';
    localStorage.setItem(STORAGE_KEY, lang);

    document.querySelectorAll('.carenest-lang-toggle .lang-opt').forEach(btn => {
      if (btn.getAttribute('data-lang') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    translateDomNodes(document.body, lang);
    window.dispatchEvent(new CustomEvent('carenest_lang_changed', { detail: { lang } }));
  };

  // --- Toggle UI & Styles ---
  function injectStyles() {
    if (document.getElementById('carenest-lang-styles')) return;
    const style = document.createElement('style');
    style.id = 'carenest-lang-styles';
    style.innerHTML = `
      .carenest-lang-toggle {
        display: inline-flex;
        align-items: center;
        background: #f1f5f9;
        padding: 3px 5px;
        border-radius: 24px;
        border: 1.5px solid #cbd5e1;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
        font-family: inherit;
        user-select: none;
        vertical-align: middle;
        margin: 0 6px;
        z-index: 100;
      }
      .carenest-lang-toggle .lang-globe {
        font-size: 14px;
        margin: 0 4px 0 5px;
        opacity: 0.9;
      }
      .carenest-lang-toggle .lang-opt {
        border: none;
        background: transparent;
        padding: 5px 12px;
        border-radius: 18px;
        font-size: 12px;
        font-weight: 700;
        color: #475569;
        cursor: pointer;
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        outline: none;
        letter-spacing: 0.02em;
        line-height: 1;
      }
      .carenest-lang-toggle .lang-opt:hover {
        color: #0d7377;
        background: rgba(13, 115, 119, 0.08);
      }
      .carenest-lang-toggle .lang-opt.active {
        background: #0d7377;
        color: #ffffff;
        box-shadow: 0 2px 8px rgba(13, 115, 119, 0.35);
      }
      .auth-lang-banner {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        width: 100%;
        max-width: 440px;
        margin: 0 auto 18px;
        gap: 8px;
      }
      .auth-lang-banner-label {
        font-size: 13px;
        font-weight: 700;
        color: #475569;
      }
      .carenest-lang-floating {
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 99999;
        background: #ffffff;
        border-radius: 30px;
        padding: 5px 6px;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.2);
        border: 2px solid #0d7377;
      }
    `;
    document.head.appendChild(style);
  }

  function createToggleElement(extraId) {
    const curLang = getCurrentLanguage();
    const div = document.createElement('div');
    div.className = 'carenest-lang-toggle';
    if (extraId) div.id = extraId;
    div.setAttribute('title', 'Change Language / భాష మార్చండి');
    div.innerHTML = `
      <span class="lang-globe">🌐</span>
      <button type="button" class="lang-opt ${curLang === 'en' ? 'active' : ''}" data-lang="en" onclick="changeCareNestLanguage('en')">EN</button>
      <button type="button" class="lang-opt ${curLang === 'te' ? 'active' : ''}" data-lang="te" onclick="changeCareNestLanguage('te')">తెలుగు</button>
    `;
    return div;
  }

  function mountLanguageToggle() {
    injectStyles();
    if (document.getElementById('carenest-lang-toggle')) return;

    const authMountTarget = document.getElementById('auth-lang-mount');
    if (authMountTarget) {
      authMountTarget.appendChild(createToggleElement('carenest-lang-toggle'));
      return;
    }

    const authFormSide = document.querySelector('.auth-form-side');
    const authTabs = document.querySelector('.auth-switch-tabs');
    if (authFormSide && authTabs) {
      const banner = document.createElement('div');
      banner.className = 'auth-lang-banner';
      banner.innerHTML = '<span class="auth-lang-banner-label">🌐 Language / భాష:</span>';
      banner.appendChild(createToggleElement('carenest-lang-toggle'));
      authFormSide.insertBefore(banner, authTabs);
      return;
    }

    const toggle = createToggleElement('carenest-lang-toggle');
    const mountTargets = [
      document.querySelector('.portal-header-right'),
      document.querySelector('.topbar-actions'),
      document.querySelector('.topbar-right'),
      document.querySelector('.topbar-container'),
      document.querySelector('.portal-topbar-inner .topbar-right'),
      document.querySelector('.portal-header')
    ];

    let mounted = false;
    for (const target of mountTargets) {
      if (target) {
        if (target.firstChild) {
          target.insertBefore(toggle, target.firstChild);
        } else {
          target.appendChild(toggle);
        }
        mounted = true;
        break;
      }
    }

    if (!mounted) {
      toggle.classList.add('carenest-lang-floating');
      document.body.appendChild(toggle);
    }
  }

  function initDynamicObserver() {
    const observer = new MutationObserver((mutations) => {
      const curLang = getCurrentLanguage();
      if (curLang === 'en') return;

      for (const m of mutations) {
        if (m.type === 'childList') {
          m.addedNodes.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              translateDomNodes(node, curLang);
            }
          });
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  function init() {
    mountLanguageToggle();
    initDynamicObserver();

    const curLang = getCurrentLanguage();
    if (curLang !== 'en') {
      setTimeout(() => {
        translateDomNodes(document.body, curLang);
      }, 50);
    }
  }

  window.setCareNestLanguage = window.changeCareNestLanguage;
  window.getCareNestLanguage = getCurrentLanguage;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
