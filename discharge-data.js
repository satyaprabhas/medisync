/**
 * MediSync - Comprehensive Discharge Cases & Clinical Rendering Engine
 * Provides structured clinical data models for multiple medical scenarios
 * and dynamic multi-tab rendering upon scanning/uploading discharge reports.
 */

(function (window) {
  'use strict';

  const DISCHARGE_CASES = {
    diabetic_foot: {
      key: 'diabetic_foot',
      title: 'Diabetic Foot Ulcer Debridement',
      badge: 'Endocrine & Podiatry',
      color: '#0d7377',
      fileName: 'Discharge_Summary_CityGen_RajeshKumar.pdf',
      fileSize: '2.4 MB',
      patient: 'Rajesh Kumar',
      age: 45,
      gender: 'Male',
      patientId: 'CGH-2026-90412',
      hospital: 'City General Hospital',
      department: 'General Medicine & Endocrine / Diabetic Foot Care Unit',
      primaryDoctor: 'Dr. Vikram Joshi, MD (Diabetology)',
      surgicalDoctor: 'Dr. Anita Rao, MS (Wound Care & Podiatry)',
      admissionDate: 'October 05, 2026',
      dischargeDate: 'October 12, 2026',
      stayDays: '7 Days',
      diagnosis: 'Type 2 Diabetes Mellitus with Diabetic Foot Ulcer (Right Foot - Grade 2 Meggitt-Wagner)',

      inpatientTreatment: [
        '<strong>IV Antibiotics:</strong> Piperacillin-Tazobactam administered for 5 full days to combat deep soft-tissue infection.',
        '<strong>Basal Insulin:</strong> Insulin Glargine 20 units initiated at bedtime for glycemic stabilization.',
        '<strong>Surgical Intervention:</strong> Sharp bedside wound debridement of right foot ulcer to remove non-viable necrotic slough.',
        '<strong>In-Hospital Monitoring:</strong> Blood glucose monitored every 6 hours (q6h) with insulin titration.'
      ],

      medicationsSummary: [
        '<strong>Metformin 500mg:</strong> Twice daily after meals (oral antidiabetic)',
        '<strong>Insulin Glargine 20 units:</strong> Once daily at bedtime (subcutaneous injection)',
        '<strong>Clopidogrel 75mg:</strong> Once daily after breakfast (antiplatelet agent)',
        '<strong>Amoxicillin-Clavulanate 625mg:</strong> Three times daily after meals for 7 days',
        '<strong>Pantoprazole 40mg:</strong> Once daily before breakfast (gastro-protection)',
        '<strong>Multivitamin Tablet:</strong> Once daily after lunch for 30 days'
      ],

      dietSummary: [
        'Strict diabetic diet: Strictly avoid refined white sugar, traditional sweets, white polished rice, and maida.',
        'Meal frequency: Consume 5 to 6 small, evenly spaced meals to prevent post-prandial glycemic spikes.',
        'Hydration & Cooking: Drink 2 to 3 liters of filtered water daily; eliminate fried and deep-oily foods; restrict sodium/salt intake.'
      ],

      woundSummary: [
        '<strong>Wound Dressing:</strong> Clean right foot ulcer with sterile normal saline daily. Apply prescribed Betadine and Mupirocin ointment. Keep dry and covered.',
        '<strong>Foot Safety:</strong> Never walk barefoot under any circumstances. Wear cushioned, soft footwear.',
        '<strong>Activity Rest:</strong> Avoid prolonged standing or walking for 2 weeks. Elevate right foot. No driving for 1 week.'
      ],

      rawOcrText: `PATIENT DISCHARGE SUMMARY - CITY GENERAL HOSPITAL
==================================================
Patient Name: Rajesh Kumar | Age: 45 | Gender: Male
IPD No: CGH-2026-90412 | Bed No: 314-W
Admission Date: October 05, 2026 | Discharge Date: October 12, 2026
Department: General Medicine & Endocrine / Diabetic Foot Care Unit
Primary Consultant: Dr. Vikram Joshi, MD (Diabetology)
Surgical Consultant: Dr. Anita Rao, MS (Wound Care & Podiatry)

FINAL DIAGNOSIS:
Type 2 Diabetes Mellitus with Diabetic Foot Ulcer (Right Foot - Grade 2 Meggitt-Wagner)

HOSPITAL COURSE & TREATMENT:
Patient presented with localized right plantar ulceration with peri-wound erythema. Started on IV Piperacillin-Tazobactam 4.5g q8h for 5 days. Sharp bedside wound debridement performed on Oct 06 with removal of non-viable slough. Basal insulin titration completed. Capillary blood glucose monitored q6h. Vitals stabilized, granulating wound bed observed.

DISCHARGE MEDICATIONS:
1. Tab. Metformin 500mg - 1 tab twice daily after meals (Breakfast, Dinner)
2. Inj. Insulin Glargine (Lantus) - 20 units once daily at bedtime (10:00 PM) subcutaneously
3. Tab. Clopidogrel 75mg - 1 tab once daily after breakfast
4. Tab. Amoxicillin + Clavulanate 625mg (Augmentin) - 1 tab thrice daily after meals for 7 days
5. Tab. Pantoprazole 40mg - 1 tab once daily in morning 30 minutes before breakfast
6. Tab. Multivitamin - 1 tab once daily after lunch for 30 days

DIETARY & LIFESTYLE ADVICE:
Strict diabetic diet. Avoid white sugar, sweets, white rice, maida. Small frequent meals (5-6/day). Include green vegetables, whole grains, dal. Limit salt. Drink 2-3 liters of water. Avoid fried and oily food.

WOUND CARE PROTOCOL:
Clean with normal saline daily. Apply Betadine and Mupirocin ointment. Keep dry and covered. Change dressing daily. Never walk barefoot. Wear soft footwear.

ACTIVITY RESTRICTIONS:
Avoid prolonged standing/walking for 2 weeks. Elevate right foot when seated. No pressure on right foot wound. Light indoor activities only. No vehicle driving for 1 week.

FOLLOW-UP APPOINTMENTS:
- Wound Care Clinic: October 19, 2026 (10:00 AM)
- Diabetologist Review: October 26, 2026 (11:30 AM) with fresh HbA1c test and blood sugar log

WARNING SIGNS (RETURN IMMEDIATELY):
Fever >101°F, increased redness/swelling/pus from wound, blood sugar >300 or <70 mg/dL, sudden chest pain/breathing difficulty, numbness/discoloration of foot, severe headache/vision changes.`,

      carePlan: {
        diagnosisTitle: 'What Type 2 Diabetes with a Right Foot Ulcer means for your body',
        diagnosisSimple: 'Diabetes means your body has elevated sugar levels in the bloodstream. Over time, high blood sugar can weaken the nerves and blood circulation in your feet, making it harder to feel minor cuts or pressure. A sore formed on your right foot and developed into an ulcer, which required medical attention to ensure it heals properly without spreading.',
        diagnosisWhy: 'Foot ulcers heal more slowly when blood sugar is high. Controlling both sugar levels and keeping pressure off the foot are equally important for healing.',
        diagnosisOrig: 'Diagnosis: Type 2 Diabetes Mellitus with Diabetic Foot Ulcer (Right Foot - Grade 2 Meggitt-Wagner classification). Neuropathic plantar defect with secondary bacterial micro-environment.',

        hospitalSteps: [
          { num: '1', title: 'Intravenous Antibiotics Administered:', desc: 'You received 5 full days of Piperacillin-Tazobactam IV to stop deep bacterial infection.' },
          { num: '2', title: 'Wound Debridement Performed:', desc: 'Dr. Anita Rao carefully cleaned away dead, infected tissue from the ulcer so fresh, healthy new skin can grow.' },
          { num: '3', title: 'Insulin Therapy Started:', desc: 'To give your pancreas support and bring blood sugar under control, bedtime long-acting Insulin Glargine was started.' }
        ],
        hospitalOrig: 'Hospital Course: IV Antibiotics (Piperacillin-Tazobactam) 5 days, Insulin Glargine 20u bedtime, sharp surgical wound debridement, blood sugar monitoring q6h.',

        homeCareSteps: [
          { icon: '☀️', title: 'Morning Routine:', desc: 'Take Pantoprazole 30 mins before breakfast. Eat breakfast, then take morning medicines (Clopidogrel, Metformin, Amoxicillin-Clavulanate). Check fasting blood sugar.' },
          { icon: '💧', title: 'Hydration & Cleanliness:', desc: 'Drink 2 to 3 liters of plain water throughout the day. Keep the foot dressing clean and dry. Avoid getting bath water onto the wound.' },
          { icon: '🌙', title: 'Nighttime Routine:', desc: 'Inject 20 units of Insulin Glargine at 10:00 PM. Check bedtime blood sugar. Keep right foot propped on a pillow while sleeping.' }
        ],
        homeCareOrig: 'Home Management: Strictly adhere to oral & subcutaneous dosing. Maintain capillary blood glucose log (FBS/PPBS). Maintain strict hydration and dressing hygiene.',

        restSteps: [
          { icon: '🛑', title: 'No Prolonged Standing or Walking (2 Weeks):', desc: 'Stay off your feet as much as possible for the first 14 days. Limit movement to essential trips (e.g., bathroom).' },
          { icon: '🛋️', title: 'Elevate Right Foot:', desc: 'Whenever seated or lying down, prop your right leg up on 1-2 soft pillows so your foot is level with or slightly above your heart.' },
          { icon: '🚗', title: 'No Driving for 1 Week:', desc: 'Do not drive any car, motorcycle, or scooter. Braking or pressing the accelerator pedal puts intense friction on the wound.' }
        ],
        restOrig: 'Activity Guidance: Avoid prolonged standing/walking 2 weeks, elevate right foot, no pressure on wound, light indoor activities, no driving 1 week.',

        woundSteps: [
          { num: '1', desc: 'Wash your hands with antiseptic soap for 20 seconds before touching anything.' },
          { num: '2', desc: 'Gently remove the old outer gauze bandage. Do NOT rip it off if it sticks; moisten with sterile saline.' },
          { num: '3', desc: 'Pour sterile normal saline gently over the ulcer. Dab clean with sterile gauze. Never scrub.' },
          { num: '4', desc: 'Apply a thin layer of Betadine around the intact skin edges, and Mupirocin ointment on the ulcer bed.' },
          { num: '5', desc: 'Cover with a fresh sterile absorbent gauze pad and secure with micropore tape. Keep dry.' }
        ],
        woundOrig: 'Wound Dressing: Daily sterile dressing with normal saline, Betadine paint, Mupirocin 2% topical ointment, non-adherent gauze.',

        timelineSteps: [
          { title: 'Week 1 (Oct 12 - Oct 18): Rest & Active Infection Clearance', desc: 'Take all 3 daily doses of Amoxicillin-Clavulanate. Stay off foot. Elevate leg whenever seated.' },
          { title: 'Week 2 (Oct 19): First Clinical Milestone (Wound Clinic)', desc: 'Dr. Anita Rao inspects the healing tissue, changes the dressing, and evaluates antibiotic completion.' },
          { title: 'Week 3 (Oct 26): Second Clinical Milestone (Diabetology & HbA1c)', desc: 'Dr. Vikram Joshi reviews blood sugar logs and HbA1c lab result to calibrate long-term insulin and oral medication.' },
          { title: 'Weeks 4 to 6: Gradual Weight-Bearing', desc: 'Once doctor confirms the ulcer has closed, transition to custom orthotic footwear with gradual walking tolerance.' }
        ],
        timelineOrig: 'Follow-up: Wound clinic Oct 19, 2026; Diabetologist Oct 26, 2026; HbA1c test before diabetologist; maintain blood sugar log.'
      },

      medications: {
        morning: [
          { id: 'm1', name: 'Pantoprazole', dose: '40 mg • 1 Tablet', time: '7:30 AM', relation: 'Strictly 30 Mins Before Breakfast', relationClass: 'pill-before-food', purpose: 'Gastric mucosal protection; prevents antibiotic stomach irritation', duration: 'Daily as advised', badge: 'Daily Morning', badgeClass: 'badge-teal' },
          { id: 'm2', name: 'Clopidogrel', dose: '75 mg • 1 Tablet', time: '8:30 AM', relation: 'Once Daily After Breakfast', relationClass: 'pill-after-food', purpose: 'Antiplatelet agent; maintains blood flow to lower extremities', duration: 'Ongoing long-term', badge: 'Circulation', badgeClass: 'badge-blue' },
          { id: 'm3', name: 'Metformin', dose: '500 mg • 1 Tablet', time: '8:30 AM', relation: 'After Breakfast (Dose 1 of 2)', relationClass: 'pill-after-food', purpose: 'Oral blood sugar regulation & insulin sensitivity', duration: 'Twice daily continuous', badge: 'Diabetes', badgeClass: 'badge-green' },
          { id: 'm4', name: 'Amoxicillin-Clavulanate', dose: '625 mg • 1 Tablet', time: '8:30 AM', relation: 'After Breakfast (Dose 1 of 3)', relationClass: 'pill-after-food', purpose: 'Oral antibiotic for right foot bacterial ulcer', duration: '7 Days Course (Do NOT skip!)', badge: 'Antibiotic (Day 1/7)', badgeClass: 'badge-orange' }
        ],
        afternoon: [
          { id: 'm5', name: 'Multivitamin Tablet', dose: '1 Tablet', time: '1:30 PM', relation: 'After Lunch', relationClass: 'pill-after-food', purpose: 'Zinc, Vitamin C & B-complex for wound tissue regeneration', duration: '30 Days', badge: 'Nutritional Support', badgeClass: 'badge-teal' },
          { id: 'm6', name: 'Amoxicillin-Clavulanate', dose: '625 mg • 1 Tablet', time: '2:00 PM', relation: 'After Lunch (Dose 2 of 3)', relationClass: 'pill-after-food', purpose: 'Midday antibiotic dose maintaining therapeutic blood levels', duration: '7 Days Course', badge: 'Antibiotic', badgeClass: 'badge-orange' }
        ],
        evening: [
          { id: 'm7', name: 'Metformin', dose: '500 mg • 1 Tablet', time: '8:00 PM', relation: 'After Dinner (Dose 2 of 2)', relationClass: 'pill-after-food', purpose: 'Controls nocturnal and morning baseline blood glucose', duration: 'Twice daily continuous', badge: 'Diabetes', badgeClass: 'badge-green' },
          { id: 'm8', name: 'Amoxicillin-Clavulanate', dose: '625 mg • 1 Tablet', time: '8:00 PM', relation: 'After Dinner (Dose 3 of 3)', relationClass: 'pill-after-food', purpose: 'Night antibiotic dose for wound healing', duration: '7 Days Course', badge: 'Antibiotic', badgeClass: 'badge-orange' }
        ],
        bedtime: [
          { id: 'm9', name: 'Insulin Glargine (Lantus)', dose: '20 Units • Subcutaneous Injection', time: '10:00 PM', relation: '10:00 PM Bedtime (Abdomen or Thigh, rotate site)', relationClass: 'pill-bedtime', purpose: '24-hour peakless basal glucose regulation', duration: 'Ongoing; keep insulin cool', badge: 'Bedtime Insulin', badgeClass: 'badge-teal' }
        ]
      },

      dietPlan: {
        recommended: [
          { name: 'Green Vegetables & Leafies', items: 'Spinach (palak), methi, bottle gourd, ridge gourd, cabbage, broccoli' },
          { name: 'Whole Grains & Millets', items: 'Steel-cut oats, broken wheat (dalia), ragi, jowar rotis' },
          { name: 'Dals & Plant Proteins', items: 'Moong dal, masoor dal, chickpeas, sprouts, paneer' },
          { name: 'Lean Animal Proteins', items: 'Egg whites, skinless chicken stew, steamed fresh fish (vital for wound healing)' },
          { name: 'Small Frequent Meals', items: 'Eat 5 to 6 mini-meals per day to avoid blood sugar spikes and crashes' }
        ],
        avoid: [
          { name: 'Refined Sugar & Sweets', items: 'Table sugar, jaggery, honey, halwa, gulab jamun, laddu, cakes' },
          { name: 'White Polished Rice', items: 'High glycemic index causes immediate hyperglycemia' },
          { name: 'Maida / Refined Flour', items: 'White bread, bakery buns, parottas, naans, samosa sheets' },
          { name: 'Deep Fried & Oily Food', items: 'Pakoras, puris, vadas, french fries, bajjis' },
          { name: 'Sweetened Beverages', items: 'Colas, sodas, packaged mango drinks, bottled energy drinks' }
        ],
        limit: [
          { name: 'Table Salt & Pickles', items: 'Limit salt under 1 teaspoon (<5g/day) to prevent foot edema/swelling' },
          { name: 'High-Sugar Fruits', items: 'Mangoes, bananas, chiku (sapodilla), grapes, custard apple' },
          { name: 'Cooking Oils & Ghee', items: 'Max 2-3 teaspoons per day of cold-pressed mustard, sunflower, or olive oil' },
          { name: 'Tea & Coffee', items: 'Max 2 small cups/day; STRICTLY without sugar' }
        ],
        hydration: 'Drink <strong>2 to 3 liters</strong> of clean, boiled or filtered water daily to assist renal clearance of medications and maintain microcirculation. Never skip meals while taking Metformin and Insulin Glargine to avoid hypoglycemia.'
      },

      appointments: [
        {
          id: 'app1',
          title: 'Wound Care Clinic Follow-up',
          doctor: 'Dr. Anita Rao, MS (Podiatric & Wound Care)',
          dateStr: 'October 19, 2026 at 10:00 AM',
          targetDate: '2026-10-19T10:00:00',
          location: 'City General Hospital, OPD Block B, Room 204',
          objective: 'Clinical inspection of right foot ulcer granulation, dressing change, and evaluate infection resolution.',
          instructions: 'Do not wash or apply new ointments at home on the morning of this visit; clinic staff will remove old dressing under sterile conditions.'
        },
        {
          id: 'app2',
          title: 'Diabetologist Review Visit',
          doctor: 'Dr. Vikram Joshi, MD (Senior Diabetology)',
          dateStr: 'October 26, 2026 at 11:30 AM',
          targetDate: '2026-10-26T11:30:00',
          location: 'City General Hospital, Endocrine Clinic, Room 112',
          objective: 'Evaluate 3-week glycemic trends, review HbA1c test result, and adjust Metformin & Insulin dosages.',
          instructions: 'Complete your HbA1c blood test 24-48 hours before this visit. Bring your daily blood sugar log notebook.'
        }
      ],

      warningSigns: [
        { icon: '🌡️', title: 'Fever > 101°F (38.3°C)', desc: 'High body temperature, persistent shivering, or chills indicates systemic spread of infection requiring prompt medical reassessment.', badge: 'Emergency Signal' },
        { icon: '🩹', title: 'Increased Redness, Swelling or Pus', desc: 'Spreading warmth, throbbing pain, foul-smelling yellow/green drainage, or swelling extending up the ankle from the right foot ulcer.', badge: 'Local Infection Spread' },
        { icon: '🩸', title: 'Sugar > 300 or < 70 mg/dL', desc: 'Dangerously high blood glucose (>300) risks ketoacidosis. Extremely low sugar (<70) causes shakiness, confusion, and fainting.', badge: 'Glycemic Emergency' },
        { icon: '🫀', title: 'Sudden Chest Pain or Breathlessness', desc: 'Tightness, crushing pressure in the chest, pain radiating to the left arm or jaw, or unexplained sudden difficulty breathing.', badge: 'Call 108 / 112 Immediately' },
        { icon: '🦶', title: 'Numbness or Dark Discoloration of Foot', desc: 'Right foot or toes turning purple, bluish, black, or suddenly cold and pale, indicating arterial blood flow blockage.', badge: 'Vascular Alert' },
        { icon: '🧠', title: 'Severe Headache or Vision Changes', desc: 'Sudden blurry vision, double vision, loss of peripheral sight, intense unusual headache, dizziness, or loss of balance.', badge: 'Neurological Alert' }
      ]
    },

    lap_appendectomy: {
      key: 'lap_appendectomy',
      title: 'Laparoscopic Appendectomy',
      badge: 'Minimally Invasive Surgery',
      color: '#0288d1',
      fileName: 'Discharge_Summary_Apollo_PoojaSharma.pdf',
      fileSize: '1.8 MB',
      patient: 'Pooja Sharma',
      age: 28,
      gender: 'Female',
      patientId: 'APO-2026-78192',
      hospital: 'Apollo Multispecialty Hospital',
      department: 'General & Laparoscopic Surgery',
      primaryDoctor: 'Dr. Rajeshwari Nair, MS, FMAS (General Surgery)',
      surgicalDoctor: 'Dr. Sanjay Menon, MS, DNB (Surgical Gastroenterology)',
      admissionDate: 'October 10, 2026',
      dischargeDate: 'October 13, 2026',
      stayDays: '3 Days',
      diagnosis: 'Acute Suppurative Appendicitis s/p 3-Port Laparoscopic Appendectomy',

      inpatientTreatment: [
        '<strong>Surgical Procedure:</strong> Emergency 3-port laparoscopic appendectomy performed under general anesthesia on Oct 10.',
        '<strong>Peritoneal Lavage:</strong> Thorough pelvic and right iliac fossa irrigation with warm sterile saline to clear exudate.',
        '<strong>Post-Op Antibiotics:</strong> IV Ceftriaxone 1g and IV Metronidazole 500mg administered for 48 hours.',
        '<strong>Mobilization:</strong> Early ambulation initiated on Post-Operative Day 1 with oral sips of water tolerated well.'
      ],

      medicationsSummary: [
        '<strong>Cefixime 200mg:</strong> 1 tablet twice daily after meals for 5 days (oral broad-spectrum antibiotic)',
        '<strong>Metronidazole 400mg:</strong> 1 tablet twice daily after meals for 5 days (anaerobic coverage)',
        '<strong>Paracetamol + Tramadol:</strong> 1 tablet twice daily SOS for incision pain',
        '<strong>Pantoprazole 40mg:</strong> 1 tablet once daily before breakfast (gastro-protection)',
        '<strong>Lactulose Syrup 15ml:</strong> Bedtime dose for 7 days to prevent abdominal straining'
      ],

      dietSummary: [
        'Post-operative soft diet: Consume light, non-greasy foods such as warm vegetable khichdi, clear soups, idli, and steamed apples.',
        'High fiber & hydration: Drink 2.5 to 3 liters of fluids daily to avoid constipation and pressure on port incisions.',
        'Strictly avoid: Carbonated sodas, gas-producing foods (beans, raw cabbage, cauliflower), spicy curries, and deep-fried snacks.'
      ],

      woundSummary: [
        '<strong>Portal Incisions:</strong> 3 small port sites (umbilicus, left lower abdomen, suprapubic). Keep waterproof dressings completely dry.',
        '<strong>Bathing:</strong> Sponge bath only for first 5 days. Do not submerge in tub or direct shower jet until surgical clips checked.',
        '<strong>Physical Activity:</strong> Light walking encouraged. Strictly no lifting objects heavier than 4 kg (e.g. buckets, heavy bags) for 3 weeks.'
      ],

      rawOcrText: `PATIENT DISCHARGE SUMMARY - APOLLO MULTISPECIALTY HOSPITAL
===========================================================
Patient Name: Pooja Sharma | Age: 28 | Gender: Female
IPD No: APO-2026-78192 | Bed No: 402-A
Admission Date: October 10, 2026 | Discharge Date: October 13, 2026
Department: Department of Minimally Invasive & General Surgery
Lead Surgeon: Dr. Rajeshwari Nair, MS, FMAS
Co-Surgeon: Dr. Sanjay Menon, MS, DNB

FINAL DIAGNOSIS:
Acute Suppurative Appendicitis, s/p 3-Port Laparoscopic Appendectomy (ICD-10: K35.80)

SURGICAL PROCEDURE & HOSPITAL COURSE:
Patient presented through ER with 24h history of periumbilical pain migrating to RIF with nausea, rebound tenderness at McBurney's point, and leukocytosis (WBC 14,200). Ultrasonography confirmed inflamed non-compressible appendix (8.4mm diameter). Emergent 3-port laparoscopic appendectomy executed. Appendix retrocecal, congested, removed in endobag. Mesoappendix secured with LigaSure. Normal postoperative recovery, bowel sounds returned, oral liquids tolerated. Discharged hemodynamically stable.

DISCHARGE MEDICATIONS:
1. Tab. Cefixime 200mg - 1 tab twice daily after meals for 5 days
2. Tab. Metronidazole 400mg - 1 tab twice daily after meals for 5 days
3. Tab. Pantoprazole 40mg - 1 tab once daily in morning 30 minutes before breakfast for 10 days
4. Tab. Paracetamol 325mg + Tramadol 37.5mg - 1 tab SOS after food for acute incision pain
5. Syp. Lactulose 15ml - at bedtime with warm water for 7 days (prevents straining)

DIETARY RECOMMENDATIONS:
Light, soft digestible diet for 7 days. Soups, soft rice, curd, oats. Avoid gas-producing foods (cabbage, legumes, carbonated beverages). Hydration 2.5L/day.

WOUND CARE & RESTRICTIONS:
Keep 3 port dressing sites clean and dry. No tub baths or swimming for 2 weeks. Avoid lifting weights >4kg for 3-4 weeks. Normal gentle walking encouraged daily.

SCHEDULED FOLLOW-UP:
- Surgical OPD: October 20, 2026 (11:00 AM) - Suture inspection and dressing removal
- Surgical Gastroenterology Review: November 03, 2026 (04:00 PM)

EMERGENCY RED FLAGS:
Fever >101°F, rigid tense abdomen, persistent vomiting, foul odor/pus from umbilicus port, absence of bowel movement or flatus for 48 hours.`,

      carePlan: {
        diagnosisTitle: 'What Laparoscopic Appendectomy means for your recovery',
        diagnosisSimple: 'Your appendix—a small tube attached to your large intestine—became infected and swollen. Left untreated, it could have burst. Surgeons performed a keyhole (laparoscopic) procedure using 3 tiny incisions to safely remove the inflamed appendix.',
        diagnosisWhy: 'Because the surgery was done laparoscopically rather than through an open incision, recovery is much faster, but internal tissues still need 2 to 3 weeks to knit together securely.',
        diagnosisOrig: 'Diagnosis: Acute Suppurative Appendicitis s/p 3-Port Laparoscopic Appendectomy with warm saline pelvic peritoneal irrigation.',

        hospitalSteps: [
          { num: '1', title: 'Laparoscopic Removal:', desc: 'Three tiny port incisions (5-10mm) were made and the inflamed appendix was removed cleanly in an endobag.' },
          { num: '2', title: 'Peritoneal Cleansing:', desc: 'The abdominal cavity was washed with sterile fluid to eliminate bacteria and prevent abscess formation.' },
          { num: '3', title: 'Early Oral Sips & Mobilization:', desc: 'You tolerated liquids and stood up within 18 hours of surgery, proving your digestive tract has awakened.' }
        ],
        hospitalOrig: 'Hospital Course: Emergent 3-port laparoscopy, endobag retrieval, IV Ceftriaxone & Metronidazole, early ambulation POD-1.',

        homeCareSteps: [
          { icon: '☀️', title: 'Morning Routine:', desc: 'Take Pantoprazole 30 mins before breakfast. Eat a light breakfast (idli or oats) and take your morning Cefixime antibiotic.' },
          { icon: '🚶', title: 'Gentle Walking:', desc: 'Take 5 to 10 minute slow indoor walks every few hours. This prevents gas buildup and speeds intestinal motility.' },
          { icon: '🌙', title: 'Bedtime Stool Softener:', desc: 'Take 15ml of Lactulose syrup with warm water before bed so you never strain on the toilet.' }
        ],
        homeCareOrig: 'Home Management: Oral antibiotics for 5 days, gastroprotection, avoid abdominal wall straining, encourage gentle ambulation.',

        restSteps: [
          { icon: '🛑', title: 'No Heavy Lifting (>4 kg) for 3 Weeks:', desc: 'Lifting heavy groceries, buckets, or children increases pressure in your abdomen and can cause a hernia at the belly button port.' },
          { icon: '🚿', title: 'Sponge Baths Only (5 Days):', desc: 'Do not soak in a tub or direct shower jet on the belly button until your surgeon checks the wound.' },
          { icon: '🛋️', title: 'Avoid Sudden Twisting:', desc: 'Avoid crunches, rigorous yoga, or sports for 4 weeks until full clearance.' }
        ],
        restOrig: 'Activity Restrictions: Avoid lifting weights >4kg for 3-4 weeks. No driving for 5 days. Gentle ambulation encouraged.',

        woundSteps: [
          { num: '1', desc: 'Check the 3 small bandage pads daily for any bleeding or yellowish leakage.' },
          { num: '2', desc: 'Keep the dressings dry during sponge baths. Pat dry immediately with a clean towel if splashed.' },
          { num: '3', desc: 'Do not pick at the surgical glue or skin tapes covering the port sites.' },
          { num: '4', desc: 'Wear loose-fitting cotton clothing to prevent waistbands rubbing on the lower port incisions.' },
          { num: '5', desc: 'If a dressing begins to peel, do not replace with dirty cloth; contact clinic or use sterile waterproof tape.' }
        ],
        woundOrig: 'Incision Protocol: 3 port sites (umbilicus, RIF, suprapubic). Keep sterile dressings dry and intact until Day 7 OPD check.',

        timelineSteps: [
          { title: 'Days 1-3: Resting & Soft Foods', desc: 'Recovering at home with light broths, clearing remaining carbon dioxide bloating from surgery.' },
          { title: 'Day 7 (Oct 20): Surgical OPD Review', desc: 'Dr. Rajeshwari Nair removes waterproof port dressings, inspects portal healing, and clears light routine work.' },
          { title: 'Week 2-3: Normal Energy Resumption', desc: 'Desk work and gentle neighborhood walks resume; digestive system returns to normal full diet.' },
          { title: 'Week 4+: Full Clearance', desc: 'Abdominal wall fully strengthened; gym, heavy exercises, and swimming permitted.' }
        ],
        timelineOrig: 'Follow-up: Surgical OPD Oct 20 for port site check; surgical clearance Nov 03.'
      },

      medications: {
        morning: [
          { id: 'm1', name: 'Pantoprazole', dose: '40 mg • 1 Tablet', time: '7:30 AM', relation: 'Strictly 30 Mins Before Breakfast', relationClass: 'pill-before-food', purpose: 'Protects stomach lining from post-surgical antibiotics & analgesics', duration: '10 Days', badge: 'Gastroprotection', badgeClass: 'badge-teal' },
          { id: 'm2', name: 'Cefixime', dose: '200 mg • 1 Tablet', time: '8:30 AM', relation: 'After Breakfast (Dose 1 of 2)', relationClass: 'pill-after-food', purpose: 'Broad-spectrum cephalosporin antibiotic preventing surgical site infection', duration: '5 Days Course', badge: 'Antibiotic (Day 1/5)', badgeClass: 'badge-orange' },
          { id: 'm3', name: 'Paracetamol + Tramadol', dose: '325mg / 37.5mg • 1 Tab', time: '8:30 AM', relation: 'After Food (SOS for Pain)', relationClass: 'pill-after-food', purpose: 'Relieves surgical port incision soreness', duration: 'As needed for 3-4 days', badge: 'Pain Relief', badgeClass: 'badge-blue' }
        ],
        afternoon: [
          { id: 'm4', name: 'Metronidazole', dose: '400 mg • 1 Tablet', time: '1:30 PM', relation: 'After Lunch (Dose 1 of 2)', relationClass: 'pill-after-food', purpose: 'Anaerobic antibiotic eliminating deep abdominal bacteria', duration: '5 Days Course', badge: 'Antibiotic', badgeClass: 'badge-orange' }
        ],
        evening: [
          { id: 'm5', name: 'Cefixime', dose: '200 mg • 1 Tablet', time: '8:00 PM', relation: 'After Dinner (Dose 2 of 2)', relationClass: 'pill-after-food', purpose: 'Night antibiotic coverage for incision recovery', duration: '5 Days Course', badge: 'Antibiotic', badgeClass: 'badge-orange' },
          { id: 'm6', name: 'Metronidazole', dose: '400 mg • 1 Tablet', time: '8:00 PM', relation: 'After Dinner (Dose 2 of 2)', relationClass: 'pill-after-food', purpose: 'Anaerobic antibiotic dose 2', duration: '5 Days Course', badge: 'Antibiotic', badgeClass: 'badge-orange' }
        ],
        bedtime: [
          { id: 'm7', name: 'Lactulose Syrup', dose: '15 ml • Oral Solution', time: '10:00 PM', relation: '10:00 PM Bedtime with Warm Water', relationClass: 'pill-bedtime', purpose: 'Stool softener; prevents straining and protects port sutures', duration: '7 Days', badge: 'Digestive Aid', badgeClass: 'badge-teal' }
        ]
      },

      dietPlan: {
        recommended: [
          { name: 'Warm Soups & Broths', items: 'Clear vegetable soup, moong dal water, light chicken soup with no heavy spices' },
          { name: 'Soft Digestible Solids', items: 'Steamed idlis, khichdi, curd rice, plain rolled oats, mashed potatoes' },
          { name: 'Probiotic Curd & Buttermilk', items: 'Fresh homemade curd balances gut bacteria depleted by antibiotics' },
          { name: 'High Hydration', items: 'Tender coconut water, warm cumin water, herbal chamomile tea, plain water' },
          { name: 'Soluble Dietary Fiber', items: 'Papaya, ripe banana, stewed apples to maintain soft effortless bowel movements' }
        ],
        avoid: [
          { name: 'Gas-Producing Vegetables', items: 'Raw cabbage, cauliflower, broccoli, radish, rajma, chana, dried beans' },
          { name: 'Carbonated Sodas & Cola', items: 'Severe gas distension stresses abdominal port incisions' },
          { name: 'Deep-Fried & Greasy Food', items: 'Samosas, puris, fries, rich biryanis can trigger nausea and diarrhea' },
          { name: 'Excessive Spices & Chilies', items: 'Spicy curries irritate stomach lining and digestive tract' },
          { name: 'Alcohol & Smoking', items: 'Strictly prohibited; impairs wound healing and interacts with Metronidazole' }
        ],
        limit: [
          { name: 'Caffeine (Coffee & Strong Tea)', items: 'Limit to 1 small cup per day to avoid gastrointestinal cramping' },
          { name: 'Dairy Cream & Cheese', items: 'Heavy dairy may cause bloating during the first week' },
          { name: 'Citrus Juices', items: 'Can irritate stomach if taken on empty stomach' },
          { name: 'Whole Nuts & Seeds', items: 'Difficult to chew and digest in the first 48 hours post-op' }
        ],
        hydration: 'Drink <strong>2.5 to 3.0 liters</strong> of warm fluids daily. Regular hydration prevents postoperative constipation, which is critical to avoid straining abdominal muscle sutures.'
      },

      appointments: [
        {
          id: 'app1',
          title: 'Surgical OPD Port Site Review',
          doctor: 'Dr. Rajeshwari Nair, MS, FMAS',
          dateStr: 'October 20, 2026 at 11:00 AM',
          targetDate: '2026-10-20T11:00:00',
          location: 'Apollo Multispecialty Hospital, Surgical OPD Block 3, Room 308',
          objective: 'Inspect 3 port incisions, remove sterile waterproof dressings, verify internal wound healing.',
          instructions: 'Keep dressings intact. Do not apply lotions, turmeric, or powders on the incisions before arrival.'
        },
        {
          id: 'app2',
          title: 'Surgical Gastroenterology Review',
          doctor: 'Dr. Sanjay Menon, MS, DNB',
          dateStr: 'November 03, 2026 at 04:00 PM',
          targetDate: '2026-11-03T16:00:00',
          location: 'Apollo Hospital, Gastro Suite, 2nd Floor',
          objective: 'Final post-op abdominal assessment, review histopathology report of excised appendix, clear exercise.',
          instructions: 'Bring your official histopathology lab biopsy report copy.'
        }
      ],

      warningSigns: [
        { icon: '🌡️', title: 'Fever > 101°F (38.3°C) with Chills', desc: 'High temperature indicates potential internal pelvic collection or port infection requiring urgent ultrasound.', badge: 'Infection Alert' },
        { icon: '🤢', title: 'Persistent Vomiting or Inability to Drink', desc: 'Repeated vomiting or inability to keep water down can point to postoperative paralytic ileus or bowel obstruction.', badge: 'Gastro Emergency' },
        { icon: '🩹', title: 'Severe Abdominal Rigidity or Rebound Pain', desc: 'Sudden board-like hardness or escalating abdominal cramps much worse than initial surgery pain.', badge: 'Peritonitis Warning' },
        { icon: '🩸', title: 'Redness or Foul Drainage from Umbilicus', desc: 'Expanding warmth, redness, or yellow/green foul fluid oozing from the belly button port incision.', badge: 'Port Site Alert' },
        { icon: '🛑', title: 'No Gas (Flatus) or Bowel Movement > 48h', desc: 'Severe bloating without ability to pass gas indicates delayed intestinal awakening.', badge: 'Bowel Stasis Alert' },
        { icon: '🫁', title: 'Shortness of Breath or Calf Swelling', desc: 'Sudden chest heaviness or one-sided calf pain/tightness requires immediate evaluation for blood clots.', badge: 'Emergency Hub' }
      ]
    },

    cardiac_angioplasty: {
      key: 'cardiac_angioplasty',
      title: 'Coronary Stent / Angioplasty (PTCA)',
      badge: 'Interventional Cardiology',
      color: '#dc2626',
      fileName: 'Discharge_Summary_Fortis_RameshVarma.pdf',
      fileSize: '3.1 MB',
      patient: 'Ramesh Varma',
      age: 58,
      gender: 'Male',
      patientId: 'FHI-2026-11094',
      hospital: 'Fortis Heart & Vascular Institute',
      department: 'Department of Interventional Cardiology',
      primaryDoctor: 'Dr. Alok Sengupta, DM, FACC (Interventional Cardiology)',
      surgicalDoctor: 'Dr. Meera Nambiar, MD (Cardiovascular Intensive Care)',
      admissionDate: 'October 08, 2026',
      dischargeDate: 'October 12, 2026',
      stayDays: '4 Days',
      diagnosis: 'Acute Anterior STEMI, s/p Primary PTCA with Drug-Eluting Stent (DES) to Mid-LAD',

      inpatientTreatment: [
        '<strong>Primary Angioplasty (PTCA):</strong> Emergency coronary angiogram executed via right radial artery showing 95% thrombotic occlusion of mid-LAD.',
        '<strong>Stent Implantation:</strong> Successful deployment of Resolute Onyx 3.0 x 28mm drug-eluting stent (DES) with TIMI-3 distal flow achieved.',
        '<strong>Intensive Care Monitoring:</strong> 48-hour continuous cardiac telemetry in CCU; post-PCI Echocardiogram confirmed EF 48%.',
        '<strong>Radial Hemostasis:</strong> TR-band radial compression device successfully weaned without hematoma.'
      ],

      medicationsSummary: [
        '<strong>Aspirin 75mg:</strong> Once daily after breakfast (lifelong antiplatelet protection)',
        '<strong>Ticagrelor 90mg (Brilinta):</strong> Twice daily morning & evening (DAPT stent protection - DO NOT MISS)',
        '<strong>Metoprolol Succinate 25mg:</strong> Once daily after breakfast (heart rate & cardiac workload regulation)',
        '<strong>Rosuvastatin 20mg:</strong> Once daily at bedtime (potent lipid lowering & plaque stabilization)',
        '<strong>Ramipril 2.5mg:</strong> Once daily at bedtime (ACE inhibitor for ventricular remodeling)',
        '<strong>Sorbitrate 5mg:</strong> Sublingual SOS only if acute chest discomfort occurs'
      ],

      dietSummary: [
        'Strict Low-Sodium DASH Diet: Total salt consumption strictly limited under 2 grams/day (less than half teaspoon).',
        'Zero Saturated & Trans Fats: Completely eliminate red meat, deep-fried snacks, butter, whole milk, and commercial bakery products.',
        'Heart-Healthy Foods: Include steamed greens, oats, walnuts, almonds, flaxseeds, garlic, and fresh vegetables.'
      ],

      woundSummary: [
        '<strong>Radial Access Site:</strong> Right wrist puncture wound. Keep clean and dry for 48 hours.',
        '<strong>Right Arm Precautions:</strong> Strictly avoid lifting anything heavier than 3 kg with your right hand for 7 days.',
        '<strong>Radial Inspection:</strong> Check right wrist daily for expanding swelling, purple bruising, or numbness in the thumb/index fingers.'
      ],

      rawOcrText: `PATIENT DISCHARGE SUMMARY - FORTIS HEART & VASCULAR INSTITUTE
=============================================================
Patient Name: Ramesh Varma | Age: 58 | Gender: Male
IPD No: FHI-2026-11094 | Bed No: CCU-04
Admission Date: October 08, 2026 | Discharge Date: October 12, 2026
Department: Interventional Cardiology & Cardiovascular Sciences
Attending Cardiologist: Dr. Alok Sengupta, DM, FACC, FSCAI
Critical Care Lead: Dr. Meera Nambiar, MD, FICCM

CLINICAL DIAGNOSIS:
Acute Anterior ST-Elevation Myocardial Infarction (STEMI), s/p Emergent Primary Percutaneous Transluminal Coronary Angioplasty (PTCA) with Drug-Eluting Stent (DES) to Mid-Left Anterior Descending (LAD) Artery. Post-infarction Left Ventricular Ejection Fraction (LVEF): 48%.

CLINICAL COURSE & INTERVENTION:
Patient presented with retrosternal crushing chest pain radiating to left jaw of 3 hours duration. ECG showed ST elevation in V1-V4. Immediate transfer to Cath Lab. Right radial access obtained. Coronary angiogram showed 95% thrombus-laden lesion in mid-LAD. Thrombus aspiration followed by direct stenting using Resolute Onyx 3.0 x 28mm DES at 14 atm. Post-dilation with 3.25mm NC balloon. Final angiography demonstrated 0% residual stenosis and TIMI-3 flow. Uncomplicated CCU recovery. Peak Troponin-I: 24.6 ng/mL. Vitals stable.

DISCHARGE MEDICATIONS:
1. Tab. Aspirin 75mg - 1 tab once daily after breakfast (Lifelong)
2. Tab. Ticagrelor 90mg (Brilinta) - 1 tab twice daily (8:00 AM & 8:00 PM) (CRITICAL DAPT - 12 Months Minimum)
3. Tab. Metoprolol Succinate 25mg - 1 tab once daily in morning after breakfast
4. Tab. Rosuvastatin 20mg - 1 tab once daily at bedtime (10:00 PM)
5. Tab. Ramipril 2.5mg - 1 tab once daily at bedtime
6. Tab. Sorbitrate 5mg - 1 tab sublingually SOS for chest tightness

DIETARY & LIFESTYLE ADVICE:
Strict DASH heart diet. Salt restricted to <2g/day. Eliminate fried food, red meat, saturated fats. Zero smoking/tobacco. Light indoor walking only. Radial wrist protection for 7 days (no lifting >3kg).

SCHEDULED APPOINTMENTS:
- Cardiology Review & ECG: October 19, 2026 (09:30 AM) - Dr. Alok Sengupta, Suite 402
- 2D-Echocardiogram & Cardiac Rehab: November 09, 2026 (10:00 AM)

EMERGENCY RED FLAGS:
Crushing chest pain lasting >5 minutes, pain radiating to jaw/left arm, sudden shortness of breath at rest, fainting (syncope), sudden bleeding or expanding lump at right wrist puncture site.`,

      carePlan: {
        diagnosisTitle: 'What a Coronary Stent in the LAD Artery means for your heart',
        diagnosisSimple: 'One of the main arteries feeding oxygen to your heart muscle (the LAD artery) developed a severe 95% clot blockage, causing a heart attack. Doctors inserted a tiny expandable mesh tube called a drug-eluting stent into the artery, permanently propping it wide open and restoring normal blood flow.',
        diagnosisWhy: 'The stent needs your body to form a healthy microscopic lining over it. Dual antiplatelet medicines (Aspirin + Ticagrelor) prevent fresh clots forming inside the stent.',
        diagnosisOrig: 'Diagnosis: Acute Anterior STEMI, primary PTCA with Resolute Onyx 3.0x28mm DES to mid-LAD. Residual stenosis 0%, TIMI-3 flow. LVEF 48%.',

        hospitalSteps: [
          { num: '1', title: 'Emergency Radial Angiography:', desc: 'A tiny catheter was passed painlessly through your right wrist artery straight to your heart within 45 minutes of arrival.' },
          { num: '2', title: 'Stent Deployment (Mid-LAD):', desc: 'A specialized drug-eluting stent was expanded at high pressure to seal the plaque and restore full blood flow.' },
          { num: '3', title: '48-Hour Heart Telemetry:', desc: 'Your heart rhythm and pumping power were continuously tracked in the Cardiac Care Unit, confirming safe stabilization.' }
        ],
        hospitalOrig: 'Hospital Course: Emergent radial PTCA/DES, thrombus aspiration, CCU telemetry, echo EF 48%, TR band weaned.',

        homeCareSteps: [
          { icon: '⏰', title: 'Strict Dual Antiplatelet Schedule:', desc: 'Take Aspirin in the morning and Ticagrelor every 12 hours (8 AM & 8 PM). NEVER skip a dose—this keeps your stent open.' },
          { icon: '🧂', title: 'Strict Low-Sodium Food:', desc: 'Keep salt under half a teaspoon daily. Extra salt makes your body hold water, increasing heart strain and blood pressure.' },
          { icon: '🌙', title: 'Nighttime Statin Plaque Defense:', desc: 'Take Rosuvastatin at 10 PM. Statins stabilize arterial walls and reduce bad cholesterol so other arteries stay clear.' }
        ],
        homeCareOrig: 'Home Management: Mandatory 12-month DAPT compliance. Low-sodium DASH diet. Blood pressure & lipid target monitoring.',

        restSteps: [
          { icon: '🛑', title: 'Protect Right Wrist (7 Days):', desc: 'Do not lift grocery bags, buckets, or push up from a chair with your right wrist. Puncture site needs 7 days to seal fully.' },
          { icon: '🚶', title: 'Gentle Level-Ground Walking Only:', desc: 'Walk slowly on flat ground for 10-15 minutes. Avoid climbing stairs rapidly or walking in extreme cold or heat.' },
          { icon: '🚗', title: 'No Driving for 2 Weeks:', desc: 'Avoid driving cars or two-wheelers until your cardiologist reviews your heart function at the follow-up visit.' }
        ],
        restOrig: 'Activity Guidance: Avoid lifting >3kg with right arm for 7 days. No driving for 2 weeks. Gentle level walking only.',

        woundSteps: [
          { num: '1', desc: 'Inspect the right wrist puncture site daily. A small flat dime-sized bruise is normal.' },
          { num: '2', desc: 'Keep the wrist clean and dry. Gently pat dry with a soft towel after washing hands.' },
          { num: '3', desc: 'Do not wear tight watches, bracelets, or restrictive bands on the right wrist for 10 days.' },
          { num: '4', desc: 'If you notice sudden swelling, bleeding, or a throbbing lump at the wrist puncture, press firmly with 3 fingers and call the emergency number immediately.' },
          { num: '5', desc: 'Check your right thumb and fingertips; they should feel warm with normal sensation, never numb or cold.' }
        ],
        woundOrig: 'Radial Puncture Protocol: Right radial entry. Keep dry 48h. Monitor for expanding hematoma, pseudoaneurysm, or hand ischemia.',

        timelineSteps: [
          { title: 'Week 1 (Oct 12 - Oct 18): Heart Rest & Radial Healing', desc: 'Taking all cardiac meds on time. Light home rest. Right wrist puncture seals securely.' },
          { title: 'Week 2 (Oct 19): First Cardiology OPD Review', desc: 'Dr. Sengupta checks resting ECG, radial artery pulse, blood pressure, and reviews medication tolerance.' },
          { title: 'Week 4 (Nov 09): Echo Doppler & Cardiac Rehab', desc: 'Ultrasound of the heart assesses recovery of the LAD territory, followed by enrollment in supervised cardiac exercise.' },
          { title: 'Months 2 to 12: Lifelong Heart Health', desc: 'Maintain DAPT for at least 12 months, keep LDL cholesterol below 55 mg/dL, and enjoy normal active life.' }
        ],
        timelineOrig: 'Follow-up: Cardiology OPD Oct 19; 2D-Echo & Rehab Nov 09. DAPT duration 12 months minimum.'
      },

      medications: {
        morning: [
          { id: 'm1', name: 'Aspirin (Ecosprin)', dose: '75 mg • 1 Tablet', time: '8:00 AM', relation: 'After Breakfast (Lifelong Stent Protection)', relationClass: 'pill-after-food', purpose: 'Antiplatelet agent preventing blood clot formation inside the stent', duration: 'Lifelong continuous', badge: 'Antiplatelet', badgeClass: 'badge-teal' },
          { id: 'm2', name: 'Ticagrelor (Brilinta)', dose: '90 mg • 1 Tablet', time: '8:00 AM', relation: 'After Breakfast (Dose 1 of 2 - CRITICAL)', relationClass: 'pill-after-food', purpose: 'Potent P2Y12 inhibitor preventing acute stent thrombosis', duration: '12 Months Mandatory', badge: 'Stent Defense', badgeClass: 'badge-orange' },
          { id: 'm3', name: 'Metoprolol Succinate', dose: '25 mg • 1 Tablet', time: '8:30 AM', relation: 'After Breakfast', relationClass: 'pill-after-food', purpose: 'Beta-blocker reducing myocardial oxygen demand and stabilizing rhythm', duration: 'Ongoing as advised', badge: 'Blood Pressure / Pulse', badgeClass: 'badge-blue' }
        ],
        afternoon: [
          { id: 'm4', name: 'Pantoprazole', dose: '40 mg • 1 Tablet', time: '1:00 PM', relation: 'Before Lunch', relationClass: 'pill-before-food', purpose: 'Prevents gastric bleeding while taking dual blood thinners', duration: 'Ongoing as advised', badge: 'Gastroprotection', badgeClass: 'badge-teal' }
        ],
        evening: [
          { id: 'm5', name: 'Ticagrelor (Brilinta)', dose: '90 mg • 1 Tablet', time: '8:00 PM', relation: 'After Dinner (Dose 2 of 2 - Exactly 12h interval)', relationClass: 'pill-after-food', purpose: 'Maintains 24-hour continuous antiplatelet protection', duration: '12 Months Mandatory', badge: 'Stent Defense', badgeClass: 'badge-orange' }
        ],
        bedtime: [
          { id: 'm6', name: 'Rosuvastatin', dose: '20 mg • 1 Tablet', time: '10:00 PM', relation: '10:00 PM Bedtime', relationClass: 'pill-bedtime', purpose: 'High-intensity statin; lowers LDL cholesterol and stabilizes coronary plaques', duration: 'Ongoing long-term', badge: 'Cholesterol / Plaque', badgeClass: 'badge-teal' },
          { id: 'm7', name: 'Ramipril', dose: '2.5 mg • 1 Tablet', time: '10:00 PM', relation: '10:00 PM Bedtime', relationClass: 'pill-bedtime', purpose: 'ACE inhibitor protecting heart muscle remodeling after heart attack', duration: 'Ongoing long-term', badge: 'Cardiac Remodeling', badgeClass: 'badge-blue' }
        ]
      },

      dietPlan: {
        recommended: [
          { name: 'Oats & Soluble Fibers', items: 'Rolled oats, barley, chia seeds, psyllium husk help actively flush LDL cholesterol' },
          { name: 'Garlic & Green Leafies', items: 'Fresh raw garlic, spinach, methi, moringa, broccoli promote nitric oxide arterial dilation' },
          { name: 'Raw Walnuts & Almonds', items: '4-5 soaked almonds and 2 walnut halves daily provide natural heart-healthy Omega-3 fats' },
          { name: 'Steamed Fish & Plant Proteins', items: 'Grilled salmon, mackerel, moong dal, tofu, boiled egg whites (limit yolks to 2/week)' },
          { name: 'Fresh Low-Sugar Fruits', items: 'Apples, guavas, pomegranates, oranges rich in cardiovascular antioxidants' }
        ],
        avoid: [
          { name: 'Table Salt & High-Sodium Items', items: 'Papads, pickles, canned soups, salted nuts, soy sauce, processed cheese (salt < 2g/day)' },
          { name: 'Deep-Fried & Trans-Fat Foods', items: 'Vadas, samosas, commercial biscuits, bakery pastries, french fries, palm oil' },
          { name: 'Red Meat & Organ Meats', items: 'Mutton, beef, pork, organ liver—very high in cholesterol and saturated fatty acids' },
          { name: 'Butter, Ghee & Vanaspati', items: 'Heavily restrict saturated animal fats which accelerate coronary arterial narrowing' },
          { name: 'Tobacco & Alcohol', items: 'Zero tolerance: tobacco constricts coronary arteries and causes acute stent clotting' }
        ],
        limit: [
          { name: 'Egg Yolks', items: 'Maximum 1-2 whole eggs per week; choose egg whites freely' },
          { name: 'Filtered Coffee', items: 'Limit to 1 small cup without sugar; avoid excess caffeine' },
          { name: 'Cooking Oil', items: 'Strict maximum of 2 teaspoons (10ml) per day of cold-pressed mustard or olive oil' },
          { name: 'Total Fluids (if restricted)', items: 'Keep fluid intake within 1.5 to 2.0 liters daily as advised by cardiologist' }
        ],
        hydration: 'Drink <strong>1.5 to 2.0 liters</strong> of water evenly spread across the day. Do not chug large quantities of water at once to avoid overloading the healing heart ventricle.'
      },

      appointments: [
        {
          id: 'app1',
          title: 'Post-PTCA Cardiology Review & ECG',
          doctor: 'Dr. Alok Sengupta, DM, FACC',
          dateStr: 'October 19, 2026 at 09:30 AM',
          targetDate: '2026-10-19T09:30:00',
          location: 'Fortis Heart Institute, Cath Lab OPD, Suite 402',
          objective: 'Resting 12-lead ECG, radial artery pulse check, blood pressure review, evaluate DAPT compliance.',
          instructions: 'Take all your morning medications on schedule. Bring your daily blood pressure and pulse log notebook.'
        },
        {
          id: 'app2',
          title: '2D-Echocardiogram & Cardiac Rehabilitation',
          doctor: 'Dr. Meera Nambiar & Cardiac Rehab Team',
          dateStr: 'November 09, 2026 at 10:00 AM',
          targetDate: '2026-11-09T10:00:00',
          location: 'Fortis Heart Institute, Non-Invasive Cardiac Lab, 1st Floor',
          objective: 'Measure Left Ventricular Ejection Fraction (LVEF) recovery and begin structured cardiac rehab exercise.',
          instructions: 'Wear comfortable walking clothes and flat sneakers.'
        }
      ],

      warningSigns: [
        { icon: '🫀', title: 'Chest Heaviness or Squeezing Pressure', desc: 'Central crushing chest pain, heaviness like an elephant sitting on your chest lasting >5 minutes. Take Sorbitrate under tongue and CALL 108 / 112 immediately.', badge: 'Acute Cardiac Event' },
        { icon: '⚡', title: 'Pain Radiating to Jaw, Left Arm or Back', desc: 'Pain spreading upwards to the neck, throat, jaw, teeth, left shoulder, or down the left arm.', badge: 'Emergency Stent Alert' },
        { icon: '🫁', title: 'Sudden Breathlessness While Resting', desc: 'Waking up gasping for air, inability to lie flat without coughing, or severe shortness of breath during minimal movement.', badge: 'Heart Failure Alert' },
        { icon: '🩸', title: 'Radial Puncture Swelling or Bleeding', desc: 'Expanding pulsatile swelling, sudden bleeding, or severe purple discoloration at your right wrist puncture site.', badge: 'Vascular Bleed Alert' },
        { icon: '💫', title: 'Fainting, Extreme Dizziness or Blackouts', desc: 'Sudden loss of balance, cold clammy sweats, heart racing uncontrollably (>120 bpm) or dropping (<50 bpm).', badge: 'Arrhythmia Warning' },
        { icon: '🩸', title: 'Unusual Bleeding (Gums, Urine, Stools)', desc: 'Because you take dual blood thinners, watch for black tarry stools, coughing blood, or uncontrollable nosebleeds.', badge: 'Bleeding Precaution' }
      ]
    },

    knee_replacement: {
      key: 'knee_replacement',
      title: 'Total Knee Replacement (TKR)',
      badge: 'Orthopaedic Joint Reconstruction',
      color: '#7c3aed',
      fileName: 'Discharge_Summary_Manipal_LakshmiSundaram.pdf',
      fileSize: '2.7 MB',
      patient: 'Lakshmi Sundaram',
      age: 64,
      gender: 'Female',
      patientId: 'MAN-2026-55421',
      hospital: 'Manipal Hospital Orthopaedic Center',
      department: 'Department of Joint Replacement & Orthopaedics',
      primaryDoctor: 'Dr. Pradeep Shenoy, MS Ortho, MCh (Joint Replacement)',
      surgicalDoctor: 'Dr. Vani Rao, MD (Orthopaedic Rehabilitation Lead)',
      admissionDate: 'October 04, 2026',
      dischargeDate: 'October 11, 2026',
      stayDays: '7 Days',
      diagnosis: 'Severe Tricompartmental Osteoarthritis Left Knee, s/p Left Total Knee Arthroplasty (TKA)',

      inpatientTreatment: [
        '<strong>Surgical Arthroplasty:</strong> Left Total Knee Replacement with cemented cruciate-retaining prosthetic implant executed on Oct 05.',
        '<strong>Closed-Suction Drainage:</strong> Hemovac wound drain monitored and safely removed on Post-Op Day 2 (total output 180ml).',
        '<strong>Continuous Passive Motion (CPM):</strong> Initiated on Day 2; achieved 90-degree left knee active flexion prior to discharge.',
        '<strong>DVT Prophylaxis & Walking:</strong> Intermittent pneumatic calf pumps in ward; assisted ambulation with walker achieved on Day 3.'
      ],

      medicationsSummary: [
        '<strong>Rivaroxaban 10mg (Xarelto):</strong> Once daily after breakfast for 21 days (vital DVT blood clot prevention)',
        '<strong>Paracetamol + Tramadol:</strong> 1 tablet three times daily after meals (scheduled joint analgesia)',
        '<strong>Pantoprazole 40mg:</strong> Once daily before breakfast (gastro-protection)',
        '<strong>Calcium 500mg + Vitamin D3:</strong> Once daily after lunch for bone integration and healing',
        '<strong>Pregabalin 75mg:</strong> Once daily at bedtime for neuropathic wound recovery and restful sleep'
      ],

      dietSummary: [
        'Bone & Tissue Regeneration Diet: High elemental calcium (milk, curd, paneer, ragi) and vitamin D3 to accelerate prosthetic osseointegration.',
        'Anti-Inflammatory Healing: Turmeric milk, ginger, green leafy vegetables, steamed fish, and ample proteins to rebuild quadriceps muscle.',
        'Constipation Prevention: High fiber (prunes, oats, papaya, dal) and plenty of water to offset immobility and pain medications.'
      ],

      woundSummary: [
        '<strong>Surgical Incision:</strong> 20 cm anterior midline left knee incision closed with 22 surgical clips/staples. Silver dressing intact.',
        '<strong>Dry Dressing Rule:</strong> Strictly keep waterproof dressing completely dry. No immersion in bath or direct water jets until staples removed.',
        '<strong>Cold Therapy:</strong> Apply cryo-cuff or ice pack (wrapped in towel) over left knee for 20 minutes every 3-4 hours to control swelling.'
      ],

      rawOcrText: `PATIENT DISCHARGE SUMMARY - MANIPAL HOSPITAL ORTHOPAEDIC CENTER
================================================================
Patient Name: Lakshmi Sundaram | Age: 64 | Gender: Female
IPD No: MAN-2026-55421 | Bed No: ORTHO-218
Admission Date: October 04, 2026 | Discharge Date: October 11, 2026
Department: Center for Joint Reconstruction & Adult Reconstruction
Chief Orthopaedic Surgeon: Dr. Pradeep Shenoy, MS Ortho, MCh Joint Repl.
Rehab Lead: Dr. Vani Rao, MD (PMR)

PRIMARY DIAGNOSIS:
Severe Grade IV Tricompartmental Osteoarthritis Left Knee, s/p Uncomplicated Left Total Knee Arthroplasty (TKA) with Stryker Triathlon Total Knee System.

SURGICAL DETAILS & HOSPITAL PROGRESS:
Patient with 5-year history of debilitating knee pain, varus deformity, and joint space obliteration. Underwent Left TKA under combined spinal-epidural anesthesia. Standard midline anterior incision with medial parapatellar arthrotomy. Bone cuts completed with computer navigation guidance. Stryker Triathlon PS components cemented with antibiotic Simplex bone cement. Patellar resurfacing executed. Suction drain removed on POD-2. CPM machine achieved 0-90 degrees ROM. Patient mobilizes safely with 4-wheeled walker.

DISCHARGE MEDICATIONS:
1. Tab. Rivaroxaban 10mg (Xarelto) - 1 tab once daily after breakfast for 21 days (Mandatory DVT Prophylaxis)
2. Tab. Paracetamol 325mg + Tramadol 37.5mg - 1 tab thrice daily after meals for 10 days
3. Tab. Pantoprazole 40mg - 1 tab once daily in morning 30 minutes before breakfast for 14 days
4. Tab. Calcium Carbonate 500mg + Vit D3 (Shelcal) - 1 tab once daily after lunch for 60 days
5. Tab. Pregabalin 75mg - 1 tab at bedtime for 14 days (neuropathic pain & sleep)

KNEE CARE & PHYSIOTHERAPY PROTOCOL:
Keep silver surgical dressing dry and undisturbed. Ice left knee 20 mins every 3-4 hours. Perform ankle pumps (30 reps every hour) to prevent blood clots. Static quadriceps contractions and heel slides 3 times daily. Always walk with walker.

SCHEDULED VISITS:
- Surgical Staple Removal: October 18, 2026 (02:00 PM) - Dr. Pradeep Shenoy, Clinic 101
- Physiotherapy & Gait Evaluation: November 01, 2026 (11:00 AM)

CRITICAL WARNING SIGNS:
Calf pain, swelling or tenderness in either leg (DVT), sudden shortness of breath or pleuritic chest pain (PE), fever >101°F, persistent wound discharge soaking dressing, knee locked or sudden loss of extension.`,

      carePlan: {
        diagnosisTitle: 'What your Left Total Knee Replacement means for your mobility',
        diagnosisSimple: 'Severe osteoarthritis had completely worn down the protective cartilage in your left knee joint, causing bone to grind against bone. During surgery, the damaged joint surfaces were replaced with durable, precision-engineered medical titanium and ultra-smooth polyethylene implants.',
        diagnosisWhy: 'The new artificial joint is firmly cemented in place, but your surrounding thigh muscles (quadriceps) and knee capsule need 6 to 8 weeks of gentle daily physiotherapy to regain strength and flexibility.',
        diagnosisOrig: 'Diagnosis: Grade IV Osteoarthritis Left Knee s/p Left TKR with Stryker Triathlon PS cemented implant, patellar resurfacing, CPM 0-90 deg.',

        hospitalSteps: [
          { num: '1', title: 'Precision Joint Resurfacing:', desc: 'Worn cartilage and bone spurs were resurfaced and replaced with an artificial knee implant under computer navigation.' },
          { num: '2', title: 'Continuous Passive Motion (CPM):', desc: 'Gentle motorized movement in hospital helped your new knee bend to 90 degrees without damaging healing tissues.' },
          { num: '3', title: 'Independent Walker Ambulation:', desc: 'You practiced standing, bearing weight, and walking safely using a walker with hospital physiotherapists.' }
        ],
        hospitalOrig: 'Hospital Course: Midline TKR, Triathlon cemented implant, drain removed POD-2, CPM 0-90 deg, ambulating with walker.',

        homeCareSteps: [
          { icon: '🦶', title: 'Hourly Ankle Pumps:', desc: 'Point your toes up towards your nose and down towards the bed 30 times every waking hour. This pumps calf blood and stops blood clots.' },
          { icon: '🧊', title: 'Ice Pack Therapy:', desc: 'Apply a cold pack wrapped in a dry towel over your knee for 20 minutes every 3-4 hours to control internal joint heat and swelling.' },
          { icon: '💊', title: 'Blood Thinner Compliance:', desc: 'Take Rivaroxaban every single morning with breakfast for all 21 prescribed days to safeguard against DVT.' }
        ],
        homeCareOrig: 'Home Management: Rivaroxaban 10mg daily 21 days, cryotherapy, ankle pumps 30/hr, static quadriceps strengthening.',

        restSteps: [
          { icon: '🛑', title: 'Always Use Your Walker (4 Weeks):', desc: 'Never attempt to walk unassisted or hold onto furniture. The walker provides stability while your quadriceps muscle regains strength.' },
          { icon: '🛋️', title: 'Elevate Leg Straight (No Pillow Under Knee):', desc: 'Prop your heel on pillows so the leg is elevated straight. NEVER place a pillow directly under your bent knee—this causes permanent stiffness!' },
          { icon: '🚗', title: 'No Driving for 6 Weeks:', desc: 'Do not drive any vehicle until your surgeon confirms full emergency brake reaction time and strength.' }
        ],
        restOrig: 'Activity Restrictions: Walker mandatory 4 weeks. No pillow under knee. Elevation at ankle only. No driving 6 weeks.',

        woundSteps: [
          { num: '1', desc: 'Keep the outer silver waterproof barrier dressing intact and dry until your staple removal visit on Oct 18.' },
          { num: '2', desc: 'Take sponge baths only. Wrap a dry towel or plastic wrap loosely over the knee when seated for a sponge bath.' },
          { num: '3', desc: 'Do not apply any oils, ointments, herbal pastes, or lotions anywhere near the knee incision.' },
          { num: '4', desc: 'Inspect the dressing daily; minor light staining is normal, but expanding red fluid requires immediate clinic notice.' },
          { num: '5', desc: 'Wear loose-cut pants or nightgowns that do not catch on the surgical staples.' }
        ],
        woundOrig: 'Incision Protocol: 20cm anterior midline knee with 22 surgical staples. Silver dressing dry until staple removal POD-14.',

        timelineSteps: [
          { title: 'Weeks 1-2 (Oct 11 - Oct 18): Swelling Control & Walker Training', desc: 'Home rest, regular ice packs, ankle pumps, and daily walker steps. Taking Rivaroxaban.' },
          { title: 'Day 14 (Oct 18): Surgical Staple Removal Milestone', desc: 'Dr. Shenoy removes all 22 metal staples painlessly in the clinic and reviews check X-rays.' },
          { title: 'Weeks 3-6: Transition to Single Stick', desc: 'Transitioning from walker to a single elbow crutch or cane; knee bends past 105 degrees smoothly.' },
          { title: 'Weeks 6-12: Full Independence', desc: 'Walking freely without aids, climbing stairs step-over-step, driving cars, and enjoying painless everyday life.' }
        ],
        timelineOrig: 'Follow-up: Staple removal Oct 18; Rehab evaluation Nov 01. Full recovery 8-12 weeks.'
      },

      medications: {
        morning: [
          { id: 'm1', name: 'Pantoprazole', dose: '40 mg • 1 Tablet', time: '7:30 AM', relation: 'Strictly 30 Mins Before Breakfast', relationClass: 'pill-before-food', purpose: 'Protects stomach from post-operative anti-inflammatory and pain medications', duration: '14 Days', badge: 'Gastroprotection', badgeClass: 'badge-teal' },
          { id: 'm2', name: 'Rivaroxaban (Xarelto)', dose: '10 mg • 1 Tablet', time: '8:30 AM', relation: 'Once Daily After Breakfast (CRITICAL)', relationClass: 'pill-after-food', purpose: 'Essential oral anticoagulant preventing Deep Vein Thrombosis (blood clots)', duration: '21 Days Mandatory', badge: 'Blood Clot Defense', badgeClass: 'badge-orange' },
          { id: 'm3', name: 'Paracetamol + Tramadol', dose: '325mg / 37.5mg • 1 Tab', time: '8:30 AM', relation: 'After Breakfast (Dose 1 of 3)', relationClass: 'pill-after-food', purpose: 'Controls joint aching to allow comfortable morning physiotherapy exercises', duration: '10 Days Course', badge: 'Joint Pain Relief', badgeClass: 'badge-blue' }
        ],
        afternoon: [
          { id: 'm4', name: 'Calcium Carbonate + D3', dose: '500mg / 250IU • 1 Tablet', time: '1:30 PM', relation: 'After Lunch', relationClass: 'pill-after-food', purpose: 'Promotes bone mineralization and rapid integration of titanium knee implant', duration: '60 Days', badge: 'Bone Regeneration', badgeClass: 'badge-teal' },
          { id: 'm5', name: 'Paracetamol + Tramadol', dose: '325mg / 37.5mg • 1 Tab', time: '2:00 PM', relation: 'After Lunch (Dose 2 of 3)', relationClass: 'pill-after-food', purpose: 'Midday pain relief for afternoon mobilization and rest', duration: '10 Days Course', badge: 'Joint Pain Relief', badgeClass: 'badge-blue' }
        ],
        evening: [
          { id: 'm6', name: 'Paracetamol + Tramadol', dose: '325mg / 37.5mg • 1 Tab', time: '8:00 PM', relation: 'After Dinner (Dose 3 of 3)', relationClass: 'pill-after-food', purpose: 'Night joint comfort allowing peaceful sleep without stiffness', duration: '10 Days Course', badge: 'Joint Pain Relief', badgeClass: 'badge-blue' }
        ],
        bedtime: [
          { id: 'm7', name: 'Pregabalin', dose: '75 mg • 1 Capsule', time: '10:00 PM', relation: '10:00 PM Bedtime', relationClass: 'pill-bedtime', purpose: 'Calms nerve sensitivity around joint incision and promotes deep restorative sleep', duration: '14 Days', badge: 'Neuropathic Recovery', badgeClass: 'badge-teal' }
        ]
      },

      dietPlan: {
        recommended: [
          { name: 'Calcium-Rich Dairy & Ragi', items: 'Low-fat milk, fresh curd, homemade paneer, finger millet (ragi mudde/porridge) for bone healing' },
          { name: 'Lean Dietary Proteins', items: 'Boiled egg whites, steamed fish, sprouted moong dal, soya chunks to rebuild quadriceps muscle fibers' },
          { name: 'Natural Anti-Inflammatories', items: 'Golden turmeric milk (haldi doodh), fresh ginger tea, crushed garlic, flaxseeds' },
          { name: 'High-Fiber Fruits & Vegetables', items: 'Papaya, ripe apples, stewed prunes, bottle gourd, spinach to prevent post-op constipation' },
          { name: 'Vitamin C Rich Foods', items: 'Indian gooseberry (amla), oranges, guavas to accelerate collagen synthesis in surgical scar' }
        ],
        avoid: [
          { name: 'Excessive Sodium & Salt', items: 'Pickles, papads, chips, salty snacks increase fluid retention and calf/knee swelling' },
          { name: 'Refined Sugar & Maida', items: 'Promote systemic inflammation and increase risk of delayed wound healing' },
          { name: 'Constipating Greasy Foods', items: 'Heavy mutton, deep-fried snacks, maida naans can cause uncomfortable bowel constipation' },
          { name: 'Carbonated Sugary Sodas', items: 'Deplete calcium absorption from the gut, slowing bone osseointegration' },
          { name: 'Alcohol & Tobacco', items: 'Impair peripheral capillary circulation and interact unfavorably with Rivaroxaban' }
        ],
        limit: [
          { name: 'Coffee & Strong Black Tea', items: 'Limit to 1 small cup per day; excessive caffeine inhibits calcium uptake' },
          { name: 'Red Meat', items: 'Limit to small lean portions; prefer plant proteins and fish' },
          { name: 'Cooking Fats', items: 'Use light cold-pressed sesame or sunflower oil in minimal quantities (<3 tsp/day)' },
          { name: 'Heavy Bakery Sweets', items: 'Keep sweets minimal to maintain healthy body weight and reduce load on new knee' }
        ],
        hydration: 'Drink <strong>2.5 to 3.0 liters</strong> of filtered water and buttermilk throughout the day. Ample hydration prevents leg swelling, flushes medications, and keeps bowel movements soft.'
      },

      appointments: [
        {
          id: 'app1',
          title: 'Surgical Staple Removal & Check X-Ray',
          doctor: 'Dr. Pradeep Shenoy, MS Ortho, MCh',
          dateStr: 'October 18, 2026 at 02:00 PM',
          targetDate: '2026-10-18T14:00:00',
          location: 'Manipal Hospital Orthopaedic Center, Joint Clinic Suite 101',
          objective: 'Painless removal of 22 surgical staples, clinical check of knee wound closure, review check digital X-ray.',
          instructions: 'Take your pain medication 1 hour before arrival. Wear loose pants or a skirt with easy knee access.'
        },
        {
          id: 'app2',
          title: 'Advanced Physiotherapy & Gait Analysis',
          doctor: 'Dr. Vani Rao & Ortho Rehabilitation Team',
          dateStr: 'November 01, 2026 at 11:00 AM',
          targetDate: '2026-11-01T11:00:00',
          location: 'Manipal Hospital, Rehabilitation & Hydrotherapy Gymnasium',
          objective: 'Test active knee flexion (>100°), evaluate quadriceps strength, and transition from walker to single walking stick.',
          instructions: 'Bring your 4-wheeled walker and supportive closed-toe walking shoes.'
        }
      ],

      warningSigns: [
        { icon: '🦵', title: 'Severe Calf Pain, Warmth or Swelling', desc: 'Throbbing ache, tightness, or spreading heat in your left or right calf muscles. This is a critical sign of Deep Vein Thrombosis (blood clot). Call 108 immediately.', badge: 'Blood Clot / DVT Warning' },
        { icon: '🫁', title: 'Sudden Shortness of Breath or Chest Pain', desc: 'Difficulty breathing, rapid heart rate, or sharp chest pain that worsens on deep breathing (Pulmonary Embolism emergency).', badge: 'Call 108 / 112 Immediately' },
        { icon: '🌡️', title: 'Fever > 101°F (38.3°C) or Chills', desc: 'Persistent high body temperature or teeth-chattering chills suggests infection of the prosthetic joint requiring immediate IV antibiotics.', badge: 'Prosthetic Joint Alert' },
        { icon: '🩹', title: 'Continuous Drainage Soaking Bandage', desc: 'Yellow, cloudy, foul-smelling, or continuous bloody fluid leaking from the knee incision soaking through the silver dressing.', badge: 'Surgical Wound Alert' },
        { icon: '🔒', title: 'Sudden Inability to Bend or Locked Knee', desc: 'Inability to straighten or bend your knee accompanied by acute agonizing pain or sensation of joint dislocation.', badge: 'Mechanical Implant Alert' },
        { icon: '🦶', title: 'Numbness, Tingling or Foot Drop', desc: 'Sudden loss of feeling in your left foot, cold bluish toes, or inability to lift your left foot up at the ankle joint.', badge: 'Peroneal Nerve Alert' }
      ]
    }
  };

  // Condition-tailored food checker database generator
  function getFoodDatabaseForCase(caseKey, diagnosis) {
    const cKey = (caseKey || '').toLowerCase();
    const diag = (diagnosis || '').toLowerCase();

    const isCardiac = cKey === 'cardiac_angioplasty' || /cardiac|heart|angio|stent|coronary|hypertens|myocardial|ptca|cad\b/i.test(diag);
    const isSurg = cKey === 'lap_appendectomy' || /append|cholecyst|gallbladder|lap|surgery|surgical|hernia|abdomen|bowel|gastro/i.test(diag);
    const isOrtho = cKey === 'knee_replacement' || /knee|ortho|joint|bone|arthroplasty|fracture|hip|spine|osteoarthritis|tkr|thr/i.test(diag);
    const isDiabetic = cKey === 'diabetic_foot' || /diabet|sugar|ulcer|foot|glycem/i.test(diag);

    if (isCardiac) {
      return [
        { name: 'Oats', status: 'Allowed', explanation: 'Rich in beta-glucan soluble fiber that binds and lowers bad LDL cholesterol.', source: 'Discharge Summary' },
        { name: 'Garlic', status: 'Allowed', explanation: 'Contains allicin which helps dilate coronary arteries and reduce platelet aggregation.', source: 'General Clinical' },
        { name: 'Walnuts', status: 'Allowed', explanation: 'High in plant Omega-3 ALA fatty acids; eat 2 halves daily to protect arterial lining.', source: 'General Clinical' },
        { name: 'Spinach / Palak', status: 'Allowed', explanation: 'High in dietary nitrates, potassium, and magnesium; helps maintain healthy blood pressure.', source: 'Discharge Summary' },
        { name: 'Steamed Fish', status: 'Allowed', explanation: 'Excellent source of cardioprotective EPA & DHA Omega-3 fats.', source: 'Discharge Summary' },
        { name: 'Egg Whites', status: 'Allowed', explanation: 'Clean, cholesterol-free protein. Safely consumed daily.', source: 'Discharge Summary' },
        { name: 'Table Salt', status: 'Avoid', explanation: 'Strictly restricted to <2g/day (< 1/2 teaspoon). Excess sodium causes fluid retention and hypertension.', source: 'Discharge Summary' },
        { name: 'Pickles / Papads', status: 'Avoid', explanation: 'Extremely high hidden sodium and preservative levels. Prohibited after coronary stenting.', source: 'Discharge Summary' },
        { name: 'Red Meat (Mutton/Beef)', status: 'Avoid', explanation: 'Dense in saturated fats and cholesterol that accelerate plaque narrowing in other arteries.', source: 'Discharge Summary' },
        { name: 'Butter / Ghee', status: 'Avoid', explanation: 'Heavy saturated animal fats. Avoid completely during post-stent cardiac recovery.', source: 'Discharge Summary' },
        { name: 'Fried Snacks / Samosa', status: 'Avoid', explanation: 'Loaded with harmful industrial trans-fats that cause endothelial inflammation.', source: 'Discharge Summary' },
        { name: 'Alcohol / Beer', status: 'Avoid', explanation: 'Elevates blood pressure, triggers arrhythmias, and interacts with cardiac medications.', source: 'Discharge Summary' },
        { name: 'Coffee without sugar', status: 'Limited', explanation: 'Max 1 small cup daily. Excess caffeine can elevate resting pulse rate.', source: 'General Clinical' },
        { name: 'Egg Yolk', status: 'Limited', explanation: 'Limit whole eggs to 1-2 per week due to concentrated dietary cholesterol.', source: 'General Clinical' },
        { name: 'Olive / Mustard Oil', status: 'Limited', explanation: 'Healthy monounsaturated oils, but limit total daily intake to 2 teaspoons (10ml).', source: 'Discharge Summary' },
        { name: 'Apples & Guavas', status: 'Allowed', explanation: 'Pectin and flavonoid antioxidants improve vascular endothelial health.', source: 'Discharge Summary' },
        { name: 'Skimmed Milk', status: 'Allowed', explanation: 'Zero-fat or double-toned milk is safe in moderate portions without sugar.', source: 'General Clinical' },
        { name: 'Dark Chocolate (>70%)', status: 'Limited', explanation: 'Small single square (10g) occasional treat for heart-healthy polyphenols.', source: 'General Clinical' }
      ];
    }

    if (isSurg) {
      return [
        { name: 'Warm Clear Soups', status: 'Allowed', explanation: 'Gentle on stomach, easily absorbed, and keeps hydration high after abdominal surgery.', source: 'Discharge Summary' },
        { name: 'Steamed Idli', status: 'Allowed', explanation: 'Fermented, light, and easy to digest; does not irritate intestinal recovery.', source: 'Discharge Summary' },
        { name: 'Vegetable Khichdi', status: 'Allowed', explanation: 'Well-cooked moong dal and rice provides clean carbohydrates and mild protein.', source: 'Discharge Summary' },
        { name: 'Curd & Buttermilk', status: 'Allowed', explanation: 'Natural probiotics restore beneficial intestinal flora altered by surgical antibiotics.', source: 'Discharge Summary' },
        { name: 'Papaya', status: 'Allowed', explanation: 'Contains papain enzyme and natural fiber to prevent post-op constipation without straining.', source: 'Discharge Summary' },
        { name: 'Tender Coconut Water', status: 'Allowed', explanation: 'Natural electrolytes that promote hydration and gentle renal clearance.', source: 'General Clinical' },
        { name: 'Boiled Egg Whites', status: 'Allowed', explanation: 'Pure amino acids vital for knitting surgical port incisions.', source: 'General Clinical' },
        { name: 'Carbonated Sodas', status: 'Avoid', explanation: 'Causes sharp gas distension of stomach and intestine, stressing port sutures.', source: 'Discharge Summary' },
        { name: 'Raw Cabbage & Cauliflower', status: 'Avoid', explanation: 'High sulfur cruciferous vegetables that produce severe painful abdominal gas.', source: 'Discharge Summary' },
        { name: 'Rajma / Chana / Beans', status: 'Avoid', explanation: 'Heavy oligosaccharide legumes that cause bloating and intestinal cramping.', source: 'Discharge Summary' },
        { name: 'Deep Fried Foods', status: 'Avoid', explanation: 'Greasy foods slow gastric emptying and can cause nausea and diarrhea.', source: 'Discharge Summary' },
        { name: 'Spicy Curries', status: 'Avoid', explanation: 'Excess chili irritates healing bowel mucosa and stomach lining.', source: 'Discharge Summary' },
        { name: 'Alcohol', status: 'Avoid', explanation: 'Strictly prohibited; interacts dangerously with Metronidazole causing severe nausea.', source: 'Discharge Summary' },
        { name: 'Coffee / Strong Tea', status: 'Limited', explanation: 'Limit to 1 small cup per day; excess caffeine can trigger bowel hyper-motility.', source: 'General Clinical' },
        { name: 'Whole Wheat Roti', status: 'Limited', explanation: 'Allowed in moderation from Day 4; ensure rotis are soft and chewed thoroughly.', source: 'General Clinical' },
        { name: 'Paneer', status: 'Limited', explanation: 'Low-fat fresh paneer in small portions is acceptable from Day 5 onwards.', source: 'General Clinical' }
      ];
    }

    if (isOrtho) {
      return [
        { name: 'Low-Fat Milk & Curd', status: 'Allowed', explanation: 'Rich in bioavailable calcium essential for bone integration around titanium implant.', source: 'Discharge Summary' },
        { name: 'Ragi (Finger Millet)', status: 'Allowed', explanation: 'Highest calcium content of any whole grain; ideal for post-orthopaedic bone healing.', source: 'Discharge Summary' },
        { name: 'Turmeric Milk (Haldi Doodh)', status: 'Allowed', explanation: 'Curcumin provides powerful natural joint anti-inflammatory and pain reduction.', source: 'General Clinical' },
        { name: 'Egg Whites & Fish', status: 'Allowed', explanation: 'High protein accelerates rebuilding of the incision and quadriceps muscle tissue.', source: 'Discharge Summary' },
        { name: 'Ginger & Garlic', status: 'Allowed', explanation: 'Natural joint swelling reduction and healthy circulatory flow to the operative limb.', source: 'General Clinical' },
        { name: 'Spinach & Methi', status: 'Allowed', explanation: 'Vitamin K and calcium for strong bone density and capillary healing.', source: 'Discharge Summary' },
        { name: 'Stewed Prunes & Papaya', status: 'Allowed', explanation: 'High fiber counters immobility and prevents constipation from pain medications.', source: 'Discharge Summary' },
        { name: 'Excess Table Salt', status: 'Avoid', explanation: 'High sodium causes fluid retention in lower extremities, worsening knee & calf swelling.', source: 'Discharge Summary' },
        { name: 'Pickles / Salted Chips', status: 'Avoid', explanation: 'Concentrated sodium spikes dependent lower limb edema.', source: 'Discharge Summary' },
        { name: 'Deep Fried Foods', status: 'Avoid', explanation: 'Pro-inflammatory oils delay surgical scar healing and joint tissue recovery.', source: 'Discharge Summary' },
        { name: 'Alcohol & Smoking', status: 'Avoid', explanation: 'Impairs bone ingrowth into prosthetic joint and interacts with Rivaroxaban.', source: 'Discharge Summary' },
        { name: 'Sugary Carbonated Sodas', status: 'Avoid', explanation: 'High phosphoric acid impairs intestinal calcium absorption needed for bones.', source: 'Discharge Summary' },
        { name: 'Caffeine / Coffee', status: 'Limited', explanation: 'Limit to 1 cup per day as excess caffeine leaches calcium through kidneys.', source: 'General Clinical' },
        { name: 'Red Meat', status: 'Limited', explanation: 'High purines and saturated fats; choose plant proteins and white meat instead.', source: 'General Clinical' },
        { name: 'White Rice', status: 'Limited', explanation: 'Controlled portions; excessive refined carbs lead to weight gain stressing new joint.', source: 'Discharge Summary' }
      ];
    }

    if (isDiabetic) {
      return [
        { name: 'Rice', status: 'Limited', explanation: 'Avoid white polished rice as it triggers rapid blood sugar surges. Small portions of brown/red rice acceptable.', source: 'Discharge Summary' },
        { name: 'Banana', status: 'Limited', explanation: 'High natural sugars. Limit to half a small slightly raw banana earlier in the day.', source: 'General Suggestion' },
        { name: 'Milk', status: 'Allowed', explanation: 'Low-fat cow milk provides calcium. Avoid adding sugar, flavored syrups, or malt.', source: 'General Suggestion' },
        { name: 'Eggs', status: 'Allowed', explanation: 'Excellent protein source essential for collagen synthesis and rapid healing of foot ulcer.', source: 'General Suggestion' },
        { name: 'Sugar & Sweets', status: 'Avoid', explanation: 'Strictly prohibited. Spikes blood glucose, impairs white blood cell function, and stalls ulcer healing.', source: 'Discharge Summary' },
        { name: 'Green Vegetables', status: 'Allowed', explanation: 'Highly recommended daily (spinach, methi, gourds, broccoli). High fiber and zinc with low glycemic load.', source: 'Discharge Summary' },
        { name: 'Fried Food', status: 'Avoid', explanation: 'Exacerbates inflammation, causes lipid imbalance, and impairs arterial microcirculation.', source: 'Discharge Summary' },
        { name: 'Curd / Yogurt', status: 'Allowed', explanation: 'Probiotics balance gut flora while taking broad-spectrum oral antibiotics.', source: 'General Suggestion' },
        { name: 'Dal / Lentils', status: 'Allowed', explanation: 'Moong and masoor dal provide plant protein and steady complex carbohydrates.', source: 'Discharge Summary' },
        { name: 'White Bread / Maida', status: 'Avoid', explanation: 'Refined flour with zero fiber. Causes swift glycemic spikes.', source: 'Discharge Summary' },
        { name: 'Chicken / Fish', status: 'Allowed', explanation: 'Lean animal protein and Omega-3 fatty acids vital for rebuilding granulation tissue.', source: 'General Suggestion' },
        { name: 'Tea without sugar', status: 'Allowed', explanation: 'Safe in moderation (max 2 cups daily) without added sugar or syrups.', source: 'General Suggestion' },
        { name: 'Soft Drinks & Colas', status: 'Avoid', explanation: 'Massive liquid sugar concentrations. Completely forbidden.', source: 'Discharge Summary' },
        { name: 'Oats & Whole Grains', status: 'Allowed', explanation: 'Beta-glucan fiber stabilizes post-meal glucose and improves insulin sensitivity.', source: 'Discharge Summary' },
        { name: 'Table Salt', status: 'Limited', explanation: 'Keep under 1 teaspoon (<5g/day) to prevent dependent lower extremity swelling.', source: 'Discharge Summary' },
        { name: 'Paneer (Cottage Cheese)', status: 'Allowed', explanation: 'Low-fat paneer is rich in casein protein and calcium for tissue healing.', source: 'General Suggestion' }
      ];
    }

    // Default: General Convalescent Recovery Diet
    return [
      { name: 'Warm Clear Soups & Broth', status: 'Allowed', explanation: 'Nutrient-rich, easily absorbed, and ensures vital hydration during clinical recovery.', source: 'Discharge Summary' },
      { name: 'Moong Dal & Khichdi', status: 'Allowed', explanation: 'Easily digestible protein and complex carbohydrates that do not strain gastrointestinal tract.', source: 'Discharge Summary' },
      { name: 'Boiled Egg Whites', status: 'Allowed', explanation: 'Clean, concentrated amino acids necessary for tissue cellular regeneration and antibody production.', source: 'Discharge Summary' },
      { name: 'Fresh Seasonal Fruits (Papaya, Apple, Pomegranate)', status: 'Allowed', explanation: 'Rich in vitamin C, flavonoids, and natural antioxidants to restore cellular immunity.', source: 'Discharge Summary' },
      { name: 'Curd & Buttermilk', status: 'Allowed', explanation: 'Natural lactobacillus probiotics help maintain healthy gut flora while on recovery medicines.', source: 'General Clinical' },
      { name: 'Tender Coconut Water', status: 'Allowed', explanation: 'Natural potassium and electrolyte replenishment promoting renal waste clearance.', source: 'General Clinical' },
      { name: 'Turmeric Milk (Haldi Doodh)', status: 'Allowed', explanation: 'Natural curcumin anti-inflammatory benefits promoting restful healing sleep.', source: 'General Clinical' },
      { name: 'Deep-Fried Greasy Snacks (Samosa, Pakora)', status: 'Avoid', explanation: 'Excess trans-fats trigger gastric reflux, nausea, and delay systemic tissue healing.', source: 'Discharge Summary' },
      { name: 'Excess Table Salt', status: 'Avoid', explanation: 'Strictly limit added salt to avoid blood pressure fluctuations and fluid retention.', source: 'Discharge Summary' },
      { name: 'Pickles & Highly Spiced Curries', status: 'Avoid', explanation: 'Excess chili and vinegar irritate stomach lining while taking oral medications.', source: 'Discharge Summary' },
      { name: 'Carbonated Sugary Sodas & Colas', status: 'Avoid', explanation: 'High refined sugar suppresses immune defense and causes gastric bloating.', source: 'Discharge Summary' },
      { name: 'Alcohol & Smoking', status: 'Avoid', explanation: 'Impairs organ clearance, reduces capillary oxygenation, and poses dangerous medication interactions.', source: 'Discharge Summary' },
      { name: 'Tea / Coffee', status: 'Limited', explanation: 'Limit to 1 small cup daily; excessive caffeine can cause dehydration and insomnia.', source: 'General Clinical' },
      { name: 'Whole Wheat Phulka / Roti', status: 'Allowed', explanation: 'Fresh, soft whole wheat flatbread provides healthy dietary fiber and sustained energy.', source: 'Discharge Summary' },
      { name: 'Low-Fat Fresh Paneer', status: 'Allowed', explanation: 'Wholesome source of calcium and casein protein for stamina rebuilding.', source: 'General Clinical' }
    ];
  }

  // OCR Medical Text Normalizer for Optical Scanning Typos
  function normalizeOcrMedicalText(rawText) {
    if (!rawText) return '';
    let t = rawText;
    t = t.replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
    t = t.replace(/[\u2013\u2014\u2212\u2010]/g, '-');
    t = t.replace(/\b(\d+)[Oo](\s*mg|\s*mq|\s*mcg|\s*ml|\s*gm|\s*g|\s*iu|\s*units?)\b/gi, '$10$2');
    t = t.replace(/\b([1-9])[Oo][Oo](\s*mg|\s*mq|\s*mcg|\s*ml|\s*gm|\s*g|\s*iu|\s*units?)\b/gi, '$100$2');
    t = t.replace(/\b([1-9])[Oo](\d)(\s*mg|\s*mq|\s*mcg|\s*ml|\s*gm|\s*g|\s*iu|\s*units?)\b/gi, '$10$2$3');
    t = t.replace(/℞/g, 'Rx ').replace(/♂/g, ' Male ').replace(/♀/g, ' Female ');
    t = t.replace(/[μµ]g/gi, 'mcg');
    t = t.replace(/(\d+)\s*[×x]\s*(\d+)/gi, '$1 x $2');
    t = t.replace(/(\d+)\s*(?:mq|rnq|rny|m9)\b/gi, '$1mg');
    // Normalize pipe/space separated dosing schedules e.g. "1 | 0 | 1", "1-1-0", "0-1-1", "½-0-½"
    t = t.replace(/\b([01Il½¼]|1\/2|1\/4)[\s\-\.\/|]+([0Oo1Il])[\s\-\.\/|]+([01Il½¼]|1\/2|1\/4)\b/g, (_, a, b, c) => {
      const toNum = v => (/1\/2|½/.test(v) ? '½' : (/1\/4|¼/.test(v) ? '¼' : (/[1Il]/.test(v) ? '1' : '0')));
      return `${toNum(a)}-${toNum(b)}-${toNum(c)}`;
    });
    t = t.replace(/\b[1Il][\s\-\.\/|]+[1Il][\s\-\.\/|]+[1Il]\b/g, '1-1-1');
    t = t.replace(/\bO\.D\.?\b/gi, 'OD')
         .replace(/\bB\.D\.?\b/gi, 'BD')
         .replace(/\bT\.I\.D\.?\b/gi, 'TID')
         .replace(/\bT\.D\.S\.?\b/gi, 'TDS')
         .replace(/\bQ\.I\.D\.?\b/gi, 'QID')
         .replace(/\bH\.S\.?\b/gi, 'HS')
         .replace(/\bS\.O\.S\.?\b/gi, 'SOS');
    // Fix common Tesseract typos in prescription dosage prefixes
    t = t.replace(/\b(?:Tah|Tabl|7ab)\b[\.:]?\s*/gi, 'Tab. ');
    t = t.replace(/\b(?:Cop|Caps)\b[\.:]?\s*/gi, 'Cap. ');
    t = t.replace(/\b(?:Syr)\b[\.:]?\s*/gi, 'Syp. ');
    t = t.replace(/\blnj\b[\.:]?\s*/gi, 'Inj. ');
    t = t.replace(/(?:^|\n|\|\s*|\d+[\.\)]\s*)T\.\s+(?=[A-Za-z]{3,})/gm, m => m.replace(/T\.\s+/, 'Tab. '));
    t = t.replace(/(?:^|\n|\|\s*|\d+[\.\)]\s*)C\.\s+(?=[A-Za-z]{3,})/gm, m => m.replace(/C\.\s+/, 'Cap. '));
    t = t.replace(/\b(Tab|Tablet|Cap|Capsule|Inj|Injection|Syp|Syrup|Oint|Drops)\s*[\.:]\s*/gi, '$1. ');
    t = t.replace(/\bDr\s*[\.:]\s*[\\\/]?\s*/gi, 'Dr. ');
    t = t.replace(/\b(?:Age|Ago)[\/\\|lI1\s]+(?:Gender|Gendcr|Sex)\b/gi, 'Age/Gender');
    t = t.replace(/\bbed\s+time\b/gi, 'bedtime');
    t = t.replace(/([A-Z]{3,})!/g, '$1I');
    t = t.replace(/\bAdmission\s*(?:Date|dttm|dt[\/|lI1]?tm|dt)\s*[:;=-]*\s*/gi, 'Admission Date: ');
    t = t.replace(/\bDischarge\s*(?:Date|Dt|Ot)\s*[:;=-]*\s*/gi, 'Discharge Date: ');
    t = t.replace(/\b(Name\s*of\s*the\s*Patient|Name\s*of\s*Patient|Patient'?s?\s*Name|Pt\.?\s*Name|Patient|Name|Age\s*[\/&]\s*Sex|Age\s*[\/&]\s*Gender|Age|Sex|Gender|Diagnosis|Impression|DOA|DOD|Consultant)\s*[:;=-]+\s*/gi, '$1: ');
    t = t.replace(/\b(Name\s*of\s*the\s*Patient|Patient\s*Name|Patient\s*Details|Name\s*of\s*Patient|Pt\.?\s*Name)\s+([A-Za-z])/gi, '$1: $2');
    return t;
  }

  function parseFlexibleDateMs(str) {
    if (!str || typeof str !== 'string') return NaN;
    const clean = str.trim();
    // Numeric DD/MM/YYYY or DD.MM.YYYY or DD-MM-YYYY (standard Indian hospital format)
    const dmy = clean.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})(?:\s+(\d{1,2}:\d{2}(?:\s*(?:AM|PM))?))?$/i);
    if (dmy) {
      let p1 = parseInt(dmy[1], 10);
      let p2 = parseInt(dmy[2], 10);
      let yr = parseInt(dmy[3], 10);
      if (yr < 100) yr += 2000;
      let day = p1;
      let month = p2;
      // If second number > 12 (e.g. MM/DD/YYYY like 10/19/2026), swap
      if (p2 > 12 && p1 <= 12) {
        month = p1;
        day = p2;
      }
      if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
        const dt = new Date(yr, month - 1, day, 10, 0, 0);
        return dt.getTime();
      }
    }
    const ts = Date.parse(clean);
    return isNaN(ts) ? NaN : ts;
  }

  // Intelligent Clinical Text Extractor and Post-Discharge Synthesizer
  function parseDischargeTextToCase(rawText, file, previewUrl) {
    const text = normalizeOcrMedicalText(rawText || '').trim();
    const cleanLines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
    const lowerText = text.toLowerCase();

    // 1. Patient Name Extraction (with multi-column, multi-line, & prose/label handling)
    function isInvalidPatientName(str) {
      if (!str) return true;
      const trimmed = str.trim();
      const s = trimmed.toLowerCase();
      if (s.length < 2 || s.length > 48) return true;
      if (/\d/.test(trimmed)) return true;

      const words = s.split(/[-\s:./()_|,]+/).filter(w => w.length > 0);
      if (words.length === 0 || words.length > 5) return true;

      const labelWords = new Set([
        'name', 'patient', 'patients', 'pt', 'of', 'the', 'details', 'detail', 'info', 'information', 'summary',
        'discharge', 'report', 'document', 'mr', 'mrs', 'ms', 'miss', 'smt', 'shri', 'dr', 'doctor', 'unknown',
        'record', 'hospital', 'hospitals', 'clinic', 'medical', 'center', 'centre', 'department',
        'ward', 'ipd', 'opd', 'uhid', 'umr', 'mrn', 'bed', 'room', 'age', 'sex', 'gender',
        'male', 'female', 'date', 'doa', 'dod', 'case', 'bill', 'invoice', 'history',
        'diagnosis', 'consultant', 'prescription', 'care', 'companion', 'general', 'id',
        'upload', 'uploaded', 'image', 'images', 'photo', 'pic', 'page', 'file', 'download', 'camscanner'
      ]);

      const nonLabelWords = words.filter(w => !labelWords.has(w));
      if (nonLabelWords.length === 0) return true;

      if (/\b(?:was|is|were|are|has|have|had|with|from|for|and|admitted|discharged|presented|complained|diagnosed|treated|stable|oriented|tolerating|afebrile|return|seek|avoid|take|following|underwent|recovered)\b/i.test(s)) {
        return true;
      }

      if (/(?:hospital|clinic|medical\s*cent|department|ward|prescription|discharge\s*summary|admission|better\s*care|bengaluru|mumbai|delhi|road|street|nagar|colony|lane|aspirin|tablet|capsule)/i.test(s)) {
        return true;
      }
      return false;
    }

    function cleanExtractedName(str) {
      if (!str) return '';
      return str
        .split('|')[0]
        .replace(/(?:\bAg[eo][\/\\|lI1]?(?:Gender|Gendcr|Sex)\b|\bAge(?:\s*\/\s*(?:Sex|Gender))?\b|\bSex\b|\bGender\b|\bIPD\b|\bOPD\b|\bUHID\b|\bUMR\b|\bCR\s*No\b|\bBed\b|\bDate\b|\bMRN\b|\bDOA\b|\bDOD\b|\bDiagnosis\b|\bConsultant\b|\bDoctor\b|\bWard\b|\bHospital\b|\bMob(?:ile)?\b|\bPhone\b|\bS\/O\b|\bW\/O\b|\bD\/O\b|\bC\/O\b|\bhas\s+understood\b).*/i, '')
        .replace(/\b\d{1,3}\s*(?:Y|Yr|Yrs|Years|Yo)?\s*[\/|]\s*(?:Male|Female|M|F)\b.*/i, '')
        .replace(/\b\d{1,3}\s*(?:Y|Yr|Yrs|Years|Yo)\b.*/i, '')
        .replace(/\b\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{2,4}\b.*/, '')
        .replace(/([A-Z]{3,})!/g, '$1I')
        .replace(/^[|\s¢=:;\-_#~^&*(),]+/, '')
        .replace(/[|\s¢=:;\-_#~^&*(),]+$/, '')
        .replace(/^(?:Name\s*of\s*the\s*Patient|Name\s*of\s*Patient|Patient'?s?\s*Name|Pt\.?\s*Name|Patient|Name|Pt|Details|Client)\s*[:.\-=|]*\s*/i, '')
        .replace(/\s*\.\s*/g, '. ')
        .replace(/\s{2,}/g, ' ')
        .trim();
    }

    let patient = '';
    const patientCandidates = [];

    for (let i = 0; i < cleanLines.length; i++) {
      const line = cleanLines[i];
      // Support inline multi-column headers (e.g. "Patient Name: Mrs. CHAKRAVANI GARAPATI  Age/Gender: 34 Yrs/Female")
      // while avoiding false matches inside prose like "Patient was discharged"
      const m = line.match(/(?:\b(?:Name\s*of\s*the\s*Patient|Name\s*of\s*Patient|Patient'?s?\s*Name|Pt\.?\s*Name)\s*[:.\-=|]*\s*|(?:^|\|\s*|\s{2,})(?:Patient|Name|Pt)\s*[:\-=|]+\s*)(.*)$/i);
      if (m) {
        let val = cleanExtractedName(m[1]);
        if (val && !isInvalidPatientName(val)) {
          patientCandidates.push(val);
          continue;
        }

        // If line only had the label (e.g. "Patient Name : "), inspect next 2 lines
        if (!val || isInvalidPatientName(val)) {
          for (let j = 1; j <= 2 && (i + j) < cleanLines.length; j++) {
            let nextVal = cleanExtractedName(cleanLines[i + j]);
            if (nextVal && !isInvalidPatientName(nextVal)) {
              patientCandidates.push(nextVal);
              break;
            }
          }
        }
      }
    }
    if (patientCandidates.length > 0) {
      // Prefer repeated or cleanest multi-word full name across multi-page headers
      const counts = new Map();
      patientCandidates.forEach(c => {
        const normC = c.toLowerCase();
        counts.set(normC, (counts.get(normC) || 0) + 1);
      });
      patientCandidates.sort((a, b) => {
        const ca = counts.get(a.toLowerCase()) || 0;
        const cb = counts.get(b.toLowerCase()) || 0;
        if (cb !== ca) return cb - ca;
        return b.replace(/[^A-Za-z]/g, '').length - a.replace(/[^A-Za-z]/g, '').length;
      });
      patient = patientCandidates[0];
    }

    // Secondary scan for honorifics in top 20 non-doctor lines if no patient found yet
    if (!patient || isInvalidPatientName(patient)) {
      for (let i = 0; i < Math.min(cleanLines.length, 20); i++) {
        const line = cleanLines[i];
        if (/\b(?:consultant|doctor|dr\.|surgeon|physician|signature)\b/i.test(line)) continue;
        const honMatch = line.match(/\b(?:Mrs\.?|Ms\.?|Miss|Smt\.?|Kumari|Mr\.?|Shri|Master)\s+([A-Za-z][A-Za-z\s.]{1,35})\b/i);
        if (honMatch && honMatch[1]) {
          let val = cleanExtractedName(honMatch[0]);
          if (val && !isInvalidPatientName(val)) {
            patient = val;
            break;
          }
        }
      }
    }

    // Tertiary scan: check preceding or adjacent lines near Age / Gender / Bed demographics
    if (!patient || isInvalidPatientName(patient)) {
      for (let i = 0; i < Math.min(cleanLines.length, 18); i++) {
        const line = cleanLines[i];
        if (/(?:Age\s*(?:\/|\s|:)|Gender\s*[:/]|Sex\s*[:/]|\b\d{1,3}\s*(?:Y|Yr|Yrs|Years)\b|\b\d{1,3}\s*\/\s*(?:M|F|Male|Female)\b)/i.test(line)) {
          for (let b = 1; b <= 2 && (i - b) >= 0; b++) {
            let candidate = cleanExtractedName(cleanLines[i - b]);
            if (candidate && !isInvalidPatientName(candidate) && /^[A-Za-z\s.]{3,35}$/.test(candidate)) {
              patient = candidate;
              break;
            }
          }
          if (patient) break;
        }
      }
    }

    if (!patient || isInvalidPatientName(patient)) {
      if (file && file.name) {
        const base = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ').trim();
        if (!/^(?:upload|img|image|photo|pic|page|doc|download|camera|whatsapp|screenshot|\d+).*$/i.test(base) &&
            !/diagram|architecture|sih|image|screenshot|scan|doc|report|discharge|prescription|summary|sample|test|whatsapp|upload|photo|page|camscanner/i.test(base)) {
          patient = base.split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        }
      }
    }

    if (!patient || isInvalidPatientName(patient)) {
      patient = 'Verified Patient';
    }

    // 2. Age & Gender Extraction (ignore baby/obstetric-history lines like "Sex: Male Baby" or "G1- Female")
    const adultPatientLines = cleanLines.filter(l =>
      !/\b(?:baby\s*details|male\s+baby|female\s+baby|live\s+term|newborn|infant|fetus|g1\s*[-:]|g2\s*[-:]|birth\s*weight)\b/i.test(l)
    );
    const adultPatientText = adultPatientLines.join('\n');

    let age = null;
    const ageMatch = adultPatientText.match(/\b(?:Age\s*(?:[\/&|]\s*(?:Sex|Gender))?|Years|Yrs|Yo)\s*[:.\-=|]*\s*(\d{1,3})\b/i)
      || adultPatientText.match(/\b(\d{1,3})\s*(?:Y|Yr|Yrs|Years|Yo)?\s*[\/|]\s*(?:Female|Male|F|M)\b/i)
      || adultPatientText.match(/\b(\d{1,3})\s*(?:Y|Yr|Yrs|Years|Yo)\b/i);
    if (ageMatch && ageMatch[1]) {
      const parsedAge = parseInt(ageMatch[1], 10);
      if (parsedAge > 0 && parsedAge < 120) age = parsedAge;
    }

    let gender = '';
    const genderHeaderMatch = adultPatientText.match(/\b(?:Age\s*[\/&|]\s*(?:Sex|Gender)|Gender|Sex)\s*[:.\-=|]*(?:\s*\d{1,3}\s*(?:Y|Yr|Yrs|Years|Yo)?\s*[/|\-,:\s]+)?\s*(Female|Male|Woman|Man|F|M)\b/i)
      || adultPatientText.match(/\b\d{1,3}\s*(?:Y|Yr|Yrs|Years|Yo)?\s*\/\s*(Female|Male|F|M)\b/i)
      || adultPatientText.match(/\b\d{1,3}\s*(?:Yrs?|Years?)\s+(Female|Male|F|M)\b/i);
    if (genderHeaderMatch && genderHeaderMatch[1]) {
      gender = /^f|^w/i.test(genderHeaderMatch[1]) ? 'Female' : 'Male';
    } else {
      const patientHeaderText = adultPatientLines.slice(0, 22)
        .filter(l => !/\b(?:consultant|doctor|surgeon|physician|dr\.?)\b/i.test(l))
        .join(' ');
      if (/\b(?:Female|Woman|Mrs\.?|Ms\.?|Miss|Smt\.?|Kumari|Obstetrician|Gynaecologist|Elective\s+LSCS|Breastfeeding|Pregnan)\b/i.test(adultPatientText) ||
          /\b(?:Female|Woman|Mrs\.?|Ms\.?|Miss|Smt\.?|Kumari)\b/i.test(patientHeaderText)) {
        gender = 'Female';
      } else if (/\b(?:Male|Man|Mr\.?|Shri\.?|Master)\b/i.test(patientHeaderText) || /\b(?:Male|Man)\b/i.test(adultPatientText)) {
        gender = 'Male';
      } else {
        gender = 'Not Specified';
      }
    }

    // 3. Hospital Name Extraction (scans ALL pages including consultation headers, footers & website domains)
    let hospital = 'MediSync Specialty Hospital';
    const facilityRegex = /\b(?:hospitals?|clinics?|medical\s*cent(?:er|re)s?|healthcare|institutes?|nursing\s*homes?|infirmary|medicity|multispecial(?:i)?ty|super\s*special(?:i)?ty)\b/i;
    const proseExcludeRegex = /\b(?:return\s+to|rush\s+to|visit\s+nearest|seek\s+emergency|if\s+you\s+develop|insurance|tpa\b|private\s+limited)\b/i;
    let foundHosp = '';

    // Priority A: Explicit "AT <Hospital Name Hospital>" or "DISCHARGE SUMMARY - <Hospital>"
    for (const l of cleanLines) {
      if (proseExcludeRegex.test(l)) continue;
      const atMatch = l.match(/\b(?:consultation\s+at|admitted\s+(?:at|to)|discharged\s+from|issued\s+by|at)\s+([A-Z][A-Za-z0-9&\s.-]{2,45}?\b(?:Hospitals?|Clinics?|Medical\s*Cent(?:er|re)s?|Healthcare|Medicity))\b/i);
      if (atMatch && atMatch[1]) {
        foundHosp = atMatch[1].trim();
        break;
      }
    }

    // Priority B: Header lines containing facility keyword across any page
    if (!foundHosp) {
      const hospLine = cleanLines.find(l => facilityRegex.test(l) && !proseExcludeRegex.test(l) && !/^(?:patient\s+was\s+admitted)/i.test(l))
        || cleanLines.find(l => /^(?:Hospital|Facility|Center|Centre|Clinic)\s*[:\-=|]/i.test(l));
      if (hospLine) {
        let cleanHosp = hospLine.replace(/^(?:Hospital(?:\s*Name)?|Facility|Medical\s*Center|Clinic|To\s+Take\s+an\s+Appointment\s+for[^@]*\bat\b)\s*[:\-=|]*\s*/i, '');
        if (cleanHosp.includes(',')) {
          const parts = cleanHosp.split(',');
          const facilityPart = parts.find(p => facilityRegex.test(p)) || parts[0];
          foundHosp = facilityPart.replace(/^[^A-Za-z]+/, '').trim();
        } else {
          foundHosp = cleanHosp.split('|')[0].replace(/^[^A-Za-z0-9]+/, '').trim();
        }
      }
    }

    // Priority C: Footer stamp or official website domain e.g. "www.motherhoodindia.com"
    if (!foundHosp) {
      const urlMatch = text.match(/www\.([a-z]{4,25}?)(?:india|hospitals?|health|care)?\.(?:com|in|org)\b/i);
      if (urlMatch && urlMatch[1]) {
        const brandWord = urlMatch[1].charAt(0).toUpperCase() + urlMatch[1].slice(1).toLowerCase();
        foundHosp = brandWord + ' Hospital';
      } else if (/\bmotherhood\b/i.test(text)) {
        foundHosp = 'Motherhood Hospital';
      }
    }

    if (foundHosp) {
      foundHosp = foundHosp
        .replace(/^[Q|#_~^&*%\-]+\s*/i, '')
        .replace(/^(?:R|l|1)\s+(?=TO TAKE|[A-Z]{4,})/i, '')
        .replace(/^TO\s+TAKE\s+AN\s+APPOINTMENT.*?\bAT\s+/i, '')
        .replace(/\s+(?:Bengaluru|Bangalore|Delhi|Mumbai|Chennai|Kolkata|Hyderabad|Pune|Ahmedabad|\d{5,6}).*/i, '')
        .replace(/[\s,\-–—|/]+$/, '')
        .trim();
      if (foundHosp.length >= 3) hospital = foundHosp;
    }

    // Doctor Extraction (supports "Consultant : +P Thejaswini", "Dr. \Thejaswini J.", excludes footer sentences)
    let doctor = '';
    for (const l of cleanLines) {
      if (/\b(?:without\s+fail|check(?:ed)?\s+by\s+your\s+doctor|urgent\s+advice|contact\s+your\s+consultant)\b/i.test(l)) continue;
      const docMatch = l.match(/\b(?:Dr\.|Dr(?=\s)|Doctor\s*[:.\-=]|Consultant(?:\s+Name)?\s*[:+\-.=|]*|Attending\s+(?:Doctor|Physician|Consultant)\s*[:.\-=]|Surgeon\s*[:.\-=]|Physician\s*[:.\-=])\s*(?:Dr\.?|\+P|D\.?|\\)?\s*([A-Za-z][A-Za-z\s.]{2,35})/i);
      if (docMatch && docMatch[1]) {
        const cleanedDoc = docMatch[1]
          .split(/[|,]/)[0]
          .replace(/\b(?:MBBS|MD|MS|DM|MCh|DNB|FRCS|MRCP|Department|Dept|IPD|OPD|Reg|Date|Admission|Discharge|Phone|Email|Signature|Specilisation|Specialisation|Obstetrician|Gynaecologist)\b.*/i, '')
          .trim()
          .replace(/^(?:Dr\.?|\+P)\s*/i, '')
          .replace(/[.\-\s]+$/, '');
        if (cleanedDoc.length >= 3 && !/^(?:ation|hospital|clinic|advice|summary|follow|medicine|tablet|has|checked|your)$/i.test(cleanedDoc)) {
          doctor = 'Dr. ' + cleanedDoc;
          break;
        }
      }
    }

    // 4. Dates & Stay Extraction (handles "Admission dttm:", "Discharge Dt:", strips colon-cut clock hour fragments)
    const dateMatch = text.match(/\b(?:Discharge\s*Date|Date\s*of\s*Discharge|Discharged(?:\s+on)?|DOD)\s*[:.\-=|]*\s*([A-Za-z0-9 ,.\/:-]{5,32})/i)
      || text.match(/\bPrint\s*Date(?:\s*&\s*Time)?\s*[:.\-=|]*\s*(\d{1,2}[./-]\d{1,2}[./-]\d{2,4})/i);
    const admMatch = text.match(/\b(?:Admission\s*Date|Date\s*of\s*Admission|Admitted(?:\s+on)?|DOA)\s*[:.\-=|]*\s*([A-Za-z0-9 ,.\/:-]{5,32})/i);

    let parsedAdmissionDate = 'Not Specified';
    if (admMatch && admMatch[1] && /\d{2,4}/.test(admMatch[1])) {
      const candAdm = admMatch[1].split('|')[0]
        .replace(/(?:Bed|Ward|Room|Patient|Age|Gender|Discharge|DOD|Doctor|Bester|Specilisation).*/i, '')
        .replace(/\s+\d{1,2}(?::\d{2}(?::\d{2})?)?\s*(?:AM|PM)?$/i, '')
        .trim();
      if (candAdm.length >= 5 && /[./\-\s]/.test(candAdm)) parsedAdmissionDate = candAdm;
    }

    let parsedDischargeDate = 'Not Specified';
    if (dateMatch && dateMatch[1] && /\d{1,2}[./-]\d{1,2}[./-]\d{2,4}|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/i.test(dateMatch[1])) {
      const candDis = dateMatch[1].split('|')[0]
        .replace(/^[©@*#\s]+/, '')
        .replace(/(?:Patient|Age|Gender|Reason|Diagnosis|Rx|Medication|Department|Time|MLC).*/i, '')
        .replace(/\s+\d{1,2}(?::\d{2}(?::\d{2})?)?\s*(?:AM|PM)?$/i, '')
        .trim();
      if (candDis.length >= 5) parsedDischargeDate = candDis;
    }
    // Fallback: if Admission Date wasn't labeled cleanly, recover Baby Date of Birth / surgery date from Operative Notes or Admission header
    if (parsedAdmissionDate === 'Not Specified') {
      const opDateMatch = text.match(/\b(?:Elective\s+LSCS|underwent|Date\s*of\s*Birth)\b[^\n]{0,60}?(\d{1,2}[./-]\d{1,2}[./-]\d{2,4})/i);
      if (opDateMatch && opDateMatch[1]) {
        parsedAdmissionDate = opDateMatch[1];
      }
    }

    let stayDays = 'Not Specified';
    const explicitStayMatch = text.match(/\b(?:Length\s*of\s*Stay|Hospital\s*Stay|Stay\s*Duration|Total\s*Stay)\s*[:.\-=]*\s*(\d{1,3}\s*Days?)\b/i);
    const admTs = parseFlexibleDateMs(parsedAdmissionDate);
    const disTs = parseFlexibleDateMs(parsedDischargeDate);
    if (!isNaN(admTs) && !isNaN(disTs) && disTs >= admTs) {
      const diffDays = Math.max(1, Math.round((disTs - admTs) / (1000 * 60 * 60 * 24)));
      if (diffDays <= 180) {
        stayDays = diffDays + (diffDays === 1 ? ' Day' : ' Days');
      }
    } else if (explicitStayMatch && explicitStayMatch[1]) {
      stayDays = explicitStayMatch[1];
    }

    // Helper: Extract raw section lines from uploaded clinical text
    function extractSectionLines(headingRegex, maxLines = 4) {
      const stopHeading = /^(?:\d+[\.\)]\s*)?(?:FINAL\s*DIAGNOSIS|DIAGNOSIS|HOSPITAL\s*COURSE|TREATMENT|DISCHARGE\s*MEDICATIONS|MEDICATIONS|RX\b|DIETARY|DIET|WOUND|ACTIVITY|FOLLOW[\s-]*UP|APPOINTMENTS?|WARNING\s*SIGNS|EMERGENCY|ADVICE)\b/i;
      const linesOut = [];
      let capturing = false;
      for (let i = 0; i < cleanLines.length; i++) {
        const l = cleanLines[i];
        if (!capturing) {
          if (headingRegex.test(l)) {
            capturing = true;
            const afterColon = l.replace(/^[^:]{2,40}:\s*/, '').trim();
            if (afterColon && afterColon !== l && afterColon.length > 4) {
              linesOut.push(afterColon);
            }
          }
        } else {
          if (stopHeading.test(l) && linesOut.length > 0) break;
          if (/^[=\-_]{4,}$/.test(l)) continue;
          const stripped = l.replace(/^[-*•\d.)]+\s*/, '').trim();
          if (stripped.length >= 4) linesOut.push(stripped);
          if (linesOut.length >= maxLines) break;
        }
      }
      return linesOut;
    }

    // 5. Diagnosis Extraction (tolerates leading colons/bullets, joins wrapped lines, skips bare status words like "STABLE")
    let diagnosis = '';
    const diagHeadingStopRe = /^(?:PRESENTING\s+COMPLAINTS|CHIEF\s+COMPLAINTS|OBSTETRIC\s+HISTORY|PAST\s+(?:MEDICAL\s+)?HISTORY|FAMILY|GENERAL\s+EXAMINATION|ROUTINE\s+INVESTIGATIONS|COURSE\s+IN\s+HOSPITAL|HOSPITAL\s+COURSE|OPERATIVE\s+NOTES|CONDITION\s+AT\s+DISCHARGE|ADVICE\s+ON\s+DISCHARGE|DISCHARGE\s+MEDICATIONS|MEDICATIONS|RX\b|DIET|FOLLOW[\s-]*UP)/i;
    const statusOnlyRe = /^(?:nil|na|none|unknown|stable|fair|good|improved|cured|normal|satisfactory|afebrile)$/i;

    for (let i = 0; i < cleanLines.length; i++) {
      const line = cleanLines[i];
      const m = line.match(/^\s*[:.\-|•*\s]*(?:\d+[\.\)]\s*)?(?:Final\s*Diagnosis|Primary\s*Diagnosis|Diagnosis|Clinical\s*Impression|Impression|Post-Op\s*Diagnosis|Provisional\s*Diagnosis|Assessment)\s*[:.-]*\s*(.*)/i);
      if (m) {
        let cand = m[1].replace(/^[|\s¢=:;\-_#~^&*()]+/, '').replace(/[|\s¢=:;\-_#~^&*(]+$/, '').trim();
        const letters = cand.replace(/[^A-Za-z]/g, '');
        if (letters.length >= 3 && !statusOnlyRe.test(cand)) {
          // Append wrapped continuation line if the diagnosis spans across 2 lines before next heading
          if (i + 1 < cleanLines.length) {
            const nextL = cleanLines[i + 1].replace(/^[|\s¢=:;\-_#~^&*()]+/, '').trim();
            if (nextL.length >= 3 && nextL.length <= 60 && !diagHeadingStopRe.test(nextL) && !/[:=]/.test(nextL) && !/^---/.test(nextL)) {
              cand = cand + (cand.endsWith('-') ? '' : ' ') + nextL;
            }
          }
          diagnosis = cand.replace(/\s{2,}/g, ' ').trim();
          break;
        }

        // If current line only had heading or OCR noise symbols, inspect the next line
        if (i + 1 < cleanLines.length) {
          let nextLine = cleanLines[i + 1].replace(/^[|\s¢=:;\-_#~^&*()]+/, '').replace(/[|\s¢=:;\-_#~^&*(]+$/, '').trim();
          const nextLetters = nextLine.replace(/[^A-Za-z]/g, '');
          if (nextLetters.length >= 3 && !statusOnlyRe.test(nextLine) && !/rx|medic|dr\.|consultant|history|investigation|treatment|advice/i.test(nextLine)) {
            diagnosis = nextLine;
            break;
          }
        }
      }
    }

    // Keyword diagnosis fallback (exclude red-flag/warning lines so "Return if chest pain/fever" doesn't pollute diagnosis)
    const nonWarningText = cleanLines
      .filter(l => !/^(?:warning|emergency|red\s*flag|return\s+(?:if|to|immediately)|seek\s+(?:care|medical)|call\s+\d+|follow[\s-]*up|avoid)/i.test(l))
      .join(' ')
      .toLowerCase();

    if (!diagnosis) {
      if (nonWarningText.includes('append')) diagnosis = 'Acute Appendicitis status post Laparoscopic Appendectomy';
      else if (nonWarningText.includes('cholecyst') || nonWarningText.includes('gallbladder')) diagnosis = 'Symptomatic Cholelithiasis status post Laparoscopic Cholecystectomy';
      else if (nonWarningText.includes('gastroenteritis') || nonWarningText.includes('dehydration')) diagnosis = 'Acute Gastroenteritis with Dehydration Management';
      else if (nonWarningText.includes('diabet') || nonWarningText.includes('ulcer') || nonWarningText.includes('foot')) diagnosis = 'Type 2 Diabetes Mellitus with Glycemic Management';
      else if (nonWarningText.includes('angio') || nonWarningText.includes('stent') || nonWarningText.includes('cardiac') || nonWarningText.includes('coronary') || nonWarningText.includes('ptca')) diagnosis = 'Coronary Artery Disease with Percutaneous Coronary Angioplasty (PTCA)';
      else if (nonWarningText.includes('knee') || nonWarningText.includes('arthroplasty') || nonWarningText.includes('osteoarthritis') || nonWarningText.includes('tkr')) diagnosis = 'Bilateral Severe Osteoarthritis status post Total Knee Replacement (TKR)';
      else if (nonWarningText.includes('fracture') || nonWarningText.includes('bone') || nonWarningText.includes('ortho')) diagnosis = 'Closed Fracture status post Open Reduction & Internal Fixation';
      else if (nonWarningText.includes('pneumonia') || nonWarningText.includes('bronchitis') || nonWarningText.includes('infection')) diagnosis = 'Acute Respiratory / Febrile Illness with Antibiotic Coverage';
      else if (nonWarningText.includes('gastrit') || nonWarningText.includes('dyspep') || nonWarningText.includes('gerd')) diagnosis = 'Acute Erosive Gastritis with Acid Reflux Management';
      else if (cleanLines.length > 2) {
        const clinLine = cleanLines.find(l =>
          !/^(?:warning|emergency|red\s*flag|return\s+(?:if|to|immediately)|seek\s+(?:care|medical)|follow[\s-]*up|avoid|if\s+you)/i.test(l) &&
          /\b(?:diagnosis|syndrome|disease|surgery|infection|fracture|hypertension|diabetes|gastroenteritis|dehydration)\b/i.test(l)
        );
        if (clinLine) {
          let extractedClin = clinLine.replace(/^[^:]*:\s*/, '').replace(/^[|\s¢=:;\-_#~^&*()]+/, '').trim();
          if (extractedClin.replace(/[^A-Za-z]/g, '').length >= 3) diagnosis = extractedClin;
        }
      }
    }

    // Determine Clinical Category for Tailored Care Plan, Diet & Warnings
    const diagLow = diagnosis.toLowerCase();
    const isCardiac = /cardiac|heart|angio|stent|coronary|hypertens|myocardial|ptca|cad\b/i.test(diagLow);
    const isSurg = /append|cholecyst|gallbladder|lap|surgery|surgical|hernia|abdomen|bowel|gastro/i.test(diagLow);
    const isOrtho = /knee|ortho|joint|bone|arthroplasty|fracture|hip|spine|osteoarthritis|tkr|thr/i.test(diagLow);
    const isDiabetic = /diabet|sugar|ulcer|foot|glycem/i.test(diagLow);

    // 6. Intelligent Clinical Prescription Extraction via Clinical Drug Master & Isolated Section Table Parsing
    let drugMatcher = (typeof window !== 'undefined' && window.matchPrescriptionLine)
      ? window.matchPrescriptionLine
      : (typeof root !== 'undefined' && root.matchPrescriptionLine ? root.matchPrescriptionLine : null);

    if (!drugMatcher && typeof require !== 'undefined') {
      try {
        const cdm = require('./clinical-drug-master.js');
        drugMatcher = cdm.matchPrescriptionLine;
      } catch (e) {}
    }

    // Helper: Isolate medication section & merge multi-line continuations, while never dropping explicit medicines interleaved in 2-column scans
    function collectCandidateMedLines(lines) {
      const medHeadingRe = /^(?:\d+[\.\)]\s*)?(?:DISCHARGE\s+)?(?:MEDICATIONS?|PRESCRIPTION|RX\b|DRUGS?\s*(?:LIST|PRESCRIBED|ADVISED)|MEDICINES?\s*(?:ADVISED|ON\s*DISCHARGE|PRESCRIBED)|TREATMENT\s*(?:AT\s*DISCHARGE|ON\s*DISCHARGE|ADVICE)|ADVICE\s*ON\s*DISCHARGE)\b/i;
      const medStopRe = /^(?:\d+[\.\)]\s*)?(?:DIET(?:ARY)?|NUTRITION|FOOD\s*ADVICE|FOLLOW[\s-]*UP|APPOINTMENT|WARNING|EMERGENCY|RED\s*FLAG|WOUND\s*CARE|ACTIVITY|INVESTIGATION|LAB\s*RESULTS|VITALS|SIGNATURE|DOCTOR|PREPARED\s*BY)\b/i;
      const headerRowRe = /^\|?\s*(?:s\.?no\.?|sr\.?\s*no\.?|#|drug|medicine|medication|name)(?:\s*[|\t\/]\s*(?:medicine|medication|drug|name|dosage|dose|strength|frequency|timing|schedule|duration|instructions?|remarks?))+/i;
      const nonMedProseRe = /^(?:patient|name|pt\.?|age|sex|gender|hospital|clinic|doctor|dr\.?\s+|admission|discharge\s*(?:date|summary)|doa|dod|final\s*diagnosis|diagnosis|history|chief\s*complaint|vitals|bp\b|pulse\b|temp\b|spo2\b|warning|emergency|red\s*flag|follow[\s-]*up|diet|avoid|drink\s+plenty|return\s+(?:if|to)|admitted\s+with|patient\s+was|note:|review\s+(?:on|after))/i;
      const explicitRxFormRe = /^(?:\d+[\.\)\-]\s*)?(?:Tab(?:let)?s?|Cap(?:sule)?s?|Inj(?:ection)?|Syp|Syrup|Oint(?:ment)?|Drops|Inhaler|Susp(?:ension)?|Spray|Gel)\.?\s+[A-Za-z]/i;
      const pageMarkerRe = /^---\s*Page\s+\d+(?:\s*\([^)]*\))?\s*---$/i;

      const hasMedHeading = lines.some(l => medHeadingRe.test(l));
      let rawCandidates = [];

      if (hasMedHeading) {
        let inMedSec = false;
        let inHardStopSec = false;
        for (let i = 0; i < lines.length; i++) {
          const l = lines[i];
          if (pageMarkerRe.test(l)) {
            inHardStopSec = false;
            continue;
          }
          if (medHeadingRe.test(l)) {
            inMedSec = true;
            inHardStopSec = false;
            const tail = l.replace(/^[^:]{2,45}:\s*/, '').trim();
            if (tail && tail !== l && !headerRowRe.test(tail)) rawCandidates.push(tail);
            continue;
          }
          if (medStopRe.test(l)) {
            inMedSec = false;
            inHardStopSec = true;
            continue;
          }
          if (headerRowRe.test(l) || /^[=\-_|\s]{3,}$/.test(l)) continue;

          if (inMedSec) {
            rawCandidates.push(l);
          } else if (!nonMedProseRe.test(l)) {
            // Even after a column stop heading, recover real prescriptions if explicit Rx form or numbered drug+dose/freq appears
            const hasStrongNumRx = /^\d+[\.\)\-]\s+[A-Za-z]{3,}.*\b(?:\d+\s*(?:mg|mcg|gm|ml|units?|iu|u)|1-0-1|1-0-0|0-0-1|0-1-0|1-1-1|od|bd|tid|tds|hs|sos)\b/i.test(l);
            if (explicitRxFormRe.test(l) || (!inHardStopSec && hasStrongNumRx) || (hasStrongNumRx && typeof drugMatcher === 'function' && drugMatcher(l))) {
              rawCandidates.push(l);
              inMedSec = true;
              inHardStopSec = false;
            }
          }
        }
      } else {
        rawCandidates = lines.filter(l => !pageMarkerRe.test(l) && !headerRowRe.test(l) && !nonMedProseRe.test(l));
      }

      // Merge continuation lines (never merge breastfeeding, diet, wound care or follow-up advice onto a medication!)
      const merged = [];
      const newMedStartRe = /^(?:\d+[\.\)]\s*)?(?:Tab(?:let)?s?|Cap(?:sule)?s?|Syp|Syrup|Inj(?:ection)?|Oint(?:ment)?|Cream|Gel|Drop(?:s)?|Inhaler|Neb(?:uliser)?|Susp(?:ension)?)\b/i;
      const continuationCueRe = /\b(?:morning|afternoon|evening|night|bedtime|breakfast|lunch|dinner|before\s+food|after\s+food|empty\s+stomach|days?|weeks?|am|pm|1-0-1|1-1-1|1-0-0|0-0-1|0-1-0|od|bd|tid|tds|hs|sos|daily|twice|thrice|for\s+\d+)\b|\b\d{1,2}:\d{2}\b/i;
      const nonMedContinuationRe = /\b(?:exclusive\s+breastfeeding|breastfeeding|avoid\s+|plenty\s+of|wound\s*care|diet\s+advice|follow[\s-]*up|emergency|fever\s+above|onset\s+of|maintain\s+|wash\s+your|do\s+not\s+|kindly\s+contact|hpe\s+reports?|prior\s+appointment|heavy\s+weights)\b/i;

      rawCandidates.forEach(rawL => {
        const cleanRow = rawL.replace(/\s*\|\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
        if (!cleanRow) return;
        const looksLikeNewMed = newMedStartRe.test(cleanRow) || /^\d+[\.\)]\s+[A-Za-z]/.test(cleanRow);
        const selfMatch = (typeof drugMatcher === 'function') ? drugMatcher(cleanRow) : null;

        if (merged.length > 0 && !looksLikeNewMed && !selfMatch && !nonMedContinuationRe.test(cleanRow) && continuationCueRe.test(cleanRow)) {
          merged[merged.length - 1] = merged[merged.length - 1] + ' ' + cleanRow;
        } else {
          merged.push(cleanRow);
        }
      });

      return { lines: merged, isolatedFromSection: hasMedHeading };
    }

    // Parse clock times & normalize strictly to HH:MM AM/PM
    function normalizeClockTimeStr(raw) {
      if (!raw) return '';
      const m = String(raw).trim().match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?/i);
      if (!m) return '';
      let h = parseInt(m[1], 10);
      const min = m[2] ? m[2] : '00';
      let mer = m[3] ? m[3].toUpperCase() : '';
      if (!mer) {
        if (h === 0) { h = 12; mer = 'AM'; }
        else if (h === 12) mer = 'PM';
        else if (h > 12 && h <= 23) { h -= 12; mer = 'PM'; }
        else mer = h >= 7 && h <= 11 ? 'AM' : 'PM';
      }
      return String(h).padStart(2, '0') + ':' + min + ' ' + mer;
    }

    function extractExplicitTimesFromText(str) {
      const out = {};
      if (!str) return out;
      const matches = [];
      // Match both 12h with AM/PM ("8:30 AM") and slot-scoped bare times ("afternoon 8:30", "morning 08:30")
      const re = /\b(\d{1,2})(?::(\d{2}))?\s*(AM|PM)\b|\b(morning|afternoon|evening|night|bedtime|hs)\b[^,\n;]{0,16}?\b(\d{1,2}):(\d{2})\b|\b(\d{1,2}):(\d{2})\b[^,\n;]{0,16}?\b(morning|afternoon|evening|night|bedtime|hs)\b/gi;
      let m;
      while ((m = re.exec(str)) !== null) {
        let h24raw, minStr, mer, explicitSlot = '';
        if (m[1]) {
          h24raw = parseInt(m[1], 10);
          minStr = m[2] ? m[2].padStart(2, '0') : '00';
          mer = m[3].toUpperCase();
          const leftSeg = str.slice(Math.max(0, m.index - 22), m.index).split(/[,;]|\band\b|\bor\b|\|/i).pop() || '';
          const rightSeg = (str.slice(m.index + m[0].length, Math.min(str.length, m.index + m[0].length + 24)).split(/[,;]|\band\b|\bor\b|\|/i)[0]) || '';
          const ctxWindow = rightSeg + ' ' + leftSeg;
          if (/\bbedtime\b|\bnight\b|\bhs\b|\bnocte?\b/i.test(ctxWindow) && !/\bmorning\b|\bafternoon\b|\bevening\b/i.test(ctxWindow)) explicitSlot = 'bedtime';
          else if (/\bafternoon\b/i.test(ctxWindow) && !/\bmorning\b|\bevening\b|\bnight\b|\bbedtime\b/i.test(ctxWindow)) explicitSlot = 'afternoon';
          else if (/\bevening\b/i.test(ctxWindow) && !/\bmorning\b|\bafternoon\b|\bnight\b|\bbedtime\b/i.test(ctxWindow)) explicitSlot = 'evening';
          else if (/\bmorning\b/i.test(ctxWindow) && !/\bafternoon\b|\bevening\b|\bnight\b|\bbedtime\b/i.test(ctxWindow)) explicitSlot = 'morning';
        } else {
          const slotWord = (m[4] || m[9] || '').toLowerCase();
          h24raw = parseInt(m[5] || m[7], 10);
          minStr = (m[6] || m[8] || '00').padStart(2, '0');
          if (/night|bedtime|hs/.test(slotWord)) explicitSlot = 'bedtime';
          else explicitSlot = slotWord;
          // If the same line mentions "AM" alongside bare digits (e.g. "morning 8:30 AM afternoon 8:30"), preserve AM when unambiguous (<12)
          const hasLineAM = /\b\d{1,2}(?::\d{2})?\s*AM\b/i.test(str);
          if (h24raw === 0) mer = 'AM';
          else if (h24raw >= 12) mer = 'PM';
          else if (hasLineAM && (explicitSlot === 'morning' || explicitSlot === 'afternoon')) mer = 'AM';
          else mer = (explicitSlot === 'morning') ? 'AM' : 'PM';
        }
        let h24 = h24raw;
        if (mer === 'PM' && h24 < 12) h24 += 12;
        if (mer === 'AM' && h24 === 12) h24 = 0;
        const h12 = (h24 % 12) || 12;
        const formatted = `${String(h12).padStart(2, '0')}:${minStr} ${mer}`;
        matches.push({ h24, formatted, explicitSlot });
      }
      const sameSlotConflicts = [];
      matches.forEach(t => {
        let slotKey = t.explicitSlot || 'bedtime';
        if (!t.explicitSlot) {
          if (t.h24 >= 5 && t.h24 < 12) slotKey = 'morning';
          else if (t.h24 >= 12 && t.h24 < 17) slotKey = 'afternoon';
          else if (t.h24 >= 17 && t.h24 < 21) slotKey = 'evening';
        }
        if (!out[slotKey]) {
          out[slotKey] = t.formatted;
        } else if (out[slotKey] !== t.formatted) {
          sameSlotConflicts.push(`${slotKey}: ${out[slotKey]} vs ${t.formatted}`);
        }
      });
      if (sameSlotConflicts.length > 0) {
        Object.defineProperty(out, '_sameSlotConflicts', { value: sameSlotConflicts, enumerable: false });
      }
      return out;
    }

    function extractPerSlotInlineDoses(str) {
      const perSlot = {};
      if (!str) return perSlot;
      const slotPairRe = /\b(morning|breakfast|bbf|abf|afternoon|lunch|bbl|abl|evening|dinner|bbd|abd|night|bedtime|hs|nocte?)\b[^;\n,]{0,25}?\b(\d+(?:\.\d+)?\s*(?:mg|mcg|gm|g|ml|iu|units?|u|tsp|tbsp)|(?:½|¼|1½)\s*(?:tab|cap)?)|\b(\d+(?:\.\d+)?\s*(?:mg|mcg|gm|g|ml|iu|units?|u|tsp|tbsp)|(?:½|¼|1½)\s*(?:tab|cap)?)\b[^;\n,]{0,20}?\b(morning|breakfast|bbf|abf|afternoon|lunch|bbl|abl|evening|dinner|bbd|abd|night|bedtime|hs|nocte?)\b/gi;
      let m;
      while ((m = slotPairRe.exec(str)) !== null) {
        const rawSlot = (m[1] || m[4] || '').toLowerCase();
        const rawDose = (m[2] || m[3] || '').trim();
        if (!rawSlot || !rawDose) continue;
        let slotKey = 'morning';
        if (/afternoon|lunch|bbl|abl/.test(rawSlot)) slotKey = 'afternoon';
        else if (/evening|dinner|bbd|abd/.test(rawSlot)) slotKey = 'evening';
        else if (/night|bedtime|hs|noct/.test(rawSlot)) slotKey = 'bedtime';
        perSlot[slotKey] = rawDose.replace(/\s+/g, ' ');
      }
      return perSlot;
    }

    const candidateInfo = collectCandidateMedLines(cleanLines);
    const extractedMeds = [];
    const seenDrugKeys = new Set();

    const fallbackNoiseNameRe = /\b(?:hospital|clinic|patient|doctor|history|diagnosis|review|signature|date|admission|discharge|course|vitals|stable|tolerating|afebrile|pulse|blood|sugar|glucose|creatinine|hemoglobin|sodium|potassium|saline|water|milk|breakfast|lunch|dinner|food|meal|meals|oral|fluid|fluids|intake|output|urine|stool|pain|fever|warning|emergency|follow|avoid|sachet|packet|solution|acid|salt|tract|tablet|capsule|syrup|injection|days|weeks|bsl|fbs|ppbs|rbs|cbc|lft|kft|rft|ecg|cxr|usg|mri|tsh|bmi)\b/i;

    candidateInfo.lines.forEach(line => {
      let med = null;
      if (typeof drugMatcher === 'function') {
        med = drugMatcher(line);
      }

      // Regex fallback for any unlisted prescription form/notation
      if (!med) {
        const hasDosageFormPrefix = /^(?:\d+[\.\)\-]\s*)?(?:Tab(?:let)?s?|Cap(?:sule)?s?|Inj(?:ection)?|Syp|Syr|Syrup|Oint(?:ment)?|Ung|Drops|Gtt|Inhaler|Neb(?:ulizer)?|Susp(?:ension)?|Sol|Cr|Cream|Gel|Lot|Powd|Gran|Supp|Pess|Garg|Patch|Spray)\b/i.test(line);
        const rxMatch = line.match(/^(?:\d+[\.\)\-]\s*)?(?:(?:Tab(?:let)?s?|Cap(?:sule)?s?|Inj(?:ection)?|Syp|Syr|Syrup|Oint(?:ment)?|Ung|Drops|Gtt|Inhaler|Neb|Susp(?:ension)?|Sol|Cr|Gel|Lot|Powd|Gran|Supp|Pess|Garg|Patch|Spray)\.?\s+)?([A-Za-z][A-Za-z0-9\-+\/ ]{2,32}?)(?:\s+(\d+(?:\.\d+)?(?:\s*\+\s*\d+(?:\.\d+)?)?\s*(?:mg|mcg|gm|g|ml|l|iu|units?|u|meq|mmol|%)))?(?:\s+(1-0-1|1-0-0|0-0-1|0-1-0|1-1-1|1-1-0|0-1-1|1-1-1-1|½-0-½|OD|BD|BID|TID|TDS|QID|QDS|QD|QOD|SOS|PRN|HS|NOCTE?|STAT|OM|ON|MANE|Q\d+H)\b)?(?:\s|$|\()/i);
        const hasFreqOrTime = /\b(?:1-0-1|1-0-0|0-0-1|0-1-0|1-1-1|1-1-0|0-1-1|1-1-1-1|½-0-½|od|bd|bid|tid|tds|qid|qds|qd|qod|hs|sos|prn|nocte?|mane|om|on|stat|q\d+h|ac|pc|bbf|abf|bbl|abl|bbd|abd|daily|twice|thrice|morning|afternoon|evening|night|bedtime|am|pm)\b/i.test(line);

        if (rxMatch && (hasDosageFormPrefix || (rxMatch[2] && hasFreqOrTime))) {
          const rawMedName = rxMatch[1].replace(/\b(?:tab|tablet|cap|capsule|inj|injection|syp|syr|syrup|drops|gtt|oint|ung|ointment|oral)\b/gi, '').trim();
          const hasValidAlpha = /[A-Za-z]{3,}/.test(rawMedName);
          if (hasValidAlpha && rawMedName.length >= 3 && !fallbackNoiseNameRe.test(rawMedName)) {
            const freq = (rxMatch[3] || '').toUpperCase();
            let slots = ['morning'];
            let relation = 'After Food';
            if (freq === '1-1-1-1' || freq === 'QID' || freq === 'QDS' || freq === 'Q6H' || freq === 'Q4H' || freq === 'Q2H') slots = ['morning', 'afternoon', 'evening', 'bedtime'];
            else if (freq === '1-1-1' || freq === 'TID' || freq === 'TDS' || freq === 'Q8H') slots = ['morning', 'afternoon', 'evening'];
            else if (freq === '1-0-1' || freq === 'BD' || freq === 'BID' || freq === 'Q12H' || freq === '½-0-½') slots = ['morning', 'evening'];
            else if (freq === '1-1-0') slots = ['morning', 'afternoon'];
            else if (freq === '0-1-1') { slots = ['afternoon', 'bedtime']; relation = 'After Food / Bedtime'; }
            else if (freq === '0-0-1' || freq === 'HS' || freq === 'NOCT' || freq === 'NOCTE' || freq === 'ON') { slots = ['bedtime']; relation = 'At Bedtime'; }
            else if (freq === '0-1-0') slots = ['afternoon'];

            if (/\b(?:bbf|before\s+breakfast)\b/i.test(line)) relation = 'Before Breakfast';
            else if (/\b(?:abf|after\s+breakfast)\b/i.test(line)) relation = 'After Breakfast';
            else if (/\b(?:bbl|before\s+lunch)\b/i.test(line)) relation = 'Before Lunch';
            else if (/\b(?:abl|after\s+lunch)\b/i.test(line)) relation = 'After Lunch';
            else if (/\b(?:bbd|before\s+dinner)\b/i.test(line)) relation = 'Before Dinner';
            else if (/\b(?:abd|after\s+dinner)\b/i.test(line)) relation = 'After Dinner';
            else if (/empty\s+stomach|before\s+food|\bb\/f\b|\bac\b/i.test(line)) relation = 'Before Food (Empty Stomach)';
            else if (/\b(?:bedtime|hs|nocte?|at\s+night)\b/i.test(line)) relation = 'At Bedtime';

            const explicitTimes = extractExplicitTimesFromText(line);
            const durMatch = line.match(/(?:for\s+|x\s*)?(\d+\s*(?:days?|weeks?|months?))/i);

            med = {
              name: rawMedName + (rxMatch[2] ? ' ' + rxMatch[2].replace(/\s+/g, '') : ''),
              brand: rawMedName,
              generic: rawMedName,
              dose: rxMatch[2] ? rxMatch[2].replace(/\s+/g, '') : '1 Dose',
              slots: slots,
              times: explicitTimes,
              relation: relation,
              category: 'Prescribed Medicine',
              purpose: 'Prescribed medication per discharge summary',
              duration: durMatch ? durMatch[1] : 'As Prescribed',
              confidence: 88
            };
          }
        }
      }

      if (med && med.name) {
        const normKeyPart = v => (v || '').split('(')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
        const key = normKeyPart(med.generic) || normKeyPart(med.brand) || normKeyPart(med.name);
        const altBrandKey = normKeyPart(med.brand);
        const formMatch = line.match(/\b(tab|tablet|cap|capsule|syp|syr|syrup|inj|injection|oint|ung|drops|gtt|gel|spray|inhaler|neb|patch|supp|powd)\b/i);
        const lineForm = formMatch ? formMatch[1].toLowerCase().slice(0, 3) : '';
        const normDoseKey = (med.dose || '').toLowerCase().replace(/[^a-z0-9½¼]/g, '');

        const lineExplicitTimes = extractExplicitTimesFromText(line);
        const mergedTimes = Object.assign({}, med.times || {}, lineExplicitTimes);
        const timeKeys = Object.keys(mergedTimes);
        const isEyeEarLine = /\b(?:eye|eyes|ophth(?:almic)?|otic|ear|gtt|ung|os|ou|ad|as|au)\b/i.test(line);

        if (/\b(?:1-1-1-1|qid|qds|four\s*times|q[246]h|qh)\b/i.test(line)) {
          med.slots = ['morning', 'afternoon', 'evening', 'bedtime'];
        } else if (/\b(?:1-1-1|tid|tds|thrice(?:\s+daily|\s+a\s+day)?|three\s+times(?:\s+daily|\s+a\s+day)?|3\s*times|q8h)\b/i.test(line)) {
          med.slots = ['morning', 'afternoon', 'evening'];
        } else if (/\b(?:1-0-1|½-0-½|bd|bid|twice(?:\s+daily|\s+a\s+day)?|two\s+times(?:\s+daily|\s+a\s+day)?|q12h)\b/i.test(line)) {
          med.slots = ['morning', 'evening'];
        } else if (/\b1-1-0\b/i.test(line)) {
          med.slots = ['morning', 'afternoon'];
        } else if (/\b0-1-1\b/i.test(line)) {
          med.slots = ['afternoon', 'bedtime'];
        } else if (/\b(?:0-0-1|hs|nocte?|ON|bedtime|at\s+night)\b/i.test(line) && !/\bmorning\b/i.test(line)) {
          med.slots = ['bedtime'];
          if (!/\b(?:bbf|abf|bbl|abl|bbd|abd|ac|pc|before|after)\b/i.test(line)) med.relation = 'At Bedtime';
        } else if (/\b(?:0-1-0|bbl|abl|after\s+lunch|before\s+lunch|afternoon|noon)\b/i.test(line) && !/\b(?:morning|evening|night)\b/i.test(line)) {
          med.slots = ['afternoon'];
        } else if (/\b(?:bbd|abd|before\s+dinner|after\s+dinner|evening)\b/i.test(line) && !/\b(?:morning|afternoon|night|bedtime|nocte?|hs)\b/i.test(line)) {
          med.slots = ['evening'];
        } else if (/\b(?:1-0-0|mane|OM|q24h|qd|once\s+daily|in\s+(?:the\s+)?morning|bbf|abf)\b/i.test(line) ||
                   (!isEyeEarLine && /\bod\b/i.test(line))) {
          med.slots = ['morning'];
        } else if (timeKeys.length > 0) {
          med.slots = timeKeys;
        }

        timeKeys.forEach(tk => {
          if (tk === 'bedtime' && med.slots.includes('evening') && !/\b(?:bedtime|night|hs|nocte?|0-0-1|1-1-1-1|qid)\b/i.test(line)) {
            if (!mergedTimes.evening) mergedTimes.evening = mergedTimes.bedtime;
            delete mergedTimes.bedtime;
            return;
          }
          if (!med.slots.includes(tk)) med.slots.push(tk);
        });
        if (mergedTimes.bedtime && !med.slots.includes('bedtime') && !med.slots.includes('evening')) {
          med.slots.push('bedtime');
        }
        med.slots = Array.from(new Set(med.slots && med.slots.length > 0 ? med.slots : ['morning']));

        if (/\b\d+\s*min(?:s|utes)?\s+before\b|\b(?:empty\s+stomach|before\s+food|before\s+meals|b\/f|ac)\b/i.test(line)) {
          med.relation = 'Before Food (Empty Stomach)';
        } else if (/\b(?:bbf|before\s+breakfast)\b/i.test(line)) med.relation = 'Before Breakfast (Before Food)';
        else if (/\b(?:abf|after\s+breakfast)\b/i.test(line)) med.relation = 'After Breakfast';
        else if (/\b(?:bbl|before\s+lunch)\b/i.test(line)) med.relation = 'Before Lunch (Before Food)';
        else if (/\b(?:abl|after\s+lunch)\b/i.test(line)) med.relation = 'After Lunch';
        else if (/\b(?:bbd|before\s+dinner)\b/i.test(line)) med.relation = 'Before Dinner (Before Food)';
        else if (/\b(?:abd|after\s+dinner)\b/i.test(line)) med.relation = 'After Dinner';
        else if (/\b(?:after\s+food|after\s+meals|with\s+meals|a\/f|pc)\b/i.test(line)) {
          med.relation = 'After Food';
        }
        if (med.route && !med.relation.includes(med.route)) {
          med.relation = med.relation + ' • ' + med.route;
        }

        // Handle inline dual doses/timings on a single line (e.g. "10mg morning, 5mg night")
        const inlineSlotDoses = extractPerSlotInlineDoses(line);
        const slotDetails = {};
        const lineConflictNotes = [];
        if (lineExplicitTimes._sameSlotConflicts && lineExplicitTimes._sameSlotConflicts.length > 0) {
          lineConflictNotes.push('Multiple timings noted (' + lineExplicitTimes._sameSlotConflicts.join('; ') + ')');
        }
        if (med.safetyHint) lineConflictNotes.push(med.safetyHint);

        med.slots.forEach(s => {
          slotDetails[s] = {
            dose: inlineSlotDoses[s] || med.dose || '1 Dose',
            time: mergedTimes[s] || '',
            relation: med.relation || 'After Food',
            form: lineForm
          };
        });
        const uniqueInlineDoses = Array.from(new Set(Object.values(slotDetails).map(d => d.dose.toLowerCase())));
        if (uniqueInlineDoses.length > 1) {
          lineConflictNotes.push('Varied dose by slot (' + med.slots.map(s => `${s}: ${slotDetails[s].dose}`).join(', ') + ')');
        }

        // Check against prior detected medicines:
        // - Exact duplicate (same drug, same dose, same form, overlapping slot with identical time) -> merge cleanly
        // - Same drug with DIFFERENT timings across slots OR DIFFERENT dosages/types -> preserve per-slot values & flag any same-slot conflict clearly without failing!
        const existingMed = extractedMeds.find(em => {
          const ek = normKeyPart(em.generic) || normKeyPart(em.rawName) || normKeyPart(em.name);
          const ebk = normKeyPart(em.rawName);
          return (key && ek === key) || (altBrandKey && altBrandKey.length >= 4 && ebk === altBrandKey);
        });

        if (existingMed) {
          existingMed.slotDetails = existingMed.slotDetails || {};
          const existingDoseNorm = (existingMed.dose || '').toLowerCase().replace(/[^a-z0-9½¼]/g, '');
          const existingForm = existingMed.form || '';
          const formChanged = Boolean(lineForm && existingForm && lineForm !== existingForm);
          const overlappingSlots = med.slots.filter(s => existingMed.slots.includes(s));

          // Detect true same-slot conflict (same medicine + same slot + different dose or different time or different form)
          const hasSameSlotConflict = overlappingSlots.some(s => {
            const prevSd = existingMed.slotDetails[s] || {};
            const prevDoseN = (prevSd.dose || existingMed.dose || '').toLowerCase().replace(/[^a-z0-9½¼]/g, '');
            const prevTime = prevSd.time || (existingMed.times && existingMed.times[s]) || '';
            const newTime = mergedTimes[s] || '';
            return formChanged ||
              (normDoseKey && prevDoseN && normDoseKey !== prevDoseN) ||
              (newTime && prevTime && newTime !== prevTime);
          });

          if (hasSameSlotConflict || formChanged) {
            // Preserve second dosage/type or conflicting timing as its own entry + warn cleanly on BOTH cards
            const conflictReason = formChanged
              ? `Different medicine form (${existingMed.form || 'existing'} vs ${lineForm})`
              : (normDoseKey !== existingDoseNorm
                  ? `Different dosage in summary (${existingMed.dose} vs ${med.dose})`
                  : `Conflicting timing in ${overlappingSlots.join(', ')}`);
            existingMed.conflictWarning = existingMed.conflictWarning || conflictReason;
            extractedMeds.push({
              name: med.name + (formChanged && lineForm ? ` [${lineForm.toUpperCase()}]` : ''),
              rawName: med.brand || med.name,
              generic: med.generic || med.name,
              dose: med.dose || '1 Dose',
              form: lineForm,
              slots: med.slots,
              times: mergedTimes,
              slotDetails: slotDetails,
              relation: med.relation || 'After Food',
              category: med.category || 'Prescribed Formulation',
              purpose: med.purpose || 'Prescribed medication per discharge summary',
              duration: med.duration || 'As Prescribed',
              conflictWarning: conflictReason,
              confidence: med.confidence || 92
            });
          } else {
            // Different time-of-day slots (e.g. Morning 10mg Before Food + Night 5mg After Dinner) -> distribute per slot cleanly!
            med.slots.forEach(s => {
              if (!existingMed.slots.includes(s)) existingMed.slots.push(s);
              existingMed.slotDetails[s] = slotDetails[s];
            });
            existingMed.times = Object.assign({}, existingMed.times || {}, mergedTimes);
            if (normDoseKey && existingDoseNorm && normDoseKey !== existingDoseNorm) {
              const allDosesStr = existingMed.slots.map(s => `${s}: ${(existingMed.slotDetails[s] && existingMed.slotDetails[s].dose) || existingMed.dose}`).join(' • ');
              existingMed.dose = `${existingMed.dose} / ${med.dose}`;
              existingMed.conflictWarning = `Varied dosage by timing (${allDosesStr})`;
            } else if (med.relation && existingMed.relation && med.relation !== existingMed.relation) {
              existingMed.conflictWarning = existingMed.conflictWarning || `Varied food timing by slot (${existingMed.relation} vs ${med.relation})`;
            }
          }
        } else {
          const variantKey = `${key}|${normDoseKey}|${lineForm}`;
          if (!seenDrugKeys.has(variantKey)) {
            seenDrugKeys.add(variantKey);
            extractedMeds.push({
              name: med.name,
              rawName: med.brand || med.name,
              generic: med.generic || med.name,
              dose: med.dose || '1 Dose',
              form: lineForm,
              slots: med.slots,
              times: mergedTimes,
              slotDetails: slotDetails,
              relation: med.relation || 'After Food',
              category: med.category || 'Prescribed Formulation',
              purpose: med.purpose || 'Prescribed medication per discharge summary',
              duration: med.duration || 'As Prescribed',
              conflictWarning: lineConflictNotes.length > 0 ? lineConflictNotes.join(' • ') : '',
              confidence: med.confidence || 92
            });
          }
        }
      }
    });

    // Strictly reflect ONLY the medicines detected in the uploaded summary (never inject random/hardcoded medicines)
    let medicationsSummary = [];
    if (extractedMeds.length > 0) {
      medicationsSummary = extractedMeds.map(m => {
        const timeList = (m.slots || ['morning']).map(s => (m.times && m.times[s]) ? m.times[s] : s).join(', ');
        return `<strong>${m.name} (${m.dose}):</strong> ${timeList} (${m.relation})${m.duration && m.duration !== 'As Prescribed' ? ' • ' + m.duration : ''}`;
      });
    }

    // Final diagnosis sanity check & medication-based refinement (only if diagnosis was truly missing)
    if (!diagnosis || diagnosis.includes('|') || diagnosis.replace(/[^A-Za-z]/g, '').length < 3) {
      const medNames = extractedMeds.map(m => (m.name || '').toLowerCase()).join(' ');
      if (medNames.includes('metformin') || medNames.includes('glimepiride') || medNames.includes('insulin')) {
        diagnosis = 'Type 2 Diabetes Mellitus with Glycemic Management';
      } else if (medNames.includes('ticagrelor') || medNames.includes('clopidogrel') || medNames.includes('atorvastatin') || medNames.includes('ecosprin')) {
        diagnosis = 'Coronary Artery Disease with Post-Intervention Care';
      } else if (medNames.includes('shelcal') || medNames.includes('xarelto')) {
        diagnosis = 'Orthopedic Joint Recovery & Bone Integration';
      } else if (medNames.includes('cefu') || medNames.includes('augmentin') || medNames.includes('lactulose')) {
        diagnosis = 'Post-Operative Surgical Recovery & Antibiotic Coverage';
      } else {
        diagnosis = 'Post-Hospitalization Clinical Recovery & Observation';
      }
    }

    // 7. Dynamic Daypart Slot Distribution (preserving exact dosage and exact clock times)
    const medications = {
      morning: [],
      afternoon: [],
      evening: [],
      bedtime: []
    };

    const defaultSlotTimes = {
      morning: '08:30 AM',
      afternoon: '01:30 PM',
      evening: '08:00 PM',
      bedtime: '10:00 PM'
    };

    function addMinutesToClockTime(clockStr, deltaMins) {
      const m = String(clockStr || '').trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
      if (!m) return clockStr;
      let h = parseInt(m[1], 10);
      const min = parseInt(m[2], 10);
      const mer = m[3].toUpperCase();
      if (mer === 'PM' && h < 12) h += 12;
      if (mer === 'AM' && h === 12) h = 0;
      let total = (h * 60 + min + deltaMins) % (24 * 60);
      if (total < 0) total += 24 * 60;
      const nh24 = Math.floor(total / 60);
      const nmin = total % 60;
      const nmer = nh24 >= 12 ? 'PM' : 'AM';
      let nh12 = nh24 % 12;
      if (nh12 === 0) nh12 = 12;
      return String(nh12).padStart(2, '0') + ':' + String(nmin).padStart(2, '0') + ' ' + nmer;
    }

    const findRepeatTimeCollision = (medObj) => {
      const byTime = {};
      (medObj.slots || []).forEach(sk => {
        const t = (medObj.slotDetails && medObj.slotDetails[sk] && medObj.slotDetails[sk].time) || (medObj.times && medObj.times[sk]) || '';
        if (!t) return;
        const normT = normalizeClockTimeStr(t);
        if (!normT) return;
        byTime[normT] = byTime[normT] || [];
        if (!byTime[normT].includes(sk)) byTime[normT].push(sk);
      });
      const hit = Object.entries(byTime).find(([, list]) => list.length > 1);
      return hit ? { time: hit[0], slots: hit[1] } : null;
    };

    extractedMeds.forEach(em => {
      const dupHit = findRepeatTimeCollision(em);
      if (dupHit) {
        em.duplicateTimeCollision = dupHit;
        em.conflictWarning = `ERROR: Same repeat time (${dupHit.time}) entered in ${dupHit.slots.join(' & ')} — user permission required`;
      }
    });

    const seenSameMedTime = new Set();
    const usedScheduleTimes = new Map();

    extractedMeds.forEach((m, idx) => {
      const slots = Array.from(new Set((m.slots && m.slots.length > 0) ? m.slots : ['morning']));
      const times = m.times || {};
      const slotDetails = m.slotDetails || {};

      const buildSlotItem = (slotKey, defaultTime, idPrefix) => {
        const sd = slotDetails[slotKey] || {};
        const sRel = sd.relation || m.relation || 'After Food';
        const sRelClass = sRel.toLowerCase().includes('before')
          ? 'pill-before-food'
          : (sRel.toLowerCase().includes('bedtime') ? 'pill-bedtime' : 'pill-after-food');
        const sDose = sd.dose || m.dose || '1 Dose';
        const sTime = normalizeClockTimeStr(sd.time || times[slotKey]) || defaultTime;
        return {
          id: idPrefix + idx,
          name: m.name,
          brand: m.rawName || m.name,
          generic: m.generic || m.name,
          dose: sDose,
          dosage: sDose,
          form: m.form || '',
          time: sTime,
          timing: sTime + ' (' + sRel + ')',
          relation: sRel,
          foodRelation: sRel,
          relationClass: sRelClass,
          badge: m.category || 'Prescribed',
          badgeClass: 'badge-teal',
          purpose: m.purpose || 'Prescribed medication per discharge summary',
          duration: m.duration || 'As Prescribed',
          conflictWarning: m.conflictWarning || '',
          warnings: m.conflictWarning
            ? ('⚠️ ' + m.conflictWarning + '. Verify with doctor/pharmacist before taking.')
            : 'Take exact prescribed dosage at the scheduled time with water. Do not alter dose without physician guidance.',
          missedDose: 'Take as soon as remembered unless close to the next scheduled interval.'
        };
      };

      const slotDedupeKey = (m.generic || m.name || '').toLowerCase().replace(/[^a-z0-9]/g, '') + '|' + (m.form || '');
      const hasInSlotExact = (arr, candItem) => arr.some(x => {
        const xk = (x.generic || x.name || '').toLowerCase().replace(/[^a-z0-9]/g, '') + '|' + (x.form || '');
        return xk === slotDedupeKey && x.dose === candItem.dose && x.time === candItem.time;
      });

      const pushSlotCard = (slotKey, defaultTime, idPrefix, targetArr) => {
        const cand = buildSlotItem(slotKey, defaultTime, idPrefix);
        if (hasInSlotExact(targetArr, cand)) return;
        const sameMedTimeKey = slotDedupeKey + '|' + cand.dose + '|' + cand.time;
        if (seenSameMedTime.has(sameMedTimeKey) && !m.allowDuplicateTime) return;
        seenSameMedTime.add(sameMedTimeKey);
        while (usedScheduleTimes.has(cand.time) && usedScheduleTimes.get(cand.time) !== slotDedupeKey) {
          cand.time = addMinutesToClockTime(cand.time, 5);
        }
        cand.timing = cand.time + ' (' + cand.relation + ')';
        usedScheduleTimes.set(cand.time, slotDedupeKey);
        m.times = m.times || {};
        m.times[slotKey] = cand.time;
        if (m.slotDetails && m.slotDetails[slotKey]) {
          m.slotDetails[slotKey].time = cand.time;
        }
        targetArr.push(cand);
      };

      if (slots.includes('morning')) {
        const relM = (slotDetails.morning && slotDetails.morning.relation) || m.relation || '';
        pushSlotCard('morning', /before/i.test(relM) ? '07:30 AM' : defaultSlotTimes.morning, 'med_m_', medications.morning);
      }
      if (slots.includes('afternoon')) {
        pushSlotCard('afternoon', defaultSlotTimes.afternoon, 'med_a_', medications.afternoon);
      }
      if (slots.includes('evening')) {
        pushSlotCard('evening', defaultSlotTimes.evening, 'med_e_', medications.evening);
      }
      if (slots.includes('bedtime')) {
        pushSlotCard('bedtime', defaultSlotTimes.bedtime, 'med_b_', medications.bedtime);
      }
    });

    const extractedCourseLines = extractSectionLines(/^(?:HOSPITAL\s*COURSE|CLINICAL\s*COURSE|TREATMENT\s*GIVEN|PROCEDURE)/i, 3);
    const extractedDietLines = extractSectionLines(/^(?:DIETARY|DIET\s*(?:ADVICE|INSTRUCTIONS?|PLAN)?|NUTRITION)/i, 3);
    const extractedWoundLines = extractSectionLines(/^(?:WOUND\s*CARE|DRESSING|ACTIVITY|DISCHARGE\s*ADVICE)/i, 3);
    const extractedFollowUpLines = extractSectionLines(/^(?:FOLLOW[\s-]*UP|REVIEW\s*APPOINTMENTS?|NEXT\s*VISIT)/i, 3);

    const guidance = buildClinicalGuidanceForDiagnosis({
      diagnosis,
      hospital,
      doctor,
      patient,
      textSample: text,
      rawSummaryLines: cleanLines,
      extractedCourseLines,
      extractedDietLines,
      extractedWoundLines,
      extractedFollowUpLines,
      extractedMeds
    });

    return {
      key: 'custom_upload_' + Date.now(),
      title: 'Scanned Discharge Summary (' + (file ? file.name : 'Report') + ')',
      badge: 'Optical OCR Scanned',
      color: '#0d7377',
      fileName: file ? file.name : 'Discharge_Report.jpg',
      fileSize: file ? ((file.size / (1024 * 1024)).toFixed(1) + ' MB') : '1.8 MB',
      imagePreviewUrl: previewUrl || null,
      patient: patient,
      age: age,
      gender: gender,
      doctor: doctor,
      patientId: 'CN-' + Math.floor(10000 + Math.random() * 90000),
      hospital: hospital,
      department: 'Specialist Post-Discharge Clinical Care',
      admissionDate: parsedAdmissionDate,
      dischargeDate: parsedDischargeDate,
      stayDays: stayDays,
      diagnosis: diagnosis,
      inpatientTreatment: guidance.inpatientTreatment,
      medicationsSummary: medicationsSummary,
      extractedMeds: extractedMeds,
      _extractedMedsInitialized: true,
      dietSummary: guidance.dietSummary,
      woundSummary: guidance.woundSummary,
      rawOcrText: text || `[MediSync Document Scanner Notice]\nFile: ${file ? file.name : 'Uploaded Document'}\nNotice: No embedded or machine-readable OCR text could be detected in this file. Use the Quick Verification Editor above to adjust patient details or add medicines manually.`,
      carePlan: guidance.carePlan,
      medications: medications,
      dietPlan: guidance.dietPlan,
      appointments: guidance.appointments,
      warningSigns: guidance.warningSigns
    };
  }

  // Condition-tailored clinical guidance builder (used for both initial scan parsing and live verification edits)
  function buildClinicalGuidanceForDiagnosis(opts) {
    const diagnosis = opts.diagnosis || 'Post-Hospitalization Clinical Recovery';
    const hospital = opts.hospital || 'MediSync Specialty Hospital';
    const doctor = opts.doctor || '';
    const patient = opts.patient || 'Verified Patient';
    const diagLow = diagnosis.toLowerCase();

    const isCardiac = /cardiac|heart|angio|stent|coronary|hypertens|myocardial|ptca|cad\b/i.test(diagLow);
    const isSurg = /append|cholecyst|gallbladder|lap|surgery|surgical|hernia|abdomen|bowel|gastro/i.test(diagLow);
    const isOrtho = /knee|ortho|joint|bone|arthroplasty|fracture|hip|spine|osteoarthritis|tkr|thr/i.test(diagLow);
    const isDiabetic = /diabet|sugar|ulcer|foot|glycem/i.test(diagLow);

    const extractedMeds = opts.extractedMeds || [];

    // 1. Wound Care Protocol (Combine extracted hospital lines + condition guidance)
    let woundSummary = [];
    if (opts.extractedWoundLines && opts.extractedWoundLines.length > 0) {
      woundSummary = opts.extractedWoundLines.map(l => `<strong>From Report:</strong> ${l}`);
    } else if (isSurg) {
      woundSummary = [
        '<strong>Laparoscopic Port Care:</strong> Keep 3 to 4 port dressings completely sterile and dry. Do not peel waterproof adhesive strips.',
        '<strong>Hygiene & Sponge Baths:</strong> Take gentle sponge baths; do not submerge incisions in bathtubs or buckets for 10 days.',
        '<strong>Incision Inspection:</strong> Inspect port sites daily for spreading perimeter redness, localized heat, or purulent drainage.'
      ];
    } else if (isOrtho) {
      woundSummary = [
        '<strong>Surgical Incision Staples:</strong> Keep the operative staple line strictly dry and clean. Protect with plastic wrap during sponge baths.',
        '<strong>Swelling Management:</strong> Apply ice packs for 15-20 minutes thrice daily above operative knee/joint to minimize dependent edema.',
        '<strong>Mobility & Dressing:</strong> Inspect dressing daily for strike-through leakage. Keep operative limb elevated on pillows while resting.'
      ];
    } else if (isCardiac) {
      woundSummary = [
        '<strong>Sheath Access Puncture Site:</strong> Keep groin (femoral) or wrist (radial) puncture site dry, clean, and bandaged for 48 hours.',
        '<strong>Puncture Site Vigilance:</strong> Check access site twice daily for hematoma, hard lump, active bleeding, or sudden discoloration.',
        '<strong>Limb Straining Restriction:</strong> Avoid pushing or lifting heavy objects with the access arm or bending sharply at the hip for 5 days.'
      ];
    } else if (isDiabetic) {
      woundSummary = [
        '<strong>Ulcer Dressing Protocol:</strong> Clean foot ulcer with sterile normal saline only. Apply prescribed antimicrobial dressing daily.',
        '<strong>Strict Off-Loading:</strong> Never walk barefoot. Use diabetic off-loading footwear or padded heel protector at all times.',
        '<strong>Daily Foot Inspection:</strong> Check entire foot, web spaces between toes, and opposite foot daily using a handheld mirror.'
      ];
    } else {
      woundSummary = [
        '<strong>Hygiene & Dressing Care:</strong> Inspect recovery site daily in good light. Keep area strictly clean, sterile, and dry.',
        '<strong>Hand Hygiene:</strong> Wash hands thoroughly with antiseptic soap for 20 seconds before touching dressings or applying ointments.',
        '<strong>Physical Activity Restriction:</strong> Avoid strenuous physical lifting (>5 kg), vigorous exercise, or prolonged dependent standing for 14 days.'
      ];
    }

    // 2. Diet Summary
    let dietSummary = [];
    if (opts.extractedDietLines && opts.extractedDietLines.length > 0) {
      dietSummary = opts.extractedDietLines.map(l => `<strong>From Report:</strong> ${l}`);
    } else if (isCardiac) {
      dietSummary = [
        '<strong>Strict Low-Sodium DASH Diet:</strong> Restrict table salt to <2g per day (<1/2 teaspoon). Prohibit pickles, papads, and canned foods.',
        '<strong>Heart-Healthy Fats & Soluble Fiber:</strong> Consume oats, walnuts, garlic, and steamed fish/egg whites; completely eliminate butter and fried snacks.',
        '<strong>Hydration Balance:</strong> Drink 1.8 to 2.2 liters of water evenly throughout the day; avoid excessive fluid overloading.'
      ];
    } else if (isSurg) {
      dietSummary = [
        '<strong>Soft Easily Digestible Foods:</strong> Warm clear soups, steamed idli, vegetable khichdi, and soft moong dal during the first 5 to 7 days.',
        '<strong>Gut Microbiome Recovery:</strong> Fresh curd and buttermilk daily to restore beneficial intestinal flora altered by surgical antibiotics.',
        '<strong>Gas & Bloating Prevention:</strong> Strictly avoid carbonated sodas, raw cabbage, cauliflower, rajma, and deep-fried spicy snacks.'
      ];
    } else if (isOrtho) {
      dietSummary = [
        '<strong>Bone Integration & Calcium:</strong> Drink low-fat milk/curd, eat ragi (finger millet), and take prescribed calcium for titanium implant union.',
        '<strong>Collagen & Muscle Repair:</strong> Consume boiled egg whites, lean fish, and moong dal to accelerate quadriceps muscle reconditioning.',
        '<strong>Low-Sodium Swelling Control:</strong> Keep table salt strictly low to prevent fluid accumulation and swelling in the operative limb.'
      ];
    } else if (isDiabetic) {
      dietSummary = [
        '<strong>Strict Glycemic Control:</strong> Zero refined sugars, sweets, or sweetened beverages. Keep post-meal blood sugar strictly under 180 mg/dL.',
        '<strong>High-Fiber Complex Carbohydrates:</strong> Whole wheat phulka, broken wheat daliya, and green leafy vegetables (spinach, methi, gourds).',
        '<strong>Protein for Ulcer Healing:</strong> Daily intake of dal, boiled egg whites, or low-fat paneer to provide building blocks for tissue granulation.'
      ];
    } else {
      dietSummary = [
        '<strong>Balanced Convalescent Nutrition:</strong> Eat small, frequent, nutrient-dense meals rich in protein and fiber to accelerate recovery.',
        '<strong>Adequate Daytime Hydration:</strong> Drink 2 to 2.5 liters of clean filtered water throughout daytime; avoid sugary sodas and packaged syrups.',
        '<strong>Avoid Pro-Inflammatory Foods:</strong> Avoid excessive table salt, deep-fried greasy snacks, and heavily processed refined maida.'
      ];
    }

    // 3. Follow-up Appointments (Prefer real dates from uploaded report if present)
    const treatingDoctor = doctor || (hospital + ' Senior Specialist');
    let appointments = [];
    if (opts.extractedFollowUpLines && opts.extractedFollowUpLines.length > 0) {
      appointments = opts.extractedFollowUpLines.map((line, idx) => {
        const dMatch = line.match(/\b([A-Za-z]{3,9}\s+\d{1,2},?\s+\d{4}|\d{1,2}[./-]\d{1,2}[./-]\d{2,4})\b/);
        const tMatch = line.match(/\b(\d{1,2}:\d{2}\s*(?:AM|PM)?)\b/i);
        let parsedIso = null;
        if (dMatch) {
          const withTime = dMatch[1] + (tMatch ? ' ' + tMatch[1] : '');
          let ts = parseFlexibleDateMs(withTime);
          if (isNaN(ts)) ts = Date.parse(withTime);
          if (!isNaN(ts)) parsedIso = new Date(ts).toISOString();
        }
        const labelParts = line.split(':');
        return {
          id: 'app_' + idx,
          title: (labelParts.length > 1 ? labelParts[0].trim() : 'Scheduled Clinical Follow-up'),
          doctor: treatingDoctor,
          dateStr: dMatch ? (dMatch[1] + (tMatch ? ' at ' + tMatch[1] : '')) : line,
          targetDate: parsedIso || new Date(Date.now() + (idx + 1) * 7 * 24 * 60 * 60 * 1000).toISOString(),
          location: hospital + ' — Outpatient Consultation Suite',
          objective: line,
          instructions: 'Bring your printed Care Sheet, original discharge summary, and current medication strips.'
        };
      });
    } else {
      const nextWeekTs = Date.now() + 7 * 24 * 60 * 60 * 1000;
      const twoWeeksTs = Date.now() + 14 * 24 * 60 * 60 * 1000;
      const nextWeek = new Date(nextWeekTs).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      const twoWeeks = new Date(twoWeeksTs).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      appointments = [
        {
          id: 'app_0',
          title: 'Primary Consultant Post-Discharge Review',
          doctor: treatingDoctor,
          dateStr: nextWeek + ' at 10:00 AM',
          targetDate: new Date(nextWeekTs).toISOString(),
          location: hospital + ' — Outpatient Consultation Suite',
          objective: 'Evaluate recovery progress, wound healing status, and review response to prescribed medicines.',
          instructions: 'Bring your printed Care Sheet, original discharge file, and medication strips.'
        },
        {
          id: 'app_1',
          title: 'Recovery & Healing Milestone Evaluation',
          doctor: hospital + ' Specialist Follow-up Clinic',
          dateStr: twoWeeks + ' at 11:30 AM',
          targetDate: new Date(twoWeeksTs).toISOString(),
          location: hospital + ' — Clinical Follow-up Ward',
          objective: 'Comprehensive recovery assessment, physical rehabilitation clearance, and return-to-work review.',
          instructions: 'Complete routine blood investigations (CBC / Metabolic Panel) 24 hours prior to visit.'
        }
      ];
    }

    // 4. Warning Signs
    const warningSigns = [
      {
        icon: '🌡️',
        title: 'High Spike in Temperature (> 100.5°F)',
        desc: 'Persistent fever, shaking chills, or profuse sweating indicating possible surgical site or systemic infection.',
        badge: 'Urgent — Call Clinic'
      },
      {
        icon: '🩹',
        title: 'Incision Redness, Swelling or Foul Drainage',
        desc: 'Increasing localized heat, spreading perimeter erythema, separation of wound edges, or yellow/green purulent discharge.',
        badge: 'High Priority'
      },
      {
        icon: '⚡',
        title: 'Severe Uncontrolled Pain Unrelieved by Medicine',
        desc: 'Sudden sharp exacerbation of pain at surgical site or new severe abdominal / chest discomfort.',
        badge: 'Immediate Attention'
      },
      {
        icon: '🫁',
        title: isCardiac ? 'Chest Heaviness, Squeezing Pain or Shortness of Breath' : 'Sudden Shortness of Breath or Chest Tightness',
        desc: isCardiac ? 'Tight band feeling around chest radiating to left arm, neck or jaw, accompanied by profuse sweating.' : 'Difficulty breathing, pain on deep inspiration, rapid heart rate, or coughing blood.',
        badge: 'Red Alert — Dial 108 / Emergency'
      },
      {
        icon: isOrtho ? '🦵' : '🤢',
        title: isOrtho ? 'Sudden Calf Pain, Redness or Hardness (DVT Alert)' : 'Persistent Vomiting or Inability to Retain Fluids',
        desc: isOrtho ? 'Severe throbbing pain in the calf muscle, swelling behind knee, or pain on flexing toes upwards.' : 'Inability to tolerate oral fluids or keep prescribed oral medications down for more than 12 hours.',
        badge: isOrtho ? 'Emergency DVT Alert' : 'Needs Hydration'
      },
      {
        icon: '💫',
        title: 'Extreme Dizziness, Fainting or Confusion',
        desc: 'Sudden lightheadedness when standing up, cold clammy skin, or altered mental clarity indicating hypotension.',
        badge: 'Emergency'
      }
    ];

    // 5. Care Plan
    const carePlan = {
      diagnosisTitle: `Understanding your condition: ${diagnosis}`,
      diagnosisSimple: `Your discharge summary from ${hospital} records that you were treated for ${diagnosis}. This personalized care plan guides your recovery at home so your body can rebuild strength, prevent complications, and safely return to normal life.`,
      diagnosisWhy: 'Hospital care stabilizes the acute medical condition; strict adherence to this post-discharge regimen at home ensures permanent recovery and prevents hospital readmission.',
      diagnosisOrig: (opts.textSample || '').slice(0, 160) || diagnosis,
      hospitalSteps: (opts.extractedCourseLines && opts.extractedCourseLines.length > 0)
        ? opts.extractedCourseLines.map((line, i) => ({ num: String(i + 1), title: 'Hospital Treatment Record ' + (i + 1), desc: line }))
        : [
            { num: '1', title: 'Clinical Admission & Diagnostic Workup', desc: 'Thorough evaluation, laboratory investigations, and immediate inpatient medical stabilization.' },
            { num: '2', title: 'Specialist Inpatient Treatment & Monitoring', desc: 'Administered targeted therapies, monitored vital signs round-the-clock, and confirmed clinical stability.' },
            { num: '3', title: 'Safe Discharge Clearance', desc: 'Vitals normalized, oral feeding and mobility established, and personalized outpatient recovery regimen formulated.' }
          ],
      hospitalOrig: (opts.rawSummaryLines || []).slice(0, 4).join(' ') || 'Patient successfully stabilized and cleared for planned home recovery.',
      homeCareSteps: [
        { icon: '💊', title: 'Consistent Medication Timing', desc: 'Take prescribed medicines exactly as scheduled. Never skip doses or stop prematurely without doctor guidance.' },
        { icon: '💧', title: 'Sufficient Daytime Hydration', desc: 'Drink clean, warm or filtered water steadily to help kidneys eliminate metabolic residues.' },
        { icon: '🛌', title: 'Restorative Sleep & Rest', desc: 'Prioritize 8 hours of quiet sleep. Cellular repair and immune defense peak during deep rest.' }
      ],
      homeCareOrig: 'Continue prescribed medications and attend scheduled outpatient follow-up visits.',
      restSteps: [
        { icon: '🚶‍♂️', title: 'Gradual Gentle Walking', desc: 'Take short 5-minute indoor walks every 2 hours to stimulate venous circulation and prevent blood clots.' },
        { icon: '🚫', title: 'No Strenuous Lifting or Bending', desc: 'Avoid lifting objects heavier than 5 kg, sudden jerking movements, or prolonged bending for 2 weeks.' },
        { icon: '🚗', title: 'Driving & Operating Machinery Restriction', desc: 'Do not drive motorized vehicles or operate heavy equipment until fully cleared by your doctor.' }
      ],
      restOrig: 'Strict bed rest / light indoor activities as tolerated. Avoid heavy exertion.',
      woundSteps: [
        { num: '1', desc: 'Wash hands thoroughly with antiseptic soap for at least 20 seconds before touching any dressing.' },
        { num: '2', desc: 'Gently inspect the dressing daily for any fresh bleeding, moisture leakage, or loosening of tape.' },
        { num: '3', desc: 'Keep the wound site clean and completely dry. Protect with waterproof barrier during sponge baths.' },
        { num: '4', desc: 'Never apply unprescribed homemade pastes, powders, or hot water bags directly onto healing tissues.' }
      ],
      woundOrig: 'Keep dressing sterile, dry, and clean. Return if signs of local infection appear.',
      timelineSteps: [
        { title: 'Days 1 – 3: Acute Recovery & Rest', desc: 'Maximum bed rest, strict adherence to medication schedule, light easily digestible meals.' },
        { title: 'Days 4 – 7: Incision Healing & Mobility', desc: 'Reduced post-procedure tenderness, increased gentle indoor steps, first clinic review visit.' },
        { title: 'Week 2 & Beyond: Gradual Normalcy', desc: 'Second specialist milestone checkup, suture / staple removal if applicable, progressive return to light routines.' }
      ],
      timelineOrig: 'Follow-up review in 7 to 10 days with updated clinical laboratory reports.'
    };

    // 6. Diet Plan
    let dietPlan = {};
    if (isCardiac) {
      dietPlan = {
        recommended: [
          { name: 'Soluble Beta-Glucan Fiber', items: 'Oatmeal, barley, brown rice — traps and eliminates bad LDL cholesterol.' },
          { name: 'Arterial Vasodilators & Antioxidants', items: 'Fresh garlic, spinach, walnuts, pomegranate — promotes coronary artery elasticity.' },
          { name: 'Clean Cardioprotective Protein', items: 'Boiled egg whites, steamed fish, moong dal — low in saturated fat.' },
          { name: 'Potassium & Magnesium Vegetables', items: 'Steamed lauki, ridge gourd, carrots, beans — assists blood pressure regulation.' }
        ],
        avoid: [
          { name: 'Table Salt & Hidden Sodium', items: 'Strictly < 1/2 teaspoon (<2g) per day. No pickles, papads, chips, or salted butter.' },
          { name: 'Saturated Animal Fats', items: 'Red meat, full-cream dairy, ghee, butter — accelerates plaque deposition.' },
          { name: 'Trans-Fat Fried Foods', items: 'Samosas, pakoras, bakery cookies, pastries — causes arterial endothelial inflammation.' },
          { name: 'Alcohol & Smoking', items: 'Strictly prohibited — triggers severe arrhythmias and blood pressure instability.' }
        ],
        limit: [
          { name: 'Caffeine (Tea / Coffee)', items: 'Limit to 1 small cup per day; excess caffeine can elevate resting pulse rate.' },
          { name: 'Cooking Oil', items: 'Limit olive/mustard oil to max 2 teaspoons (10ml) daily.' },
          { name: 'Refined Carbs', items: 'Limit white rice and maida; substitute with whole wheat phulkas.' }
        ],
        hydration: '<strong>Cardiac Hydration Rule:</strong> Maintain 1.8 to 2.2 Liters daily. Sip water steadily throughout daylight hours.'
      };
    } else if (isSurg) {
      dietPlan = {
        recommended: [
          { name: 'Warm Clear Soups & Broth', items: 'Light vegetable clear broth, strained moong soup — gentle on intestinal motility.' },
          { name: 'Steamed Fermented Carbohydrates', items: 'Steamed idli, soft vegetable khichdi — non-irritating to recovering digestive tract.' },
          { name: 'Natural Gut Probiotics', items: 'Fresh curd, light buttermilk — restores beneficial flora altered by surgical antibiotics.' },
          { name: 'Natural Stool Softeners', items: 'Ripe papaya, stewed apples — prevents post-operative straining without laxatives.' }
        ],
        avoid: [
          { name: 'Carbonated & Fizzy Drinks', items: 'Colas, sparkling sodas — causes sharp stomach distension and port suture pain.' },
          { name: 'Gas-Producing Crucifers', items: 'Raw cabbage, cauliflower, broccoli, radish — causes severe abdominal bloating.' },
          { name: 'Heavy Legumes & Pulses', items: 'Rajma, chole, whole chana — dense oligosaccharides that cause painful cramps.' },
          { name: 'Deep-Fried & Spicy Foods', items: 'Greasy curries, red chili, deep-fried snacks — slows gastric emptying and causes nausea.' }
        ],
        limit: [
          { name: 'Whole Wheat Roti', items: 'Introduce from Day 4; chew slowly and ensure rotis are soft without oil.' },
          { name: 'Tea / Coffee', items: 'Max 1 small cup daily; excess caffeine triggers hyper-motility.' },
          { name: 'Low-Fat Fresh Paneer', items: 'Acceptable in small portions from Day 5 onwards.' }
        ],
        hydration: '<strong>Surgical Hydration Rule:</strong> Aim for 2 to 2.5 Liters of water daily to flush surgical metabolites and support wound healing.'
      };
    } else if (isOrtho) {
      dietPlan = {
        recommended: [
          { name: 'Bioavailable Calcium Sources', items: 'Low-fat cow milk, fresh curd, ragi (finger millet) — essential for implant-bone union.' },
          { name: 'Natural Anti-Inflammatory Boosters', items: 'Warm turmeric milk (haldi doodh), ginger tea — reduces joint swelling and pain.' },
          { name: 'Tissue Regeneration Protein', items: 'Boiled egg whites, steamed fish, moong dal — rebuilds quadriceps muscle strength.' },
          { name: 'High-Fiber Fruits', items: 'Papaya, stewed prunes, apples — prevents constipation from immobility and analgesics.' }
        ],
        avoid: [
          { name: 'Excess Table Salt', items: 'Spikes lower limb edema and worsens calf/ankle swelling. Avoid salty snacks and chips.' },
          { name: 'Deep-Fried & Pro-Inflammatory Foods', items: 'Trans-fats that delay prosthetic joint tissue recovery.' },
          { name: 'Alcohol & Tobacco', items: 'Impairs osteoblast bone ingrowth and dangerously interacts with anticoagulants.' },
          { name: 'Sugary Carbonated Drinks', items: 'Phosphoric acid in sodas leaches bone calcium.' }
        ],
        limit: [
          { name: 'Caffeine / Coffee', items: 'Limit to 1 small cup daily as excess caffeine increases urinary calcium loss.' },
          { name: 'Red Meat', items: 'High purines and saturated fats; prefer plant proteins.' },
          { name: 'White Rice', items: 'Control portion size to avoid weight gain stressing recovering joint.' }
        ],
        hydration: '<strong>Orthopedic Hydration Rule:</strong> Drink 2 to 2.5 Liters of water daily to maintain circulatory flow in recovering limb.'
      };
    } else if (isDiabetic) {
      dietPlan = {
        recommended: [
          { name: 'Low Glycemic Vegetables', items: 'Spinach, methi, bottle gourd, ridge gourd, bitter gourd (karela) — maintains steady glucose.' },
          { name: 'Clean Protein for Ulcer Healing', items: 'Boiled egg whites, yellow moong dal, low-fat paneer, tofu — repairs collagen skin.' },
          { name: 'Slow-Release Complex Carbs', items: 'Whole wheat phulka, daliya, rolled oats — avoids post-meal sugar spikes.' },
          { name: 'Antioxidant Spices', items: 'Cinnamon, methi seed water, turmeric — improves cellular insulin sensitivity.' }
        ],
        avoid: [
          { name: 'Sugar & Sweets', items: 'Completely forbidden: sweets, desserts, pastries, jaggery, honey, sugary fruit juices.' },
          { name: 'Refined Flours (Maida)', items: 'White bread, biscuits, bakery products, instant noodles — causes immediate glycemic spikes.' },
          { name: 'Deep-Fried Greasy Snacks', items: 'Samosas, puris, fried chips — triggers inflammation and impairs microcirculation.' },
          { name: 'Packaged Soft Drinks', items: 'Instant sugar surges that paralyze white blood cell infection control.' }
        ],
        limit: [
          { name: 'Table Salt', items: 'Keep under 1 teaspoon (<5g/day) to prevent lower leg edema.' },
          { name: 'Fruits', items: 'Limit to 1 portion of low-GI fruit (apple, guava, papaya) earlier in the day.' },
          { name: 'White Rice', items: 'Limit white rice; prefer brown or red rice in small measured portions.' }
        ],
        hydration: '<strong>Diabetic Hydration Rule:</strong> 2.5 Liters of water daily. Hydration helps kidneys flush excess circulating glucose.'
      };
    } else {
      dietPlan = {
        recommended: [
          { name: 'Lean Proteins (Dal, Paneer, Steamed Fish/Egg)', items: 'Moong dal, masoor dal, low-fat paneer, boiled egg whites — provides amino acids for tissue healing.' },
          { name: 'Fresh Fiber-Rich Vegetables', items: 'Bottle gourd (lauki), ridge gourd, spinach, carrots, green beans — easy to digest, prevents constipation.' },
          { name: 'Complex Carbohydrates', items: 'Whole wheat phulkas, broken wheat daliya, brown rice — sustained glucose release without energy crashes.' },
          { name: 'Natural Immune Boosters', items: 'Turmeric with warm water, fresh ginger tea, amla / lemon for vitamin C collagen support.' }
        ],
        avoid: [
          { name: 'Refined White Sugars & Sweets', items: 'Traditional sweets, pastries, candy, sugary sodas — suppresses immune response and delays wound healing.' },
          { name: 'Deep-Fried & Greasy Snacks', items: 'Samosas, pakoras, oily gravies — causes bloating, acid reflux, and systemic inflammatory spikes.' },
          { name: 'Ultra-Processed Packaged Foods', items: 'Instant noodles, chips, preserved canned meats — high in chemical preservatives and saturated fats.' },
          { name: 'Alcohol & Tobacco', items: 'Strictly forbidden — constricts microvascular blood supply and dangerous interaction with recovery medicines.' }
        ],
        limit: [
          { name: 'Table Salt (Sodium)', items: 'Keep under 1 teaspoon (<5g) per day to prevent fluid retention and blood pressure surges.' },
          { name: 'Caffeine (Tea / Coffee)', items: 'Limit to 1 small cup per day; excessive caffeine leaches hydration and causes sleep disruption.' },
          { name: 'Spicy Masalas', items: 'Keep spices mild to prevent gastric irritation while on oral post-discharge antibiotics.' }
        ],
        hydration: '<strong>Hydration Rule:</strong> Aim for 2 to 2.5 Liters of water daily. Keep a dedicated water bottle and sip steadily between meals.'
      };
    }

    const inpatientTreatment = [
      `<strong>Hospital Record Verified:</strong> Treated at ${hospital} for patient ${patient}${opts.age ? ' (' + opts.age + ' yrs)' : ''}.`,
      `<strong>Primary Clinical Presentation:</strong> Documented diagnosis of "${diagnosis}". Patient underwent in-hospital clinical evaluation and monitoring.`,
      ...(opts.extractedCourseLines && opts.extractedCourseLines.length > 0
        ? opts.extractedCourseLines.map(l => `<strong>Clinical Course:</strong> ${l}`)
        : [
            `<strong>Therapeutic Regimen Administered:</strong> Structured outpatient prescription established with ${extractedMeds.length} post-discharge medications (${extractedMeds.slice(0, 3).map(m => m.name).join(', ')}${extractedMeds.length > 3 ? ' + ' + (extractedMeds.length - 3) + ' more' : ''}).`,
            `<strong>Discharge Readiness & Clearance:</strong> Vitals stabilized; cleared by ${doctor || hospital} for supervised home recovery and outpatient follow-up.`
          ])
    ];

    return { inpatientTreatment, dietSummary, woundSummary, appointments, warningSigns, carePlan, dietPlan };
  }

  function rebuildClinicalGuidanceForDiagnosis(caseData) {
    if (!caseData) return caseData;
    const rebuilt = buildClinicalGuidanceForDiagnosis({
      diagnosis: caseData.diagnosis,
      hospital: caseData.hospital,
      doctor: caseData.doctor,
      patient: caseData.patient,
      age: caseData.age,
      textSample: caseData.rawOcrText || '',
      extractedMeds: caseData.extractedMeds || []
    });
    caseData.carePlan = rebuilt.carePlan;
    caseData.dietSummary = rebuilt.dietSummary;
    caseData.dietPlan = rebuilt.dietPlan;
    caseData.woundSummary = rebuilt.woundSummary;
    caseData.warningSigns = rebuilt.warningSigns;
    if (!caseData.appointments || caseData.appointments.length === 0) {
      caseData.appointments = rebuilt.appointments;
    }
    return caseData;
  }

  // File matcher parser
  function parseCustomDischargeFile(file, rawText, previewUrl) {
    // Always build authentic clinical case specifically from uploaded file & text
    return parseDischargeTextToCase(rawText || '', file, previewUrl);
  }

    function staggerCaseMedicationsBySlot(caseObj) {
      if (!caseObj || !caseObj.medications) return caseObj;
      const defaultTimes = { morning: '08:30 AM', afternoon: '01:30 PM', evening: '08:00 PM', bedtime: '10:00 PM' };
      const addFive = (clockStr) => {
        const mt = String(clockStr || '').trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
        if (!mt) return clockStr;
        let h = parseInt(mt[1], 10);
        const min = parseInt(mt[2], 10);
        const mer = mt[3].toUpperCase();
        if (mer === 'PM' && h < 12) h += 12;
        if (mer === 'AM' && h === 12) h = 0;
        const tot = (h * 60 + min + 5) % (24 * 60);
        const nh24 = Math.floor(tot / 60);
        const nmin = tot % 60;
        const nmer = nh24 >= 12 ? 'PM' : 'AM';
        const nh12 = (nh24 % 12) || 12;
        return String(nh12).padStart(2, '0') + ':' + String(nmin).padStart(2, '0') + ' ' + nmer;
      };
      const normClock = (raw, sk) => {
        const mt = String(raw || '').trim().match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?/i);
        if (!mt) return defaultTimes[sk] || '08:30 AM';
        let h = parseInt(mt[1], 10);
        const min = mt[2] ? mt[2].padStart(2, '0') : '00';
        let mer = mt[3] ? mt[3].toUpperCase() : '';
        if (!mer) mer = (sk === 'morning') ? 'AM' : 'PM';
        if (h > 12 && h <= 23) { h -= 12; mer = 'PM'; }
        const h12 = (h % 12) || 12;
        return String(h12).padStart(2, '0') + ':' + min + ' ' + mer;
      };

      ['morning', 'afternoon', 'evening', 'bedtime'].forEach(sk => {
        const arr = caseObj.medications[sk];
        if (!Array.isArray(arr) || arr.length === 0) return;
        const usedInSlot = new Map();
        arr.forEach(item => {
          const owner = (item.generic || item.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
          let t = normClock(item.time, sk);
          while (usedInSlot.has(t) && usedInSlot.get(t) !== owner) {
            t = addFive(t);
          }
          usedInSlot.set(t, owner);
          item.time = t;
          if (item.relation || item.foodRelation) {
            item.timing = `${t} (${item.relation || item.foodRelation})`;
          }
        });
      });
      return caseObj;
    }

    // Ensure every built-in preset case separates colliding tablets within Morning, Afternoon, Evening, and Bedtime by +5 minutes
    Object.values(DISCHARGE_CASES).forEach(staggerCaseMedicationsBySlot);

    // Export to window / global
    const root = typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this);
    root.DISCHARGE_CASES = DISCHARGE_CASES;
    root.staggerCaseMedicationsBySlot = staggerCaseMedicationsBySlot;
  root.getFoodDatabaseForCase = getFoodDatabaseForCase;
  root.parseCustomDischargeFile = parseCustomDischargeFile;
  root.parseDischargeTextToCase = parseDischargeTextToCase;
  root.normalizeOcrMedicalText = normalizeOcrMedicalText;
  root.rebuildClinicalGuidanceForDiagnosis = rebuildClinicalGuidanceForDiagnosis;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DISCHARGE_CASES, getFoodDatabaseForCase, parseCustomDischargeFile, parseDischargeTextToCase, normalizeOcrMedicalText, rebuildClinicalGuidanceForDiagnosis };
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
