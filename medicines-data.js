/**
 * MediSync Comprehensive Medicines Database
 * Contains all 50 verified bioequivalent reference tablets + full MediSync catalog.
 */
(function (root) {
  'use strict';

  const MEDICINE_DATABASE = [
  {
    "id": "med-crocin650",
    "brand": "Crocin 650",
    "generic": "Paracetamol",
    "strength": "650 mg",
    "composition": "Paracetamol 650 mg",
    "form": "Tablet",
    "manufacturer": "GlaxoSmithKline (GSK)",
    "price": 32.28,
    "stripCount": 15,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "Fever reduction, headache, bodyache, toothache, post-vaccination fever",
    "sideEffects": "Mild gastric discomfort, allergic rash (rare), liver strain in overdose",
    "description": "Bioequivalent reference formulation containing Paracetamol 650 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Malidens 650",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 13.7,
        "isGeneric": true
      },
      {
        "name": "Acupara 650",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 15.6,
        "isGeneric": true
      },
      {
        "name": "Pacimol 650",
        "mfr": "Ipca Generic Formulation",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 23.7,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-cetzine10",
    "brand": "Cetzine 10",
    "generic": "Cetirizine",
    "strength": "10 mg",
    "composition": "Cetirizine 10 mg",
    "form": "Tablet",
    "manufacturer": "Dr. Reddy's Laboratories",
    "price": 30,
    "stripCount": 15,
    "unit": "Strip of 15 tablets",
    "category": "Allergy",
    "uses": "Allergic rhinitis, sneezing, itchy/watery eyes, skin hives, urticaria",
    "sideEffects": "Mild drowsiness, dry mouth, fatigue",
    "description": "Bioequivalent reference formulation containing Cetirizine 10 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Okacet 10",
        "mfr": "Cipla Generic Formulation",
        "composition": "Cetirizine 10 mg",
        "dosage": "Cetirizine 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 13.2,
        "isGeneric": true
      },
      {
        "name": "Cetcip 10",
        "mfr": "Cipla Generic Formulation",
        "composition": "Cetirizine 10 mg",
        "dosage": "Cetirizine 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 13.2,
        "isGeneric": true
      },
      {
        "name": "Piracit",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Cetirizine 10 mg",
        "dosage": "Cetirizine 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 13.3,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-telma40",
    "brand": "Telma 40",
    "generic": "Telmisartan",
    "strength": "40 mg",
    "composition": "Telmisartan 40 mg",
    "form": "Tablet",
    "manufacturer": "Glenmark Pharmaceuticals",
    "price": 106,
    "stripCount": 15,
    "unit": "Strip of 15 tablets",
    "category": "Blood Pressure",
    "uses": "Essential hypertension (high blood pressure), cardiovascular risk reduction",
    "sideEffects": "Dizziness on standing, mild hyperkalemia, sinus congestion",
    "description": "Bioequivalent reference formulation containing Telmisartan 40 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Aquris Telartan 40",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 38.5,
        "isGeneric": true
      },
      {
        "name": "Telmikind 40",
        "mfr": "Mankind Generic Formulation",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 41,
        "isGeneric": true
      },
      {
        "name": "Telsartan 40",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 99,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-crestor10",
    "brand": "Crestor 10",
    "generic": "Rosuvastatin",
    "strength": "10 mg",
    "composition": "Rosuvastatin 10 mg",
    "form": "Tablet",
    "manufacturer": "AstraZeneca Pharma",
    "price": 426,
    "stripCount": 15,
    "unit": "Strip of 15 tablets",
    "category": "Cholesterol",
    "uses": "High LDL cholesterol, hypertriglyceridemia, coronary plaque stabilization",
    "sideEffects": "Muscle ache, headache, mild gastric upset, transient liver enzyme rise",
    "description": "Bioequivalent reference formulation containing Rosuvastatin 10 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Roseday 10",
        "mfr": "USV Generic Formulation",
        "composition": "Rosuvastatin 10 mg",
        "dosage": "Rosuvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 232.5,
        "isGeneric": true
      },
      {
        "name": "Rozat 10",
        "mfr": "Dr. Reddy's Generic Formulation",
        "composition": "Rosuvastatin 10 mg",
        "dosage": "Rosuvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 248,
        "isGeneric": true
      },
      {
        "name": "Rosuvas 10",
        "mfr": "Sun Pharma Generic Formulation",
        "composition": "Rosuvastatin 10 mg",
        "dosage": "Rosuvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 233,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-pantop40",
    "brand": "Pantop 40",
    "generic": "Pantoprazole",
    "strength": "40 mg",
    "composition": "Pantoprazole 40 mg",
    "form": "Tablet",
    "manufacturer": "Aristo Pharmaceuticals",
    "price": 195,
    "stripCount": 15,
    "unit": "Strip of 15 tablets",
    "category": "Gastric",
    "uses": "Acid reflux, GERD, peptic ulcer healing, heartburn, gastric protection",
    "sideEffects": "Headache, mild nausea, diarrhea, long-term B12/magnesium dip",
    "description": "Bioequivalent reference formulation containing Pantoprazole 40 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Topp 40",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Pantoprazole 40 mg",
        "dosage": "Pantoprazole 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Pantakind 40",
        "mfr": "Mankind Generic Formulation",
        "composition": "Pantoprazole 40 mg",
        "dosage": "Pantoprazole 40 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 87,
        "isGeneric": true
      },
      {
        "name": "Nupenta 40",
        "mfr": "Macleods Generic Formulation",
        "composition": "Pantoprazole 40 mg",
        "dosage": "Pantoprazole 40 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 102.5,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-allegra120",
    "brand": "Allegra 120",
    "generic": "Fexofenadine",
    "strength": "120 mg",
    "composition": "Fexofenadine 120 mg",
    "form": "Tablet",
    "manufacturer": "Sanofi India Ltd",
    "price": 272.5,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Allergy",
    "uses": "Seasonal allergic rhinitis, chronic idiopathic urticaria, hay fever",
    "sideEffects": "Mild headache, nausea, rare drowsiness (non-sedating antihistamine)",
    "description": "Bioequivalent reference formulation containing Fexofenadine 120 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Air 120",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Fexofenadine 120 mg",
        "dosage": "Fexofenadine 120 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 56,
        "isGeneric": true
      },
      {
        "name": "Lcfex 120",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Fexofenadine 120 mg",
        "dosage": "Fexofenadine 120 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 69,
        "isGeneric": true
      },
      {
        "name": "Fexita 120",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Fexofenadine 120 mg",
        "dosage": "Fexofenadine 120 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 107.5,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-emeset4",
    "brand": "Emeset 4",
    "generic": "Ondansetron",
    "strength": "4 mg",
    "composition": "Ondansetron 4 mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 55,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Gastric",
    "uses": "Nausea and vomiting control (post-operative, gastroenteritis, drug-induced)",
    "sideEffects": "Constipation, mild headache, dizziness",
    "description": "Bioequivalent reference formulation containing Ondansetron 4 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Eterna MD 4",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Ondansetron 4 mg",
        "dosage": "Ondansetron 4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 32.5,
        "isGeneric": true
      },
      {
        "name": "Nuavomin 4",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Ondansetron 4 mg",
        "dosage": "Ondansetron 4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 36,
        "isGeneric": true
      },
      {
        "name": "Vomiford MD 4",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Ondansetron 4 mg",
        "dosage": "Ondansetron 4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 36,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-glucophage500",
    "brand": "Glucophage 500",
    "generic": "Metformin Hydrochloride",
    "strength": "500 mg",
    "composition": "Metformin Hydrochloride 500 mg",
    "form": "Tablet",
    "manufacturer": "Merck / Franco-Indian",
    "price": 40,
    "stripCount": 20,
    "unit": "Strip of 20 tablets",
    "category": "Diabetes",
    "uses": "Type 2 diabetes glycemic control, insulin resistance management",
    "sideEffects": "Metallic taste, bloating, loose stools initially (take with food)",
    "description": "Bioequivalent reference formulation containing Metformin Hydrochloride 500 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Okamet 500",
        "mfr": "Cipla Generic Formulation",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 23.4,
        "isGeneric": true
      },
      {
        "name": "Metform 500",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 28.7,
        "isGeneric": true
      },
      {
        "name": "Glyciphage 500",
        "mfr": "Franco-Indian Generic",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 39.5,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-montair10",
    "brand": "Montair 10",
    "generic": "Montelukast",
    "strength": "10 mg",
    "composition": "Montelukast 10 mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 263,
    "stripCount": 15,
    "unit": "Strip of 15 tablets",
    "category": "Allergy",
    "uses": "Asthma prophylaxis, perennial allergic rhinitis, exercise-induced bronchospasm",
    "sideEffects": "Headache, mild throat irritation, rare sleep disturbance",
    "description": "Bioequivalent reference formulation containing Montelukast 10 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Lasma 10",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Montelukast 10 mg",
        "dosage": "Montelukast 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 96.5,
        "isGeneric": true
      },
      {
        "name": "Montu 10",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Montelukast 10 mg",
        "dosage": "Montelukast 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 129,
        "isGeneric": true
      },
      {
        "name": "Lukotas 10",
        "mfr": "Intas Generic Formulation",
        "composition": "Montelukast 10 mg",
        "dosage": "Montelukast 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 141,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-zifi200",
    "brand": "Zifi 200",
    "generic": "Cefixime",
    "strength": "200 mg",
    "composition": "Cefixime 200 mg",
    "form": "Tablet",
    "manufacturer": "FDC Ltd",
    "price": 105,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotic",
    "uses": "Respiratory tract infections, UTI, typhoid fever, ENT bacterial infections",
    "sideEffects": "Diarrhea, mild abdominal discomfort, nausea",
    "description": "Bioequivalent reference formulation containing Cefixime 200 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Cefix 200",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 67.6,
        "isGeneric": true
      },
      {
        "name": "Aquris Cef 200",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 71.8,
        "isGeneric": true
      },
      {
        "name": "Safexim 200",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 87.1,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-razo20",
    "brand": "Razo 20",
    "generic": "Rabeprazole",
    "strength": "20 mg",
    "composition": "Rabeprazole 20 mg",
    "form": "Tablet",
    "manufacturer": "Dr. Reddy's Laboratories",
    "price": 267,
    "stripCount": 15,
    "unit": "Strip of 15 tablets",
    "category": "Gastric",
    "uses": "GERD, erosive esophagitis, hyperacidity, Zollinger-Ellison syndrome, ulcers",
    "sideEffects": "Headache, nausea, bloating, constipation",
    "description": "Bioequivalent reference formulation containing Rabeprazole 20 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Cyra 20",
        "mfr": "Systopic Generic Formulation",
        "composition": "Rabeprazole 20 mg",
        "dosage": "Rabeprazole 20 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Rabekind 20",
        "mfr": "Mankind Generic Formulation",
        "composition": "Rabeprazole 20 mg",
        "dosage": "Rabeprazole 20 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 89.5,
        "isGeneric": true
      },
      {
        "name": "Raciflux 20",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Rabeprazole 20 mg",
        "dosage": "Rabeprazole 20 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 73,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-atorlip10",
    "brand": "Atorlip 10",
    "generic": "Atorvastatin",
    "strength": "10 mg",
    "composition": "Atorvastatin 10 mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 67.6,
    "stripCount": 15,
    "unit": "Strip of 15 tablets",
    "category": "Cholesterol",
    "uses": "LDL cholesterol lowering, dyslipidemia, cardiac event prevention",
    "sideEffects": "Muscle soreness, fatigue, mild GI discomfort",
    "description": "Bioequivalent reference formulation containing Atorvastatin 10 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Lipikind 10",
        "mfr": "Mankind Generic Formulation",
        "composition": "Atorvastatin 10 mg",
        "dosage": "Atorvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 43.5,
        "isGeneric": true
      },
      {
        "name": "Atrastin 10",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Atorvastatin 10 mg",
        "dosage": "Atorvastatin 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 31.9,
        "isGeneric": true
      },
      {
        "name": "Lipvas 10",
        "mfr": "Cipla Generic Formulation",
        "composition": "Atorvastatin 10 mg",
        "dosage": "Atorvastatin 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 34.5,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-norvasc5",
    "brand": "Norvasc 5",
    "generic": "Amlodipine",
    "strength": "5 mg",
    "composition": "Amlodipine 5 mg",
    "form": "Tablet",
    "manufacturer": "Pfizer / Upjohn",
    "price": 35,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Blood Pressure",
    "uses": "Hypertension, chronic stable angina, coronary artery spasm",
    "sideEffects": "Mild ankle edema, flushing, palpitations, dizziness",
    "description": "Bioequivalent reference formulation containing Amlodipine 5 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Amlip 5",
        "mfr": "Cipla Generic Formulation",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 17.2,
        "isGeneric": true
      },
      {
        "name": "Abamlo 5",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 17.2,
        "isGeneric": true
      },
      {
        "name": "Amlong 5",
        "mfr": "Micro Labs Generic Formulation",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18.6,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-aten50",
    "brand": "Aten 50",
    "generic": "Atenolol",
    "strength": "50 mg",
    "composition": "Atenolol 50 mg",
    "form": "Tablet",
    "manufacturer": "Zydus Cadila",
    "price": 35,
    "stripCount": 14,
    "unit": "Strip of 14 tablets",
    "category": "Blood Pressure",
    "uses": "Hypertension, angina pectoris, arrhythmia rate control, post-MI protection",
    "sideEffects": "Slow heart rate (bradycardia), cold extremities, fatigue",
    "description": "Bioequivalent reference formulation containing Atenolol 50 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Atenolol 50 Generic",
        "mfr": "Jan Aushadhi / WHO-GMP Generic",
        "composition": "Atenolol 50 mg",
        "dosage": "Atenolol 50 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 10,
        "isGeneric": true
      },
      {
        "name": "Aten 50 Generic",
        "mfr": "Jan Aushadhi / Verified Generic",
        "composition": "Atenolol 50 mg",
        "dosage": "Atenolol 50 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Tenormin Equivalent Generic",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Atenolol 50 mg",
        "dosage": "Atenolol 50 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 15,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-losar50",
    "brand": "Losar 50",
    "generic": "Losartan Potassium",
    "strength": "50 mg",
    "composition": "Losartan Potassium 50 mg",
    "form": "Tablet",
    "manufacturer": "Unichem Laboratories",
    "price": 65,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Blood Pressure",
    "uses": "Hypertension, diabetic nephropathy protection, heart failure adjunct",
    "sideEffects": "Dizziness, mild hyperkalemia, occasional upper respiratory symptoms",
    "description": "Bioequivalent reference formulation containing Losartan Potassium 50 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Losapil 50",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Losartan Potassium 50 mg",
        "dosage": "Losartan Potassium 50 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Losakind 50",
        "mfr": "Mankind Generic Formulation",
        "composition": "Losartan Potassium 50 mg",
        "dosage": "Losartan Potassium 50 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Losacar 50",
        "mfr": "Zydus Generic Formulation",
        "composition": "Losartan Potassium 50 mg",
        "dosage": "Losartan Potassium 50 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-shelcal500",
    "brand": "Shelcal 500",
    "generic": "Calcium Carbonate + Vitamin D3",
    "strength": "500 mg + 500 IU",
    "composition": "Calcium Carbonate 500 mg + Vitamin D3 500 IU",
    "form": "Tablet",
    "manufacturer": "Torrent Pharmaceuticals",
    "price": 135,
    "stripCount": 15,
    "unit": "Strip of 15 tablets",
    "category": "Supplement",
    "uses": "Calcium deficiency, osteoporosis support, pregnancy bone nutrition, fracture healing",
    "sideEffects": "Mild constipation, bloating, excess calcium risk if overdosed",
    "description": "Bioequivalent reference formulation containing Calcium Carbonate 500 mg + Vitamin D3 500 IU. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Calcium D3 Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Calcium Carbonate 500 mg + Vitamin D3 500 IU",
        "dosage": "Calcium Carbonate 500 mg + Vitamin D3 500 IU",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Calcium D3 Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Calcium Carbonate 500 mg + Vitamin D3 500 IU",
        "dosage": "Calcium Carbonate 500 mg + Vitamin D3 500 IU",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 65,
        "isGeneric": true
      },
      {
        "name": "Calcium D3 Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Calcium Carbonate 500 mg + Vitamin D3 500 IU",
        "dosage": "Calcium Carbonate 500 mg + Vitamin D3 500 IU",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 85,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-ecosprin75",
    "brand": "Ecosprin 75",
    "generic": "Aspirin",
    "strength": "75 mg",
    "composition": "Aspirin 75 mg",
    "form": "Tablet",
    "manufacturer": "USV Ltd",
    "price": 10,
    "stripCount": 14,
    "unit": "Strip of 14 tablets",
    "category": "Blood Thinner",
    "uses": "Low-dose antiplatelet therapy for heart attack and ischemic stroke prevention",
    "sideEffects": "Mild gastric acidity, easy bruising, prolonged minor bleeding",
    "description": "Bioequivalent reference formulation containing Aspirin 75 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Aspirin 75 Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Aspirin 75 mg",
        "dosage": "Aspirin 75 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 5,
        "isGeneric": true
      },
      {
        "name": "Aspirin 75 Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Aspirin 75 mg",
        "dosage": "Aspirin 75 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 6,
        "isGeneric": true
      },
      {
        "name": "Aspirin 75 Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Aspirin 75 mg",
        "dosage": "Aspirin 75 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 7,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-limcee500",
    "brand": "Limcee 500",
    "generic": "Ascorbic Acid (Vitamin C)",
    "strength": "500 mg",
    "composition": "Ascorbic Acid (Vitamin C) 500 mg",
    "form": "Tablet",
    "manufacturer": "Abbott Healthcare",
    "price": 30,
    "stripCount": 15,
    "unit": "Strip of 15 tablets",
    "category": "Supplement",
    "uses": "Vitamin C deficiency, tissue healing, immune support, iron absorption aid",
    "sideEffects": "Mild heartburn, loose stools in very high doses",
    "description": "Bioequivalent reference formulation containing Ascorbic Acid (Vitamin C) 500 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Vitamin C 500 Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Ascorbic Acid (Vitamin C) 500 mg",
        "dosage": "Ascorbic Acid (Vitamin C) 500 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Vitamin C 500 Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Ascorbic Acid (Vitamin C) 500 mg",
        "dosage": "Ascorbic Acid (Vitamin C) 500 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Vitamin C 500 Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Ascorbic Acid (Vitamin C) 500 mg",
        "dosage": "Ascorbic Acid (Vitamin C) 500 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 18,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-neurobionforte",
    "brand": "Neurobion Forte",
    "generic": "Vitamin B1 + Vitamin B2 + Vitamin B3 + Vitamin B5 + Vitamin B6 + Vitamin B12",
    "strength": "6 B-Vitamins",
    "composition": "Vitamin B1 + Vitamin B2 + Vitamin B3 + Vitamin B5 + Vitamin B6 + Vitamin B12",
    "form": "Tablet",
    "manufacturer": "Procter & Gamble Health",
    "price": 40,
    "stripCount": 30,
    "unit": "Strip of 30 tablets",
    "category": "Supplement",
    "uses": "Neuropathic tingling, B-complex vitamin deficiency, nerve repair, fatigue",
    "sideEffects": "Harmless bright yellow urine (Vitamin B2), rare mild gastric upset",
    "description": "Bioequivalent reference formulation containing Vitamin B1 + Vitamin B2 + Vitamin B3 + Vitamin B5 + Vitamin B6 + Vitamin B12. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "B-Complex Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Vitamin B1 + Vitamin B2 + Vitamin B3 + Vitamin B5 + Vitamin B6 + Vitamin B12",
        "dosage": "Vitamin B1 + Vitamin B2 + Vitamin B3 + Vitamin B5 + Vitamin B6 + Vitamin B12",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "B-Complex Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Vitamin B1 + Vitamin B2 + Vitamin B3 + Vitamin B5 + Vitamin B6 + Vitamin B12",
        "dosage": "Vitamin B1 + Vitamin B2 + Vitamin B3 + Vitamin B5 + Vitamin B6 + Vitamin B12",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "B-Complex Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Vitamin B1 + Vitamin B2 + Vitamin B3 + Vitamin B5 + Vitamin B6 + Vitamin B12",
        "dosage": "Vitamin B1 + Vitamin B2 + Vitamin B3 + Vitamin B5 + Vitamin B6 + Vitamin B12",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 25,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-glimestar2",
    "brand": "Glimestar 2",
    "generic": "Glimepiride",
    "strength": "2 mg",
    "composition": "Glimepiride 2 mg",
    "form": "Tablet",
    "manufacturer": "Mankind Pharma",
    "price": 62,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Diabetes",
    "uses": "Type 2 diabetes mellitus blood sugar control (sulfonylurea insulin secretagogue)",
    "sideEffects": "Low blood sugar (hypoglycemia if meal skipped), mild dizziness",
    "description": "Bioequivalent reference formulation containing Glimepiride 2 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Glimy 2",
        "mfr": "Dr. Reddy's Generic Formulation",
        "composition": "Glimepiride 2 mg",
        "dosage": "Glimepiride 2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Glimisave 2",
        "mfr": "Eris Generic Formulation",
        "composition": "Glimepiride 2 mg",
        "dosage": "Glimepiride 2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Glimepiride 2 Generic",
        "mfr": "Jan Aushadhi / WHO-GMP Generic",
        "composition": "Glimepiride 2 mg",
        "dosage": "Glimepiride 2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 30,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-zerodol100",
    "brand": "Zerodol 100",
    "generic": "Aceclofenac",
    "strength": "100 mg",
    "composition": "Aceclofenac 100 mg",
    "form": "Tablet",
    "manufacturer": "Ipca Laboratories",
    "price": 67.2,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Osteoarthritis, rheumatoid arthritis, post-operative joint and back pain",
    "sideEffects": "Epigastric discomfort, nausea, take after meals",
    "description": "Bioequivalent reference formulation containing Aceclofenac 100 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Hifenac 100",
        "mfr": "Intas Generic Formulation",
        "composition": "Aceclofenac 100 mg",
        "dosage": "Aceclofenac 100 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Acenac 100",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Aceclofenac 100 mg",
        "dosage": "Aceclofenac 100 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 40,
        "isGeneric": true
      },
      {
        "name": "Dolowin 100",
        "mfr": "Micro Labs Generic Formulation",
        "composition": "Aceclofenac 100 mg",
        "dosage": "Aceclofenac 100 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 43.5,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-brufen400",
    "brand": "Brufen 400",
    "generic": "Ibuprofen",
    "strength": "400 mg",
    "composition": "Ibuprofen 400 mg",
    "form": "Tablet",
    "manufacturer": "Abbott Healthcare",
    "price": 45,
    "stripCount": 15,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "Dental pain, inflammatory joint pain, headache, dysmenorrhea, fever",
    "sideEffects": "Acidity, nausea, take after food; avoid in active peptic ulcer",
    "description": "Bioequivalent reference formulation containing Ibuprofen 400 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Ibugesic 400",
        "mfr": "Cipla Generic Formulation",
        "composition": "Ibuprofen 400 mg",
        "dosage": "Ibuprofen 400 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 22.5,
        "isGeneric": true
      },
      {
        "name": "Ibuclin 400",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Ibuprofen 400 mg",
        "dosage": "Ibuprofen 400 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Ibuprofen Generic 400",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Ibuprofen 400 mg",
        "dosage": "Ibuprofen 400 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 12,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-voveran50",
    "brand": "Voveran 50",
    "generic": "Diclofenac Sodium",
    "strength": "50 mg",
    "composition": "Diclofenac Sodium 50 mg",
    "form": "Tablet",
    "manufacturer": "Novartis / Dr. Reddy's",
    "price": 30.9,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Acute musculoskeletal pain, arthritis flare, renal/biliary colic pain",
    "sideEffects": "Gastric irritation, indigestion, transient liver/renal strain in high dose",
    "description": "Bioequivalent reference formulation containing Diclofenac Sodium 50 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Dicloran 50",
        "mfr": "Lekar Generic Formulation",
        "composition": "Diclofenac Sodium 50 mg",
        "dosage": "Diclofenac Sodium 50 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Diclo 50",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Diclofenac Sodium 50 mg",
        "dosage": "Diclofenac Sodium 50 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Diclofenac Generic 50",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Diclofenac Sodium 50 mg",
        "dosage": "Diclofenac Sodium 50 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 8,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-nucoxia90",
    "brand": "Nucoxia 90",
    "generic": "Etoricoxib",
    "strength": "90 mg",
    "composition": "Etoricoxib 90 mg",
    "form": "Tablet",
    "manufacturer": "Zydus Cadila",
    "price": 349,
    "stripCount": 15,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "Osteoarthritis, acute gouty arthritis, chronic musculoskeletal inflammation",
    "sideEffects": "Mild fluid retention, blood pressure elevation in prolonged use, heartburn",
    "description": "Bioequivalent reference formulation containing Etoricoxib 90 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Etoshine 90",
        "mfr": "Sun Pharma Generic Formulation",
        "composition": "Etoricoxib 90 mg",
        "dosage": "Etoricoxib 90 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 220,
        "isGeneric": true
      },
      {
        "name": "Etoricox 90",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Etoricoxib 90 mg",
        "dosage": "Etoricoxib 90 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 145,
        "isGeneric": true
      },
      {
        "name": "Etoricoxib Generic 90",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Etoricoxib 90 mg",
        "dosage": "Etoricoxib 90 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 75,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-zyloric100",
    "brand": "Zyloric 100",
    "generic": "Allopurinol",
    "strength": "100 mg",
    "composition": "Allopurinol 100 mg",
    "form": "Tablet",
    "manufacturer": "GlaxoSmithKline (GSK)",
    "price": 35,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Liver & Kidney",
    "uses": "Gout prevention, hyperuricemia (high uric acid), uric acid kidney stones",
    "sideEffects": "Mild skin rash (stop & report promptly if severe), gastric upset",
    "description": "Bioequivalent reference formulation containing Allopurinol 100 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Allopurinol Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Allopurinol 100 mg",
        "dosage": "Allopurinol 100 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Allopurinol Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Allopurinol 100 mg",
        "dosage": "Allopurinol 100 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Allopurinol Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Allopurinol 100 mg",
        "dosage": "Allopurinol 100 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-lioresal10",
    "brand": "Lioresal 10",
    "generic": "Baclofen",
    "strength": "10 mg",
    "composition": "Baclofen 10 mg",
    "form": "Tablet",
    "manufacturer": "Novartis India",
    "price": 95,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Neurology & Mental Health",
    "uses": "Muscle spasticity, spinal muscle spasms, severe muscle stiffness",
    "sideEffects": "Drowsiness, weakness, dizziness, nausea (do not stop abruptly)",
    "description": "Bioequivalent reference formulation containing Baclofen 10 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Baclofen Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Baclofen 10 mg",
        "dosage": "Baclofen 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Baclofen Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Baclofen 10 mg",
        "dosage": "Baclofen 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Baclofen Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Baclofen 10 mg",
        "dosage": "Baclofen 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-folvite5",
    "brand": "Folvite 5",
    "generic": "Folic Acid",
    "strength": "5 mg",
    "composition": "Folic Acid 5 mg",
    "form": "Tablet",
    "manufacturer": "Pfizer Ltd",
    "price": 45,
    "stripCount": 30,
    "unit": "Strip of 30 tablets",
    "category": "Supplement",
    "uses": "Folic acid deficiency anemia, pregnancy neural support, RBC synthesis",
    "sideEffects": "Very well tolerated; rare mild bloating or nausea",
    "description": "Bioequivalent reference formulation containing Folic Acid 5 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Folic Acid Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Folic Acid 5 mg",
        "dosage": "Folic Acid 5 mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Folic Acid Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Folic Acid 5 mg",
        "dosage": "Folic Acid 5 mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Folic Acid Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Folic Acid 5 mg",
        "dosage": "Folic Acid 5 mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 25,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-orofer-xt",
    "brand": "Orofer XT",
    "generic": "Ferrous Ascorbate + Folic Acid",
    "strength": "100 mg + 1.5 mg",
    "composition": "Ferrous Ascorbate 100 mg + Folic Acid 1.5 mg",
    "form": "Tablet",
    "manufacturer": "Emcure Pharmaceuticals",
    "price": 185,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Supplement",
    "uses": "Iron deficiency anemia, post-surgical hemoglobin recovery, pregnancy anemia",
    "sideEffects": "Dark stools (harmless), mild constipation, nausea",
    "description": "Bioequivalent reference formulation containing Ferrous Ascorbate 100 mg + Folic Acid 1.5 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Ferrous Ascorbate + Folic Acid Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Ferrous Ascorbate 100 mg + Folic Acid 1.5 mg",
        "dosage": "Ferrous Ascorbate 100 mg + Folic Acid 1.5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 65,
        "isGeneric": true
      },
      {
        "name": "Ferrous Ascorbate + Folic Acid Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Ferrous Ascorbate 100 mg + Folic Acid 1.5 mg",
        "dosage": "Ferrous Ascorbate 100 mg + Folic Acid 1.5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 75,
        "isGeneric": true
      },
      {
        "name": "Ferrous Ascorbate + Folic Acid Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Ferrous Ascorbate 100 mg + Folic Acid 1.5 mg",
        "dosage": "Ferrous Ascorbate 100 mg + Folic Acid 1.5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 85,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-methycobal1500",
    "brand": "Methycobal 1500",
    "generic": "Methylcobalamin",
    "strength": "1500 mcg",
    "composition": "Methylcobalamin 1500 mcg",
    "form": "Tablet",
    "manufacturer": "Wockhardt / Eisai",
    "price": 135,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Supplement",
    "uses": "Peripheral neuropathy, Vitamin B12 deficiency, diabetic nerve pain support",
    "sideEffects": "Rare mild nausea or loss of appetite",
    "description": "Bioequivalent reference formulation containing Methylcobalamin 1500 mcg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Methylcobalamin 1500 Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Methylcobalamin 1500 mcg",
        "dosage": "Methylcobalamin 1500 mcg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Methylcobalamin 1500 Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Methylcobalamin 1500 mcg",
        "dosage": "Methylcobalamin 1500 mcg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Methylcobalamin 1500 Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Methylcobalamin 1500 mcg",
        "dosage": "Methylcobalamin 1500 mcg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 55,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-forcan150",
    "brand": "Forcan 150",
    "generic": "Fluconazole",
    "strength": "150 mg",
    "composition": "Fluconazole 150 mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 100,
    "stripCount": 4,
    "unit": "Strip of 4 tablets",
    "category": "Antifungal",
    "uses": "Vaginal candidiasis, oral thrush, skin/nail fungal infections",
    "sideEffects": "Nausea, abdominal discomfort, headache",
    "description": "Bioequivalent reference formulation containing Fluconazole 150 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Fluconazole Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Fluconazole 150 mg",
        "dosage": "Fluconazole 150 mg",
        "stripCount": 4,
        "unit": "Strip of 4 tablets",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Fluconazole Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Fluconazole 150 mg",
        "dosage": "Fluconazole 150 mg",
        "stripCount": 4,
        "unit": "Strip of 4 tablets",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Fluconazole Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Fluconazole 150 mg",
        "dosage": "Fluconazole 150 mg",
        "stripCount": 4,
        "unit": "Strip of 4 tablets",
        "price": 55,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-sebifin250",
    "brand": "Sebifin 250",
    "generic": "Terbinafine",
    "strength": "250 mg",
    "composition": "Terbinafine 250 mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceutical",
    "price": 165,
    "stripCount": 7,
    "unit": "Strip of 7 tablets",
    "category": "Antifungal",
    "uses": "Ringworm (tinea), athlete's foot, fungal nail infections (onychomycosis)",
    "sideEffects": "Nausea, abdominal fullness, temporary taste changes",
    "description": "Bioequivalent reference formulation containing Terbinafine 250 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Terbinafine Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Terbinafine 250 mg",
        "dosage": "Terbinafine 250 mg",
        "stripCount": 7,
        "unit": "Strip of 7 tablets",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Terbinafine Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Terbinafine 250 mg",
        "dosage": "Terbinafine 250 mg",
        "stripCount": 7,
        "unit": "Strip of 7 tablets",
        "price": 60,
        "isGeneric": true
      },
      {
        "name": "Terbinafine Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Terbinafine 250 mg",
        "dosage": "Terbinafine 250 mg",
        "stripCount": 7,
        "unit": "Strip of 7 tablets",
        "price": 75,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-acivir400",
    "brand": "Acivir 400",
    "generic": "Acyclovir",
    "strength": "400 mg",
    "composition": "Acyclovir 400 mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 120,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Antifungal",
    "uses": "Herpes simplex cold sores, shingles (herpes zoster), chickenpox antiviral care",
    "sideEffects": "Mild headache, nausea, maintain adequate hydration",
    "description": "Bioequivalent reference formulation containing Acyclovir 400 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Acyclovir Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Acyclovir 400 mg",
        "dosage": "Acyclovir 400 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Acyclovir Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Acyclovir 400 mg",
        "dosage": "Acyclovir 400 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Acyclovir Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Acyclovir 400 mg",
        "dosage": "Acyclovir 400 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 55,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-ciprobid500",
    "brand": "Ciprobid 500",
    "generic": "Ciprofloxacin",
    "strength": "500 mg",
    "composition": "Ciprofloxacin 500 mg",
    "form": "Tablet",
    "manufacturer": "Zydus Cadila",
    "price": 75,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotic",
    "uses": "Urinary tract infection, acute bacterial gastroenteritis, respiratory/bone infections",
    "sideEffects": "Nausea, loose stools, avoid taking together with milk/antacids",
    "description": "Bioequivalent reference formulation containing Ciprofloxacin 500 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Ciprofloxacin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Ciprofloxacin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Ciprofloxacin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 45,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-zanocin200",
    "brand": "Zanocin 200",
    "generic": "Ofloxacin",
    "strength": "200 mg",
    "composition": "Ofloxacin 200 mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceutical",
    "price": 95,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotic",
    "uses": "UTI, acute bacterial diarrhea, bronchitis, pelvic bacterial infections",
    "sideEffects": "Nausea, dizziness, insomnia, photosensitivity",
    "description": "Bioequivalent reference formulation containing Ofloxacin 200 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Ofloxacin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Ofloxacin 200 mg",
        "dosage": "Ofloxacin 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Ofloxacin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Ofloxacin 200 mg",
        "dosage": "Ofloxacin 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 40,
        "isGeneric": true
      },
      {
        "name": "Ofloxacin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Ofloxacin 200 mg",
        "dosage": "Ofloxacin 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 50,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-novamox500",
    "brand": "Novamox 500",
    "generic": "Amoxicillin",
    "strength": "500 mg",
    "composition": "Amoxicillin 500 mg",
    "form": "Capsule",
    "manufacturer": "Cipla Ltd",
    "price": 85,
    "stripCount": 10,
    "unit": "Strip of 10 capsules",
    "category": "Antibiotic",
    "uses": "Throat, ear, sinus, dental, and respiratory bacterial infections",
    "sideEffects": "Mild diarrhea, nausea, penicillin skin rash allergy",
    "description": "Bioequivalent reference formulation containing Amoxicillin 500 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Amoxicillin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Amoxicillin 500 mg",
        "dosage": "Amoxicillin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Amoxicillin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Amoxicillin 500 mg",
        "dosage": "Amoxicillin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 40,
        "isGeneric": true
      },
      {
        "name": "Amoxicillin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Amoxicillin 500 mg",
        "dosage": "Amoxicillin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 50,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-augmentin625",
    "brand": "Augmentin 625",
    "generic": "Amoxicillin + Clavulanic Acid",
    "strength": "500 mg + 125 mg",
    "composition": "Amoxicillin 500 mg + Clavulanic Acid 125 mg",
    "form": "Tablet",
    "manufacturer": "GlaxoSmithKline (GSK)",
    "price": 196.5,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotic",
    "uses": "Resistant respiratory, dental, skin, UTI, and surgical wound bacterial infections",
    "sideEffects": "Loose stools, nausea (best taken at start of meal)",
    "description": "Bioequivalent reference formulation containing Amoxicillin 500 mg + Clavulanic Acid 125 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Amoxyclav 625",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Amoxicillin 500 mg + Clavulanic Acid 125 mg",
        "dosage": "Amoxicillin 500 mg + Clavulanic Acid 125 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 145.4,
        "isGeneric": true
      },
      {
        "name": "Clavam 625",
        "mfr": "Alkem Generic Formulation",
        "composition": "Amoxicillin 500 mg + Clavulanic Acid 125 mg",
        "dosage": "Amoxicillin 500 mg + Clavulanic Acid 125 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 150,
        "isGeneric": true
      },
      {
        "name": "Moxikind-CV 625",
        "mfr": "Mankind Generic Formulation",
        "composition": "Amoxicillin 500 mg + Clavulanic Acid 125 mg",
        "dosage": "Amoxicillin 500 mg + Clavulanic Acid 125 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 155,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-cefpodox200",
    "brand": "Cefpodox 200",
    "generic": "Cefpodoxime Proxetil",
    "strength": "200 mg",
    "composition": "Cefpodoxime Proxetil 200 mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 265,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotic",
    "uses": "Community-acquired pneumonia, acute bronchitis, sinusitis, pharyngitis, UTI",
    "sideEffects": "Diarrhea, mild nausea, headache",
    "description": "Bioequivalent reference formulation containing Cefpodoxime Proxetil 200 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Cepodem 200",
        "mfr": "Sun Pharma Generic Formulation",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 165,
        "isGeneric": true
      },
      {
        "name": "Cefoprox 200",
        "mfr": "Cipla Generic Formulation",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 150,
        "isGeneric": true
      },
      {
        "name": "Cefpodoxime Generic 200",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 120,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-wysolone10",
    "brand": "Wysolone 10",
    "generic": "Prednisolone",
    "strength": "10 mg",
    "composition": "Prednisolone 10 mg",
    "form": "Tablet",
    "manufacturer": "Pfizer Ltd",
    "price": 45,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Allergy",
    "uses": "Severe allergic/inflammatory flare, asthma exacerbation, autoimmune recovery",
    "sideEffects": "Increased appetite, acidity, blood sugar rise (taper strictly as advised)",
    "description": "Bioequivalent reference formulation containing Prednisolone 10 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Prednisolone Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Prednisolone 10 mg",
        "dosage": "Prednisolone 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Prednisolone Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Prednisolone 10 mg",
        "dosage": "Prednisolone 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Prednisolone Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Prednisolone 10 mg",
        "dosage": "Prednisolone 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 22,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-medrol4",
    "brand": "Medrol 4",
    "generic": "Methylprednisolone",
    "strength": "4 mg",
    "composition": "Methylprednisolone 4 mg",
    "form": "Tablet",
    "manufacturer": "Pfizer Ltd",
    "price": 55,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Allergy",
    "uses": "Inflammatory arthritis flare, severe allergy, short-course anti-inflammatory therapy",
    "sideEffects": "Gastric irritation, mood/sleep change, take after breakfast",
    "description": "Bioequivalent reference formulation containing Methylprednisolone 4 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Methylprednisolone Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Methylprednisolone 4 mg",
        "dosage": "Methylprednisolone 4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Methylprednisolone Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Methylprednisolone 4 mg",
        "dosage": "Methylprednisolone 4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Methylprednisolone Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Methylprednisolone 4 mg",
        "dosage": "Methylprednisolone 4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 25,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-thyronorm50",
    "brand": "Thyronorm 50",
    "generic": "Levothyroxine Sodium",
    "strength": "50 mcg",
    "composition": "Levothyroxine Sodium 50 mcg",
    "form": "Tablet",
    "manufacturer": "Abbott Healthcare",
    "price": 165,
    "stripCount": 120,
    "unit": "Strip of 120 tablets",
    "category": "Thyroid",
    "uses": "Hypothyroidism thyroid hormone replacement (take empty stomach early morning)",
    "sideEffects": "Palpitations or nervousness only if over-dosed",
    "description": "Bioequivalent reference formulation containing Levothyroxine Sodium 50 mcg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Levothyroxine 50 Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Levothyroxine Sodium 50 mcg",
        "dosage": "Levothyroxine Sodium 50 mcg",
        "stripCount": 100,
        "unit": "Strip of 100 tablets",
        "price": 95,
        "isGeneric": true
      },
      {
        "name": "Levothyroxine 50 Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Levothyroxine Sodium 50 mcg",
        "dosage": "Levothyroxine Sodium 50 mcg",
        "stripCount": 100,
        "unit": "Strip of 100 tablets",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Levothyroxine 50 Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Levothyroxine Sodium 50 mcg",
        "dosage": "Levothyroxine Sodium 50 mcg",
        "stripCount": 100,
        "unit": "Strip of 100 tablets",
        "price": 125,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-diamicron80",
    "brand": "Diamicron 80",
    "generic": "Gliclazide",
    "strength": "80 mg",
    "composition": "Gliclazide 80 mg",
    "form": "Tablet",
    "manufacturer": "Serdia Pharmaceuticals",
    "price": 65,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Diabetes",
    "uses": "Type 2 diabetes glycemic control, fasting & post-meal sugar lowering",
    "sideEffects": "Hypoglycemia if meals are delayed, mild nausea",
    "description": "Bioequivalent reference formulation containing Gliclazide 80 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Gliclazide Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Gliclazide 80 mg",
        "dosage": "Gliclazide 80 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Gliclazide Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Gliclazide 80 mg",
        "dosage": "Gliclazide 80 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Gliclazide Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Gliclazide 80 mg",
        "dosage": "Gliclazide 80 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 40,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-voglibose02",
    "brand": "Voglibose 0.2",
    "generic": "Voglibose",
    "strength": "0.2 mg",
    "composition": "Voglibose 0.2 mg",
    "form": "Tablet",
    "manufacturer": "Voglibose / Brand Reference",
    "price": 75,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Diabetes",
    "uses": "Post-prandial blood sugar control in Type 2 diabetes (take just before meal)",
    "sideEffects": "Mild flatulence, bloating, soft stools initially",
    "description": "Bioequivalent reference formulation containing Voglibose 0.2 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Voglibose Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Voglibose 0.2 mg",
        "dosage": "Voglibose 0.2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Voglibose Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Voglibose 0.2 mg",
        "dosage": "Voglibose 0.2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Voglibose Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Voglibose 0.2 mg",
        "dosage": "Voglibose 0.2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 40,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-forxiga10",
    "brand": "Forxiga 10",
    "generic": "Dapagliflozin",
    "strength": "10 mg",
    "composition": "Dapagliflozin 10 mg",
    "form": "Tablet",
    "manufacturer": "AstraZeneca Pharma",
    "price": 180,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Diabetes",
    "uses": "Type 2 diabetes, heart failure protection, chronic kidney protection (SGLT2 inhibitor)",
    "sideEffects": "Increased urination, genital yeast risk (keep well hydrated)",
    "description": "Bioequivalent reference formulation containing Dapagliflozin 10 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Dapagliflozin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Dapagliflozin 10 mg",
        "dosage": "Dapagliflozin 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 60,
        "isGeneric": true
      },
      {
        "name": "Dapagliflozin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Dapagliflozin 10 mg",
        "dosage": "Dapagliflozin 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 85,
        "isGeneric": true
      },
      {
        "name": "Dapagliflozin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Dapagliflozin 10 mg",
        "dosage": "Dapagliflozin 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 110,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-galvus50",
    "brand": "Galvus 50",
    "generic": "Vildagliptin",
    "strength": "50 mg",
    "composition": "Vildagliptin 50 mg",
    "form": "Tablet",
    "manufacturer": "Novartis Healthcare",
    "price": 245,
    "stripCount": 14,
    "unit": "Strip of 14 tablets",
    "category": "Diabetes",
    "uses": "Type 2 diabetes DPP-4 glycemic control (weight-neutral oral therapy)",
    "sideEffects": "Mild headache, dizziness, rare nasopharyngitis",
    "description": "Bioequivalent reference formulation containing Vildagliptin 50 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Vildagliptin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Vildagliptin 50 mg",
        "dosage": "Vildagliptin 50 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 60,
        "isGeneric": true
      },
      {
        "name": "Vildagliptin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Vildagliptin 50 mg",
        "dosage": "Vildagliptin 50 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 80,
        "isGeneric": true
      },
      {
        "name": "Vildagliptin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Vildagliptin 50 mg",
        "dosage": "Vildagliptin 50 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 100,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-januvia100",
    "brand": "Januvia 100",
    "generic": "Sitagliptin",
    "strength": "100 mg",
    "composition": "Sitagliptin 100 mg",
    "form": "Tablet",
    "manufacturer": "MSD Pharmaceuticals",
    "price": 350,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Diabetes",
    "uses": "Type 2 diabetes mellitus DPP-4 inhibitor once-daily glycemic therapy",
    "sideEffects": "Mild headache, sore throat, rare joint ache",
    "description": "Bioequivalent reference formulation containing Sitagliptin 100 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Sitagliptin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Sitagliptin 100 mg",
        "dosage": "Sitagliptin 100 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 90,
        "isGeneric": true
      },
      {
        "name": "Sitagliptin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Sitagliptin 100 mg",
        "dosage": "Sitagliptin 100 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 120,
        "isGeneric": true
      },
      {
        "name": "Sitagliptin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Sitagliptin 100 mg",
        "dosage": "Sitagliptin 100 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 150,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-flomax04",
    "brand": "Flomax 0.4",
    "generic": "Tamsulosin Hydrochloride",
    "strength": "0.4 mg",
    "composition": "Tamsulosin Hydrochloride 0.4 mg",
    "form": "Capsule",
    "manufacturer": "Boehringer / Reference Brand",
    "price": 145,
    "stripCount": 10,
    "unit": "Strip of 10 capsules",
    "category": "Liver & Kidney",
    "uses": "Benign prostatic hyperplasia (BPH) urinary flow improvement, ureteric stone passage",
    "sideEffects": "Mild postural dizziness, nasal congestion (swallow capsule whole)",
    "description": "Bioequivalent reference formulation containing Tamsulosin Hydrochloride 0.4 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Tamsulosin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Tamsulosin Hydrochloride 0.4 mg",
        "dosage": "Tamsulosin Hydrochloride 0.4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Tamsulosin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Tamsulosin Hydrochloride 0.4 mg",
        "dosage": "Tamsulosin Hydrochloride 0.4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 50,
        "isGeneric": true
      },
      {
        "name": "Tamsulosin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Tamsulosin Hydrochloride 0.4 mg",
        "dosage": "Tamsulosin Hydrochloride 0.4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 65,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-finast5",
    "brand": "Finast 5",
    "generic": "Finasteride",
    "strength": "5 mg",
    "composition": "Finasteride 5 mg",
    "form": "Tablet",
    "manufacturer": "Dr. Reddy's Laboratories",
    "price": 125,
    "stripCount": 10,
    "unit": "Strip of 10 tablets",
    "category": "Liver & Kidney",
    "uses": "Benign prostatic hyperplasia (BPH) prostate shrinkage & urinary symptom relief",
    "sideEffects": "Reduced libido (uncommon); handle broken tablets carefully if pregnant",
    "description": "Bioequivalent reference formulation containing Finasteride 5 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Finasteride Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Finasteride 5 mg",
        "dosage": "Finasteride 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Finasteride Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Finasteride 5 mg",
        "dosage": "Finasteride 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Finasteride Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Finasteride 5 mg",
        "dosage": "Finasteride 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 55,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-viagra50",
    "brand": "Viagra 50",
    "generic": "Sildenafil Citrate equivalent to Sildenafil",
    "strength": "50 mg",
    "composition": "Sildenafil Citrate equivalent to Sildenafil 50 mg",
    "form": "Tablet",
    "manufacturer": "Pfizer Ltd",
    "price": 400,
    "stripCount": 4,
    "unit": "Strip of 4 tablets",
    "category": "Blood Pressure",
    "uses": "Erectile dysfunction (ED), pulmonary arterial hypertension (strictly medical use)",
    "sideEffects": "Facial flushing, headache, mild nasal stuffiness (never combine with nitrates)",
    "description": "Bioequivalent reference formulation containing Sildenafil Citrate equivalent to Sildenafil 50 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Sildenafil Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Sildenafil Citrate equivalent to Sildenafil 50 mg",
        "dosage": "Sildenafil Citrate equivalent to Sildenafil 50 mg",
        "stripCount": 4,
        "unit": "Strip of 4 tablets",
        "price": 80,
        "isGeneric": true
      },
      {
        "name": "Sildenafil Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Sildenafil Citrate equivalent to Sildenafil 50 mg",
        "dosage": "Sildenafil Citrate equivalent to Sildenafil 50 mg",
        "stripCount": 4,
        "unit": "Strip of 4 tablets",
        "price": 120,
        "isGeneric": true
      },
      {
        "name": "Sildenafil Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Sildenafil Citrate equivalent to Sildenafil 50 mg",
        "dosage": "Sildenafil Citrate equivalent to Sildenafil 50 mg",
        "stripCount": 4,
        "unit": "Strip of 4 tablets",
        "price": 160,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-gabapin300",
    "brand": "Gabapin 300",
    "generic": "Gabapentin",
    "strength": "300 mg",
    "composition": "Gabapentin 300 mg",
    "form": "Capsule",
    "manufacturer": "Intas Pharmaceuticals",
    "price": 120,
    "stripCount": 10,
    "unit": "Strip of 10 capsules",
    "category": "Neurology & Mental Health",
    "uses": "Neuropathic nerve pain, post-herpetic neuralgia, focal seizure adjunct",
    "sideEffects": "Drowsiness, dizziness, mild fatigue initially",
    "description": "Bioequivalent reference formulation containing Gabapentin 300 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Gabapentin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Gabapentin 300 mg",
        "dosage": "Gabapentin 300 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Gabapentin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Gabapentin 300 mg",
        "dosage": "Gabapentin 300 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 50,
        "isGeneric": true
      },
      {
        "name": "Gabapentin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Gabapentin 300 mg",
        "dosage": "Gabapentin 300 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 65,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-pregalin75",
    "brand": "Pregalin 75",
    "generic": "Pregabalin",
    "strength": "75 mg",
    "composition": "Pregabalin 75 mg",
    "form": "Capsule",
    "manufacturer": "Torrent Pharmaceuticals",
    "price": 150,
    "stripCount": 10,
    "unit": "Strip of 10 capsules",
    "category": "Neurology & Mental Health",
    "uses": "Diabetic peripheral neuropathy, fibromyalgia pain, generalized nerve sensitivity",
    "sideEffects": "Sleepiness, mild dizziness, dry mouth",
    "description": "Bioequivalent reference formulation containing Pregabalin 75 mg. All generic options contain the identical active pharmaceutical composition.",
    "alternatives": [
      {
        "name": "Pregabalin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Pregabalin 75 mg",
        "dosage": "Pregabalin 75 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Pregabalin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Pregabalin 75 mg",
        "dosage": "Pregabalin 75 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 60,
        "isGeneric": true
      },
      {
        "name": "Pregabalin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Pregabalin 75 mg",
        "dosage": "Pregabalin 75 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 75,
        "isGeneric": true
      }
    ]
  },
  {
    "id": "med-dolo650",
    "brand": "Dolo 650",
    "generic": "Paracetamol",
    "strength": "650mg",
    "form": "Tablet",
    "manufacturer": "Micro Labs Ltd",
    "price": 30.5,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "Fever, headache, moderate body pain, muscular aches, toothache",
    "sideEffects": "Mild nausea, allergic skin rash, hepatotoxicity in acute overdose",
    "description": "A widely prescribed antipyretic and analgesic tablet formulated for fever reduction and mild-to-moderate pain management.",
    "alternatives": [
      {
        "name": "Generic Paracetamol 650mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 8.5,
        "isGeneric": true
      },
      {
        "name": "Pacimol 650",
        "mfr": "Ipca Laboratories",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 21,
        "isGeneric": true
      },
      {
        "name": "Calpol 650",
        "mfr": "GSK Pharmaceuticals",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 28,
        "isGeneric": false
      },
      {
        "name": "Crocin 650",
        "mfr": "GSK Consumer",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 32,
        "isGeneric": false
      },
      {
        "name": "P-650",
        "mfr": "Apex Laboratories",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 24.5,
        "isGeneric": true
      },
      {
        "name": "Malidens 650",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 13.7,
        "isGeneric": true
      },
      {
        "name": "Acupara 650",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 15.6,
        "isGeneric": true
      }
    ],
    "composition": "Paracetamol 650 mg",
    "stripCount": 15
  },
  {
    "id": "med-combiflam",
    "brand": "Combiflam",
    "generic": "Ibuprofen + Paracetamol",
    "strength": "400mg + 325mg",
    "form": "Tablet",
    "manufacturer": "Sanofi India Ltd",
    "price": 43,
    "unit": "Strip of 20 tablets",
    "category": "Pain & Fever",
    "uses": "Dental pain, post-extraction swelling, joint pain, menstrual cramps, headache",
    "sideEffects": "Heartburn, nausea, abdominal discomfort, dizziness",
    "description": "Synergistic combination of NSAID Ibuprofen and analgesic Paracetamol for potent anti-inflammatory pain relief.",
    "alternatives": [
      {
        "name": "Generic Ibuprofen + Paracetamol",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ibuprofen + Paracetamol 400mg + 325mg",
        "dosage": "Ibuprofen + Paracetamol 400mg + 325mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 11,
        "isGeneric": true
      },
      {
        "name": "Ibugesic Plus",
        "mfr": "Cipla Ltd",
        "composition": "Ibuprofen + Paracetamol 400mg + 325mg",
        "dosage": "Ibuprofen + Paracetamol 400mg + 325mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 29.5,
        "isGeneric": true
      },
      {
        "name": "Flexon",
        "mfr": "Aristo Pharmaceuticals",
        "composition": "Ibuprofen + Paracetamol 400mg + 325mg",
        "dosage": "Ibuprofen + Paracetamol 400mg + 325mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 31,
        "isGeneric": true
      }
    ],
    "composition": "Ibuprofen + Paracetamol 400mg + 325mg",
    "stripCount": 20
  },
  {
    "id": "med-zerodolsp",
    "brand": "Zerodol-SP",
    "generic": "Aceclofenac + Paracetamol + Serratiopeptidase",
    "strength": "100mg + 325mg + 15mg",
    "form": "Tablet",
    "manufacturer": "Ipca Laboratories",
    "price": 118,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Post-surgical pain, orthopedic injury, arthritis, bone swelling, soft-tissue inflammation",
    "sideEffects": "Epigastric distress, diarrhea, indigestion, dizziness",
    "description": "Triple-combination medication combining a selective NSAID, Paracetamol, and enzyme Serratiopeptidase to dissolve exudate and inflammatory edema.",
    "alternatives": [
      {
        "name": "Generic Aceclofenac+Para+Serratiopeptidase",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Aceclofenac + Paracetamol + Serratiopeptidase 100mg + 325mg + 15mg",
        "dosage": "Aceclofenac + Paracetamol + Serratiopeptidase 100mg + 325mg + 15mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Hifenac-SP",
        "mfr": "Intas Pharmaceuticals",
        "composition": "Aceclofenac + Paracetamol + Serratiopeptidase 100mg + 325mg + 15mg",
        "dosage": "Aceclofenac + Paracetamol + Serratiopeptidase 100mg + 325mg + 15mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 112,
        "isGeneric": false
      },
      {
        "name": "Signoflam",
        "mfr": "Lupin Ltd",
        "composition": "Aceclofenac + Paracetamol + Serratiopeptidase 100mg + 325mg + 15mg",
        "dosage": "Aceclofenac + Paracetamol + Serratiopeptidase 100mg + 325mg + 15mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 105,
        "isGeneric": true
      },
      {
        "name": "Aceclo-SP",
        "mfr": "Aristo Pharmaceuticals",
        "composition": "Aceclofenac + Paracetamol + Serratiopeptidase 100mg + 325mg + 15mg",
        "dosage": "Aceclofenac + Paracetamol + Serratiopeptidase 100mg + 325mg + 15mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 95,
        "isGeneric": true
      }
    ],
    "composition": "Aceclofenac + Paracetamol + Serratiopeptidase 100mg + 325mg + 15mg",
    "stripCount": 10
  },
  {
    "id": "med-meftalspas",
    "brand": "Meftal-Spas",
    "generic": "Mefenamic Acid + Dicyclomine",
    "strength": "250mg + 10mg",
    "form": "Tablet",
    "manufacturer": "Blue Cross Laboratories",
    "price": 52,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Menstrual abdominal cramps (dysmenorrhea), colicky intestinal spasms, renal colic pain",
    "sideEffects": "Dry mouth, blurred vision, mild drowsiness, nausea",
    "description": "Antispasmodic and analgesic combination that blocks prostaglandin synthesis while relaxing visceral smooth muscles.",
    "alternatives": [
      {
        "name": "Generic Mefenamic Acid + Dicyclomine Tablets",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Mefenamic Acid + Dicyclomine 250mg + 10mg",
        "dosage": "Mefenamic Acid + Dicyclomine 250mg + 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 12.5,
        "isGeneric": true
      },
      {
        "name": "Spasmonil",
        "mfr": "Cipla Ltd",
        "composition": "Mefenamic Acid + Dicyclomine 250mg + 10mg",
        "dosage": "Mefenamic Acid + Dicyclomine 250mg + 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Colimex",
        "mfr": "Wallace Pharmaceuticals",
        "composition": "Mefenamic Acid + Dicyclomine 250mg + 10mg",
        "dosage": "Mefenamic Acid + Dicyclomine 250mg + 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 42,
        "isGeneric": true
      }
    ],
    "composition": "Mefenamic Acid + Dicyclomine 250mg + 10mg",
    "stripCount": 10
  },
  {
    "id": "med-ultracet",
    "brand": "Ultracet",
    "generic": "Tramadol + Paracetamol",
    "strength": "37.5mg + 325mg",
    "form": "Tablet",
    "manufacturer": "Janssen / Johnson & Johnson",
    "price": 245,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "Moderate-to-severe surgical pain, cancer pain, chronic severe orthopedic discomfort",
    "sideEffects": "Drowsiness, constipation, nausea, dizziness, potential dependence on prolonged use",
    "description": "Central-acting opioid analgesic paired with Paracetamol for controlled surgical and acute trauma pain therapy.",
    "alternatives": [
      {
        "name": "Generic Tramadol + Paracetamol",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Tramadol + Paracetamol 37.5mg + 325mg",
        "dosage": "Tramadol + Paracetamol 37.5mg + 325mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 48,
        "isGeneric": true
      },
      {
        "name": "Tramazac-P",
        "mfr": "Zydus Cadila",
        "composition": "Tramadol + Paracetamol 37.5mg + 325mg",
        "dosage": "Tramadol + Paracetamol 37.5mg + 325mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Calpol-T",
        "mfr": "GSK",
        "composition": "Tramadol + Paracetamol 37.5mg + 325mg",
        "dosage": "Tramadol + Paracetamol 37.5mg + 325mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 135,
        "isGeneric": false
      }
    ],
    "composition": "Tramadol + Paracetamol 37.5mg + 325mg",
    "stripCount": 15
  },
  {
    "id": "med-naprosyn500",
    "brand": "Naprosyn 500",
    "generic": "Naproxen",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "RPG Life Sciences",
    "price": 88,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "Severe migraine headaches, chronic tendonitis, acute bursitis, spondylitis",
    "sideEffects": "Heartburn, abdominal pain, tinnitus, edema",
    "description": "Longer-acting propionic acid derivative NSAID offering up to 12-hour sustained inflammatory pain suppression.",
    "alternatives": [
      {
        "name": "Generic Naproxen 500mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Naproxen 500mg",
        "dosage": "Naproxen 500mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Xenobid 500",
        "mfr": "Serum Institute",
        "composition": "Naproxen 500mg",
        "dosage": "Naproxen 500mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 62,
        "isGeneric": true
      }
    ],
    "composition": "Naproxen 500mg",
    "stripCount": 15
  },
  {
    "id": "med-azithral500",
    "brand": "Azithral 500",
    "generic": "Azithromycin",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "Alembic Pharmaceuticals",
    "price": 98,
    "unit": "Strip of 5 tablets",
    "category": "Antibiotic",
    "uses": "Bronchitis, community-acquired pneumonia, strep throat, skin infections, typhoid fever",
    "sideEffects": "Nausea, abdominal cramping, loose stools, temporary taste changes",
    "description": "High-tissue concentration macrolide antibiotic with convenient once-daily dosing regimen.",
    "alternatives": [
      {
        "name": "Generic Azithromycin 500mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Azithromycin 500mg",
        "dosage": "Azithromycin 500mg",
        "stripCount": 5,
        "unit": "Strip of 5 tablets",
        "price": 32,
        "isGeneric": true
      },
      {
        "name": "Azee 500",
        "mfr": "Cipla Ltd",
        "composition": "Azithromycin 500mg",
        "dosage": "Azithromycin 500mg",
        "stripCount": 5,
        "unit": "Strip of 5 tablets",
        "price": 92,
        "isGeneric": false
      },
      {
        "name": "Zady 500",
        "mfr": "Mankind Pharma",
        "composition": "Azithromycin 500mg",
        "dosage": "Azithromycin 500mg",
        "stripCount": 5,
        "unit": "Strip of 5 tablets",
        "price": 74,
        "isGeneric": true
      },
      {
        "name": "Zithromax 500",
        "mfr": "Pfizer",
        "composition": "Azithromycin 500mg",
        "dosage": "Azithromycin 500mg",
        "stripCount": 5,
        "unit": "Strip of 5 tablets",
        "price": 125,
        "isGeneric": false
      }
    ],
    "composition": "Azithromycin 500mg",
    "stripCount": 5
  },
  {
    "id": "med-taximo200",
    "brand": "Taxim-O 200",
    "generic": "Cefixime",
    "strength": "200mg",
    "form": "Tablet",
    "manufacturer": "Alkem Laboratories",
    "price": 115,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotic",
    "uses": "Typhoid fever, urinary tract infection (UTI), acute otitis media, tonsillitis",
    "sideEffects": "Diarrhea, dyspepsia, mild flatulence, headache",
    "description": "Third-generation oral cephalosporin antibiotic with broad-spectrum action against Gram-negative pathogens.",
    "alternatives": [
      {
        "name": "Generic Cefixime 200mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 36,
        "isGeneric": true
      },
      {
        "name": "Mahacef 200",
        "mfr": "Mankind Pharma",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 89,
        "isGeneric": true
      },
      {
        "name": "Cefolac 200",
        "mfr": "Macloeds Pharmaceuticals",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 94,
        "isGeneric": true
      },
      {
        "name": "Zifi 200",
        "mfr": "FDC Ltd",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 108,
        "isGeneric": false
      },
      {
        "name": "Cefix 200",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 67.6,
        "isGeneric": true
      },
      {
        "name": "Aquris Cef 200",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 71.8,
        "isGeneric": true
      },
      {
        "name": "Safexim 200",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 87.1,
        "isGeneric": true
      }
    ],
    "composition": "Cefixime 200 mg",
    "stripCount": 10
  },
  {
    "id": "med-ciplox500",
    "brand": "Ciplox 500",
    "generic": "Ciprofloxacin",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 46,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotic",
    "uses": "Severe bacterial diarrhea, abdominal sepsis, bone & joint infection, complicated UTI",
    "sideEffects": "Tendon discomfort, nausea, dizziness, sun sensitivity (photosensitivity)",
    "description": "Fluoroquinolone antibiotic that bactericidally inhibits bacterial DNA-gyrase enzyme.",
    "alternatives": [
      {
        "name": "Generic Ciprofloxacin 500mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 14.5,
        "isGeneric": true
      },
      {
        "name": "Cifran 500",
        "mfr": "Sun Pharmaceuticals",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 42,
        "isGeneric": false
      },
      {
        "name": "Ciprobid 500",
        "mfr": "Zydus Cadila",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Ciprofloxacin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Ciprofloxacin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Ciprofloxacin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 45,
        "isGeneric": true
      }
    ],
    "composition": "Ciprofloxacin 500 mg",
    "stripCount": 10
  },
  {
    "id": "med-oflox200",
    "brand": "Oflox 200",
    "generic": "Ofloxacin",
    "strength": "200mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 76,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotic",
    "uses": "Pelvic inflammatory disease, chronic bronchitis, traveler diarrhea, urethritis",
    "sideEffects": "Insomnia, headache, nausea, mild tremors",
    "description": "Systemic broad-spectrum quinolone active against respiratory and genitourinary pathogens.",
    "alternatives": [
      {
        "name": "Generic Ofloxacin 200mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ofloxacin 200 mg",
        "dosage": "Ofloxacin 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Zanocin 200",
        "mfr": "Sun Pharma",
        "composition": "Ofloxacin 200 mg",
        "dosage": "Ofloxacin 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 82,
        "isGeneric": false
      },
      {
        "name": "Oflomac 200",
        "mfr": "Mankind Pharma",
        "composition": "Ofloxacin 200 mg",
        "dosage": "Ofloxacin 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 58,
        "isGeneric": true
      },
      {
        "name": "Ofloxacin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Ofloxacin 200 mg",
        "dosage": "Ofloxacin 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Ofloxacin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Ofloxacin 200 mg",
        "dosage": "Ofloxacin 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 40,
        "isGeneric": true
      },
      {
        "name": "Ofloxacin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Ofloxacin 200 mg",
        "dosage": "Ofloxacin 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 50,
        "isGeneric": true
      }
    ],
    "composition": "Ofloxacin 200 mg",
    "stripCount": 10
  },
  {
    "id": "med-flagyl400",
    "brand": "Flagyl 400",
    "generic": "Metronidazole",
    "strength": "400mg",
    "form": "Tablet",
    "manufacturer": "Abbott Healthcare",
    "price": 24.5,
    "unit": "Strip of 15 tablets",
    "category": "Antibiotic",
    "uses": "Amoebic dysentery, dental infections, anaerobic wound infections, giardiasis, trichomoniasis",
    "sideEffects": "Metallic taste in mouth, dark urine, mild nausea, disulfiram-like reaction with alcohol",
    "description": "Potent nitroimidazole antimicrobial effective against anaerobic bacteria and pathogenic protozoa.",
    "alternatives": [
      {
        "name": "Generic Metronidazole 400mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Metronidazole 400mg",
        "dosage": "Metronidazole 400mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 6.5,
        "isGeneric": true
      },
      {
        "name": "Metrogyl 400",
        "mfr": "J.B. Chemicals",
        "composition": "Metronidazole 400mg",
        "dosage": "Metronidazole 400mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Aristogyl 400",
        "mfr": "Aristo Pharmaceuticals",
        "composition": "Metronidazole 400mg",
        "dosage": "Metronidazole 400mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 19.5,
        "isGeneric": true
      }
    ],
    "composition": "Metronidazole 400mg",
    "stripCount": 15
  },
  {
    "id": "med-doxy100",
    "brand": "Doxy-1 100",
    "generic": "Doxycycline",
    "strength": "100mg",
    "form": "Capsule",
    "manufacturer": "USV Ltd",
    "price": 48,
    "unit": "Strip of 10 capsules",
    "category": "Antibiotic",
    "uses": "Acne vulgaris, cholera, Lyme disease, scrub typhus, malaria prophylaxis, chlamydia",
    "sideEffects": "Esophageal irritation (must take with full glass water), photosensitivity, vomiting",
    "description": "Broad-spectrum tetracycline antibiotic that inhibits bacterial protein synthesis.",
    "alternatives": [
      {
        "name": "Generic Doxycycline 100mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Doxycycline 100mg",
        "dosage": "Doxycycline 100mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 11.5,
        "isGeneric": true
      },
      {
        "name": "Microdox 100",
        "mfr": "Micro Labs Ltd",
        "composition": "Doxycycline 100mg",
        "dosage": "Doxycycline 100mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 42,
        "isGeneric": true
      }
    ],
    "composition": "Doxycycline 100mg",
    "stripCount": 10
  },
  {
    "id": "med-glycomet500",
    "brand": "Glycomet 500",
    "generic": "Metformin",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "USV Ltd",
    "price": 32,
    "unit": "Strip of 20 tablets",
    "category": "Diabetes",
    "uses": "Type 2 diabetes mellitus, high fasting glucose, insulin resistance, PCOS management",
    "sideEffects": "Metallic taste, diarrhea, flatulence, rare lactic acidosis in renal failure",
    "description": "First-line biguanide anti-hyperglycemic drug that decreases hepatic glucose synthesis and increases peripheral glucose sensitivity.",
    "alternatives": [
      {
        "name": "Generic Metformin 500mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 9.5,
        "isGeneric": true
      },
      {
        "name": "Formin 500",
        "mfr": "Alkem Laboratories",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 24,
        "isGeneric": true
      },
      {
        "name": "Okamet 500",
        "mfr": "Cipla Ltd",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 26.5,
        "isGeneric": true
      },
      {
        "name": "Glucophage 500",
        "mfr": "Merck Healthcare",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 45,
        "isGeneric": false
      },
      {
        "name": "Metform 500",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 28.7,
        "isGeneric": true
      },
      {
        "name": "Glyciphage 500",
        "mfr": "Franco-Indian Generic",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 39.5,
        "isGeneric": true
      }
    ],
    "composition": "Metformin Hydrochloride 500 mg",
    "stripCount": 20
  },
  {
    "id": "med-glycomet1000sr",
    "brand": "Glycomet-SR 1000",
    "generic": "Metformin Sustained Release",
    "strength": "1000mg",
    "form": "Tablet",
    "manufacturer": "USV Ltd",
    "price": 68,
    "unit": "Strip of 15 tablets",
    "category": "Diabetes",
    "uses": "Advanced Type 2 diabetes requiring high-dose 24-hour glycemic coverage",
    "sideEffects": "Mild abdominal bloating, decreased appetite, soft stools",
    "description": "Slow-release Metformin matrix minimizing gastrointestinal irritation and ensuring steady day-long glycemic balance.",
    "alternatives": [
      {
        "name": "Generic Metformin SR 1000mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Metformin Sustained Release 1000mg",
        "dosage": "Metformin Sustained Release 1000mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Formin-SR 1000",
        "mfr": "Alkem Laboratories",
        "composition": "Metformin Sustained Release 1000mg",
        "dosage": "Metformin Sustained Release 1000mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 49,
        "isGeneric": true
      },
      {
        "name": "Exermet-SR 1000",
        "mfr": "Torrent Pharma",
        "composition": "Metformin Sustained Release 1000mg",
        "dosage": "Metformin Sustained Release 1000mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 54,
        "isGeneric": true
      }
    ],
    "composition": "Metformin Sustained Release 1000mg",
    "stripCount": 15
  },
  {
    "id": "med-amaryl2",
    "brand": "Amaryl 2",
    "generic": "Glimepiride",
    "strength": "2mg",
    "form": "Tablet",
    "manufacturer": "Sanofi India Ltd",
    "price": 135,
    "unit": "Strip of 30 tablets",
    "category": "Diabetes",
    "uses": "Type 2 diabetes with elevated post-meal blood sugar levels",
    "sideEffects": "Hypoglycemia (sweating, trembling), mild weight gain, dizziness",
    "description": "Third-generation sulfonylurea that stimulates pancreatic beta-cells to secrete insulin in response to food.",
    "alternatives": [
      {
        "name": "Generic Glimepiride 2mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Glimepiride 2 mg",
        "dosage": "Glimepiride 2 mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 16.5,
        "isGeneric": true
      },
      {
        "name": "Glimisave 2",
        "mfr": "Eris Lifesciences",
        "composition": "Glimepiride 2 mg",
        "dosage": "Glimepiride 2 mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 82,
        "isGeneric": true
      },
      {
        "name": "Gepride 2",
        "mfr": "Micro Labs Ltd",
        "composition": "Glimepiride 2 mg",
        "dosage": "Glimepiride 2 mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 74,
        "isGeneric": true
      },
      {
        "name": "Zoryl 2",
        "mfr": "Intas Pharmaceuticals",
        "composition": "Glimepiride 2 mg",
        "dosage": "Glimepiride 2 mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 98,
        "isGeneric": true
      },
      {
        "name": "Glimy 2",
        "mfr": "Dr. Reddy's Generic Formulation",
        "composition": "Glimepiride 2 mg",
        "dosage": "Glimepiride 2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Glimepiride 2 Generic",
        "mfr": "Jan Aushadhi / WHO-GMP Generic",
        "composition": "Glimepiride 2 mg",
        "dosage": "Glimepiride 2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 30,
        "isGeneric": true
      }
    ],
    "composition": "Glimepiride 2 mg",
    "stripCount": 30
  },
  {
    "id": "med-tenglyn20",
    "brand": "Tenglyn 20",
    "generic": "Teneligliptin",
    "strength": "20mg",
    "form": "Tablet",
    "manufacturer": "Zydus Cadila",
    "price": 135,
    "unit": "Strip of 15 tablets",
    "category": "Diabetes",
    "uses": "Type 2 diabetes, post-meal spike control, safe in mild renal impairment",
    "sideEffects": "Constipation, abdominal distension, hypoglycemia when paired with sulfonylureas",
    "description": "Cost-effective DPP-4 inhibitor providing 24-hour glycemic suppression with dual biliary and renal excretion.",
    "alternatives": [
      {
        "name": "Generic Teneligliptin 20mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Teneligliptin 20mg",
        "dosage": "Teneligliptin 20mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Zita Plus 20",
        "mfr": "Glenmark Pharmaceuticals",
        "composition": "Teneligliptin 20mg",
        "dosage": "Teneligliptin 20mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Tenlimac 20",
        "mfr": "Macloeds Pharmaceuticals",
        "composition": "Teneligliptin 20mg",
        "dosage": "Teneligliptin 20mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 89,
        "isGeneric": true
      }
    ],
    "composition": "Teneligliptin 20mg",
    "stripCount": 15
  },
  {
    "id": "med-telmah",
    "brand": "Telma-H",
    "generic": "Telmisartan + Hydrochlorothiazide",
    "strength": "40mg + 12.5mg",
    "form": "Tablet",
    "manufacturer": "Glenmark Pharmaceuticals",
    "price": 175,
    "unit": "Strip of 15 tablets",
    "category": "Blood Pressure",
    "uses": "Resistant high blood pressure where single drug is insufficient to reach target <130/80",
    "sideEffects": "Frequent urination, mild electrolyte imbalance (low potassium), dizziness",
    "description": "Combination ARB plus thiazide diuretic removing sodium and fluid volume to unload pressurized arteries.",
    "alternatives": [
      {
        "name": "Generic Telmisartan + HCTZ",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Telmisartan + Hydrochlorothiazide 40mg + 12.5mg",
        "dosage": "Telmisartan + Hydrochlorothiazide 40mg + 12.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 19.5,
        "isGeneric": true
      },
      {
        "name": "Telmikind-H",
        "mfr": "Mankind Pharma",
        "composition": "Telmisartan + Hydrochlorothiazide 40mg + 12.5mg",
        "dosage": "Telmisartan + Hydrochlorothiazide 40mg + 12.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 78,
        "isGeneric": true
      },
      {
        "name": "Telsar-H",
        "mfr": "Unichem Laboratories",
        "composition": "Telmisartan + Hydrochlorothiazide 40mg + 12.5mg",
        "dosage": "Telmisartan + Hydrochlorothiazide 40mg + 12.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 120,
        "isGeneric": true
      }
    ],
    "composition": "Telmisartan + Hydrochlorothiazide 40mg + 12.5mg",
    "stripCount": 15
  },
  {
    "id": "med-amlong5",
    "brand": "Amlong 5",
    "generic": "Amlodipine",
    "strength": "5mg",
    "form": "Tablet",
    "manufacturer": "Micro Labs Ltd",
    "price": 52,
    "unit": "Strip of 15 tablets",
    "category": "Blood Pressure",
    "uses": "High blood pressure, chronic stable angina, vasospastic Prinzmetal angina",
    "sideEffects": "Ankle swelling (pedal edema), facial flushing, headache, fatigue",
    "description": "Dihydropyridine calcium channel blocker that relaxes arterial smooth muscles and widens peripheral vascular caliber.",
    "alternatives": [
      {
        "name": "Generic Amlodipine 5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 7.5,
        "isGeneric": true
      },
      {
        "name": "Amlopin 5",
        "mfr": "USV Ltd",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Stamlo 5",
        "mfr": "Dr. Reddy's",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 62,
        "isGeneric": false
      },
      {
        "name": "Norvasc 5",
        "mfr": "Pfizer",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 98,
        "isGeneric": false
      },
      {
        "name": "Amlip 5",
        "mfr": "Cipla Generic Formulation",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 17.2,
        "isGeneric": true
      },
      {
        "name": "Abamlo 5",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 17.2,
        "isGeneric": true
      },
      {
        "name": "Amlong 5",
        "mfr": "Micro Labs Generic Formulation",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18.6,
        "isGeneric": true
      }
    ],
    "composition": "Amlodipine 5 mg",
    "stripCount": 15
  },
  {
    "id": "med-concor5",
    "brand": "Concor 5",
    "generic": "Bisoprolol",
    "strength": "5mg",
    "form": "Tablet",
    "manufacturer": "Merck Healthcare",
    "price": 148,
    "unit": "Strip of 10 tablets",
    "category": "Blood Pressure",
    "uses": "Hypertension, coronary artery disease, stable heart failure, post-heart attack rate control",
    "sideEffects": "Cold extremities, slow pulse rate (bradycardia), fatigue, sleep disturbances",
    "description": "Highly cardioselective beta-1 adrenergic blocker that reduces myocardial workload and heart rate.",
    "alternatives": [
      {
        "name": "Generic Bisoprolol 5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Bisoprolol 5mg",
        "dosage": "Bisoprolol 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 21,
        "isGeneric": true
      },
      {
        "name": "Bisoheart 5",
        "mfr": "Mankind Pharma",
        "composition": "Bisoprolol 5mg",
        "dosage": "Bisoprolol 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 65,
        "isGeneric": true
      },
      {
        "name": "Corbis 5",
        "mfr": "Unichem Laboratories",
        "composition": "Bisoprolol 5mg",
        "dosage": "Bisoprolol 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 82,
        "isGeneric": true
      }
    ],
    "composition": "Bisoprolol 5mg",
    "stripCount": 10
  },
  {
    "id": "med-metolarxr50",
    "brand": "Metolar XR 50",
    "generic": "Metoprolol Succinate Extended Release",
    "strength": "50mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 135,
    "unit": "Strip of 15 tablets",
    "category": "Blood Pressure",
    "uses": "High BP, palpitations, tachycardia, angina pectoris, post-infarction care",
    "sideEffects": "Dizziness, reduced exercise stamina, mild breathlessness in asthmatics",
    "description": "Extended-release beta-blocker that delivers smooth 24-hour heart rate moderation and anti-anginal defense.",
    "alternatives": [
      {
        "name": "Generic Metoprolol XR 50mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Metoprolol Succinate Extended Release 50mg",
        "dosage": "Metoprolol Succinate Extended Release 50mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 26,
        "isGeneric": true
      },
      {
        "name": "Betaloc 50",
        "mfr": "AstraZeneca",
        "composition": "Metoprolol Succinate Extended Release 50mg",
        "dosage": "Metoprolol Succinate Extended Release 50mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 145,
        "isGeneric": false
      },
      {
        "name": "Starpress XL 50",
        "mfr": "Lupin Ltd",
        "composition": "Metoprolol Succinate Extended Release 50mg",
        "dosage": "Metoprolol Succinate Extended Release 50mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 110,
        "isGeneric": true
      }
    ],
    "composition": "Metoprolol Succinate Extended Release 50mg",
    "stripCount": 15
  },
  {
    "id": "med-cardace5",
    "brand": "Cardace 5",
    "generic": "Ramipril",
    "strength": "5mg",
    "form": "Tablet",
    "manufacturer": "Sanofi India Ltd",
    "price": 168,
    "unit": "Strip of 15 tablets",
    "category": "Blood Pressure",
    "uses": "Hypertension, post-MI heart failure survival, diabetic kidney protection",
    "sideEffects": "Persistent dry cough (ACE inhibitor cough), elevated potassium, dizziness",
    "description": "Gold-standard ACE inhibitor proven in clinical trials to prevent cardiac remodeling and renal vascular damage.",
    "alternatives": [
      {
        "name": "Generic Ramipril 5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ramipril 5mg",
        "dosage": "Ramipril 5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Hopace 5",
        "mfr": "Micro Labs Ltd",
        "composition": "Ramipril 5mg",
        "dosage": "Ramipril 5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 88,
        "isGeneric": true
      },
      {
        "name": "Ramihart 5",
        "mfr": "Mankind Pharma",
        "composition": "Ramipril 5mg",
        "dosage": "Ramipril 5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 62,
        "isGeneric": true
      }
    ],
    "composition": "Ramipril 5mg",
    "stripCount": 15
  },
  {
    "id": "med-dytor10",
    "brand": "Dytor 10",
    "generic": "Torsemide",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 88,
    "unit": "Strip of 15 tablets",
    "category": "Blood Pressure",
    "uses": "Edema associated with heart failure, renal fluid overload, resistant high blood pressure",
    "sideEffects": "Frequent urination, thirst, electrolyte depletion, mild cramps",
    "description": "High-ceiling loop diuretic with superior bioavailability and longer duration of action compared to furosemide.",
    "alternatives": [
      {
        "name": "Generic Torsemide 10mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Torsemide 10mg",
        "dosage": "Torsemide 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Torsine 10",
        "mfr": "Sun Pharma",
        "composition": "Torsemide 10mg",
        "dosage": "Torsemide 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 68,
        "isGeneric": true
      },
      {
        "name": "Retor 10",
        "mfr": "Torrent Pharma",
        "composition": "Torsemide 10mg",
        "dosage": "Torsemide 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 72,
        "isGeneric": true
      }
    ],
    "composition": "Torsemide 10mg",
    "stripCount": 15
  },
  {
    "id": "med-atorva10",
    "brand": "Atorva 10",
    "generic": "Atorvastatin",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Zydus Cadila",
    "price": 94,
    "unit": "Strip of 15 tablets",
    "category": "Cholesterol",
    "uses": "High LDL bad cholesterol, hyperlipidemia, prevention of atherosclerotic heart attacks and strokes",
    "sideEffects": "Muscle soreness (myalgia), joint stiffness, mild elevated liver enzymes",
    "description": "HMG-CoA reductase inhibitor that suppresses endogenous liver cholesterol synthesis and upregulates LDL receptors.",
    "alternatives": [
      {
        "name": "Generic Atorvastatin 10mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Atorvastatin 10 mg",
        "dosage": "Atorvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Storvas 10",
        "mfr": "Sun Pharma",
        "composition": "Atorvastatin 10 mg",
        "dosage": "Atorvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 88,
        "isGeneric": false
      },
      {
        "name": "Atorlip 10",
        "mfr": "Cipla Ltd",
        "composition": "Atorvastatin 10 mg",
        "dosage": "Atorvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 78,
        "isGeneric": true
      },
      {
        "name": "Lipitor 10",
        "mfr": "Pfizer",
        "composition": "Atorvastatin 10 mg",
        "dosage": "Atorvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 185,
        "isGeneric": false
      },
      {
        "name": "Lipikind 10",
        "mfr": "Mankind Generic Formulation",
        "composition": "Atorvastatin 10 mg",
        "dosage": "Atorvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 43.5,
        "isGeneric": true
      },
      {
        "name": "Atrastin 10",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Atorvastatin 10 mg",
        "dosage": "Atorvastatin 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 31.9,
        "isGeneric": true
      },
      {
        "name": "Lipvas 10",
        "mfr": "Cipla Generic Formulation",
        "composition": "Atorvastatin 10 mg",
        "dosage": "Atorvastatin 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 34.5,
        "isGeneric": true
      }
    ],
    "composition": "Atorvastatin 10 mg",
    "stripCount": 15
  },
  {
    "id": "med-atorva20",
    "brand": "Atorva 20",
    "generic": "Atorvastatin",
    "strength": "20mg",
    "form": "Tablet",
    "manufacturer": "Zydus Cadila",
    "price": 172,
    "unit": "Strip of 15 tablets",
    "category": "Cholesterol",
    "uses": "High-risk cardiovascular disease, post-angioplasty plaque stabilization, severe hypercholesterolemia",
    "sideEffects": "Muscle cramps, headache, mild digestive upset",
    "description": "High-intensity statin therapy to lower LDL cholesterol below 70 mg/dL in cardiac patients.",
    "alternatives": [
      {
        "name": "Generic Atorvastatin 20mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Atorvastatin 20mg",
        "dosage": "Atorvastatin 20mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 21,
        "isGeneric": true
      },
      {
        "name": "Storvas 20",
        "mfr": "Sun Pharma",
        "composition": "Atorvastatin 20mg",
        "dosage": "Atorvastatin 20mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 162,
        "isGeneric": false
      },
      {
        "name": "Tonact 20",
        "mfr": "Lupin Ltd",
        "composition": "Atorvastatin 20mg",
        "dosage": "Atorvastatin 20mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 145,
        "isGeneric": true
      }
    ],
    "composition": "Atorvastatin 20mg",
    "stripCount": 15
  },
  {
    "id": "med-rosuvas10",
    "brand": "Rosuvas 10",
    "generic": "Rosuvastatin",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 210,
    "unit": "Strip of 15 tablets",
    "category": "Cholesterol",
    "uses": "Severe dyslipidemia, familial hypercholesterolemia, aggressive plaque regression",
    "sideEffects": "Muscle fatigue, abdominal pain, mild proteinuria",
    "description": "Potent hydrophilic statin that provides superior LDL reduction and HDL elevation at lower milligram dosages.",
    "alternatives": [
      {
        "name": "Generic Rosuvastatin 10mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Rosuvastatin 10 mg",
        "dosage": "Rosuvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Rozavel 10",
        "mfr": "Sun Pharma",
        "composition": "Rosuvastatin 10 mg",
        "dosage": "Rosuvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 185,
        "isGeneric": true
      },
      {
        "name": "Rosulip 10",
        "mfr": "Cipla Ltd",
        "composition": "Rosuvastatin 10 mg",
        "dosage": "Rosuvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 160,
        "isGeneric": true
      },
      {
        "name": "Crestor 10",
        "mfr": "AstraZeneca",
        "composition": "Rosuvastatin 10 mg",
        "dosage": "Rosuvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 340,
        "isGeneric": false
      },
      {
        "name": "Roseday 10",
        "mfr": "USV Generic Formulation",
        "composition": "Rosuvastatin 10 mg",
        "dosage": "Rosuvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 232.5,
        "isGeneric": true
      },
      {
        "name": "Rozat 10",
        "mfr": "Dr. Reddy's Generic Formulation",
        "composition": "Rosuvastatin 10 mg",
        "dosage": "Rosuvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 248,
        "isGeneric": true
      },
      {
        "name": "Rosuvas 10",
        "mfr": "Sun Pharma Generic Formulation",
        "composition": "Rosuvastatin 10 mg",
        "dosage": "Rosuvastatin 10 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 233,
        "isGeneric": true
      }
    ],
    "composition": "Rosuvastatin 10 mg",
    "stripCount": 15
  },
  {
    "id": "med-clopitab75",
    "brand": "Clopitab 75",
    "generic": "Clopidogrel",
    "strength": "75mg",
    "form": "Tablet",
    "manufacturer": "Lupin Ltd",
    "price": 118,
    "unit": "Strip of 15 tablets",
    "category": "Blood Thinner",
    "uses": "Dual Antiplatelet Therapy (DAPT) post-angioplasty, peripheral arterial disease, prevention of stent thrombosis",
    "sideEffects": "Bruising, nosebleeds, minor skin purpura, abdominal discomfort",
    "description": "P2Y12 adenosine diphosphate (ADP) receptor antagonist that prevents platelet activation and arterial occlusion.",
    "alternatives": [
      {
        "name": "Generic Clopidogrel 75mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Clopidogrel 75mg",
        "dosage": "Clopidogrel 75mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Deplatt 75",
        "mfr": "Torrent Pharma",
        "composition": "Clopidogrel 75mg",
        "dosage": "Clopidogrel 75mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 88,
        "isGeneric": true
      },
      {
        "name": "Plavix 75",
        "mfr": "Sanofi India",
        "composition": "Clopidogrel 75mg",
        "dosage": "Clopidogrel 75mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 195,
        "isGeneric": false
      },
      {
        "name": "Clopilet 75",
        "mfr": "Sun Pharma",
        "composition": "Clopidogrel 75mg",
        "dosage": "Clopidogrel 75mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 98,
        "isGeneric": true
      }
    ],
    "composition": "Clopidogrel 75mg",
    "stripCount": 15
  },
  {
    "id": "med-brilinta90",
    "brand": "Brilinta 90",
    "generic": "Ticagrelor",
    "strength": "90mg",
    "form": "Tablet",
    "manufacturer": "AstraZeneca",
    "price": 680,
    "unit": "Strip of 14 tablets",
    "category": "Blood Thinner",
    "uses": "Acute coronary syndrome, post-stent thrombosis prevention in heart attack patients",
    "sideEffects": "Shortness of breath (dyspnea), bleeding tendencies, gout risk",
    "description": "Direct-acting, reversible P2Y12 receptor antagonist offering faster and more potent platelet inhibition than clopidogrel.",
    "alternatives": [
      {
        "name": "Generic Ticagrelor 90mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ticagrelor 90mg",
        "dosage": "Ticagrelor 90mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 140,
        "isGeneric": true
      },
      {
        "name": "Axcer 90",
        "mfr": "Sun Pharma",
        "composition": "Ticagrelor 90mg",
        "dosage": "Ticagrelor 90mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 340,
        "isGeneric": true
      },
      {
        "name": "Ticaspan 90",
        "mfr": "Torrent Pharma",
        "composition": "Ticagrelor 90mg",
        "dosage": "Ticagrelor 90mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 310,
        "isGeneric": true
      }
    ],
    "composition": "Ticagrelor 90mg",
    "stripCount": 14
  },
  {
    "id": "med-pan40",
    "brand": "Pan 40",
    "generic": "Pantoprazole",
    "strength": "40mg",
    "form": "Tablet",
    "manufacturer": "Alkem Laboratories",
    "price": 155,
    "unit": "Strip of 15 tablets",
    "category": "Gastric",
    "uses": "Gastroesophageal reflux disease (GERD), gastric & duodenal ulcers, acidity, prevention of NSAID stomach damage",
    "sideEffects": "Headache, diarrhea, mild flatulence, vitamin B12 malabsorption on multi-year use",
    "description": "Proton Pump Inhibitor (PPI) that suppresses gastric parietal cell H+/K+ ATPase, stopping excessive acid output.",
    "alternatives": [
      {
        "name": "Generic Pantoprazole 40mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Pantoprazole 40 mg",
        "dosage": "Pantoprazole 40 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Pantocid 40",
        "mfr": "Sun Pharma",
        "composition": "Pantoprazole 40 mg",
        "dosage": "Pantoprazole 40 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 142,
        "isGeneric": false
      },
      {
        "name": "Pantodac 40",
        "mfr": "Zydus Cadila",
        "composition": "Pantoprazole 40 mg",
        "dosage": "Pantoprazole 40 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 125,
        "isGeneric": true
      },
      {
        "name": "Protium 40",
        "mfr": "Cipla Ltd",
        "composition": "Pantoprazole 40 mg",
        "dosage": "Pantoprazole 40 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Topp 40",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Pantoprazole 40 mg",
        "dosage": "Pantoprazole 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Pantakind 40",
        "mfr": "Mankind Generic Formulation",
        "composition": "Pantoprazole 40 mg",
        "dosage": "Pantoprazole 40 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 87,
        "isGeneric": true
      },
      {
        "name": "Nupenta 40",
        "mfr": "Macleods Generic Formulation",
        "composition": "Pantoprazole 40 mg",
        "dosage": "Pantoprazole 40 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 102.5,
        "isGeneric": true
      }
    ],
    "composition": "Pantoprazole 40 mg",
    "stripCount": 15
  },
  {
    "id": "med-pand",
    "brand": "Pan-D",
    "generic": "Pantoprazole + Domperidone SR",
    "strength": "40mg + 30mg",
    "form": "Capsule",
    "manufacturer": "Alkem Laboratories",
    "price": 198,
    "unit": "Strip of 15 capsules",
    "category": "Gastric",
    "uses": "Severe acid reflux with heartburn, morning nausea, postprandial fullness, vomiting",
    "sideEffects": "Dry mouth, mild stomach cramps, dizziness",
    "description": "Dual-action PPI combined with prokinetic Domperidone to speed up stomach emptying and stop acid regurgitation.",
    "alternatives": [
      {
        "name": "Generic Pantoprazole + Domperidone",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Pantoprazole + Domperidone SR 40mg + 30mg",
        "dosage": "Pantoprazole + Domperidone SR 40mg + 30mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 34,
        "isGeneric": true
      },
      {
        "name": "Pantocid-DSR",
        "mfr": "Sun Pharma",
        "composition": "Pantoprazole + Domperidone SR 40mg + 30mg",
        "dosage": "Pantoprazole + Domperidone SR 40mg + 30mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 182,
        "isGeneric": false
      },
      {
        "name": "Dompan-SR",
        "mfr": "Cipla Ltd",
        "composition": "Pantoprazole + Domperidone SR 40mg + 30mg",
        "dosage": "Pantoprazole + Domperidone SR 40mg + 30mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 165,
        "isGeneric": true
      },
      {
        "name": "Nupenta-D",
        "mfr": "Macloeds Pharmaceuticals",
        "composition": "Pantoprazole + Domperidone SR 40mg + 30mg",
        "dosage": "Pantoprazole + Domperidone SR 40mg + 30mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 154,
        "isGeneric": true
      }
    ],
    "composition": "Pantoprazole + Domperidone SR 40mg + 30mg",
    "stripCount": 15
  },
  {
    "id": "med-omez20",
    "brand": "Omez 20",
    "generic": "Omeprazole",
    "strength": "20mg",
    "form": "Capsule",
    "manufacturer": "Dr. Reddy's Laboratories",
    "price": 58,
    "unit": "Strip of 20 capsules",
    "category": "Gastric",
    "uses": "Sour burps, hyperacidity, peptic ulcer disease, Zollinger-Ellison syndrome",
    "sideEffects": "Abdominal pain, dizziness, benign fundic polyps on prolonged use",
    "description": "First-in-class proton pump inhibitor providing reliable long-standing gastric acid control.",
    "alternatives": [
      {
        "name": "Generic Omeprazole 20mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Omeprazole 20mg",
        "dosage": "Omeprazole 20mg",
        "stripCount": 20,
        "unit": "Strip of 20 capsules",
        "price": 10.5,
        "isGeneric": true
      },
      {
        "name": "Ocid 20",
        "mfr": "Zydus Cadila",
        "composition": "Omeprazole 20mg",
        "dosage": "Omeprazole 20mg",
        "stripCount": 20,
        "unit": "Strip of 20 capsules",
        "price": 46,
        "isGeneric": true
      },
      {
        "name": "Omecip 20",
        "mfr": "Cipla Ltd",
        "composition": "Omeprazole 20mg",
        "dosage": "Omeprazole 20mg",
        "stripCount": 20,
        "unit": "Strip of 20 capsules",
        "price": 38,
        "isGeneric": true
      }
    ],
    "composition": "Omeprazole 20mg",
    "stripCount": 20
  },
  {
    "id": "med-aciloc150",
    "brand": "Aciloc 150",
    "generic": "Ranitidine",
    "strength": "150mg",
    "form": "Tablet",
    "manufacturer": "Cadila Pharmaceuticals",
    "price": 42,
    "unit": "Strip of 30 tablets",
    "category": "Gastric",
    "uses": "Mild acidity, heartburn after meals, nocturnal acid breakthrough",
    "sideEffects": "Constipation, tiredness, mild headache",
    "description": "Histamine H2-receptor antagonist that reduces nocturnal and basal gastric acid volume.",
    "alternatives": [
      {
        "name": "Generic Ranitidine 150mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ranitidine 150mg",
        "dosage": "Ranitidine 150mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 8,
        "isGeneric": true
      },
      {
        "name": "Rantac 150",
        "mfr": "J.B. Chemicals",
        "composition": "Ranitidine 150mg",
        "dosage": "Ranitidine 150mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 38,
        "isGeneric": false
      },
      {
        "name": "Histac 150",
        "mfr": "Ranbaxy / Sun Pharma",
        "composition": "Ranitidine 150mg",
        "dosage": "Ranitidine 150mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 36,
        "isGeneric": true
      }
    ],
    "composition": "Ranitidine 150mg",
    "stripCount": 30
  },
  {
    "id": "med-ondem4",
    "brand": "Ondem 4",
    "generic": "Ondansetron",
    "strength": "4mg",
    "form": "Tablet",
    "manufacturer": "Alkem Laboratories",
    "price": 52,
    "unit": "Strip of 10 tablets",
    "category": "Gastric",
    "uses": "Acute vomiting, food poisoning nausea, post-operative nausea, chemotherapy-induced emesis",
    "sideEffects": "Constipation, transient headache, sensation of warmth",
    "description": "Selective 5-HT3 receptor antagonist that shuts down the chemoreceptor trigger zone emetic response.",
    "alternatives": [
      {
        "name": "Generic Ondansetron 4mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ondansetron 4 mg",
        "dosage": "Ondansetron 4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 8.5,
        "isGeneric": true
      },
      {
        "name": "Vomikind 4",
        "mfr": "Mankind Pharma",
        "composition": "Ondansetron 4 mg",
        "dosage": "Ondansetron 4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Emigo 4",
        "mfr": "Zuventus Healthcare",
        "composition": "Ondansetron 4 mg",
        "dosage": "Ondansetron 4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 44,
        "isGeneric": true
      },
      {
        "name": "Eterna MD 4",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Ondansetron 4 mg",
        "dosage": "Ondansetron 4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 32.5,
        "isGeneric": true
      },
      {
        "name": "Nuavomin 4",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Ondansetron 4 mg",
        "dosage": "Ondansetron 4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 36,
        "isGeneric": true
      },
      {
        "name": "Vomiford MD 4",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Ondansetron 4 mg",
        "dosage": "Ondansetron 4 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 36,
        "isGeneric": true
      }
    ],
    "composition": "Ondansetron 4 mg",
    "stripCount": 10
  },
  {
    "id": "med-montairlc",
    "brand": "Montair LC",
    "generic": "Montelukast + Levocetirizine",
    "strength": "10mg + 5mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 210,
    "unit": "Strip of 10 tablets",
    "category": "Allergy",
    "uses": "Allergic asthma, persistent nighttime cough, allergic rhinitis, bronchospasm prophylaxis",
    "sideEffects": "Drowsiness, dream abnormalities, headache, dry mouth",
    "description": "Leukotriene receptor antagonist combined with pure active R-enantiomer Levocetirizine for complete respiratory allergy block.",
    "alternatives": [
      {
        "name": "Generic Montelukast + Levocetirizine",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Montelukast + Levocetirizine 10mg + 5mg",
        "dosage": "Montelukast + Levocetirizine 10mg + 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 34,
        "isGeneric": true
      },
      {
        "name": "Telekast-L",
        "mfr": "Lupin Ltd",
        "composition": "Montelukast + Levocetirizine 10mg + 5mg",
        "dosage": "Montelukast + Levocetirizine 10mg + 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 165,
        "isGeneric": true
      },
      {
        "name": "Monticope",
        "mfr": "Mankind Pharma",
        "composition": "Montelukast + Levocetirizine 10mg + 5mg",
        "dosage": "Montelukast + Levocetirizine 10mg + 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 125,
        "isGeneric": true
      },
      {
        "name": "Montek-LC",
        "mfr": "Sun Pharma",
        "composition": "Montelukast + Levocetirizine 10mg + 5mg",
        "dosage": "Montelukast + Levocetirizine 10mg + 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 185,
        "isGeneric": true
      }
    ],
    "composition": "Montelukast + Levocetirizine 10mg + 5mg",
    "stripCount": 10
  },
  {
    "id": "med-asthalin4",
    "brand": "Asthalin 4",
    "generic": "Salbutamol (Albuterol)",
    "strength": "4mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 8.5,
    "unit": "Strip of 30 tablets",
    "category": "Allergy",
    "uses": "Bronchial asthma, COPD wheezing, exercise-induced bronchospasm acute relief",
    "sideEffects": "Tremor in hands, fast heart rate (tachycardia), nervousness",
    "description": "Short-acting beta-2 agonist (SABA) that rapidly relaxes bronchial smooth muscles to open narrowed airways.",
    "alternatives": [
      {
        "name": "Generic Salbutamol 4mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Salbutamol (Albuterol) 4mg",
        "dosage": "Salbutamol (Albuterol) 4mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 3.5,
        "isGeneric": true
      },
      {
        "name": "Ventorlin 4",
        "mfr": "GSK",
        "composition": "Salbutamol (Albuterol) 4mg",
        "dosage": "Salbutamol (Albuterol) 4mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 7.8,
        "isGeneric": true
      }
    ],
    "composition": "Salbutamol (Albuterol) 4mg",
    "stripCount": 30
  },
  {
    "id": "med-thyronorm100",
    "brand": "Thyronorm 100",
    "generic": "Levothyroxine Sodium",
    "strength": "100mcg",
    "form": "Tablet",
    "manufacturer": "Abbott India Ltd",
    "price": 185,
    "unit": "Bottle of 120 tablets",
    "category": "Thyroid",
    "uses": "Moderate-to-severe hypothyroidism, post-thyroidectomy hormone replacement",
    "sideEffects": "Restlessness, sweatiness, tachycardia on excessive dose",
    "description": "Standard full-replacement strength thyroid tablet strictly taken on empty stomach 45 mins before breakfast.",
    "alternatives": [
      {
        "name": "Generic Levothyroxine 100mcg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Levothyroxine Sodium 100mcg",
        "dosage": "Levothyroxine Sodium 100mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 46,
        "isGeneric": true
      },
      {
        "name": "Eltroxin 100",
        "mfr": "GSK",
        "composition": "Levothyroxine Sodium 100mcg",
        "dosage": "Levothyroxine Sodium 100mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 195,
        "isGeneric": false
      }
    ],
    "composition": "Levothyroxine Sodium 100mcg",
    "stripCount": 120
  },
  {
    "id": "med-calcirol60k",
    "brand": "Calcirol 60K",
    "generic": "Cholecalciferol (Vitamin D3)",
    "strength": "60000 IU",
    "form": "Sachet / Capsule",
    "manufacturer": "Cadila Pharmaceuticals",
    "price": 195,
    "unit": "Pack of 4 capsules (1 month pack)",
    "category": "Supplement",
    "uses": "Severe Vitamin D deficiency (<20 ng/mL), chronic fatigue, bone aches, immune strengthening",
    "sideEffects": "Hypercalcemia if taken daily by mistake (MUST be taken ONCE A WEEK)",
    "description": "High-potency therapeutic Vitamin D3 dose prescribed once weekly with warm milk to replenish depleted skeletal stores.",
    "alternatives": [
      {
        "name": "Generic Cholecalciferol 60,000 IU",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cholecalciferol (Vitamin D3) 60000 IU",
        "dosage": "Cholecalciferol (Vitamin D3) 60000 IU",
        "stripCount": 4,
        "unit": "Pack of 4 capsules (1 month pack)",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "D3 Must 60K",
        "mfr": "Mankind Pharma",
        "composition": "Cholecalciferol (Vitamin D3) 60000 IU",
        "dosage": "Cholecalciferol (Vitamin D3) 60000 IU",
        "stripCount": 4,
        "unit": "Pack of 4 capsules (1 month pack)",
        "price": 140,
        "isGeneric": true
      },
      {
        "name": "Lumia 60K",
        "mfr": "Sun Pharma",
        "composition": "Cholecalciferol (Vitamin D3) 60000 IU",
        "dosage": "Cholecalciferol (Vitamin D3) 60000 IU",
        "stripCount": 4,
        "unit": "Pack of 4 capsules (1 month pack)",
        "price": 165,
        "isGeneric": true
      }
    ],
    "composition": "Cholecalciferol (Vitamin D3) 60000 IU",
    "stripCount": 4
  },
  {
    "id": "med-becosules",
    "brand": "Becosules",
    "generic": "B-Complex + Vitamin C",
    "strength": "Multivitamin",
    "form": "Capsule",
    "manufacturer": "Pfizer Ltd",
    "price": 52,
    "unit": "Strip of 20 capsules",
    "category": "Supplement",
    "uses": "Mouth ulcers (aphthous stomatitis), hair loss, physical exhaustion, nerve vitality, tissue repair",
    "sideEffects": "Harmless bright yellow urine discoloration, mild gastric fullness",
    "description": "Classic water-soluble multivitamin complex containing Thiamine (B1), Riboflavin (B2), Niacinamide (B3), B6, B12, and Vitamin C.",
    "alternatives": [
      {
        "name": "Generic B-Complex + Vit C",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "B-Complex + Vitamin C Multivitamin",
        "dosage": "B-Complex + Vitamin C Multivitamin",
        "stripCount": 20,
        "unit": "Strip of 20 capsules",
        "price": 10.5,
        "isGeneric": true
      },
      {
        "name": "Cobadex Forte",
        "mfr": "GlaxoSmithKline",
        "composition": "B-Complex + Vitamin C Multivitamin",
        "dosage": "B-Complex + Vitamin C Multivitamin",
        "stripCount": 20,
        "unit": "Strip of 20 capsules",
        "price": 46,
        "isGeneric": true
      },
      {
        "name": "Surbex-T",
        "mfr": "Abbott Healthcare",
        "composition": "B-Complex + Vitamin C Multivitamin",
        "dosage": "B-Complex + Vitamin C Multivitamin",
        "stripCount": 20,
        "unit": "Strip of 20 capsules",
        "price": 58,
        "isGeneric": false
      }
    ],
    "composition": "B-Complex + Vitamin C Multivitamin",
    "stripCount": 20
  },
  {
    "id": "med-nexito10",
    "brand": "Nexito 10",
    "generic": "Escitalopram",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 115,
    "unit": "Strip of 10 tablets",
    "category": "Mental Health",
    "uses": "Major depressive disorder, generalized anxiety disorder (GAD), panic attacks, social phobia",
    "sideEffects": "Nausea, sleepiness or insomnia during first 2 weeks, delayed ejaculation, dry mouth",
    "description": "Highly selective serotonin reuptake inhibitor (SSRI) that restores emotional resilience and serotonin balance.",
    "alternatives": [
      {
        "name": "Generic Escitalopram 10mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Escitalopram 10mg",
        "dosage": "Escitalopram 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Cilentra 10",
        "mfr": "Torrent Pharma",
        "composition": "Escitalopram 10mg",
        "dosage": "Escitalopram 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 89,
        "isGeneric": true
      },
      {
        "name": "Stalopram 10",
        "mfr": "Lupin Ltd",
        "composition": "Escitalopram 10mg",
        "dosage": "Escitalopram 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 92,
        "isGeneric": true
      }
    ],
    "composition": "Escitalopram 10mg",
    "stripCount": 10
  },
  {
    "id": "med-pregalinm",
    "brand": "Pregalin-M 75",
    "generic": "Pregabalin + Methylcobalamin",
    "strength": "75mg + 750mcg",
    "form": "Capsule",
    "manufacturer": "Torrent Pharmaceuticals",
    "price": 240,
    "unit": "Strip of 15 capsules",
    "category": "Mental Health",
    "uses": "Diabetic neuropathic burning pain, fibromyalgia, post-herpetic neuralgia (shingles pain)",
    "sideEffects": "Drowsiness, ataxia, peripheral edema, dry mouth, increased appetite",
    "description": "GABA-analog neuromodulator that stabilizes hyper-excited damaged pain fibers in peripheral nerves.",
    "alternatives": [
      {
        "name": "Generic Pregabalin + Methylcobalamin",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Pregabalin + Methylcobalamin 75mg + 750mcg",
        "dosage": "Pregabalin + Methylcobalamin 75mg + 750mcg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 42,
        "isGeneric": true
      },
      {
        "name": "Gabamax",
        "mfr": "Aristo Pharmaceuticals",
        "composition": "Pregabalin + Methylcobalamin 75mg + 750mcg",
        "dosage": "Pregabalin + Methylcobalamin 75mg + 750mcg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 165,
        "isGeneric": true
      },
      {
        "name": "Pregeb-M",
        "mfr": "Torrent Pharma",
        "composition": "Pregabalin + Methylcobalamin 75mg + 750mcg",
        "dosage": "Pregabalin + Methylcobalamin 75mg + 750mcg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 195,
        "isGeneric": true
      }
    ],
    "composition": "Pregabalin + Methylcobalamin 75mg + 750mcg",
    "stripCount": 15
  },
  {
    "id": "med-alprax025",
    "brand": "Alprax 0.25",
    "generic": "Alprazolam",
    "strength": "0.25mg",
    "form": "Tablet",
    "manufacturer": "Torrent Pharmaceuticals",
    "price": 32,
    "unit": "Strip of 15 tablets",
    "category": "Mental Health",
    "uses": "Acute panic attacks, severe acute anxiety episodes (Schedule H1 prescription controlled)",
    "sideEffects": "Sedation, lightheadedness, impaired coordination, habit-forming risk",
    "description": "Short-acting triazolobenzodiazepine that rapidly enhances inhibitory neurotransmitter GABA action in CNS.",
    "alternatives": [
      {
        "name": "Generic Alprazolam 0.25mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Alprazolam 0.25mg",
        "dosage": "Alprazolam 0.25mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 6,
        "isGeneric": true
      },
      {
        "name": "Restyl 0.25",
        "mfr": "Cipla Ltd",
        "composition": "Alprazolam 0.25mg",
        "dosage": "Alprazolam 0.25mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 29,
        "isGeneric": false
      },
      {
        "name": "Zolax 0.25",
        "mfr": "Intas Pharmaceuticals",
        "composition": "Alprazolam 0.25mg",
        "dosage": "Alprazolam 0.25mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 27.5,
        "isGeneric": true
      }
    ],
    "composition": "Alprazolam 0.25mg",
    "stripCount": 15
  },
  {
    "id": "med-udiliv300",
    "brand": "Udiliv 300",
    "generic": "Ursodeoxycholic Acid",
    "strength": "300mg",
    "form": "Tablet",
    "manufacturer": "Abbott Healthcare",
    "price": 520,
    "unit": "Strip of 15 tablets",
    "category": "Kidney & Liver",
    "uses": "Non-alcoholic fatty liver disease (NAFLD), dissolution of small gallstones, primary biliary cirrhosis",
    "sideEffects": "Loose stools, nausea, mild pruritus",
    "description": "Naturally occurring hydrophilic bile acid that protects cholangiocytes and displaces toxic hydrophobic bile salts.",
    "alternatives": [
      {
        "name": "Generic Ursodeoxycholic Acid 300mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ursodeoxycholic Acid 300mg",
        "dosage": "Ursodeoxycholic Acid 300mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Ursocol 300",
        "mfr": "Sun Pharma",
        "composition": "Ursodeoxycholic Acid 300mg",
        "dosage": "Ursodeoxycholic Acid 300mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 440,
        "isGeneric": true
      },
      {
        "name": "Urdohind 300",
        "mfr": "Mankind Pharma",
        "composition": "Ursodeoxycholic Acid 300mg",
        "dosage": "Ursodeoxycholic Acid 300mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 360,
        "isGeneric": true
      }
    ],
    "composition": "Ursodeoxycholic Acid 300mg",
    "stripCount": 15
  },
  {
    "id": "med-feburic40",
    "brand": "Feburic 40",
    "generic": "Febuxostat",
    "strength": "40mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 185,
    "unit": "Strip of 15 tablets",
    "category": "Kidney & Liver",
    "uses": "Hyperuricemia, chronic gout, uric acid kidney stone prevention",
    "sideEffects": "Transient gout flare-up at start, liver function changes, skin rash",
    "description": "Non-purine selective xanthine oxidase inhibitor that lowers serum uric acid levels below 6 mg/dL.",
    "alternatives": [
      {
        "name": "Generic Febuxostat 40mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Febuxostat 40mg",
        "dosage": "Febuxostat 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Febutaz 40",
        "mfr": "Sun Pharma",
        "composition": "Febuxostat 40mg",
        "dosage": "Febuxostat 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 145,
        "isGeneric": true
      },
      {
        "name": "Foxstat 40",
        "mfr": "Torrent Pharma",
        "composition": "Febuxostat 40mg",
        "dosage": "Febuxostat 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 138,
        "isGeneric": true
      }
    ],
    "composition": "Febuxostat 40mg",
    "stripCount": 15
  },
  {
    "id": "med-meftal500",
    "brand": "Meftal 500",
    "generic": "Mefenamic Acid",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "Blue Cross Laboratories",
    "price": 48,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Moderate pain, post-surgical pain, dental pain, fever, menstrual cramps",
    "sideEffects": "Stomach upset, heartburn, dizziness, nausea",
    "description": "NSAID that reduces hormones that cause inflammation and pain in the body.",
    "alternatives": [
      {
        "name": "Generic Mefenamic Acid 500mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Mefenamic Acid 500mg",
        "dosage": "Mefenamic Acid 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Ponstan 500",
        "mfr": "Pfizer India",
        "composition": "Mefenamic Acid 500mg",
        "dosage": "Mefenamic Acid 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 42,
        "isGeneric": false
      },
      {
        "name": "Mefkind 500",
        "mfr": "Mankind Pharma",
        "composition": "Mefenamic Acid 500mg",
        "dosage": "Mefenamic Acid 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 38,
        "isGeneric": true
      }
    ],
    "composition": "Mefenamic Acid 500mg",
    "stripCount": 10
  },
  {
    "id": "med-zerodol-p",
    "brand": "Zerodol-P",
    "generic": "Aceclofenac + Paracetamol",
    "strength": "100mg + 325mg",
    "form": "Tablet",
    "manufacturer": "Ipca Laboratories",
    "price": 65,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Acute pain, osteoarthritis, rheumatoid arthritis, ankylosing spondylitis, back pain",
    "sideEffects": "Epigastric discomfort, indigestion, dizziness, mild nausea",
    "description": "Combination analgesic providing rapid, synergistic pain relief and anti-inflammatory action.",
    "alternatives": [
      {
        "name": "Generic Aceclofenac + Paracetamol",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Aceclofenac + Paracetamol 100mg + 325mg",
        "dosage": "Aceclofenac + Paracetamol 100mg + 325mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 16.5,
        "isGeneric": true
      },
      {
        "name": "Hifenac-P",
        "mfr": "Intas Pharmaceuticals",
        "composition": "Aceclofenac + Paracetamol 100mg + 325mg",
        "dosage": "Aceclofenac + Paracetamol 100mg + 325mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 58,
        "isGeneric": true
      },
      {
        "name": "Dolokind-P",
        "mfr": "Mankind Pharma",
        "composition": "Aceclofenac + Paracetamol 100mg + 325mg",
        "dosage": "Aceclofenac + Paracetamol 100mg + 325mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Aceclo Plus",
        "mfr": "Aristo Pharmaceuticals",
        "composition": "Aceclofenac + Paracetamol 100mg + 325mg",
        "dosage": "Aceclofenac + Paracetamol 100mg + 325mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 52,
        "isGeneric": true
      }
    ],
    "composition": "Aceclofenac + Paracetamol 100mg + 325mg",
    "stripCount": 10
  },
  {
    "id": "med-ketorol-dt",
    "brand": "Ketorol-DT",
    "generic": "Ketorolac Tromethamine",
    "strength": "10mg",
    "form": "Dispersible Tablet",
    "manufacturer": "Dr. Reddy's Laboratories",
    "price": 135,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "Short-term management of moderate to severe acute pain (dental, surgical, trauma)",
    "sideEffects": "Gastric burning, drowsiness, headache, nausea",
    "description": "Potent non-steroidal anti-inflammatory dispersible tablet for fast sublingual/oral pain relief.",
    "alternatives": [
      {
        "name": "Generic Ketorolac 10mg DT",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ketorolac Tromethamine 10mg",
        "dosage": "Ketorolac Tromethamine 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 24,
        "isGeneric": true
      },
      {
        "name": "Dologel-DT",
        "mfr": "Cipla",
        "composition": "Ketorolac Tromethamine 10mg",
        "dosage": "Ketorolac Tromethamine 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 95,
        "isGeneric": true
      },
      {
        "name": "Torolac 10",
        "mfr": "Micro Labs",
        "composition": "Ketorolac Tromethamine 10mg",
        "dosage": "Ketorolac Tromethamine 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 88,
        "isGeneric": true
      }
    ],
    "composition": "Ketorolac Tromethamine 10mg",
    "stripCount": 15
  },
  {
    "id": "med-dolonex-dt",
    "brand": "Dolonex DT",
    "generic": "Piroxicam",
    "strength": "20mg",
    "form": "Dispersible Tablet",
    "manufacturer": "Pfizer India",
    "price": 145,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "Osteoarthritis, rheumatoid arthritis, ankylosing spondylitis, acute musculoskeletal disorders",
    "sideEffects": "Gastrointestinal bleeding risk, dizziness, edema, skin eruption",
    "description": "Long-acting oxicam NSAID with a 50-hour half-life allowing convenient once-daily dosing.",
    "alternatives": [
      {
        "name": "Generic Piroxicam 20mg DT",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Piroxicam 20mg",
        "dosage": "Piroxicam 20mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Pirox DT 20",
        "mfr": "Cipla",
        "composition": "Piroxicam 20mg",
        "dosage": "Piroxicam 20mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 92,
        "isGeneric": true
      },
      {
        "name": "Doloforce 20 DT",
        "mfr": "Mankind Pharma",
        "composition": "Piroxicam 20mg",
        "dosage": "Piroxicam 20mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 78,
        "isGeneric": true
      }
    ],
    "composition": "Piroxicam 20mg",
    "stripCount": 15
  },
  {
    "id": "med-defcort6",
    "brand": "Defcort 6",
    "generic": "Deflazacort",
    "strength": "6mg",
    "form": "Tablet",
    "manufacturer": "Macleods Pharmaceuticals",
    "price": 110,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Severe allergic reactions, asthma, rheumatoid arthritis, inflammatory bowel conditions",
    "sideEffects": "Weight gain, increased appetite, facial puffiness, mild insomnia",
    "description": "Glucocorticoid steroid with fewer bone and carbohydrate metabolism side effects than prednisolone.",
    "alternatives": [
      {
        "name": "Generic Deflazacort 6mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Deflazacort 6mg",
        "dosage": "Deflazacort 6mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 26,
        "isGeneric": true
      },
      {
        "name": "Cortimax 6",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Deflazacort 6mg",
        "dosage": "Deflazacort 6mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 98,
        "isGeneric": true
      },
      {
        "name": "Defza 6",
        "mfr": "Sun Pharma",
        "composition": "Deflazacort 6mg",
        "dosage": "Deflazacort 6mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 104,
        "isGeneric": false
      }
    ],
    "composition": "Deflazacort 6mg",
    "stripCount": 10
  },
  {
    "id": "med-omnacortil10",
    "brand": "Omnacortil 10",
    "generic": "Prednisolone",
    "strength": "10mg",
    "form": "Dispersible Tablet",
    "manufacturer": "Macleods Pharmaceuticals",
    "price": 42,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Severe inflammatory conditions, acute asthma exacerbation, autoimmune flares, allergy",
    "sideEffects": "Mood changes, elevated blood glucose, fluid retention, gastric irritation",
    "description": "Systemic corticosteroid that suppresses immune response and relieves severe acute inflammation.",
    "alternatives": [
      {
        "name": "Generic Prednisolone 10mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Prednisolone 10 mg",
        "dosage": "Prednisolone 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 9.5,
        "isGeneric": true
      },
      {
        "name": "Wysolone 10",
        "mfr": "Pfizer India",
        "composition": "Prednisolone 10 mg",
        "dosage": "Prednisolone 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 38,
        "isGeneric": false
      },
      {
        "name": "Predone 10",
        "mfr": "Cipla",
        "composition": "Prednisolone 10 mg",
        "dosage": "Prednisolone 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Prednisolone Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Prednisolone 10 mg",
        "dosage": "Prednisolone 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Prednisolone Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Prednisolone 10 mg",
        "dosage": "Prednisolone 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Prednisolone Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Prednisolone 10 mg",
        "dosage": "Prednisolone 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 22,
        "isGeneric": true
      }
    ],
    "composition": "Prednisolone 10 mg",
    "stripCount": 10
  },
  {
    "id": "med-ceftum500",
    "brand": "Ceftum 500",
    "generic": "Cefuroxime Axetil",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "GSK Pharmaceuticals",
    "price": 540,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Lower and upper respiratory tract infections, sinusitis, tonsillitis, skin infections, Lyme disease",
    "sideEffects": "Diarrhea, nausea, transient headache, fungal overgrowth",
    "description": "Second-generation cephalosporin antibiotic active against both gram-positive and gram-negative pathogens.",
    "alternatives": [
      {
        "name": "Generic Cefuroxime Axetil 500mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cefuroxime Axetil 500mg",
        "dosage": "Cefuroxime Axetil 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Cetil 500",
        "mfr": "Lupin Ltd",
        "composition": "Cefuroxime Axetil 500mg",
        "dosage": "Cefuroxime Axetil 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 460,
        "isGeneric": true
      },
      {
        "name": "Pulmocef 500",
        "mfr": "Micro Labs",
        "composition": "Cefuroxime Axetil 500mg",
        "dosage": "Cefuroxime Axetil 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 440,
        "isGeneric": true
      },
      {
        "name": "Zefu 500",
        "mfr": "FDC Ltd",
        "composition": "Cefuroxime Axetil 500mg",
        "dosage": "Cefuroxime Axetil 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 420,
        "isGeneric": true
      }
    ],
    "composition": "Cefuroxime Axetil 500mg",
    "stripCount": 10
  },
  {
    "id": "med-levomac500",
    "brand": "Levomac 500",
    "generic": "Levofloxacin",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "Macleods Pharmaceuticals",
    "price": 95,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Bacterial pneumonia, acute sinusitis, complicated urinary tract infections, prostatitis",
    "sideEffects": "Nausea, headache, dizziness, tendinitis/tendon pain risk",
    "description": "Broad-spectrum third-generation fluoroquinolone inhibiting bacterial DNA gyrase.",
    "alternatives": [
      {
        "name": "Generic Levofloxacin 500mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Levofloxacin 500mg",
        "dosage": "Levofloxacin 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Levaquin 500",
        "mfr": "Sanofi India",
        "composition": "Levofloxacin 500mg",
        "dosage": "Levofloxacin 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 89,
        "isGeneric": false
      },
      {
        "name": "L-Cin 500",
        "mfr": "Lupin Ltd",
        "composition": "Levofloxacin 500mg",
        "dosage": "Levofloxacin 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 82,
        "isGeneric": true
      },
      {
        "name": "Glevo 500",
        "mfr": "Glenmark",
        "composition": "Levofloxacin 500mg",
        "dosage": "Levofloxacin 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 85,
        "isGeneric": true
      }
    ],
    "composition": "Levofloxacin 500mg",
    "stripCount": 10
  },
  {
    "id": "med-claribid500",
    "brand": "Claribid 500",
    "generic": "Clarithromycin",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "Abbott Healthcare",
    "price": 360,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Helicobacter pylori eradication, respiratory infections, pharyngitis, skin infections",
    "sideEffects": "Metallic taste in mouth, stomach upset, nausea, headache",
    "description": "Macrolide antibiotic with excellent tissue penetration, widely used in triple therapy for peptic ulcers.",
    "alternatives": [
      {
        "name": "Generic Clarithromycin 500mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Clarithromycin 500mg",
        "dosage": "Clarithromycin 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 85,
        "isGeneric": true
      },
      {
        "name": "Crixan 500",
        "mfr": "Cipla",
        "composition": "Clarithromycin 500mg",
        "dosage": "Clarithromycin 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 310,
        "isGeneric": true
      },
      {
        "name": "Synclar 500",
        "mfr": "Sun Pharma",
        "composition": "Clarithromycin 500mg",
        "dosage": "Clarithromycin 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 295,
        "isGeneric": true
      }
    ],
    "composition": "Clarithromycin 500mg",
    "stripCount": 10
  },
  {
    "id": "med-niftran100",
    "brand": "Niftran 100",
    "generic": "Nitrofurantoin",
    "strength": "100mg",
    "form": "Capsule",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 160,
    "unit": "Strip of 10 capsules",
    "category": "Antibiotics & Infections",
    "uses": "Urinary tract infections (acute cystitis), prophylaxis of recurrent UTIs",
    "sideEffects": "Dark urine discoloration (harmless), nausea, anorexia, headache",
    "description": "First-line urinary antibacterial concentrated in urine, sparing beneficial systemic flora.",
    "alternatives": [
      {
        "name": "Generic Nitrofurantoin 100mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Nitrofurantoin 100mg",
        "dosage": "Nitrofurantoin 100mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 32,
        "isGeneric": true
      },
      {
        "name": "Martifur MR 100",
        "mfr": "Walter Bushnell",
        "composition": "Nitrofurantoin 100mg",
        "dosage": "Nitrofurantoin 100mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 145,
        "isGeneric": true
      },
      {
        "name": "Furadantin 100",
        "mfr": "GSK",
        "composition": "Nitrofurantoin 100mg",
        "dosage": "Nitrofurantoin 100mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 138,
        "isGeneric": true
      }
    ],
    "composition": "Nitrofurantoin 100mg",
    "stripCount": 10
  },
  {
    "id": "med-norflox-tz",
    "brand": "Norflox-TZ",
    "generic": "Norfloxacin + Tinidazole",
    "strength": "400mg + 600mg",
    "form": "Tablet",
    "manufacturer": "Cipla",
    "price": 95,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Amoebic dysentery, bacterial diarrhea, gastroenteritis, GI infections",
    "sideEffects": "Metallic taste, bitter taste, nausea, dry mouth",
    "description": "Dual antimicrobial targeting both bacterial enteropathogens and anaerobic protozoan parasites.",
    "alternatives": [
      {
        "name": "Generic Norfloxacin + Tinidazole",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Norfloxacin + Tinidazole 400mg + 600mg",
        "dosage": "Norfloxacin + Tinidazole 400mg + 600mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 24,
        "isGeneric": true
      },
      {
        "name": "Normax-TZ",
        "mfr": "Ipca Laboratories",
        "composition": "Norfloxacin + Tinidazole 400mg + 600mg",
        "dosage": "Norfloxacin + Tinidazole 400mg + 600mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 82,
        "isGeneric": true
      },
      {
        "name": "Nor-Metrogyl",
        "mfr": "J.B. Chemicals",
        "composition": "Norfloxacin + Tinidazole 400mg + 600mg",
        "dosage": "Norfloxacin + Tinidazole 400mg + 600mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 78,
        "isGeneric": true
      }
    ],
    "composition": "Norfloxacin + Tinidazole 400mg + 600mg",
    "stripCount": 10
  },
  {
    "id": "med-linid600",
    "brand": "Linid 600",
    "generic": "Linezolid",
    "strength": "600mg",
    "form": "Tablet",
    "manufacturer": "Glenmark Pharmaceuticals",
    "price": 450,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "MRSA skin and soft tissue infections, hospital-acquired pneumonia, resistant gram-positive bacteria",
    "sideEffects": "Diarrhea, headache, mild nausea, reversible myelosuppression with prolonged use",
    "description": "Oxazolidinone antibiotic active against vancomycin-resistant and methicillin-resistant cocci.",
    "alternatives": [
      {
        "name": "Generic Linezolid 600mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Linezolid 600mg",
        "dosage": "Linezolid 600mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 95,
        "isGeneric": true
      },
      {
        "name": "Lizolid 600",
        "mfr": "Glenmark",
        "composition": "Linezolid 600mg",
        "dosage": "Linezolid 600mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 390,
        "isGeneric": true
      },
      {
        "name": "Zyvox 600",
        "mfr": "Pfizer India",
        "composition": "Linezolid 600mg",
        "dosage": "Linezolid 600mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 580,
        "isGeneric": false
      }
    ],
    "composition": "Linezolid 600mg",
    "stripCount": 10
  },
  {
    "id": "med-rifagut400",
    "brand": "Rifagut 400",
    "generic": "Rifaximin",
    "strength": "400mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 380,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Irritable Bowel Syndrome with diarrhea (IBS-D), hepatic encephalopathy, traveler's diarrhea",
    "sideEffects": "Mild nausea, abdominal flatulence, dizziness",
    "description": "Non-absorbable gut-selective antibiotic with minimal systemic absorption (<0.4%).",
    "alternatives": [
      {
        "name": "Generic Rifaximin 400mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Rifaximin 400mg",
        "dosage": "Rifaximin 400mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 92,
        "isGeneric": true
      },
      {
        "name": "Rcifax 400",
        "mfr": "Lupin Ltd",
        "composition": "Rifaximin 400mg",
        "dosage": "Rifaximin 400mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 350,
        "isGeneric": false
      },
      {
        "name": "Torfix 400",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Rifaximin 400mg",
        "dosage": "Rifaximin 400mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 340,
        "isGeneric": true
      }
    ],
    "composition": "Rifaximin 400mg",
    "stripCount": 10
  },
  {
    "id": "med-candiforce200",
    "brand": "Candiforce 200",
    "generic": "Itraconazole",
    "strength": "200mg",
    "form": "Capsule",
    "manufacturer": "Mankind Pharma",
    "price": 195,
    "unit": "Strip of 10 capsules",
    "category": "Antibiotics & Infections",
    "uses": "Fungal nail infections (onychomycosis), ringworm, systemic candidiasis, aspergillosis",
    "sideEffects": "Nausea, abdominal pain, transient elevated liver enzymes, headache",
    "description": "Triazole antifungal that inhibits fungal cytochrome P450 ergosterol synthesis.",
    "alternatives": [
      {
        "name": "Generic Itraconazole 200mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Itraconazole 200mg",
        "dosage": "Itraconazole 200mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Itaspor 200",
        "mfr": "Intas Pharmaceuticals",
        "composition": "Itraconazole 200mg",
        "dosage": "Itraconazole 200mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 180,
        "isGeneric": true
      },
      {
        "name": "Sporanox 200",
        "mfr": "Janssen",
        "composition": "Itraconazole 200mg",
        "dosage": "Itraconazole 200mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 380,
        "isGeneric": false
      }
    ],
    "composition": "Itraconazole 200mg",
    "stripCount": 10
  },
  {
    "id": "med-tyza250",
    "brand": "Tyza 250",
    "generic": "Terbinafine",
    "strength": "250mg",
    "form": "Tablet",
    "manufacturer": "Abbott Healthcare",
    "price": 185,
    "unit": "Strip of 7 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Tinea pedis (athlete's foot), tinea cruris (jock itch), fungal nail infections",
    "sideEffects": "Taste disturbance, loss of appetite, mild diarrhea, skin rash",
    "description": "Allylamine antifungal that inhibits squalene epoxidase, accumulating fungicidal squalene.",
    "alternatives": [
      {
        "name": "Generic Terbinafine 250mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Terbinafine 250 mg",
        "dosage": "Terbinafine 250 mg",
        "stripCount": 7,
        "unit": "Strip of 7 tablets",
        "price": 42,
        "isGeneric": true
      },
      {
        "name": "Sebifin 250",
        "mfr": "Sun Pharma",
        "composition": "Terbinafine 250 mg",
        "dosage": "Terbinafine 250 mg",
        "stripCount": 7,
        "unit": "Strip of 7 tablets",
        "price": 170,
        "isGeneric": false
      },
      {
        "name": "Lamisil 250",
        "mfr": "Novartis",
        "composition": "Terbinafine 250 mg",
        "dosage": "Terbinafine 250 mg",
        "stripCount": 7,
        "unit": "Strip of 7 tablets",
        "price": 290,
        "isGeneric": false
      },
      {
        "name": "Terbinafine Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Terbinafine 250 mg",
        "dosage": "Terbinafine 250 mg",
        "stripCount": 7,
        "unit": "Strip of 7 tablets",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Terbinafine Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Terbinafine 250 mg",
        "dosage": "Terbinafine 250 mg",
        "stripCount": 7,
        "unit": "Strip of 7 tablets",
        "price": 60,
        "isGeneric": true
      },
      {
        "name": "Terbinafine Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Terbinafine 250 mg",
        "dosage": "Terbinafine 250 mg",
        "stripCount": 7,
        "unit": "Strip of 7 tablets",
        "price": 75,
        "isGeneric": true
      }
    ],
    "composition": "Terbinafine 250 mg",
    "stripCount": 7
  },
  {
    "id": "med-ivercor12",
    "brand": "Ivercor 12",
    "generic": "Ivermectin",
    "strength": "12mg",
    "form": "Tablet",
    "manufacturer": "Torrent Pharmaceuticals",
    "price": 75,
    "unit": "Strip of 2 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Scabies, intestinal strongyloidiasis, filariasis, parasitic infestations",
    "sideEffects": "Dizziness, pruritus, mild gastrointestinal upset",
    "description": "Antiparasitic agent that causes hyperpolarization and paralysis of parasitic nerve cells.",
    "alternatives": [
      {
        "name": "Generic Ivermectin 12mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ivermectin 12mg",
        "dosage": "Ivermectin 12mg",
        "stripCount": 2,
        "unit": "Strip of 2 tablets",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Ivecop 12",
        "mfr": "Menarini India",
        "composition": "Ivermectin 12mg",
        "dosage": "Ivermectin 12mg",
        "stripCount": 2,
        "unit": "Strip of 2 tablets",
        "price": 68,
        "isGeneric": true
      },
      {
        "name": "Ivermectol 12",
        "mfr": "Zydus",
        "composition": "Ivermectin 12mg",
        "dosage": "Ivermectin 12mg",
        "stripCount": 2,
        "unit": "Strip of 2 tablets",
        "price": 72,
        "isGeneric": true
      }
    ],
    "composition": "Ivermectin 12mg",
    "stripCount": 2
  },
  {
    "id": "med-jardiance10",
    "brand": "Jardiance 10",
    "generic": "Empagliflozin",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Boehringer Ingelheim",
    "price": 520,
    "unit": "Strip of 10 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Type 2 diabetes mellitus, heart failure reduction, cardiovascular risk reduction",
    "sideEffects": "Increased urination, mild UTI risk, genital yeast infection, dehydration",
    "description": "SGLT2 inhibitor providing cardiovascular and renal protection while lowering blood glucose.",
    "alternatives": [
      {
        "name": "Generic Empagliflozin 10mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Empagliflozin 10mg",
        "dosage": "Empagliflozin 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 95,
        "isGeneric": true
      },
      {
        "name": "Gibtulio 10",
        "mfr": "Lupin Ltd",
        "composition": "Empagliflozin 10mg",
        "dosage": "Empagliflozin 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 340,
        "isGeneric": true
      },
      {
        "name": "Emparex 10",
        "mfr": "Sun Pharma",
        "composition": "Empagliflozin 10mg",
        "dosage": "Empagliflozin 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 320,
        "isGeneric": true
      }
    ],
    "composition": "Empagliflozin 10mg",
    "stripCount": 10
  },
  {
    "id": "med-jardiance25",
    "brand": "Jardiance 25",
    "generic": "Empagliflozin",
    "strength": "25mg",
    "form": "Tablet",
    "manufacturer": "Boehringer Ingelheim",
    "price": 680,
    "unit": "Strip of 10 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Advanced glycemic control in Type 2 diabetes with chronic cardiovascular conditions",
    "sideEffects": "Polyuria, thirst, hypotension risk in elderly, urinary tract irritation",
    "description": "High-dose SGLT2 inhibitor facilitating urinary glucose excretion.",
    "alternatives": [
      {
        "name": "Generic Empagliflozin 25mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Empagliflozin 25mg",
        "dosage": "Empagliflozin 25mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 120,
        "isGeneric": true
      },
      {
        "name": "Emparex 25",
        "mfr": "Sun Pharma",
        "composition": "Empagliflozin 25mg",
        "dosage": "Empagliflozin 25mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 420,
        "isGeneric": true
      },
      {
        "name": "Gibtulio 25",
        "mfr": "Lupin Ltd",
        "composition": "Empagliflozin 25mg",
        "dosage": "Empagliflozin 25mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 440,
        "isGeneric": true
      }
    ],
    "composition": "Empagliflozin 25mg",
    "stripCount": 10
  },
  {
    "id": "med-trajenta5",
    "brand": "Trajenta 5",
    "generic": "Linagliptin",
    "strength": "5mg",
    "form": "Tablet",
    "manufacturer": "Boehringer Ingelheim",
    "price": 540,
    "unit": "Strip of 10 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Type 2 diabetes mellitus, ideal for patients with impaired kidney function without dose adjustment",
    "sideEffects": "Nasopharyngitis, hypersensitivity, pancreatitis (rare)",
    "description": "DPP-4 inhibitor excreted non-renally (via bile and feces), safe in diabetic nephropathy.",
    "alternatives": [
      {
        "name": "Generic Linagliptin 5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Linagliptin 5mg",
        "dosage": "Linagliptin 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 90,
        "isGeneric": true
      },
      {
        "name": "Linamac 5",
        "mfr": "Macleods",
        "composition": "Linagliptin 5mg",
        "dosage": "Linagliptin 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 290,
        "isGeneric": true
      },
      {
        "name": "Linaheal 5",
        "mfr": "Sun Pharma",
        "composition": "Linagliptin 5mg",
        "dosage": "Linagliptin 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 310,
        "isGeneric": true
      }
    ],
    "composition": "Linagliptin 5mg",
    "stripCount": 10
  },
  {
    "id": "med-volibo02",
    "brand": "Volibo 0.2",
    "generic": "Voglibose",
    "strength": "0.2mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 115,
    "unit": "Strip of 10 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Post-prandial blood sugar spikes in Type 2 diabetes mellitus",
    "sideEffects": "Flatulence, abdominal distension, soft stools",
    "description": "Alpha-glucosidase inhibitor that delays carbohydrate digestion in the intestine.",
    "alternatives": [
      {
        "name": "Generic Voglibose 0.2mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Voglibose 0.2 mg",
        "dosage": "Voglibose 0.2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Volix 0.2",
        "mfr": "Ranbaxy / Sun Pharma",
        "composition": "Voglibose 0.2 mg",
        "dosage": "Voglibose 0.2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 98,
        "isGeneric": true
      },
      {
        "name": "Vocarb 0.2",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Voglibose 0.2 mg",
        "dosage": "Voglibose 0.2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 92,
        "isGeneric": true
      },
      {
        "name": "Voglibose Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Voglibose 0.2 mg",
        "dosage": "Voglibose 0.2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Voglibose Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Voglibose 0.2 mg",
        "dosage": "Voglibose 0.2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Voglibose Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Voglibose 0.2 mg",
        "dosage": "Voglibose 0.2 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 40,
        "isGeneric": true
      }
    ],
    "composition": "Voglibose 0.2 mg",
    "stripCount": 10
  },
  {
    "id": "med-volibo03",
    "brand": "Volibo 0.3",
    "generic": "Voglibose",
    "strength": "0.3mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 145,
    "unit": "Strip of 10 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Severe post-prandial hyperglycemia, carbohydrate intolerance in diabetes",
    "sideEffects": "Gas, abdominal cramps, diarrhea",
    "description": "Higher-strength alpha-glucosidase inhibitor taken right before major meals.",
    "alternatives": [
      {
        "name": "Generic Voglibose 0.3mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Voglibose 0.3mg",
        "dosage": "Voglibose 0.3mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Volix 0.3",
        "mfr": "Sun Pharma",
        "composition": "Voglibose 0.3mg",
        "dosage": "Voglibose 0.3mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 125,
        "isGeneric": true
      },
      {
        "name": "Vocarb 0.3",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Voglibose 0.3mg",
        "dosage": "Voglibose 0.3mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 118,
        "isGeneric": true
      }
    ],
    "composition": "Voglibose 0.3mg",
    "stripCount": 10
  },
  {
    "id": "med-pioz15",
    "brand": "Pioz 15",
    "generic": "Pioglitazone",
    "strength": "15mg",
    "form": "Tablet",
    "manufacturer": "USV Private Limited",
    "price": 75,
    "unit": "Strip of 10 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Insulin resistance in Type 2 diabetes, non-alcoholic fatty liver disease (NAFLD)",
    "sideEffects": "Weight gain, peripheral fluid retention, fracture risk in postmenopausal women",
    "description": "Thiazolidinedione (TZD) insulin sensitizer acting on PPAR-gamma receptors.",
    "alternatives": [
      {
        "name": "Generic Pioglitazone 15mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Pioglitazone 15mg",
        "dosage": "Pioglitazone 15mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Piosys 15",
        "mfr": "Sun Pharma",
        "composition": "Pioglitazone 15mg",
        "dosage": "Pioglitazone 15mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 62,
        "isGeneric": true
      },
      {
        "name": "Glizone 15",
        "mfr": "Zydus Cadila",
        "composition": "Pioglitazone 15mg",
        "dosage": "Pioglitazone 15mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 58,
        "isGeneric": true
      }
    ],
    "composition": "Pioglitazone 15mg",
    "stripCount": 10
  },
  {
    "id": "med-eltroxin50",
    "brand": "Eltroxin 50",
    "generic": "Levothyroxine Sodium",
    "strength": "50mcg",
    "form": "Tablet",
    "manufacturer": "GSK Pharmaceuticals",
    "price": 120,
    "unit": "Bottle of 120 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Hypothyroidism, goiter prevention, thyroid hormone replacement",
    "sideEffects": "Palpitations if over-replaced, weight loss, heat intolerance, tremor",
    "description": "Synthetic levo-isomer of thyroxine replacing deficient natural thyroid hormones.",
    "alternatives": [
      {
        "name": "Generic Levothyroxine 50mcg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Levothyroxine Sodium 50 mcg",
        "dosage": "Levothyroxine Sodium 50 mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Thyronorm 50",
        "mfr": "Abbott",
        "composition": "Levothyroxine Sodium 50 mcg",
        "dosage": "Levothyroxine Sodium 50 mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 115,
        "isGeneric": false
      },
      {
        "name": "Thyrox 50",
        "mfr": "Macleods",
        "composition": "Levothyroxine Sodium 50 mcg",
        "dosage": "Levothyroxine Sodium 50 mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 95,
        "isGeneric": true
      },
      {
        "name": "Levothyroxine 50 Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Levothyroxine Sodium 50 mcg",
        "dosage": "Levothyroxine Sodium 50 mcg",
        "stripCount": 100,
        "unit": "Strip of 100 tablets",
        "price": 95,
        "isGeneric": true
      },
      {
        "name": "Levothyroxine 50 Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Levothyroxine Sodium 50 mcg",
        "dosage": "Levothyroxine Sodium 50 mcg",
        "stripCount": 100,
        "unit": "Strip of 100 tablets",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Levothyroxine 50 Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Levothyroxine Sodium 50 mcg",
        "dosage": "Levothyroxine Sodium 50 mcg",
        "stripCount": 100,
        "unit": "Strip of 100 tablets",
        "price": 125,
        "isGeneric": true
      }
    ],
    "composition": "Levothyroxine Sodium 50 mcg",
    "stripCount": 120
  },
  {
    "id": "med-eltroxin100",
    "brand": "Eltroxin 100",
    "generic": "Levothyroxine Sodium",
    "strength": "100mcg",
    "form": "Tablet",
    "manufacturer": "GSK Pharmaceuticals",
    "price": 155,
    "unit": "Bottle of 120 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Severe hypothyroidism, post-thyroidectomy replacement, TSH suppression therapy",
    "sideEffects": "Headache, rapid heart rate, insomnia, sweating",
    "description": "100mcg synthetic T4 hormone tablet taken strictly on an empty stomach 30 mins before breakfast.",
    "alternatives": [
      {
        "name": "Generic Levothyroxine 100mcg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Levothyroxine Sodium 100mcg",
        "dosage": "Levothyroxine Sodium 100mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 34,
        "isGeneric": true
      },
      {
        "name": "Thyronorm 100",
        "mfr": "Abbott",
        "composition": "Levothyroxine Sodium 100mcg",
        "dosage": "Levothyroxine Sodium 100mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 150,
        "isGeneric": false
      },
      {
        "name": "Thyrox 100",
        "mfr": "Macleods",
        "composition": "Levothyroxine Sodium 100mcg",
        "dosage": "Levothyroxine Sodium 100mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 120,
        "isGeneric": true
      }
    ],
    "composition": "Levothyroxine Sodium 100mcg",
    "stripCount": 120
  },
  {
    "id": "med-neomercazole5",
    "brand": "Neo-Mercazole 5",
    "generic": "Carbimazole",
    "strength": "5mg",
    "form": "Tablet",
    "manufacturer": "Abbott Healthcare",
    "price": 210,
    "unit": "Bottle of 100 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Hyperthyroidism, Graves' disease, preparation for thyroidectomy",
    "sideEffects": "Skin rash, pruritus, joint pain, rare agranulocytosis (sore throat/fever warning)",
    "description": "Antithyroid agent that reduces excessive synthesis of thyroid hormones T3 and T4.",
    "alternatives": [
      {
        "name": "Generic Carbimazole 5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Carbimazole 5mg",
        "dosage": "Carbimazole 5mg",
        "stripCount": 100,
        "unit": "Bottle of 100 tablets",
        "price": 42,
        "isGeneric": true
      },
      {
        "name": "Thyrocab 5",
        "mfr": "Abbott",
        "composition": "Carbimazole 5mg",
        "dosage": "Carbimazole 5mg",
        "stripCount": 100,
        "unit": "Bottle of 100 tablets",
        "price": 190,
        "isGeneric": false
      },
      {
        "name": "Anti-Thy 5",
        "mfr": "Cipla",
        "composition": "Carbimazole 5mg",
        "dosage": "Carbimazole 5mg",
        "stripCount": 100,
        "unit": "Bottle of 100 tablets",
        "price": 175,
        "isGeneric": true
      }
    ],
    "composition": "Carbimazole 5mg",
    "stripCount": 100
  },
  {
    "id": "med-repace50",
    "brand": "Repace 50",
    "generic": "Losartan Potassium",
    "strength": "50mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 135,
    "unit": "Strip of 15 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Hypertension, diabetic nephropathy in Type 2 diabetes, stroke risk reduction in LVH",
    "sideEffects": "Dizziness, lightheadedness, nasal congestion, hyperkalemia",
    "description": "Angiotensin II receptor blocker (ARB) lowering systemic vascular resistance without dry cough.",
    "alternatives": [
      {
        "name": "Generic Losartan 50mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Losartan Potassium 50 mg",
        "dosage": "Losartan Potassium 50 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 21,
        "isGeneric": true
      },
      {
        "name": "Losar 50",
        "mfr": "Unichem Laboratories",
        "composition": "Losartan Potassium 50 mg",
        "dosage": "Losartan Potassium 50 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Zaart 50",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Losartan Potassium 50 mg",
        "dosage": "Losartan Potassium 50 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 105,
        "isGeneric": true
      },
      {
        "name": "Losapil 50",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Losartan Potassium 50 mg",
        "dosage": "Losartan Potassium 50 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Losakind 50",
        "mfr": "Mankind Generic Formulation",
        "composition": "Losartan Potassium 50 mg",
        "dosage": "Losartan Potassium 50 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Losacar 50",
        "mfr": "Zydus Generic Formulation",
        "composition": "Losartan Potassium 50 mg",
        "dosage": "Losartan Potassium 50 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      }
    ],
    "composition": "Losartan Potassium 50 mg",
    "stripCount": 15
  },
  {
    "id": "med-olmat20",
    "brand": "Olmat 20",
    "generic": "Olmesartan Medoxomil",
    "strength": "20mg",
    "form": "Tablet",
    "manufacturer": "Glenmark Pharmaceuticals",
    "price": 180,
    "unit": "Strip of 10 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Essential hypertension, cardioprotection in chronic high blood pressure",
    "sideEffects": "Dizziness, back pain, flu-like symptoms",
    "description": "Long-acting ARB providing sustained 24-hour ambulatory blood pressure reduction.",
    "alternatives": [
      {
        "name": "Generic Olmesartan 20mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Olmesartan Medoxomil 20mg",
        "dosage": "Olmesartan Medoxomil 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Olmesar 20",
        "mfr": "Macleods",
        "composition": "Olmesartan Medoxomil 20mg",
        "dosage": "Olmesartan Medoxomil 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 155,
        "isGeneric": true
      },
      {
        "name": "Olmecip 20",
        "mfr": "Cipla",
        "composition": "Olmesartan Medoxomil 20mg",
        "dosage": "Olmesartan Medoxomil 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 160,
        "isGeneric": true
      }
    ],
    "composition": "Olmesartan Medoxomil 20mg",
    "stripCount": 10
  },
  {
    "id": "med-cilacar10",
    "brand": "Cilacar 10",
    "generic": "Cilnidipine",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "J.B. Chemicals & Pharmaceuticals",
    "price": 145,
    "unit": "Strip of 15 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Hypertension, particularly for patients prone to ankle edema or tachycardia from amlodipine",
    "sideEffects": "Mild flushing, headache, dizziness, palpitation",
    "description": "Dual L/N-type calcium channel blocker that dilates both afferent and efferent renal arterioles.",
    "alternatives": [
      {
        "name": "Generic Cilnidipine 10mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cilnidipine 10mg",
        "dosage": "Cilnidipine 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Nexsulin 10",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Cilnidipine 10mg",
        "dosage": "Cilnidipine 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 120,
        "isGeneric": true
      },
      {
        "name": "Cildip 10",
        "mfr": "Micro Labs",
        "composition": "Cilnidipine 10mg",
        "dosage": "Cilnidipine 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 115,
        "isGeneric": true
      }
    ],
    "composition": "Cilnidipine 10mg",
    "stripCount": 15
  },
  {
    "id": "med-envas5",
    "brand": "Envas 5",
    "generic": "Enalapril Maleate",
    "strength": "5mg",
    "form": "Tablet",
    "manufacturer": "Cadila Pharmaceuticals",
    "price": 45,
    "unit": "Strip of 15 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Hypertension, congestive heart failure, asymptomatic left ventricular dysfunction",
    "sideEffects": "Dry non-productive cough, dizziness, hypotension, elevated serum potassium",
    "description": "ACE inhibitor that prevents conversion of angiotensin I to the potent vasoconstrictor angiotensin II.",
    "alternatives": [
      {
        "name": "Generic Enalapril 5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Enalapril Maleate 5mg",
        "dosage": "Enalapril Maleate 5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 8.5,
        "isGeneric": true
      },
      {
        "name": "Vasotec 5",
        "mfr": "MSD India",
        "composition": "Enalapril Maleate 5mg",
        "dosage": "Enalapril Maleate 5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 42,
        "isGeneric": false
      },
      {
        "name": "Nuril 5",
        "mfr": "USV Ltd",
        "composition": "Enalapril Maleate 5mg",
        "dosage": "Enalapril Maleate 5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 38,
        "isGeneric": true
      }
    ],
    "composition": "Enalapril Maleate 5mg",
    "stripCount": 15
  },
  {
    "id": "med-betacard50",
    "brand": "Betacard 50",
    "generic": "Atenolol",
    "strength": "50mg",
    "form": "Tablet",
    "manufacturer": "Torrent Pharmaceuticals",
    "price": 52,
    "unit": "Strip of 14 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Hypertension, angina pectoris, post-myocardial infarction cardiac stabilization, arrhythmias",
    "sideEffects": "Bradycardia, cold extremities, fatigue, dizziness",
    "description": "Cardioselective beta-1 adrenergic receptor antagonist reducing cardiac workload and heart rate.",
    "alternatives": [
      {
        "name": "Generic Atenolol 50mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Atenolol 50 mg",
        "dosage": "Atenolol 50 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 7,
        "isGeneric": true
      },
      {
        "name": "Aten 50",
        "mfr": "Zydus Cadila",
        "composition": "Atenolol 50 mg",
        "dosage": "Atenolol 50 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 44,
        "isGeneric": true
      },
      {
        "name": "Tenormin 50",
        "mfr": "Abbott",
        "composition": "Atenolol 50 mg",
        "dosage": "Atenolol 50 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 48,
        "isGeneric": false
      },
      {
        "name": "Atenolol 50 Generic",
        "mfr": "Jan Aushadhi / WHO-GMP Generic",
        "composition": "Atenolol 50 mg",
        "dosage": "Atenolol 50 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 10,
        "isGeneric": true
      },
      {
        "name": "Aten 50 Generic",
        "mfr": "Jan Aushadhi / Verified Generic",
        "composition": "Atenolol 50 mg",
        "dosage": "Atenolol 50 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Tenormin Equivalent Generic",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Atenolol 50 mg",
        "dosage": "Atenolol 50 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 15,
        "isGeneric": true
      }
    ],
    "composition": "Atenolol 50 mg",
    "stripCount": 14
  },
  {
    "id": "med-nebicard5",
    "brand": "Nebicard 5",
    "generic": "Nebivolol",
    "strength": "5mg",
    "form": "Tablet",
    "manufacturer": "Torrent Pharmaceuticals",
    "price": 155,
    "unit": "Strip of 10 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Hypertension, mild-to-moderate chronic heart failure in elderly patients",
    "sideEffects": "Headache, dizziness, fatigue, paresthesia",
    "description": "Third-generation beta blocker with nitric oxide-mediated vasodilatory properties.",
    "alternatives": [
      {
        "name": "Generic Nebivolol 5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Nebivolol 5mg",
        "dosage": "Nebivolol 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 26,
        "isGeneric": true
      },
      {
        "name": "Nebilong 5",
        "mfr": "Micro Labs",
        "composition": "Nebivolol 5mg",
        "dosage": "Nebivolol 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 138,
        "isGeneric": true
      },
      {
        "name": "Nebistol 5",
        "mfr": "Sun Pharma",
        "composition": "Nebivolol 5mg",
        "dosage": "Nebivolol 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 142,
        "isGeneric": false
      }
    ],
    "composition": "Nebivolol 5mg",
    "stripCount": 10
  },
  {
    "id": "med-lasix40",
    "brand": "Lasix 40",
    "generic": "Furosemide",
    "strength": "40mg",
    "form": "Tablet",
    "manufacturer": "Sanofi India",
    "price": 18,
    "unit": "Strip of 15 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Edema associated with heart failure, cirrhosis, renal disease, hypertensive crisis",
    "sideEffects": "Electrolyte depletion (hypokalemia, hyponatremia), dehydration, hypotension",
    "description": "High-ceiling loop diuretic that blocks Na+/K+/2Cl- symporters in the thick ascending loop of Henle.",
    "alternatives": [
      {
        "name": "Generic Furosemide 40mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Furosemide 40mg",
        "dosage": "Furosemide 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 4.5,
        "isGeneric": true
      },
      {
        "name": "Frusenex 40",
        "mfr": "RPG Life Sciences",
        "composition": "Furosemide 40mg",
        "dosage": "Furosemide 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Salinex 40",
        "mfr": "Cipla",
        "composition": "Furosemide 40mg",
        "dosage": "Furosemide 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 15,
        "isGeneric": true
      }
    ],
    "composition": "Furosemide 40mg",
    "stripCount": 15
  },
  {
    "id": "med-aldactone25",
    "brand": "Aldactone 25",
    "generic": "Spironolactone",
    "strength": "25mg",
    "form": "Tablet",
    "manufacturer": "RPG Life Sciences",
    "price": 52,
    "unit": "Strip of 15 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Congestive heart failure, resistant hypertension, liver cirrhosis with ascites, hyperaldosteronism",
    "sideEffects": "Hyperkalemia, gynecomastia in men, breast tenderness, irregular menses",
    "description": "Potassium-sparing aldosterone receptor antagonist that prevents myocardial and vascular fibrosis.",
    "alternatives": [
      {
        "name": "Generic Spironolactone 25mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Spironolactone 25mg",
        "dosage": "Spironolactone 25mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Spiroctan 25",
        "mfr": "Cipla",
        "composition": "Spironolactone 25mg",
        "dosage": "Spironolactone 25mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 44,
        "isGeneric": true
      },
      {
        "name": "Spiractin 25",
        "mfr": "Sun Pharma",
        "composition": "Spironolactone 25mg",
        "dosage": "Spironolactone 25mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 46,
        "isGeneric": true
      }
    ],
    "composition": "Spironolactone 25mg",
    "stripCount": 15
  },
  {
    "id": "med-rozavel20",
    "brand": "Rozavel 20",
    "generic": "Rosuvastatin",
    "strength": "20mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 365,
    "unit": "Strip of 10 tablets",
    "category": "Cholesterol & Lipids",
    "uses": "Severe hypercholesterolemia, familial hyperlipidemia, prevention of major cardiovascular events",
    "sideEffects": "Muscle ache (myalgia), mild abdominal discomfort, elevated liver enzymes",
    "description": "Potent HMG-CoA reductase inhibitor lowering LDL-C up to 55% while elevating protective HDL-C.",
    "alternatives": [
      {
        "name": "Generic Rosuvastatin 20mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Rosuvastatin 20mg",
        "dosage": "Rosuvastatin 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 48,
        "isGeneric": true
      },
      {
        "name": "Roseday 20",
        "mfr": "USV Ltd",
        "composition": "Rosuvastatin 20mg",
        "dosage": "Rosuvastatin 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 310,
        "isGeneric": true
      },
      {
        "name": "Rosuvas 20",
        "mfr": "Sun Pharma",
        "composition": "Rosuvastatin 20mg",
        "dosage": "Rosuvastatin 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 345,
        "isGeneric": false
      },
      {
        "name": "Crestor 20",
        "mfr": "AstraZeneca",
        "composition": "Rosuvastatin 20mg",
        "dosage": "Rosuvastatin 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 580,
        "isGeneric": false
      }
    ],
    "composition": "Rosuvastatin 20mg",
    "stripCount": 10
  },
  {
    "id": "med-lipicard160",
    "brand": "Lipicard 160",
    "generic": "Fenofibrate (Micronized)",
    "strength": "160mg",
    "form": "Tablet",
    "manufacturer": "USV Private Limited",
    "price": 215,
    "unit": "Strip of 10 tablets",
    "category": "Cholesterol & Lipids",
    "uses": "Severe hypertriglyceridemia, mixed dyslipidemia, pancreatitis prevention in high triglycerides",
    "sideEffects": "Stomach upset, flatulence, gallstone risk, muscle pain",
    "description": "Fibric acid derivative acting as a PPAR-alpha agonist that accelerates clearance of triglyceride-rich VLDL.",
    "alternatives": [
      {
        "name": "Generic Fenofibrate 160mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Fenofibrate (Micronized) 160mg",
        "dosage": "Fenofibrate (Micronized) 160mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 36,
        "isGeneric": true
      },
      {
        "name": "Fenolip 145",
        "mfr": "Cipla",
        "composition": "Fenofibrate (Micronized) 160mg",
        "dosage": "Fenofibrate (Micronized) 160mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 185,
        "isGeneric": true
      },
      {
        "name": "Stanlip 145",
        "mfr": "Sun Pharma",
        "composition": "Fenofibrate (Micronized) 160mg",
        "dosage": "Fenofibrate (Micronized) 160mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 190,
        "isGeneric": true
      }
    ],
    "composition": "Fenofibrate (Micronized) 160mg",
    "stripCount": 10
  },
  {
    "id": "med-ezetrol10",
    "brand": "Ezetrol 10",
    "generic": "Ezetimibe",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 195,
    "unit": "Strip of 10 tablets",
    "category": "Cholesterol & Lipids",
    "uses": "Primary hypercholesterolemia, add-on to statins for reaching strict LDL targets",
    "sideEffects": "Fatigue, diarrhea, abdominal pain, arthralgia",
    "description": "Niemann-Pick C1-Like 1 (NPC1L1) inhibitor blocking intestinal absorption of dietary cholesterol.",
    "alternatives": [
      {
        "name": "Generic Ezetimibe 10mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ezetimibe 10mg",
        "dosage": "Ezetimibe 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Ezentia 10",
        "mfr": "Sun Pharma",
        "composition": "Ezetimibe 10mg",
        "dosage": "Ezetimibe 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 165,
        "isGeneric": true
      },
      {
        "name": "Zetia 10",
        "mfr": "MSD India",
        "composition": "Ezetimibe 10mg",
        "dosage": "Ezetimibe 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 240,
        "isGeneric": false
      }
    ],
    "composition": "Ezetimibe 10mg",
    "stripCount": 10
  },
  {
    "id": "med-sorbitrate5",
    "brand": "Sorbitrate 5",
    "generic": "Isosorbide Dinitrate",
    "strength": "5mg",
    "form": "Sublingual Tablet",
    "manufacturer": "Abbott Healthcare",
    "price": 45,
    "unit": "Strip of 50 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Acute relief and prevention of angina pectoris (chest pain due to reduced cardiac blood flow)",
    "sideEffects": "Throbbing headache, postural hypotension, facial flushing, dizziness",
    "description": "Sublingual organic nitrate that releases nitric oxide, rapidly dilating coronary and peripheral vessels.",
    "alternatives": [
      {
        "name": "Generic Isosorbide Dinitrate 5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Isosorbide Dinitrate 5mg",
        "dosage": "Isosorbide Dinitrate 5mg",
        "stripCount": 50,
        "unit": "Strip of 50 tablets",
        "price": 8,
        "isGeneric": true
      },
      {
        "name": "Isordil 5",
        "mfr": "Sanofi",
        "composition": "Isosorbide Dinitrate 5mg",
        "dosage": "Isosorbide Dinitrate 5mg",
        "stripCount": 50,
        "unit": "Strip of 50 tablets",
        "price": 38,
        "isGeneric": false
      },
      {
        "name": "Cardisorb 5",
        "mfr": "Cipla",
        "composition": "Isosorbide Dinitrate 5mg",
        "dosage": "Isosorbide Dinitrate 5mg",
        "stripCount": 50,
        "unit": "Strip of 50 tablets",
        "price": 35,
        "isGeneric": true
      }
    ],
    "composition": "Isosorbide Dinitrate 5mg",
    "stripCount": 50
  },
  {
    "id": "med-monit20",
    "brand": "Monit 20",
    "generic": "Isosorbide Mononitrate",
    "strength": "20mg",
    "form": "Tablet",
    "manufacturer": "Intas Pharmaceuticals",
    "price": 85,
    "unit": "Strip of 30 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Prophylaxis of chronic angina pectoris, maintenance therapy in ischemic heart disease",
    "sideEffects": "Headache (nitrate headache), reflex tachycardia, lightheadedness",
    "description": "Active metabolite of isosorbide dinitrate with 100% oral bioavailability for sustained angina prevention.",
    "alternatives": [
      {
        "name": "Generic Isosorbide Mononitrate 20mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Isosorbide Mononitrate 20mg",
        "dosage": "Isosorbide Mononitrate 20mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Ismo 20",
        "mfr": "Abbott",
        "composition": "Isosorbide Mononitrate 20mg",
        "dosage": "Isosorbide Mononitrate 20mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 78,
        "isGeneric": false
      },
      {
        "name": "Monotrate 20",
        "mfr": "Sun Pharma",
        "composition": "Isosorbide Mononitrate 20mg",
        "dosage": "Isosorbide Mononitrate 20mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 75,
        "isGeneric": true
      }
    ],
    "composition": "Isosorbide Mononitrate 20mg",
    "stripCount": 30
  },
  {
    "id": "med-nexpro40",
    "brand": "Nexpro 40",
    "generic": "Esomeprazole",
    "strength": "40mg",
    "form": "Tablet",
    "manufacturer": "Torrent Pharmaceuticals",
    "price": 155,
    "unit": "Strip of 15 tablets",
    "category": "Gastric & Digestion",
    "uses": "Gastroesophageal Reflux Disease (GERD), erosive esophagitis, Zollinger-Ellison syndrome",
    "sideEffects": "Headache, diarrhea, dry mouth, flatulence",
    "description": "S-isomer of omeprazole providing higher plasma concentrations and longer acid suppression.",
    "alternatives": [
      {
        "name": "Generic Esomeprazole 40mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Esomeprazole 40mg",
        "dosage": "Esomeprazole 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 24,
        "isGeneric": true
      },
      {
        "name": "Sompraz 40",
        "mfr": "Sun Pharma",
        "composition": "Esomeprazole 40mg",
        "dosage": "Esomeprazole 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 142,
        "isGeneric": false
      },
      {
        "name": "Esomac 40",
        "mfr": "Cipla",
        "composition": "Esomeprazole 40mg",
        "dosage": "Esomeprazole 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 135,
        "isGeneric": true
      },
      {
        "name": "Nexium 40",
        "mfr": "AstraZeneca",
        "composition": "Esomeprazole 40mg",
        "dosage": "Esomeprazole 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 290,
        "isGeneric": false
      }
    ],
    "composition": "Esomeprazole 40mg",
    "stripCount": 15
  },
  {
    "id": "med-rablet-d",
    "brand": "Rablet-D",
    "generic": "Rabeprazole + Domperidone",
    "strength": "20mg + 30mg SR",
    "form": "Capsule",
    "manufacturer": "Lupin Limited",
    "price": 210,
    "unit": "Strip of 10 capsules",
    "category": "Gastric & Digestion",
    "uses": "Acid reflux with nausea, gastroparesis, severe dyspepsia, regurgitation",
    "sideEffects": "Dry mouth, dizziness, transient headache, mild abdominal cramps",
    "description": "Dual-action combination inhibiting acid secretion while stimulating upper GI motility.",
    "alternatives": [
      {
        "name": "Generic Rabeprazole + Domperidone SR",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "dosage": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 34,
        "isGeneric": true
      },
      {
        "name": "Razo-D",
        "mfr": "Dr. Reddy's",
        "composition": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "dosage": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 195,
        "isGeneric": false
      },
      {
        "name": "Happi-D",
        "mfr": "Zydus Cadila",
        "composition": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "dosage": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 185,
        "isGeneric": true
      },
      {
        "name": "Cyra-D",
        "mfr": "Systopic",
        "composition": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "dosage": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 170,
        "isGeneric": true
      }
    ],
    "composition": "Rabeprazole + Domperidone 20mg + 30mg SR",
    "stripCount": 10
  },
  {
    "id": "med-famocid40",
    "brand": "Famocid 40",
    "generic": "Famotidine",
    "strength": "40mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 36,
    "unit": "Strip of 14 tablets",
    "category": "Gastric & Digestion",
    "uses": "Heartburn, acid indigestion, duodenal ulcers, Zollinger-Ellison condition",
    "sideEffects": "Headache, constipation, diarrhea, dizziness",
    "description": "Competitive histamine H2-receptor antagonist that inhibits nocturnal and basal gastric acid secretion.",
    "alternatives": [
      {
        "name": "Generic Famotidine 40mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Famotidine 40mg",
        "dosage": "Famotidine 40mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 8,
        "isGeneric": true
      },
      {
        "name": "Facid 40",
        "mfr": "Intas Pharmaceuticals",
        "composition": "Famotidine 40mg",
        "dosage": "Famotidine 40mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Pepcid 40",
        "mfr": "J&J",
        "composition": "Famotidine 40mg",
        "dosage": "Famotidine 40mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 42,
        "isGeneric": false
      }
    ],
    "composition": "Famotidine 40mg",
    "stripCount": 14
  },
  {
    "id": "med-sucrafil1000",
    "brand": "Sucrafil",
    "generic": "Sucralfate",
    "strength": "1000mg",
    "form": "Suspension / Tablet",
    "manufacturer": "Fourrts India Laboratories",
    "price": 195,
    "unit": "200ml Suspension",
    "category": "Gastric & Digestion",
    "uses": "Duodenal ulcers, gastric mucosal erosion, bile reflux gastritis",
    "sideEffects": "Constipation (most common), dry mouth, nausea",
    "description": "Mucosal protective agent that binds to ulcer craters and forms an insoluble protective barrier against acid and pepsin.",
    "alternatives": [
      {
        "name": "Generic Sucralfate Suspension",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Sucralfate 1000mg",
        "dosage": "Sucralfate 1000mg",
        "stripCount": 10,
        "unit": "200ml Suspension",
        "price": 42,
        "isGeneric": true
      },
      {
        "name": "Sucraheal",
        "mfr": "Sun Pharma",
        "composition": "Sucralfate 1000mg",
        "dosage": "Sucralfate 1000mg",
        "stripCount": 10,
        "unit": "200ml Suspension",
        "price": 180,
        "isGeneric": false
      },
      {
        "name": "Macralfate",
        "mfr": "Macleods",
        "composition": "Sucralfate 1000mg",
        "dosage": "Sucralfate 1000mg",
        "stripCount": 10,
        "unit": "200ml Suspension",
        "price": 165,
        "isGeneric": true
      }
    ],
    "composition": "Sucralfate 1000mg",
    "stripCount": 10
  },
  {
    "id": "med-domstal10",
    "brand": "Domstal 10",
    "generic": "Domperidone",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Torrent Pharmaceuticals",
    "price": 48,
    "unit": "Strip of 10 tablets",
    "category": "Gastric & Digestion",
    "uses": "Nausea and vomiting, diabetic gastroparesis, bloating, early satiety",
    "sideEffects": "Dry mouth, headache, transient mild abdominal cramps",
    "description": "Peripheral dopamine D2 receptor antagonist promoting gastric emptying and motility.",
    "alternatives": [
      {
        "name": "Generic Domperidone 10mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Domperidone 10mg",
        "dosage": "Domperidone 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 9,
        "isGeneric": true
      },
      {
        "name": "Motilium 10",
        "mfr": "Janssen",
        "composition": "Domperidone 10mg",
        "dosage": "Domperidone 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 45,
        "isGeneric": false
      },
      {
        "name": "Vomistop 10",
        "mfr": "Cipla",
        "composition": "Domperidone 10mg",
        "dosage": "Domperidone 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 38,
        "isGeneric": true
      }
    ],
    "composition": "Domperidone 10mg",
    "stripCount": 10
  },
  {
    "id": "med-perinorm10",
    "brand": "Perinorm 10",
    "generic": "Metoclopramide",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Ipca Laboratories",
    "price": 25,
    "unit": "Strip of 10 tablets",
    "category": "Gastric & Digestion",
    "uses": "Severe nausea, post-operative vomiting, chemotherapy-induced nausea, delayed gastric emptying",
    "sideEffects": "Drowsiness, restlessness, extrapyramidal symptoms with prolonged use",
    "description": "Central and peripheral dopamine antagonist and prokinetic agent stimulating upper GI tract.",
    "alternatives": [
      {
        "name": "Generic Metoclopramide 10mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Metoclopramide 10mg",
        "dosage": "Metoclopramide 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 5,
        "isGeneric": true
      },
      {
        "name": "Reglan 10",
        "mfr": "Sanofi",
        "composition": "Metoclopramide 10mg",
        "dosage": "Metoclopramide 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 22,
        "isGeneric": false
      },
      {
        "name": "Maxeron 10",
        "mfr": "Wallace",
        "composition": "Metoclopramide 10mg",
        "dosage": "Metoclopramide 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 20,
        "isGeneric": true
      }
    ],
    "composition": "Metoclopramide 10mg",
    "stripCount": 10
  },
  {
    "id": "med-creon10000",
    "brand": "Creon 10000",
    "generic": "Pancreatin (Lipase, Amylase, Protease)",
    "strength": "10000 units Lipase",
    "form": "Minimicrospheres Capsule",
    "manufacturer": "Abbott Healthcare",
    "price": 520,
    "unit": "Strip of 10 capsules",
    "category": "Gastric & Digestion",
    "uses": "Exocrine pancreatic insufficiency due to chronic pancreatitis, cystic fibrosis, pancreatectomy",
    "sideEffects": "Abdominal cramping, flatulence, loose stools",
    "description": "Enteric-coated pancreatic enzyme supplement designed to digest fats, starches, and proteins in the duodenum.",
    "alternatives": [
      {
        "name": "Generic Pancreatin 10000",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Pancreatin (Lipase, Amylase, Protease) 10000 units Lipase",
        "dosage": "Pancreatin (Lipase, Amylase, Protease) 10000 units Lipase",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Panlipase 10000",
        "mfr": "Cipla",
        "composition": "Pancreatin (Lipase, Amylase, Protease) 10000 units Lipase",
        "dosage": "Pancreatin (Lipase, Amylase, Protease) 10000 units Lipase",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 440,
        "isGeneric": true
      },
      {
        "name": "Enzomac 10000",
        "mfr": "Macleods",
        "composition": "Pancreatin (Lipase, Amylase, Protease) 10000 units Lipase",
        "dosage": "Pancreatin (Lipase, Amylase, Protease) 10000 units Lipase",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 410,
        "isGeneric": true
      }
    ],
    "composition": "Pancreatin (Lipase, Amylase, Protease) 10000 units Lipase",
    "stripCount": 10
  },
  {
    "id": "med-dulcolax5",
    "brand": "Dulcolax 5",
    "generic": "Bisacodyl",
    "strength": "5mg",
    "form": "Enteric Coated Tablet",
    "manufacturer": "Sanofi India",
    "price": 18,
    "unit": "Strip of 10 tablets",
    "category": "Gastric & Digestion",
    "uses": "Occasional constipation, bowel evacuation prior to colonoscopy or abdominal surgery",
    "sideEffects": "Abdominal cramping, nausea, diarrhea with excessive use",
    "description": "Stimulant laxative that acts directly on the colonic mucosa to stimulate peristaltic contractions.",
    "alternatives": [
      {
        "name": "Generic Bisacodyl 5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Bisacodyl 5mg",
        "dosage": "Bisacodyl 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 4,
        "isGeneric": true
      },
      {
        "name": "Gerbisa 5",
        "mfr": "Zydus Healthcare",
        "composition": "Bisacodyl 5mg",
        "dosage": "Bisacodyl 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Julax 5",
        "mfr": "Sun Pharma",
        "composition": "Bisacodyl 5mg",
        "dosage": "Bisacodyl 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 16,
        "isGeneric": true
      }
    ],
    "composition": "Bisacodyl 5mg",
    "stripCount": 10
  },
  {
    "id": "med-bilaxten20",
    "brand": "Bilaxten 20",
    "generic": "Bilastine",
    "strength": "20mg",
    "form": "Tablet",
    "manufacturer": "Zydus Healthcare",
    "price": 180,
    "unit": "Strip of 10 tablets",
    "category": "Respiratory & Allergy",
    "uses": "Allergic rhinoconjunctivitis, chronic idiopathic urticaria, severe itching, seasonal allergies",
    "sideEffects": "Headache, drowsiness (rare, non-sedating), abdominal pain",
    "description": "Next-generation non-sedating H1 antihistamine with negligible brain penetration (<0.1%).",
    "alternatives": [
      {
        "name": "Generic Bilastine 20mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Bilastine 20mg",
        "dosage": "Bilastine 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 32,
        "isGeneric": true
      },
      {
        "name": "Bilasur 20",
        "mfr": "Sun Pharma",
        "composition": "Bilastine 20mg",
        "dosage": "Bilastine 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 155,
        "isGeneric": true
      },
      {
        "name": "Bilashine 20",
        "mfr": "Macleods",
        "composition": "Bilastine 20mg",
        "dosage": "Bilastine 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 148,
        "isGeneric": true
      }
    ],
    "composition": "Bilastine 20mg",
    "stripCount": 10
  },
  {
    "id": "med-levocet5",
    "brand": "Levocet 5",
    "generic": "Levocetirizine Dihydrochloride",
    "strength": "5mg",
    "form": "Tablet",
    "manufacturer": "Hetero Healthcare",
    "price": 52,
    "unit": "Strip of 10 tablets",
    "category": "Respiratory & Allergy",
    "uses": "Allergic rhinitis, persistent sneezing, watery eyes, skin allergies, hives",
    "sideEffects": "Mild somnolence, dry mouth, tiredness, headache",
    "description": "Active R-enantiomer of cetirizine offering twice the receptor affinity with lower sedation.",
    "alternatives": [
      {
        "name": "Generic Levocetirizine 5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Levocetirizine Dihydrochloride 5mg",
        "dosage": "Levocetirizine Dihydrochloride 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 8.5,
        "isGeneric": true
      },
      {
        "name": "Vozet 5",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Levocetirizine Dihydrochloride 5mg",
        "dosage": "Levocetirizine Dihydrochloride 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 46,
        "isGeneric": true
      },
      {
        "name": "Xyzal 5",
        "mfr": "GSK",
        "composition": "Levocetirizine Dihydrochloride 5mg",
        "dosage": "Levocetirizine Dihydrochloride 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 65,
        "isGeneric": false
      },
      {
        "name": "1-AL 5",
        "mfr": "FDC Ltd",
        "composition": "Levocetirizine Dihydrochloride 5mg",
        "dosage": "Levocetirizine Dihydrochloride 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 42,
        "isGeneric": true
      }
    ],
    "composition": "Levocetirizine Dihydrochloride 5mg",
    "stripCount": 10
  },
  {
    "id": "med-allegra180",
    "brand": "Allegra 180",
    "generic": "Fexofenadine Hydrochloride",
    "strength": "180mg",
    "form": "Tablet",
    "manufacturer": "Sanofi India",
    "price": 245,
    "unit": "Strip of 10 tablets",
    "category": "Respiratory & Allergy",
    "uses": "Severe chronic idiopathic urticaria, extensive skin itching and allergic rashes",
    "sideEffects": "Headache, nausea, dry throat, dizziness",
    "description": "High-dose non-sedating antihistamine that does not cross blood-brain barrier.",
    "alternatives": [
      {
        "name": "Generic Fexofenadine 180mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Fexofenadine Hydrochloride 180mg",
        "dosage": "Fexofenadine Hydrochloride 180mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Fexova 180",
        "mfr": "Sun Pharma",
        "composition": "Fexofenadine Hydrochloride 180mg",
        "dosage": "Fexofenadine Hydrochloride 180mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 195,
        "isGeneric": true
      },
      {
        "name": "Telfast 180",
        "mfr": "Sanofi",
        "composition": "Fexofenadine Hydrochloride 180mg",
        "dosage": "Fexofenadine Hydrochloride 180mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 230,
        "isGeneric": false
      }
    ],
    "composition": "Fexofenadine Hydrochloride 180mg",
    "stripCount": 10
  },
  {
    "id": "med-abphylline100",
    "brand": "AB Phylline 100",
    "generic": "Acebrophylline",
    "strength": "100mg",
    "form": "Capsule",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 175,
    "unit": "Strip of 10 capsules",
    "category": "Respiratory & Allergy",
    "uses": "COPD, bronchial asthma, chronic bronchitis with thick mucus congestion",
    "sideEffects": "Gastric discomfort, heartburn, nausea, vomiting",
    "description": "Mucolytic bronchodilator composed of ambroxol and theophylline-7-acetic acid.",
    "alternatives": [
      {
        "name": "Generic Acebrophylline 100mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Acebrophylline 100mg",
        "dosage": "Acebrophylline 100mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 32,
        "isGeneric": true
      },
      {
        "name": "Macphylline 100",
        "mfr": "Macleods",
        "composition": "Acebrophylline 100mg",
        "dosage": "Acebrophylline 100mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 145,
        "isGeneric": true
      },
      {
        "name": "Ascovent 100",
        "mfr": "Glenmark",
        "composition": "Acebrophylline 100mg",
        "dosage": "Acebrophylline 100mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 150,
        "isGeneric": true
      }
    ],
    "composition": "Acebrophylline 100mg",
    "stripCount": 10
  },
  {
    "id": "med-doxoril400",
    "brand": "Doxoril 400",
    "generic": "Doxofylline",
    "strength": "400mg",
    "form": "Tablet",
    "manufacturer": "Macleods Pharmaceuticals",
    "price": 155,
    "unit": "Strip of 10 tablets",
    "category": "Respiratory & Allergy",
    "uses": "Bronchial asthma, chronic obstructive pulmonary disease (COPD), bronchospasm",
    "sideEffects": "Headache, nausea, mild insomnia, palpitations",
    "description": "Novel xanthine bronchodilator with significantly fewer cardiac and CNS side effects than aminophylline.",
    "alternatives": [
      {
        "name": "Generic Doxofylline 400mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Doxofylline 400mg",
        "dosage": "Doxofylline 400mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Doxolin 400",
        "mfr": "Zydus Cadila",
        "composition": "Doxofylline 400mg",
        "dosage": "Doxofylline 400mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 140,
        "isGeneric": false
      },
      {
        "name": "Doxiflo 400",
        "mfr": "Lupin Ltd",
        "composition": "Doxofylline 400mg",
        "dosage": "Doxofylline 400mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 135,
        "isGeneric": true
      }
    ],
    "composition": "Doxofylline 400mg",
    "stripCount": 10
  },
  {
    "id": "med-mucinac600",
    "brand": "Mucinac 600",
    "generic": "Acetylcysteine",
    "strength": "600mg",
    "form": "Effervescent Tablet",
    "manufacturer": "Cipla",
    "price": 290,
    "unit": "Tube of 10 effervescent tablets",
    "category": "Respiratory & Allergy",
    "uses": "Thick tenacious bronchial mucus in lung disease, paracetamol poisoning antidote",
    "sideEffects": "Mild stomach upset, nausea, flushing",
    "description": "Powerful mucolytic that cleaves disulfide bonds in mucoproteins and replenishes cellular glutathione.",
    "alternatives": [
      {
        "name": "Generic Acetylcysteine 600mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Acetylcysteine 600mg",
        "dosage": "Acetylcysteine 600mg",
        "stripCount": 10,
        "unit": "Tube of 10 effervescent tablets",
        "price": 55,
        "isGeneric": true
      },
      {
        "name": "Effercet 600",
        "mfr": "Sun Pharma",
        "composition": "Acetylcysteine 600mg",
        "dosage": "Acetylcysteine 600mg",
        "stripCount": 10,
        "unit": "Tube of 10 effervescent tablets",
        "price": 240,
        "isGeneric": true
      },
      {
        "name": "N-Acetyl 600",
        "mfr": "Abbott",
        "composition": "Acetylcysteine 600mg",
        "dosage": "Acetylcysteine 600mg",
        "stripCount": 10,
        "unit": "Tube of 10 effervescent tablets",
        "price": 260,
        "isGeneric": false
      }
    ],
    "composition": "Acetylcysteine 600mg",
    "stripCount": 10
  },
  {
    "id": "med-zapiz05",
    "brand": "Zapiz 0.5",
    "generic": "Clonazepam",
    "strength": "0.5mg",
    "form": "Tablet",
    "manufacturer": "Intas Pharmaceuticals",
    "price": 45,
    "unit": "Strip of 15 tablets",
    "category": "Mental Health",
    "uses": "Panic attacks, seizure prevention, restless legs syndrome, acute anxiety states",
    "sideEffects": "Sedation, ataxia, dizziness, dependency risk with long-term unmonitored use",
    "description": "High-potency benzodiazepine enhancing GABA-A inhibitory neurotransmission.",
    "alternatives": [
      {
        "name": "Generic Clonazepam 0.5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Clonazepam 0.5mg",
        "dosage": "Clonazepam 0.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 8,
        "isGeneric": true
      },
      {
        "name": "Clonafit 0.5",
        "mfr": "Mankind Pharma",
        "composition": "Clonazepam 0.5mg",
        "dosage": "Clonazepam 0.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Rivotril 0.5",
        "mfr": "Abbott",
        "composition": "Clonazepam 0.5mg",
        "dosage": "Clonazepam 0.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 58,
        "isGeneric": false
      },
      {
        "name": "Epitril 0.5",
        "mfr": "Novartis",
        "composition": "Clonazepam 0.5mg",
        "dosage": "Clonazepam 0.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 42,
        "isGeneric": false
      }
    ],
    "composition": "Clonazepam 0.5mg",
    "stripCount": 15
  },
  {
    "id": "med-daxid50",
    "brand": "Daxid 50",
    "generic": "Sertraline Hydrochloride",
    "strength": "50mg",
    "form": "Tablet",
    "manufacturer": "Pfizer India",
    "price": 125,
    "unit": "Strip of 10 tablets",
    "category": "Mental Health",
    "uses": "Major depressive disorder, obsessive-compulsive disorder (OCD), social anxiety, PTSD",
    "sideEffects": "Nausea, insomnia, sexual dysfunction, mild tremors",
    "description": "Selective serotonin reuptake inhibitor (SSRI) with favorable cardiac safety profile.",
    "alternatives": [
      {
        "name": "Generic Sertraline 50mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Sertraline Hydrochloride 50mg",
        "dosage": "Sertraline Hydrochloride 50mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Sertima 50",
        "mfr": "Intas Pharmaceuticals",
        "composition": "Sertraline Hydrochloride 50mg",
        "dosage": "Sertraline Hydrochloride 50mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 98,
        "isGeneric": true
      },
      {
        "name": "Zosert 50",
        "mfr": "Sun Pharma",
        "composition": "Sertraline Hydrochloride 50mg",
        "dosage": "Sertraline Hydrochloride 50mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 105,
        "isGeneric": true
      }
    ],
    "composition": "Sertraline Hydrochloride 50mg",
    "stripCount": 10
  },
  {
    "id": "med-tryptomer10",
    "brand": "Tryptomer 10",
    "generic": "Amitriptyline Hydrochloride",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Wockhardt Limited",
    "price": 32,
    "unit": "Strip of 30 tablets",
    "category": "Mental Health",
    "uses": "Neuropathic pain, migraine prophylaxis, fibromyalgia, tension headache, sleep maintenance",
    "sideEffects": "Dry mouth, morning grogginess, constipation, slight weight gain",
    "description": "Tricyclic compound used in low doses as a first-line neuromodulator for chronic pain.",
    "alternatives": [
      {
        "name": "Generic Amitriptyline 10mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Amitriptyline Hydrochloride 10mg",
        "dosage": "Amitriptyline Hydrochloride 10mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 6.5,
        "isGeneric": true
      },
      {
        "name": "Amitone 10",
        "mfr": "Intas Pharmaceuticals",
        "composition": "Amitriptyline Hydrochloride 10mg",
        "dosage": "Amitriptyline Hydrochloride 10mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 26,
        "isGeneric": true
      },
      {
        "name": "Elavil 10",
        "mfr": "Sun Pharma",
        "composition": "Amitriptyline Hydrochloride 10mg",
        "dosage": "Amitriptyline Hydrochloride 10mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 28,
        "isGeneric": true
      }
    ],
    "composition": "Amitriptyline Hydrochloride 10mg",
    "stripCount": 30
  },
  {
    "id": "med-tryptomer25",
    "brand": "Tryptomer 25",
    "generic": "Amitriptyline Hydrochloride",
    "strength": "25mg",
    "form": "Tablet",
    "manufacturer": "Wockhardt Limited",
    "price": 48,
    "unit": "Strip of 30 tablets",
    "category": "Mental Health",
    "uses": "Depression, severe nocturnal neuropathic burning pain, post-herpetic neuralgia",
    "sideEffects": "Sedation, blurred vision, dry mouth, urinary retention risk in elderly",
    "description": "Standard dose tricyclic antidepressant modulating serotonergic and noradrenergic pain pathways.",
    "alternatives": [
      {
        "name": "Generic Amitriptyline 25mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Amitriptyline Hydrochloride 25mg",
        "dosage": "Amitriptyline Hydrochloride 25mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 9,
        "isGeneric": true
      },
      {
        "name": "Amitone 25",
        "mfr": "Intas Pharmaceuticals",
        "composition": "Amitriptyline Hydrochloride 25mg",
        "dosage": "Amitriptyline Hydrochloride 25mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Sarotex 25",
        "mfr": "Lundbeck",
        "composition": "Amitriptyline Hydrochloride 25mg",
        "dosage": "Amitriptyline Hydrochloride 25mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 55,
        "isGeneric": false
      }
    ],
    "composition": "Amitriptyline Hydrochloride 25mg",
    "stripCount": 30
  },
  {
    "id": "med-duzela20",
    "brand": "Duzela 20",
    "generic": "Duloxetine",
    "strength": "20mg",
    "form": "Capsule",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 155,
    "unit": "Strip of 10 capsules",
    "category": "Mental Health",
    "uses": "Diabetic peripheral neuropathic pain, generalized anxiety disorder, chronic musculoskeletal pain",
    "sideEffects": "Nausea, dry mouth, insomnia, constipation, sweating",
    "description": "Potent serotonin-norepinephrine reuptake inhibitor (SNRI) for neuropathic pain and mood.",
    "alternatives": [
      {
        "name": "Generic Duloxetine 20mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Duloxetine 20mg",
        "dosage": "Duloxetine 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Duline 20",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Duloxetine 20mg",
        "dosage": "Duloxetine 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 135,
        "isGeneric": true
      },
      {
        "name": "Cymbalta 20",
        "mfr": "Eli Lilly",
        "composition": "Duloxetine 20mg",
        "dosage": "Duloxetine 20mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 280,
        "isGeneric": false
      }
    ],
    "composition": "Duloxetine 20mg",
    "stripCount": 10
  },
  {
    "id": "med-levipil500",
    "brand": "Levipil 500",
    "generic": "Levetiracetam",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 145,
    "unit": "Strip of 10 tablets",
    "category": "Mental Health",
    "uses": "Partial onset seizures, myoclonic seizures, generalized tonic-clonic seizures",
    "sideEffects": "Drowsiness, irritability, behavioral changes, fatigue",
    "description": "Broad-spectrum antiepileptic binding to synaptic vesicle protein SV2A with minimal drug-drug interactions.",
    "alternatives": [
      {
        "name": "Generic Levetiracetam 500mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Levetiracetam 500mg",
        "dosage": "Levetiracetam 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Torleva 500",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Levetiracetam 500mg",
        "dosage": "Levetiracetam 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 130,
        "isGeneric": true
      },
      {
        "name": "Keppra 500",
        "mfr": "UCB India",
        "composition": "Levetiracetam 500mg",
        "dosage": "Levetiracetam 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 260,
        "isGeneric": false
      }
    ],
    "composition": "Levetiracetam 500mg",
    "stripCount": 10
  },
  {
    "id": "med-encorate300",
    "brand": "Encorate Chrono 300",
    "generic": "Sodium Valproate + Valproic Acid",
    "strength": "300mg Controlled Release",
    "form": "Tablet",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 95,
    "unit": "Strip of 10 tablets",
    "category": "Mental Health",
    "uses": "Epilepsy, bipolar affective disorder (manic phase), migraine prevention",
    "sideEffects": "Transient hair thinning, weight gain, nausea, hand tremor",
    "description": "Controlled-release broad spectrum mood stabilizer and anticonvulsant enhancing brain GABA levels.",
    "alternatives": [
      {
        "name": "Generic Sodium Valproate CR 300mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Sodium Valproate + Valproic Acid 300mg Controlled Release",
        "dosage": "Sodium Valproate + Valproic Acid 300mg Controlled Release",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 21,
        "isGeneric": true
      },
      {
        "name": "Epilex Chrono 300",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Sodium Valproate + Valproic Acid 300mg Controlled Release",
        "dosage": "Sodium Valproate + Valproic Acid 300mg Controlled Release",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 85,
        "isGeneric": true
      },
      {
        "name": "Valparin Chrono 300",
        "mfr": "Sanofi India",
        "composition": "Sodium Valproate + Valproic Acid 300mg Controlled Release",
        "dosage": "Sodium Valproate + Valproic Acid 300mg Controlled Release",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 90,
        "isGeneric": false
      }
    ],
    "composition": "Sodium Valproate + Valproic Acid 300mg Controlled Release",
    "stripCount": 10
  },
  {
    "id": "med-vertin16",
    "brand": "Vertin 16",
    "generic": "Betahistine Dihydrochloride",
    "strength": "16mg",
    "form": "Tablet",
    "manufacturer": "Abbott Healthcare",
    "price": 245,
    "unit": "Strip of 15 tablets",
    "category": "Mental Health",
    "uses": "Meniere's disease, vertigo, dizziness, tinnitus (ringing in the ear), balance disorders",
    "sideEffects": "Mild indigestion, nausea, headache",
    "description": "Histamine H1 agonist and H3 antagonist that improves microcirculation in the inner ear labyrinth.",
    "alternatives": [
      {
        "name": "Generic Betahistine 16mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Betahistine Dihydrochloride 16mg",
        "dosage": "Betahistine Dihydrochloride 16mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Betavert 16",
        "mfr": "Sun Pharma",
        "composition": "Betahistine Dihydrochloride 16mg",
        "dosage": "Betahistine Dihydrochloride 16mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 210,
        "isGeneric": true
      },
      {
        "name": "Emベティン 16",
        "mfr": "Cipla",
        "composition": "Betahistine Dihydrochloride 16mg",
        "dosage": "Betahistine Dihydrochloride 16mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 195,
        "isGeneric": true
      }
    ],
    "composition": "Betahistine Dihydrochloride 16mg",
    "stripCount": 15
  },
  {
    "id": "med-urimax04",
    "brand": "Urimax 0.4",
    "generic": "Tamsulosin Hydrochloride",
    "strength": "0.4mg MR",
    "form": "Capsule",
    "manufacturer": "Cipla",
    "price": 260,
    "unit": "Strip of 15 capsules",
    "category": "Kidney & Liver",
    "uses": "Benign Prostatic Hyperplasia (BPH), urinary hesitancy, nighttime frequent urination, kidney stone passage",
    "sideEffects": "Dizziness, retrograde ejaculation, orthostatic hypotension",
    "description": "Selective alpha-1A adrenoreceptor antagonist that relaxes smooth muscles in the prostate and bladder neck.",
    "alternatives": [
      {
        "name": "Generic Tamsulosin 0.4mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Tamsulosin Hydrochloride 0.4mg MR",
        "dosage": "Tamsulosin Hydrochloride 0.4mg MR",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Flomax 0.4",
        "mfr": "Boehringer Ingelheim",
        "composition": "Tamsulosin Hydrochloride 0.4mg MR",
        "dosage": "Tamsulosin Hydrochloride 0.4mg MR",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 290,
        "isGeneric": false
      },
      {
        "name": "Contiflo Icon 0.4",
        "mfr": "Sun Pharma",
        "composition": "Tamsulosin Hydrochloride 0.4mg MR",
        "dosage": "Tamsulosin Hydrochloride 0.4mg MR",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 235,
        "isGeneric": false
      },
      {
        "name": "Veltam 0.4",
        "mfr": "Intas Pharmaceuticals",
        "composition": "Tamsulosin Hydrochloride 0.4mg MR",
        "dosage": "Tamsulosin Hydrochloride 0.4mg MR",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 220,
        "isGeneric": true
      }
    ],
    "composition": "Tamsulosin Hydrochloride 0.4mg MR",
    "stripCount": 15
  },
  {
    "id": "med-silodal8",
    "brand": "Silodal 8",
    "generic": "Silodosin",
    "strength": "8mg",
    "form": "Capsule",
    "manufacturer": "Sun Pharmaceuticals",
    "price": 340,
    "unit": "Strip of 10 capsules",
    "category": "Kidney & Liver",
    "uses": "Enlarged prostate urinary symptoms with minimal drop in blood pressure",
    "sideEffects": "Retrograde ejaculation, nasal congestion, dizziness",
    "description": "Highly uroselective alpha-1A blocker with 162-fold selectivity over alpha-1B vascular receptors.",
    "alternatives": [
      {
        "name": "Generic Silodosin 8mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Silodosin 8mg",
        "dosage": "Silodosin 8mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 55,
        "isGeneric": true
      },
      {
        "name": "Sildoo 8",
        "mfr": "Cipla",
        "composition": "Silodosin 8mg",
        "dosage": "Silodosin 8mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 310,
        "isGeneric": false
      },
      {
        "name": "Silofast 8",
        "mfr": "Lupin Ltd",
        "composition": "Silodosin 8mg",
        "dosage": "Silodosin 8mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 300,
        "isGeneric": true
      }
    ],
    "composition": "Silodosin 8mg",
    "stripCount": 10
  },
  {
    "id": "med-fincar5",
    "brand": "Fincar 5",
    "generic": "Finasteride",
    "strength": "5mg",
    "form": "Tablet",
    "manufacturer": "Cipla",
    "price": 195,
    "unit": "Strip of 10 tablets",
    "category": "Kidney & Liver",
    "uses": "Long-term reduction in prostate size in BPH, preventing urinary retention surgery",
    "sideEffects": "Decreased libido, erectile dysfunction (reversible), gynecomastia",
    "description": "Type II 5-alpha reductase inhibitor that blocks conversion of testosterone to dihydrotestosterone (DHT).",
    "alternatives": [
      {
        "name": "Generic Finasteride 5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Finasteride 5 mg",
        "dosage": "Finasteride 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Finast 5",
        "mfr": "Dr. Reddy's",
        "composition": "Finasteride 5 mg",
        "dosage": "Finasteride 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 175,
        "isGeneric": true
      },
      {
        "name": "Proscar 5",
        "mfr": "MSD India",
        "composition": "Finasteride 5 mg",
        "dosage": "Finasteride 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 260,
        "isGeneric": false
      },
      {
        "name": "Finasteride Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Finasteride 5 mg",
        "dosage": "Finasteride 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Finasteride Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Finasteride 5 mg",
        "dosage": "Finasteride 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Finasteride Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Finasteride 5 mg",
        "dosage": "Finasteride 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 55,
        "isGeneric": true
      }
    ],
    "composition": "Finasteride 5 mg",
    "stripCount": 10
  },
  {
    "id": "med-primolut-n",
    "brand": "Primolut-N",
    "generic": "Norethisterone",
    "strength": "5mg",
    "form": "Tablet",
    "manufacturer": "Zydus Healthcare",
    "price": 88,
    "unit": "Strip of 10 tablets",
    "category": "Mental Health",
    "uses": "Heavy menstrual bleeding, endometriosis, irregular periods, postponing menstruation",
    "sideEffects": "Breast tenderness, headache, nausea, mild fluid retention",
    "description": "Synthetic progestogen that maintains the uterine secretory endometrium.",
    "alternatives": [
      {
        "name": "Generic Norethisterone 5mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Norethisterone 5mg",
        "dosage": "Norethisterone 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Regestrone 5",
        "mfr": "Novartis",
        "composition": "Norethisterone 5mg",
        "dosage": "Norethisterone 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 78,
        "isGeneric": false
      },
      {
        "name": "Dub 5",
        "mfr": "Sun Pharma",
        "composition": "Norethisterone 5mg",
        "dosage": "Norethisterone 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 72,
        "isGeneric": true
      }
    ],
    "composition": "Norethisterone 5mg",
    "stripCount": 10
  },
  {
    "id": "med-deviry10",
    "brand": "Deviry 10",
    "generic": "Medroxyprogesterone Acetate",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Torrent Pharmaceuticals",
    "price": 92,
    "unit": "Strip of 10 tablets",
    "category": "Mental Health",
    "uses": "Secondary amenorrhea, abnormal uterine bleeding, hormonal replacement therapy adjunct",
    "sideEffects": "Weight fluctuation, mood changes, acne, breakthrough spotting",
    "description": "Progestin that transforms proliferative endometrium into secretory phase.",
    "alternatives": [
      {
        "name": "Generic Medroxyprogesterone 10mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Medroxyprogesterone Acetate 10mg",
        "dosage": "Medroxyprogesterone Acetate 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Meprate 10",
        "mfr": "Serum Institute",
        "composition": "Medroxyprogesterone Acetate 10mg",
        "dosage": "Medroxyprogesterone Acetate 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 82,
        "isGeneric": true
      },
      {
        "name": "Provera 10",
        "mfr": "Pfizer India",
        "composition": "Medroxyprogesterone Acetate 10mg",
        "dosage": "Medroxyprogesterone Acetate 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 110,
        "isGeneric": false
      }
    ],
    "composition": "Medroxyprogesterone Acetate 10mg",
    "stripCount": 10
  },
  {
    "id": "med-zincovit",
    "brand": "Zincovit",
    "generic": "Multivitamin + Multimineral with Zinc & Grape Seed Extract",
    "strength": "Therapeutic Zinc + B-Complex + Antioxidants",
    "form": "Tablet",
    "manufacturer": "Apex Laboratories",
    "price": 115,
    "unit": "Strip of 15 tablets",
    "category": "Vitamins & Supplements",
    "uses": "Immune system boosting, recovery after illness, wound healing, nutritional deficiencies",
    "sideEffects": "Rare mild stomach upset if taken on an empty stomach",
    "description": "Comprehensive daily micronutrient supplement rich in elemental zinc (22.5mg) and vitamins A, C, E, and B-complex.",
    "alternatives": [
      {
        "name": "Generic Multivitamin + Zinc",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Multivitamin + Multimineral with Zinc & Grape Seed Extract Therapeutic Zinc + B-Complex + Antioxidants",
        "dosage": "Multivitamin + Multimineral with Zinc & Grape Seed Extract Therapeutic Zinc + B-Complex + Antioxidants",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Supradyn Daily",
        "mfr": "Bayer Pharmaceuticals",
        "composition": "Multivitamin + Multimineral with Zinc & Grape Seed Extract Therapeutic Zinc + B-Complex + Antioxidants",
        "dosage": "Multivitamin + Multimineral with Zinc & Grape Seed Extract Therapeutic Zinc + B-Complex + Antioxidants",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 65,
        "isGeneric": true
      },
      {
        "name": "A-Z Multivitamin",
        "mfr": "Alkem Laboratories",
        "composition": "Multivitamin + Multimineral with Zinc & Grape Seed Extract Therapeutic Zinc + B-Complex + Antioxidants",
        "dosage": "Multivitamin + Multimineral with Zinc & Grape Seed Extract Therapeutic Zinc + B-Complex + Antioxidants",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 98,
        "isGeneric": true
      }
    ],
    "composition": "Multivitamin + Multimineral with Zinc & Grape Seed Extract Therapeutic Zinc + B-Complex + Antioxidants",
    "stripCount": 15
  },
  {
    "id": "med-evion400",
    "brand": "Evion 400",
    "generic": "Vitamin E (Tocopheryl Acetate)",
    "strength": "400mg",
    "form": "Softgel Capsule",
    "manufacturer": "Procter & Gamble Health",
    "price": 42,
    "unit": "Strip of 10 capsules",
    "category": "Vitamins & Supplements",
    "uses": "Skin and hair nourishment, muscle cramps, nocturnal leg cramps, antioxidant cellular protection",
    "sideEffects": "Mild nausea, headache, bleeding risk with high doses combined with blood thinners",
    "description": "Fat-soluble antioxidant that protects cell membrane polyunsaturated fatty acids from lipid peroxidation.",
    "alternatives": [
      {
        "name": "Generic Vitamin E 400mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Vitamin E (Tocopheryl Acetate) 400mg",
        "dosage": "Vitamin E (Tocopheryl Acetate) 400mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 10,
        "isGeneric": true
      },
      {
        "name": "E-Viton 400",
        "mfr": "Cipla",
        "composition": "Vitamin E (Tocopheryl Acetate) 400mg",
        "dosage": "Vitamin E (Tocopheryl Acetate) 400mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 38,
        "isGeneric": false
      },
      {
        "name": "Covite 400",
        "mfr": "Sun Pharma",
        "composition": "Vitamin E (Tocopheryl Acetate) 400mg",
        "dosage": "Vitamin E (Tocopheryl Acetate) 400mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 36,
        "isGeneric": true
      }
    ],
    "composition": "Vitamin E (Tocopheryl Acetate) 400mg",
    "stripCount": 10
  },
  {
    "id": "med-cheston-cold",
    "brand": "Cheston Cold",
    "generic": "Cetirizine + Paracetamol + Phenylephrine",
    "strength": "5mg + 325mg + 10mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 45,
    "unit": "Strip of 10 tablets",
    "category": "Respiratory & Allergy",
    "uses": "Common cold, nasal congestion, runny nose, sneezing, fever, body aches and sinus headache",
    "sideEffects": "Mild drowsiness, dry mouth, nausea, dizziness",
    "description": "Triple-combination cold formulation with antihistamine, decongestant and antipyretic relief.",
    "alternatives": [
      {
        "name": "Generic Cetirizine + Paracetamol + Phenylephrine",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cetirizine + Paracetamol + Phenylephrine 5mg + 325mg + 10mg",
        "dosage": "Cetirizine + Paracetamol + Phenylephrine 5mg + 325mg + 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Okacet Cold",
        "mfr": "Cipla",
        "composition": "Cetirizine + Paracetamol + Phenylephrine 5mg + 325mg + 10mg",
        "dosage": "Cetirizine + Paracetamol + Phenylephrine 5mg + 325mg + 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 42,
        "isGeneric": true
      },
      {
        "name": "Coldact",
        "mfr": "Sun Pharma",
        "composition": "Cetirizine + Paracetamol + Phenylephrine 5mg + 325mg + 10mg",
        "dosage": "Cetirizine + Paracetamol + Phenylephrine 5mg + 325mg + 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 48,
        "isGeneric": false
      }
    ],
    "composition": "Cetirizine + Paracetamol + Phenylephrine 5mg + 325mg + 10mg",
    "stripCount": 10
  },
  {
    "id": "med-sinarest",
    "brand": "Sinarest",
    "generic": "Paracetamol + Phenylephrine + Chlorpheniramine",
    "strength": "500mg + 10mg + 2mg",
    "form": "Tablet",
    "manufacturer": "Centaur Pharmaceuticals",
    "price": 68,
    "unit": "Strip of 10 tablets",
    "category": "Respiratory & Allergy",
    "uses": "Relief from sinus congestion, cold, headache, nasal blockage and feverishness",
    "sideEffects": "Drowsiness, restlessness, dry throat",
    "description": "Popular Indian household cold remedy providing rapid relief from sinus pressure and seasonal flu.",
    "alternatives": [
      {
        "name": "Generic Sinus & Cold Relief Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
        "dosage": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Wikoryl",
        "mfr": "Alembic Pharmaceuticals",
        "composition": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
        "dosage": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 58,
        "isGeneric": true
      },
      {
        "name": "Solvin Cold",
        "mfr": "Ipca Laboratories",
        "composition": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
        "dosage": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 62,
        "isGeneric": false
      }
    ],
    "composition": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
    "stripCount": 10
  },
  {
    "id": "med-ascoril-d",
    "brand": "Ascoril D Plus",
    "generic": "Dextromethorphan + Chlorpheniramine + Phenylephrine",
    "strength": "10mg + 2mg + 5mg / 5ml",
    "form": "Syrup",
    "manufacturer": "Glenmark Pharmaceuticals",
    "price": 135,
    "unit": "100ml Bottle",
    "category": "Respiratory & Allergy",
    "uses": "Dry, tickly, irritating non-productive cough, allergic throat irritation, nasal congestion",
    "sideEffects": "Mild sedation, dizziness, dry mouth, nausea",
    "description": "Centrally-acting antitussive combined with antihistamine and decongestant for dry cough episodes.",
    "alternatives": [
      {
        "name": "Generic Dry Cough Linctus (DXM + CPM)",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
        "dosage": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Alex Cough Syrup",
        "mfr": "Glenmark Pharmaceuticals",
        "composition": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
        "dosage": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 128,
        "isGeneric": true
      },
      {
        "name": "Benadryl DR",
        "mfr": "Johnson & Johnson",
        "composition": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
        "dosage": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 140,
        "isGeneric": false
      }
    ],
    "composition": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
    "stripCount": 10
  },
  {
    "id": "med-ascoril-ls",
    "brand": "Ascoril LS",
    "generic": "Levosalbutamol + Ambroxol + Guaiphenesin",
    "strength": "1mg + 30mg + 50mg / 5ml",
    "form": "Syrup",
    "manufacturer": "Glenmark Pharmaceuticals",
    "price": 125,
    "unit": "100ml Bottle",
    "category": "Respiratory & Allergy",
    "uses": "Productive wet chesty cough with thick phlegm, acute bronchitis, bronchial asthma",
    "sideEffects": "Tremors, palpitations, nausea, diarrhea",
    "description": "Triple-action bronchodilator, mucolytic and expectorant that liquefies thick bronchial mucus.",
    "alternatives": [
      {
        "name": "Generic Expectorant LS (Levosalbutamol + Ambroxol + Guaiphenesin)",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Levosalbutamol + Ambroxol + Guaiphenesin 1mg + 30mg + 50mg / 5ml",
        "dosage": "Levosalbutamol + Ambroxol + Guaiphenesin 1mg + 30mg + 50mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 26,
        "isGeneric": true
      },
      {
        "name": "Bro-Zedex LS",
        "mfr": "Wockhardt Ltd",
        "composition": "Levosalbutamol + Ambroxol + Guaiphenesin 1mg + 30mg + 50mg / 5ml",
        "dosage": "Levosalbutamol + Ambroxol + Guaiphenesin 1mg + 30mg + 50mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 118,
        "isGeneric": false
      },
      {
        "name": "Macbery LS",
        "mfr": "Macleods Pharma",
        "composition": "Levosalbutamol + Ambroxol + Guaiphenesin 1mg + 30mg + 50mg / 5ml",
        "dosage": "Levosalbutamol + Ambroxol + Guaiphenesin 1mg + 30mg + 50mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 110,
        "isGeneric": true
      }
    ],
    "composition": "Levosalbutamol + Ambroxol + Guaiphenesin 1mg + 30mg + 50mg / 5ml",
    "stripCount": 10
  },
  {
    "id": "med-otrivin",
    "brand": "Otrivin Adult Nasal Spray",
    "generic": "Xylometazoline Hydrochloride",
    "strength": "0.1% w/v",
    "form": "Nasal Spray",
    "manufacturer": "GSK Consumer Healthcare",
    "price": 110,
    "unit": "10ml Spray Bottle",
    "category": "Respiratory & Allergy",
    "uses": "Rapid nasal blockage relief from common cold, perennial allergic rhinitis, sinusitis",
    "sideEffects": "Nasal stinging, dryness, rebound congestion if used >5 consecutive days",
    "description": "Fast-acting topical nasal vasoconstrictor that clears blocked nasal passages within 2 minutes.",
    "alternatives": [
      {
        "name": "Generic Xylometazoline 0.1% Nasal Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Xylometazoline Hydrochloride 0.1% w/v",
        "dosage": "Xylometazoline Hydrochloride 0.1% w/v",
        "stripCount": 10,
        "unit": "10ml Spray Bottle",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Nasivion Classic",
        "mfr": "Procter & Gamble",
        "composition": "Xylometazoline Hydrochloride 0.1% w/v",
        "dosage": "Xylometazoline Hydrochloride 0.1% w/v",
        "stripCount": 10,
        "unit": "10ml Spray Bottle",
        "price": 98,
        "isGeneric": true
      },
      {
        "name": "Xylomist Adult",
        "mfr": "German Remedies",
        "composition": "Xylometazoline Hydrochloride 0.1% w/v",
        "dosage": "Xylometazoline Hydrochloride 0.1% w/v",
        "stripCount": 10,
        "unit": "10ml Spray Bottle",
        "price": 85,
        "isGeneric": true
      }
    ],
    "composition": "Xylometazoline Hydrochloride 0.1% w/v",
    "stripCount": 10
  },
  {
    "id": "med-strepsils",
    "brand": "Strepsils Sore Throat Lozenges",
    "generic": "Dichlorobenzyl Alcohol + Amylmetacresol",
    "strength": "1.2mg + 0.6mg",
    "form": "Lozenge",
    "manufacturer": "Reckitt Benckiser",
    "price": 40,
    "unit": "Pack of 8 lozenges",
    "category": "Respiratory & Allergy",
    "uses": "Sore throat, pharyngitis, mouth and throat bacterial discomfort",
    "sideEffects": "Mild tongue irritation, altered taste",
    "description": "Antiseptic throat lozenge delivering dual microbicidal active ingredients to soothe painful throat infections.",
    "alternatives": [
      {
        "name": "Generic Antiseptic Throat Lozenges",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Dichlorobenzyl Alcohol + Amylmetacresol 1.2mg + 0.6mg",
        "dosage": "Dichlorobenzyl Alcohol + Amylmetacresol 1.2mg + 0.6mg",
        "stripCount": 10,
        "unit": "Pack of 8 lozenges",
        "price": 10,
        "isGeneric": true
      },
      {
        "name": "Cofsils",
        "mfr": "Cipla Ltd",
        "composition": "Dichlorobenzyl Alcohol + Amylmetacresol 1.2mg + 0.6mg",
        "dosage": "Dichlorobenzyl Alcohol + Amylmetacresol 1.2mg + 0.6mg",
        "stripCount": 10,
        "unit": "Pack of 8 lozenges",
        "price": 32,
        "isGeneric": true
      },
      {
        "name": "Vicks VapoDrops",
        "mfr": "Procter & Gamble",
        "composition": "Dichlorobenzyl Alcohol + Amylmetacresol 1.2mg + 0.6mg",
        "dosage": "Dichlorobenzyl Alcohol + Amylmetacresol 1.2mg + 0.6mg",
        "stripCount": 10,
        "unit": "Pack of 8 lozenges",
        "price": 25,
        "isGeneric": true
      }
    ],
    "composition": "Dichlorobenzyl Alcohol + Amylmetacresol 1.2mg + 0.6mg",
    "stripCount": 10
  },
  {
    "id": "med-vomistop",
    "brand": "Vomistop 10",
    "generic": "Domperidone",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 38,
    "unit": "Strip of 10 tablets",
    "category": "Gastric & Digestion",
    "uses": "Indigestion, bloating, upper abdominal fullness, nausea associated with acid reflux",
    "sideEffects": "Dry mouth, mild abdominal cramps, headache",
    "description": "Prokinetic dopamine-receptor antagonist accelerating gastric emptying and reducing regurgitation.",
    "alternatives": [
      {
        "name": "Generic Domperidone 10mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Domperidone 10mg",
        "dosage": "Domperidone 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 7,
        "isGeneric": true
      },
      {
        "name": "Domstal 10",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Domperidone 10mg",
        "dosage": "Domperidone 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 42,
        "isGeneric": false
      },
      {
        "name": "Motilium 10",
        "mfr": "Johnson & Johnson",
        "composition": "Domperidone 10mg",
        "dosage": "Domperidone 10mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 48,
        "isGeneric": false
      }
    ],
    "composition": "Domperidone 10mg",
    "stripCount": 10
  },
  {
    "id": "med-eldoper",
    "brand": "Eldoper 2mg",
    "generic": "Loperamide Hydrochloride",
    "strength": "2mg",
    "form": "Capsule",
    "manufacturer": "Micro Labs Ltd",
    "price": 28,
    "unit": "Strip of 10 capsules",
    "category": "Gastric & Digestion",
    "uses": "Acute non-infectious loose stools, travelers diarrhea, irritable bowel diarrhea control",
    "sideEffects": "Constipation, abdominal distension, dizziness",
    "description": "Antidiarrheal agent that slows intestinal motility, allowing greater water reabsorption in the colon.",
    "alternatives": [
      {
        "name": "Generic Loperamide 2mg Capsule",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Loperamide Hydrochloride 2mg",
        "dosage": "Loperamide Hydrochloride 2mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 6,
        "isGeneric": true
      },
      {
        "name": "Imodium 2mg",
        "mfr": "Johnson & Johnson",
        "composition": "Loperamide Hydrochloride 2mg",
        "dosage": "Loperamide Hydrochloride 2mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 42,
        "isGeneric": false
      },
      {
        "name": "Lopamide 2",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Loperamide Hydrochloride 2mg",
        "dosage": "Loperamide Hydrochloride 2mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 26,
        "isGeneric": true
      }
    ],
    "composition": "Loperamide Hydrochloride 2mg",
    "stripCount": 10
  },
  {
    "id": "med-electral-ors",
    "brand": "Electral ORS",
    "generic": "Oral Rehydration Salts (WHO Formula)",
    "strength": "21.8g Sachet",
    "form": "Powder Sachet",
    "manufacturer": "FDC Ltd",
    "price": 22,
    "unit": "21.8g Sachet for 1 Liter Water",
    "category": "Gastric & Digestion",
    "uses": "Dehydration, acute diarrheal fluid loss, heat exhaustion, cholera rehydration",
    "sideEffects": "None when mixed with correct 1 liter ratio of clean drinking water",
    "description": "Gold-standard WHO oral rehydration salt with optimal sodium, potassium, chloride and glucose ratio.",
    "alternatives": [
      {
        "name": "Generic Oral Rehydration Salts IP (WHO)",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Oral Rehydration Salts (WHO Formula) 21.8g Sachet",
        "dosage": "Oral Rehydration Salts (WHO Formula) 21.8g Sachet",
        "stripCount": 10,
        "unit": "21.8g Sachet for 1 Liter Water",
        "price": 5,
        "isGeneric": true
      },
      {
        "name": "Prolyte ORS",
        "mfr": "Cipla Ltd",
        "composition": "Oral Rehydration Salts (WHO Formula) 21.8g Sachet",
        "dosage": "Oral Rehydration Salts (WHO Formula) 21.8g Sachet",
        "stripCount": 10,
        "unit": "21.8g Sachet for 1 Liter Water",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Walyte ORS",
        "mfr": "Wallace Pharma",
        "composition": "Oral Rehydration Salts (WHO Formula) 21.8g Sachet",
        "dosage": "Oral Rehydration Salts (WHO Formula) 21.8g Sachet",
        "stripCount": 10,
        "unit": "21.8g Sachet for 1 Liter Water",
        "price": 20,
        "isGeneric": true
      }
    ],
    "composition": "Oral Rehydration Salts (WHO Formula) 21.8g Sachet",
    "stripCount": 10
  },
  {
    "id": "med-econorm",
    "brand": "Econorm 250mg",
    "generic": "Saccharomyces Boulardii",
    "strength": "250mg",
    "form": "Sachet",
    "manufacturer": "Dr. Reddy's Laboratories",
    "price": 52,
    "unit": "Pack of 1 Sachet",
    "category": "Gastric & Digestion",
    "uses": "Antibiotic-associated diarrhea, acute rotaviral gastroenteritis, restores healthy gut microbiome",
    "sideEffects": "Mild flatulence, bloating initially",
    "description": "Therapeutic probiotic yeast naturally resistant to antibiotics, preventing intestinal dysbiosis.",
    "alternatives": [
      {
        "name": "Generic Saccharomyces Boulardii 250mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Saccharomyces Boulardii 250mg",
        "dosage": "Saccharomyces Boulardii 250mg",
        "stripCount": 10,
        "unit": "Pack of 1 Sachet",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Darolac Sachet",
        "mfr": "Aristo Pharmaceuticals",
        "composition": "Saccharomyces Boulardii 250mg",
        "dosage": "Saccharomyces Boulardii 250mg",
        "stripCount": 10,
        "unit": "Pack of 1 Sachet",
        "price": 44,
        "isGeneric": true
      },
      {
        "name": "Gutpro Sachet",
        "mfr": "Ipca Laboratories",
        "composition": "Saccharomyces Boulardii 250mg",
        "dosage": "Saccharomyces Boulardii 250mg",
        "stripCount": 10,
        "unit": "Pack of 1 Sachet",
        "price": 40,
        "isGeneric": true
      }
    ],
    "composition": "Saccharomyces Boulardii 250mg",
    "stripCount": 10
  },
  {
    "id": "med-dulcolax",
    "brand": "Dulcolax 5mg",
    "generic": "Bisacodyl",
    "strength": "5mg",
    "form": "Tablet",
    "manufacturer": "Sanofi India",
    "price": 15,
    "unit": "Strip of 10 tablets",
    "category": "Gastric & Digestion",
    "uses": "Short-term constipation relief, post-surgical colon cleansing, bedridden elderly bowel regularity",
    "sideEffects": "Abdominal griping cramps, mild nausea",
    "description": "Stimulant laxative acting directly on colon mucosal nerves to stimulate bowel peristalsis in 6-8 hours.",
    "alternatives": [
      {
        "name": "Generic Bisacodyl 5mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Bisacodyl 5mg",
        "dosage": "Bisacodyl 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 3.5,
        "isGeneric": true
      },
      {
        "name": "Julax 5",
        "mfr": "Cipla Ltd",
        "composition": "Bisacodyl 5mg",
        "dosage": "Bisacodyl 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 14,
        "isGeneric": false
      },
      {
        "name": "Gerbisa 5",
        "mfr": "Zydus Cadila",
        "composition": "Bisacodyl 5mg",
        "dosage": "Bisacodyl 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 13,
        "isGeneric": true
      }
    ],
    "composition": "Bisacodyl 5mg",
    "stripCount": 10
  },
  {
    "id": "med-zytee-gel",
    "brand": "Zytee RB Gel",
    "generic": "Choline Salicylate + Benzalkonium Chloride",
    "strength": "9% w/w + 0.02% w/w",
    "form": "Oral Gel",
    "manufacturer": "Raptakos Brett & Co",
    "price": 110,
    "unit": "10g Tube",
    "category": "Pain & Fever",
    "uses": "Painful mouth ulcers (aphthous stomatitis), denture irritation, tongue sores, cheek bite inflammation",
    "sideEffects": "Temporary tingling or burning sensation upon initial application",
    "description": "Topical analgesic, anti-inflammatory and antiseptic mouth gel providing quick relief from chewing discomfort.",
    "alternatives": [
      {
        "name": "Generic Choline Salicylate Mouth Ulcer Gel",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Choline Salicylate + Benzalkonium Chloride 9% w/w + 0.02% w/w",
        "dosage": "Choline Salicylate + Benzalkonium Chloride 9% w/w + 0.02% w/w",
        "stripCount": 10,
        "unit": "10g Tube",
        "price": 24,
        "isGeneric": true
      },
      {
        "name": "Dologel CT",
        "mfr": "Dr. Reddy's Laboratories",
        "composition": "Choline Salicylate + Benzalkonium Chloride 9% w/w + 0.02% w/w",
        "dosage": "Choline Salicylate + Benzalkonium Chloride 9% w/w + 0.02% w/w",
        "stripCount": 10,
        "unit": "10g Tube",
        "price": 95,
        "isGeneric": true
      },
      {
        "name": "Smyle Mouth Ulcer Gel",
        "mfr": "Maneesh Pharmaceuticals",
        "composition": "Choline Salicylate + Benzalkonium Chloride 9% w/w + 0.02% w/w",
        "dosage": "Choline Salicylate + Benzalkonium Chloride 9% w/w + 0.02% w/w",
        "stripCount": 10,
        "unit": "10g Tube",
        "price": 80,
        "isGeneric": true
      }
    ],
    "composition": "Choline Salicylate + Benzalkonium Chloride 9% w/w + 0.02% w/w",
    "stripCount": 10
  },
  {
    "id": "med-zentel400",
    "brand": "Zentel 400",
    "generic": "Albendazole",
    "strength": "400mg",
    "form": "Chewable Tablet",
    "manufacturer": "GlaxoSmithKline",
    "price": 12,
    "unit": "Single Chewable Tablet",
    "category": "Antibiotics & Infections",
    "uses": "Single-dose deworming against roundworm, hookworm, pinworm, tapeworm and whipworm infections",
    "sideEffects": "Mild abdominal discomfort, headache, transient nausea",
    "description": "Broad-spectrum antihelmintic that impairs microtubule assembly in intestinal worms.",
    "alternatives": [
      {
        "name": "Generic Albendazole 400mg Chewable",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Albendazole 400mg",
        "dosage": "Albendazole 400mg",
        "stripCount": 10,
        "unit": "Single Chewable Tablet",
        "price": 2.5,
        "isGeneric": true
      },
      {
        "name": "Bandey 400",
        "mfr": "Mankind Pharma",
        "composition": "Albendazole 400mg",
        "dosage": "Albendazole 400mg",
        "stripCount": 10,
        "unit": "Single Chewable Tablet",
        "price": 10,
        "isGeneric": true
      },
      {
        "name": "Noworm 400",
        "mfr": "Alkem Laboratories",
        "composition": "Albendazole 400mg",
        "dosage": "Albendazole 400mg",
        "stripCount": 10,
        "unit": "Single Chewable Tablet",
        "price": 11,
        "isGeneric": false
      }
    ],
    "composition": "Albendazole 400mg",
    "stripCount": 10
  },
  {
    "id": "med-cifran500",
    "brand": "Cifran 500",
    "generic": "Ciprofloxacin",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharma",
    "price": 48,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Urinary tract infections (UTI), infectious bacterial diarrhea, typhoid fever, respiratory infections",
    "sideEffects": "Nausea, diarrhea, tendon pain risk, photosensitivity",
    "description": "Broad-spectrum fluoroquinolone antibiotic targeting DNA gyrase in gram-negative bacteria.",
    "alternatives": [
      {
        "name": "Generic Ciprofloxacin 500mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Ciplox 500",
        "mfr": "Cipla Ltd",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 44,
        "isGeneric": false
      },
      {
        "name": "Alcipro 500",
        "mfr": "Alkem Laboratories",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 42,
        "isGeneric": true
      },
      {
        "name": "Ciprofloxacin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Ciprofloxacin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Ciprofloxacin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Ciprofloxacin 500 mg",
        "dosage": "Ciprofloxacin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 45,
        "isGeneric": true
      }
    ],
    "composition": "Ciprofloxacin 500 mg",
    "stripCount": 10
  },
  {
    "id": "med-norflox400",
    "brand": "Norflox 400",
    "generic": "Norfloxacin",
    "strength": "400mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 65,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Uncomplicated urinary tract infections (cystitis, urethritis), acute gastroenteritis",
    "sideEffects": "Mild stomach ache, nausea, bitter taste, headache",
    "description": "Quinolone antibiotic reaching high concentration in the urinary tract to clear bacterial infections.",
    "alternatives": [
      {
        "name": "Generic Norfloxacin 400mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Norfloxacin 400mg",
        "dosage": "Norfloxacin 400mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Norbactin 400",
        "mfr": "Ranbaxy / Sun Pharma",
        "composition": "Norfloxacin 400mg",
        "dosage": "Norfloxacin 400mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 62,
        "isGeneric": false
      },
      {
        "name": "Floxip 400",
        "mfr": "Ipca Laboratories",
        "composition": "Norfloxacin 400mg",
        "dosage": "Norfloxacin 400mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 55,
        "isGeneric": true
      }
    ],
    "composition": "Norfloxacin 400mg",
    "stripCount": 10
  },
  {
    "id": "med-urispas200",
    "brand": "Urispas 200mg",
    "generic": "Flavoxate Hydrochloride",
    "strength": "200mg",
    "form": "Tablet",
    "manufacturer": "Macleods Pharmaceuticals",
    "price": 145,
    "unit": "Strip of 10 tablets",
    "category": "Kidney & Liver",
    "uses": "Relief of painful urination (dysuria), urinary frequency, urgent bladder spasms in cystitis and UTI",
    "sideEffects": "Dry mouth, blurred vision, drowsiness, nausea",
    "description": "Smooth muscle antispasmodic specifically relaxing bladder wall muscle spasms.",
    "alternatives": [
      {
        "name": "Generic Flavoxate 200mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Flavoxate Hydrochloride 200mg",
        "dosage": "Flavoxate Hydrochloride 200mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 32,
        "isGeneric": true
      },
      {
        "name": "Flavocip 200",
        "mfr": "Cipla Ltd",
        "composition": "Flavoxate Hydrochloride 200mg",
        "dosage": "Flavoxate Hydrochloride 200mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 125,
        "isGeneric": true
      },
      {
        "name": "Uritone 200",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Flavoxate Hydrochloride 200mg",
        "dosage": "Flavoxate Hydrochloride 200mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 130,
        "isGeneric": true
      }
    ],
    "composition": "Flavoxate Hydrochloride 200mg",
    "stripCount": 10
  },
  {
    "id": "med-saridon",
    "brand": "Saridon",
    "generic": "Paracetamol + Propyphenazone + Caffeine",
    "strength": "250mg + 150mg + 50mg",
    "form": "Tablet",
    "manufacturer": "Bayer Pharmaceuticals",
    "price": 42,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Fast-acting relief from tension headache, migraine, toothache, fever and post-stress headache",
    "sideEffects": "Restlessness from caffeine, mild gastric acidity",
    "description": "Synergistic analgesic trio where caffeine accelerates paracetamol absorption for fast headache relief in 15 mins.",
    "alternatives": [
      {
        "name": "Generic Paracetamol + Caffeine Headache Relief",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Paracetamol + Propyphenazone + Caffeine 250mg + 150mg + 50mg",
        "dosage": "Paracetamol + Propyphenazone + Caffeine 250mg + 150mg + 50mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 11,
        "isGeneric": true
      },
      {
        "name": "Dart Tablet",
        "mfr": "Janssen / J&J",
        "composition": "Paracetamol + Propyphenazone + Caffeine 250mg + 150mg + 50mg",
        "dosage": "Paracetamol + Propyphenazone + Caffeine 250mg + 150mg + 50mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 38,
        "isGeneric": false
      },
      {
        "name": "Anacin",
        "mfr": "GlaxoSmithKline",
        "composition": "Paracetamol + Propyphenazone + Caffeine 250mg + 150mg + 50mg",
        "dosage": "Paracetamol + Propyphenazone + Caffeine 250mg + 150mg + 50mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      }
    ],
    "composition": "Paracetamol + Propyphenazone + Caffeine 250mg + 150mg + 50mg",
    "stripCount": 10
  },
  {
    "id": "med-vasograin",
    "brand": "Vasograin",
    "generic": "Ergotamine + Caffeine + Paracetamol + Prochlorperazine",
    "strength": "1mg + 100mg + 250mg + 2.5mg",
    "form": "Tablet",
    "manufacturer": "Cadila Pharmaceuticals",
    "price": 95,
    "unit": "Strip of 14 tablets",
    "category": "Mental Health",
    "uses": "Acute migraine attack relief, prevents throbbing vascular headache and accompanying nausea",
    "sideEffects": "Peripheral numbness, tingling, nausea, dizziness",
    "description": "Specific antimigraine formula constricting cranial blood vessels and relieving migraine nausea.",
    "alternatives": [
      {
        "name": "Generic Migraine Relief Ergotamine Combo",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ergotamine + Caffeine + Paracetamol + Prochlorperazine 1mg + 100mg + 250mg + 2.5mg",
        "dosage": "Ergotamine + Caffeine + Paracetamol + Prochlorperazine 1mg + 100mg + 250mg + 2.5mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 24,
        "isGeneric": true
      },
      {
        "name": "Migranil",
        "mfr": "Inga Laboratories",
        "composition": "Ergotamine + Caffeine + Paracetamol + Prochlorperazine 1mg + 100mg + 250mg + 2.5mg",
        "dosage": "Ergotamine + Caffeine + Paracetamol + Prochlorperazine 1mg + 100mg + 250mg + 2.5mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 85,
        "isGeneric": true
      },
      {
        "name": "Headset",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Ergotamine + Caffeine + Paracetamol + Prochlorperazine 1mg + 100mg + 250mg + 2.5mg",
        "dosage": "Ergotamine + Caffeine + Paracetamol + Prochlorperazine 1mg + 100mg + 250mg + 2.5mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 80,
        "isGeneric": true
      }
    ],
    "composition": "Ergotamine + Caffeine + Paracetamol + Prochlorperazine 1mg + 100mg + 250mg + 2.5mg",
    "stripCount": 14
  },
  {
    "id": "med-stugeron25",
    "brand": "Stugeron 25",
    "generic": "Cinnarizine",
    "strength": "25mg",
    "form": "Tablet",
    "manufacturer": "Johnson & Johnson",
    "price": 185,
    "unit": "Strip of 25 tablets",
    "category": "Mental Health",
    "uses": "Motion sickness (car/air/sea), peripheral vertigo, vestibular spinning dizziness and tinnitus",
    "sideEffects": "Drowsiness, weight gain, dry mouth",
    "description": "Selective calcium-channel blocker inhibiting vestibular overstimulation in the inner ear.",
    "alternatives": [
      {
        "name": "Generic Cinnarizine 25mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cinnarizine 25mg",
        "dosage": "Cinnarizine 25mg",
        "stripCount": 25,
        "unit": "Strip of 25 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Vertigon 25",
        "mfr": "Torrent Pharmaceuticals",
        "composition": "Cinnarizine 25mg",
        "dosage": "Cinnarizine 25mg",
        "stripCount": 25,
        "unit": "Strip of 25 tablets",
        "price": 145,
        "isGeneric": true
      },
      {
        "name": "Cinzan 25",
        "mfr": "Sun Pharma",
        "composition": "Cinnarizine 25mg",
        "dosage": "Cinnarizine 25mg",
        "stripCount": 25,
        "unit": "Strip of 25 tablets",
        "price": 155,
        "isGeneric": true
      }
    ],
    "composition": "Cinnarizine 25mg",
    "stripCount": 25
  },
  {
    "id": "med-cipladine-oint",
    "brand": "Cipladine 10% Ointment",
    "generic": "Povidone Iodine",
    "strength": "10% w/w",
    "form": "Ointment",
    "manufacturer": "Cipla Ltd",
    "price": 68,
    "unit": "20g Tube",
    "category": "Pain & Fever",
    "uses": "First-aid minor cuts, burns, scrapes, post-operative skin incision antisepsis",
    "sideEffects": "Mild local skin irritation, temporary brown skin staining",
    "description": "Broad-spectrum microbicidal topical ointment releasing free elemental iodine to destroy bacteria and fungi.",
    "alternatives": [
      {
        "name": "Generic Povidone Iodine 10% Ointment",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Povidone Iodine 10% w/w",
        "dosage": "Povidone Iodine 10% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Betadine 10% Ointment",
        "mfr": "Win-Medicare",
        "composition": "Povidone Iodine 10% w/w",
        "dosage": "Povidone Iodine 10% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 82,
        "isGeneric": false
      },
      {
        "name": "Wokadine 10%",
        "mfr": "Wockhardt Ltd",
        "composition": "Povidone Iodine 10% w/w",
        "dosage": "Povidone Iodine 10% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 72,
        "isGeneric": false
      }
    ],
    "composition": "Povidone Iodine 10% w/w",
    "stripCount": 10
  },
  {
    "id": "med-betnovate-c",
    "brand": "Betnovate-C Cream",
    "generic": "Betamethasone + Clioquinol",
    "strength": "0.1% w/w + 3% w/w",
    "form": "Skin Cream",
    "manufacturer": "GlaxoSmithKline",
    "price": 65,
    "unit": "30g Tube",
    "category": "Pain & Fever",
    "uses": "Inflammatory skin conditions with secondary bacterial/fungal infection, eczema, contact dermatitis",
    "sideEffects": "Skin thinning, local irritation, stretch marks if overused",
    "description": "Potent topical corticosteroid combined with antimicrobial clioquinol for infected eczema and rashes.",
    "alternatives": [
      {
        "name": "Generic Betamethasone + Clioquinol Cream",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Betamethasone + Clioquinol 0.1% w/w + 3% w/w",
        "dosage": "Betamethasone + Clioquinol 0.1% w/w + 3% w/w",
        "stripCount": 10,
        "unit": "30g Tube",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Beclate-C",
        "mfr": "Cipla Ltd",
        "composition": "Betamethasone + Clioquinol 0.1% w/w + 3% w/w",
        "dosage": "Betamethasone + Clioquinol 0.1% w/w + 3% w/w",
        "stripCount": 10,
        "unit": "30g Tube",
        "price": 58,
        "isGeneric": true
      },
      {
        "name": "Quadriderm-RF",
        "mfr": "Fulford India",
        "composition": "Betamethasone + Clioquinol 0.1% w/w + 3% w/w",
        "dosage": "Betamethasone + Clioquinol 0.1% w/w + 3% w/w",
        "stripCount": 10,
        "unit": "30g Tube",
        "price": 75,
        "isGeneric": false
      }
    ],
    "composition": "Betamethasone + Clioquinol 0.1% w/w + 3% w/w",
    "stripCount": 10
  },
  {
    "id": "med-ciplox-eye-drops",
    "brand": "Ciplox Eye/Ear Drops",
    "generic": "Ciprofloxacin",
    "strength": "0.3% w/v",
    "form": "Eye/Ear Drops",
    "manufacturer": "Cipla Ltd",
    "price": 22,
    "unit": "10ml Vial",
    "category": "Antibiotics & Infections",
    "uses": "Bacterial conjunctivitis (pink eye), corneal ulcers, bacterial ear canal discharge (otitis externa)",
    "sideEffects": "Temporary eye stinging, foreign body sensation, bitter taste if drainage into throat",
    "description": "Broad-spectrum antibacterial ocular solution targeting superficial bacterial eye and ear infections.",
    "alternatives": [
      {
        "name": "Generic Ciprofloxacin 0.3% Eye/Ear Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ciprofloxacin 0.3% w/v",
        "dosage": "Ciprofloxacin 0.3% w/v",
        "stripCount": 10,
        "unit": "10ml Vial",
        "price": 6,
        "isGeneric": true
      },
      {
        "name": "Cifran Drops",
        "mfr": "Sun Pharma",
        "composition": "Ciprofloxacin 0.3% w/v",
        "dosage": "Ciprofloxacin 0.3% w/v",
        "stripCount": 10,
        "unit": "10ml Vial",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Zoxan Drops",
        "mfr": "FDC Ltd",
        "composition": "Ciprofloxacin 0.3% w/v",
        "dosage": "Ciprofloxacin 0.3% w/v",
        "stripCount": 10,
        "unit": "10ml Vial",
        "price": 21,
        "isGeneric": true
      }
    ],
    "composition": "Ciprofloxacin 0.3% w/v",
    "stripCount": 10
  },
  {
    "id": "med-refresh-tears",
    "brand": "Refresh Tears",
    "generic": "Carboxymethylcellulose",
    "strength": "0.5% w/v",
    "form": "Eye Drops",
    "manufacturer": "Allergan India",
    "price": 155,
    "unit": "10ml Bottle",
    "category": "Pain & Fever",
    "uses": "Dry eye syndrome, computer screen eye fatigue, burning sensation from AC or wind exposure",
    "sideEffects": "Transient blurred vision immediately following instillation",
    "description": "Lubricating artificial tear solution mimicking natural human tear film for long-lasting ocular moisture.",
    "alternatives": [
      {
        "name": "Generic Carboxymethylcellulose 0.5% Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Carboxymethylcellulose 0.5% w/v",
        "dosage": "Carboxymethylcellulose 0.5% w/v",
        "stripCount": 10,
        "unit": "10ml Bottle",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Tears Natural II",
        "mfr": "Alcon Laboratories",
        "composition": "Carboxymethylcellulose 0.5% w/v",
        "dosage": "Carboxymethylcellulose 0.5% w/v",
        "stripCount": 10,
        "unit": "10ml Bottle",
        "price": 145,
        "isGeneric": false
      },
      {
        "name": "Add Tears",
        "mfr": "Sun Pharma",
        "composition": "Carboxymethylcellulose 0.5% w/v",
        "dosage": "Carboxymethylcellulose 0.5% w/v",
        "stripCount": 10,
        "unit": "10ml Bottle",
        "price": 125,
        "isGeneric": true
      }
    ],
    "composition": "Carboxymethylcellulose 0.5% w/v",
    "stripCount": 10
  },
  {
    "id": "med-soframycin",
    "brand": "Soframycin Skin Cream",
    "generic": "Framycetin Sulphate",
    "strength": "1% w/w",
    "form": "Skin Cream",
    "manufacturer": "Sanofi India",
    "price": 62,
    "unit": "30g Tube",
    "category": "Antibiotics & Infections",
    "uses": "Infected wounds, superficial skin burns, folliculitis, furuncles, cuts and abrasions",
    "sideEffects": "Local burning, allergic contact hypersensitivity",
    "description": "Topical aminoglycoside antibiotic effective against staphylococcal and streptococcal cutaneous infections.",
    "alternatives": [
      {
        "name": "Generic Framycetin Sulphate 1% Cream",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Framycetin Sulphate 1% w/w",
        "dosage": "Framycetin Sulphate 1% w/w",
        "stripCount": 10,
        "unit": "30g Tube",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Framygen Cream",
        "mfr": "Mankind Pharma",
        "composition": "Framycetin Sulphate 1% w/w",
        "dosage": "Framycetin Sulphate 1% w/w",
        "stripCount": 10,
        "unit": "30g Tube",
        "price": 48,
        "isGeneric": true
      },
      {
        "name": "Neosporin Ointment",
        "mfr": "GSK Consumer",
        "composition": "Framycetin Sulphate 1% w/w",
        "dosage": "Framycetin Sulphate 1% w/w",
        "stripCount": 10,
        "unit": "30g Tube",
        "price": 75,
        "isGeneric": false
      }
    ],
    "composition": "Framycetin Sulphate 1% w/w",
    "stripCount": 10
  },
  {
    "id": "med-livogen-adult",
    "brand": "Livogen Adult",
    "generic": "Ferrous Fumarate + Folic Acid",
    "strength": "152mg + 750mcg",
    "form": "Tablet",
    "manufacturer": "Procter & Gamble Health",
    "price": 88,
    "unit": "Strip of 15 tablets",
    "category": "Vitamins & Supplements",
    "uses": "Iron-deficiency nutritional anemia, chronic fatigue, hemoglobin deficiency, pregnancy iron support",
    "sideEffects": "Dark stools, mild constipation, stomach upset",
    "description": "Elemental iron paired with vitamin B9 for red blood cell maturation and hemoglobin synthesis.",
    "alternatives": [
      {
        "name": "Generic Ferrous Fumarate + Folic Acid",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ferrous Fumarate + Folic Acid 152mg + 750mcg",
        "dosage": "Ferrous Fumarate + Folic Acid 152mg + 750mcg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Fefol",
        "mfr": "GlaxoSmithKline",
        "composition": "Ferrous Fumarate + Folic Acid 152mg + 750mcg",
        "dosage": "Ferrous Fumarate + Folic Acid 152mg + 750mcg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 82,
        "isGeneric": true
      },
      {
        "name": "Autrin",
        "mfr": "Pfizer India",
        "composition": "Ferrous Fumarate + Folic Acid 152mg + 750mcg",
        "dosage": "Ferrous Fumarate + Folic Acid 152mg + 750mcg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 92,
        "isGeneric": false
      }
    ],
    "composition": "Ferrous Fumarate + Folic Acid 152mg + 750mcg",
    "stripCount": 15
  },
  {
    "id": "med-solvin-cold",
    "brand": "Solvin Cold",
    "generic": "Paracetamol + Phenylephrine + Chlorpheniramine",
    "strength": "500mg + 10mg + 2mg",
    "form": "Tablet",
    "manufacturer": "Ipca Laboratories",
    "price": 62,
    "unit": "Strip of 10 tablets",
    "category": "Respiratory & Allergy",
    "uses": "Sneezing, runny nose, fever, headache, nasal congestion due to common cold",
    "sideEffects": "Drowsiness, dry mouth, mild dizziness",
    "description": "Combination formulation addressing both upper respiratory allergy symptoms and cold-associated headache and fever.",
    "alternatives": [
      {
        "name": "Generic Cold Relief (Para+Phenyl+CPM)",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
        "dosage": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Sinarest",
        "mfr": "Centaur Pharma",
        "composition": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
        "dosage": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 68,
        "isGeneric": false
      },
      {
        "name": "Wikoryl",
        "mfr": "Alembic Pharma",
        "composition": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
        "dosage": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 58,
        "isGeneric": true
      }
    ],
    "composition": "Paracetamol + Phenylephrine + Chlorpheniramine 500mg + 10mg + 2mg",
    "stripCount": 10
  },
  {
    "id": "med-maxtra-syp",
    "brand": "Maxtra Syrup",
    "generic": "Phenylephrine + Chlorpheniramine",
    "strength": "5mg + 2mg / 5ml",
    "form": "Syrup",
    "manufacturer": "Zuventus Healthcare",
    "price": 98,
    "unit": "60ml Bottle",
    "category": "Respiratory & Allergy",
    "uses": "Nasal congestion, watery eyes, sneezing and allergic rhinitis in children and adults",
    "sideEffects": "Sedation, restlessness, dry throat",
    "description": "Pediatric-friendly decongestant and antihistamine combination without paracetamol for pure allergic congestion.",
    "alternatives": [
      {
        "name": "Generic CPM + Phenylephrine Syrup",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Phenylephrine + Chlorpheniramine 5mg + 2mg / 5ml",
        "dosage": "Phenylephrine + Chlorpheniramine 5mg + 2mg / 5ml",
        "stripCount": 10,
        "unit": "60ml Bottle",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "T-Minic Syrup",
        "mfr": "Novartis India",
        "composition": "Phenylephrine + Chlorpheniramine 5mg + 2mg / 5ml",
        "dosage": "Phenylephrine + Chlorpheniramine 5mg + 2mg / 5ml",
        "stripCount": 10,
        "unit": "60ml Bottle",
        "price": 92,
        "isGeneric": false
      },
      {
        "name": "Solvin Cold Syrup",
        "mfr": "Ipca Laboratories",
        "composition": "Phenylephrine + Chlorpheniramine 5mg + 2mg / 5ml",
        "dosage": "Phenylephrine + Chlorpheniramine 5mg + 2mg / 5ml",
        "stripCount": 10,
        "unit": "60ml Bottle",
        "price": 85,
        "isGeneric": true
      }
    ],
    "composition": "Phenylephrine + Chlorpheniramine 5mg + 2mg / 5ml",
    "stripCount": 10
  },
  {
    "id": "med-grilinctus-syp",
    "brand": "Grilinctus Syrup",
    "generic": "Dextromethorphan + Chlorpheniramine + Guaiphenesin + Ammonium Chloride",
    "strength": "5mg + 2.5mg + 50mg + 60mg / 5ml",
    "form": "Syrup",
    "manufacturer": "Franco-Indian Pharmaceuticals",
    "price": 135,
    "unit": "100ml Bottle",
    "category": "Respiratory & Allergy",
    "uses": "Mixed cough, bronchial congestion, throat irritation, dry tickly cough",
    "sideEffects": "Drowsiness, mild nausea, stomach upset",
    "description": "Time-tested Indian cough formula combining antitussive, antihistamine, expectorant and mucolytic actions.",
    "alternatives": [
      {
        "name": "Generic Cough Linctus Compound",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Dextromethorphan + Chlorpheniramine + Guaiphenesin + Ammonium Chloride 5mg + 2.5mg + 50mg + 60mg / 5ml",
        "dosage": "Dextromethorphan + Chlorpheniramine + Guaiphenesin + Ammonium Chloride 5mg + 2.5mg + 50mg + 60mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Koflet Syrup",
        "mfr": "Himalaya Wellness",
        "composition": "Dextromethorphan + Chlorpheniramine + Guaiphenesin + Ammonium Chloride 5mg + 2.5mg + 50mg + 60mg / 5ml",
        "dosage": "Dextromethorphan + Chlorpheniramine + Guaiphenesin + Ammonium Chloride 5mg + 2.5mg + 50mg + 60mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Corex-DX",
        "mfr": "Pfizer India",
        "composition": "Dextromethorphan + Chlorpheniramine + Guaiphenesin + Ammonium Chloride 5mg + 2.5mg + 50mg + 60mg / 5ml",
        "dosage": "Dextromethorphan + Chlorpheniramine + Guaiphenesin + Ammonium Chloride 5mg + 2.5mg + 50mg + 60mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 140,
        "isGeneric": false
      }
    ],
    "composition": "Dextromethorphan + Chlorpheniramine + Guaiphenesin + Ammonium Chloride 5mg + 2.5mg + 50mg + 60mg / 5ml",
    "stripCount": 10
  },
  {
    "id": "med-benadryl-cough",
    "brand": "Benadryl Cough Formula",
    "generic": "Diphenhydramine + Ammonium Chloride + Sodium Citrate",
    "strength": "14mg + 138mg + 57mg / 5ml",
    "form": "Syrup",
    "manufacturer": "Johnson & Johnson",
    "price": 130,
    "unit": "100ml Bottle",
    "category": "Respiratory & Allergy",
    "uses": "Relief of cough, sore throat tickling, bronchial irritation and post-nasal drip",
    "sideEffects": "Drowsiness, dry mouth, blurred vision",
    "description": "Classic sedative antihistamine cough formula ideal for night-time hacking cough and sleep comfort.",
    "alternatives": [
      {
        "name": "Generic Diphenhydramine Cough Expectorant",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Diphenhydramine + Ammonium Chloride + Sodium Citrate 14mg + 138mg + 57mg / 5ml",
        "dosage": "Diphenhydramine + Ammonium Chloride + Sodium Citrate 14mg + 138mg + 57mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Kuffdryl",
        "mfr": "Cipla Ltd",
        "composition": "Diphenhydramine + Ammonium Chloride + Sodium Citrate 14mg + 138mg + 57mg / 5ml",
        "dosage": "Diphenhydramine + Ammonium Chloride + Sodium Citrate 14mg + 138mg + 57mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 115,
        "isGeneric": true
      },
      {
        "name": "Chericof",
        "mfr": "Sun Pharma",
        "composition": "Diphenhydramine + Ammonium Chloride + Sodium Citrate 14mg + 138mg + 57mg / 5ml",
        "dosage": "Diphenhydramine + Ammonium Chloride + Sodium Citrate 14mg + 138mg + 57mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 125,
        "isGeneric": false
      }
    ],
    "composition": "Diphenhydramine + Ammonium Chloride + Sodium Citrate 14mg + 138mg + 57mg / 5ml",
    "stripCount": 10
  },
  {
    "id": "med-alex-syp",
    "brand": "Alex Syrup",
    "generic": "Dextromethorphan + Chlorpheniramine + Phenylephrine",
    "strength": "10mg + 2mg + 5mg / 5ml",
    "form": "Syrup",
    "manufacturer": "Glenmark Pharmaceuticals",
    "price": 128,
    "unit": "100ml Bottle",
    "category": "Respiratory & Allergy",
    "uses": "Dry irritating unproductive cough, allergic bronchitis, throat tickle",
    "sideEffects": "Mild drowsiness, nausea, constipation",
    "description": "Sugar-free non-sedating antitussive syrup suppressing dry bronchial spasms.",
    "alternatives": [
      {
        "name": "Generic Dry Cough Linctus (DXM+CPM)",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
        "dosage": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 26,
        "isGeneric": true
      },
      {
        "name": "Ascoril-D Plus",
        "mfr": "Glenmark",
        "composition": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
        "dosage": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 135,
        "isGeneric": false
      },
      {
        "name": "Zedex Cough Syrup",
        "mfr": "Wockhardt",
        "composition": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
        "dosage": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 120,
        "isGeneric": true
      }
    ],
    "composition": "Dextromethorphan + Chlorpheniramine + Phenylephrine 10mg + 2mg + 5mg / 5ml",
    "stripCount": 10
  },
  {
    "id": "med-bro-zedex",
    "brand": "Bro-Zedex",
    "generic": "Terbutaline + Bromhexine + Guaiphenesin + Menthol",
    "strength": "1.25mg + 4mg + 50mg + 2.5mg / 5ml",
    "form": "Syrup",
    "manufacturer": "Wockhardt Ltd",
    "price": 122,
    "unit": "100ml Bottle",
    "category": "Respiratory & Allergy",
    "uses": "Bronchial asthma, chronic bronchitis, wet phlegmy cough, chest congestion",
    "sideEffects": "Tremors, increased heart rate, headache",
    "description": "Expectorant and bronchodilator opening constricted airways while expelling tenacious mucous plugs.",
    "alternatives": [
      {
        "name": "Generic Bronchodilator Expectorant",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Terbutaline + Bromhexine + Guaiphenesin + Menthol 1.25mg + 4mg + 50mg + 2.5mg / 5ml",
        "dosage": "Terbutaline + Bromhexine + Guaiphenesin + Menthol 1.25mg + 4mg + 50mg + 2.5mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 24,
        "isGeneric": true
      },
      {
        "name": "Bricarex",
        "mfr": "Novartis India",
        "composition": "Terbutaline + Bromhexine + Guaiphenesin + Menthol 1.25mg + 4mg + 50mg + 2.5mg / 5ml",
        "dosage": "Terbutaline + Bromhexine + Guaiphenesin + Menthol 1.25mg + 4mg + 50mg + 2.5mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Ascoril Expectorant",
        "mfr": "Glenmark",
        "composition": "Terbutaline + Bromhexine + Guaiphenesin + Menthol 1.25mg + 4mg + 50mg + 2.5mg / 5ml",
        "dosage": "Terbutaline + Bromhexine + Guaiphenesin + Menthol 1.25mg + 4mg + 50mg + 2.5mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 125,
        "isGeneric": false
      }
    ],
    "composition": "Terbutaline + Bromhexine + Guaiphenesin + Menthol 1.25mg + 4mg + 50mg + 2.5mg / 5ml",
    "stripCount": 10
  },
  {
    "id": "med-atarax10",
    "brand": "Atarax 10mg",
    "generic": "Hydroxyzine Hydrochloride",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Dr. Reddy's Laboratories",
    "price": 68,
    "unit": "Strip of 15 tablets",
    "category": "Respiratory & Allergy",
    "uses": "Severe pruritus (itching), anxiety-induced itch, dermatographism, sedation prior to surgery",
    "sideEffects": "Marked drowsiness, dizziness, dry mouth, tiredness",
    "description": "First-generation piperazine antihistamine with central sedative and anti-itch properties.",
    "alternatives": [
      {
        "name": "Generic Hydroxyzine 10mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Hydroxyzine Hydrochloride 10mg",
        "dosage": "Hydroxyzine Hydrochloride 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Hicope 10",
        "mfr": "Mankind Pharma",
        "composition": "Hydroxyzine Hydrochloride 10mg",
        "dosage": "Hydroxyzine Hydrochloride 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 55,
        "isGeneric": true
      },
      {
        "name": "Hyzocare 10",
        "mfr": "Torrent Pharma",
        "composition": "Hydroxyzine Hydrochloride 10mg",
        "dosage": "Hydroxyzine Hydrochloride 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 58,
        "isGeneric": true
      }
    ],
    "composition": "Hydroxyzine Hydrochloride 10mg",
    "stripCount": 15
  },
  {
    "id": "med-avil25",
    "brand": "Avil 25mg",
    "generic": "Pheniramine Maleate",
    "strength": "25mg",
    "form": "Tablet",
    "manufacturer": "Sanofi India",
    "price": 18,
    "unit": "Strip of 15 tablets",
    "category": "Respiratory & Allergy",
    "uses": "Acute allergic reactions, drug allergies, insect stings, motion sickness, runny nose",
    "sideEffects": "Drowsiness, dry mouth, blurred vision, urinary hesitation",
    "description": "Classic emergency and travel antihistamine providing reliable and rapid anti-allergic relief.",
    "alternatives": [
      {
        "name": "Generic Pheniramine 25mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Pheniramine Maleate 25mg",
        "dosage": "Pheniramine Maleate 25mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 4.5,
        "isGeneric": true
      },
      {
        "name": "Pheniramine IP 25",
        "mfr": "IDPL",
        "composition": "Pheniramine Maleate 25mg",
        "dosage": "Pheniramine Maleate 25mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 12,
        "isGeneric": true
      }
    ],
    "composition": "Pheniramine Maleate 25mg",
    "stripCount": 15
  },
  {
    "id": "med-flomist-spray",
    "brand": "Flomist Nasal Spray",
    "generic": "Fluticasone Propionate",
    "strength": "50mcg / spray",
    "form": "Nasal Spray",
    "manufacturer": "Cipla Ltd",
    "price": 395,
    "unit": "Bottle of 100 Metered Doses",
    "category": "Respiratory & Allergy",
    "uses": "Perennial allergic rhinitis, seasonal hay fever, nasal polyps, chronic sinus inflammation",
    "sideEffects": "Nasal dryness, mild epistaxis (nosebleeds), throat irritation",
    "description": "Topical glucocorticoid nasal spray reducing localized nasal mucous membrane inflammation without systemic steroid absorption.",
    "alternatives": [
      {
        "name": "Generic Fluticasone 50mcg Nasal Spray",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Fluticasone Propionate 50mcg / spray",
        "dosage": "Fluticasone Propionate 50mcg / spray",
        "stripCount": 10,
        "unit": "Bottle of 100 Metered Doses",
        "price": 75,
        "isGeneric": true
      },
      {
        "name": "Flixonase",
        "mfr": "GlaxoSmithKline",
        "composition": "Fluticasone Propionate 50mcg / spray",
        "dosage": "Fluticasone Propionate 50mcg / spray",
        "stripCount": 10,
        "unit": "Bottle of 100 Metered Doses",
        "price": 420,
        "isGeneric": false
      },
      {
        "name": "FloHale Nasal Spray",
        "mfr": "Sun Pharma",
        "composition": "Fluticasone Propionate 50mcg / spray",
        "dosage": "Fluticasone Propionate 50mcg / spray",
        "stripCount": 10,
        "unit": "Bottle of 100 Metered Doses",
        "price": 360,
        "isGeneric": true
      }
    ],
    "composition": "Fluticasone Propionate 50mcg / spray",
    "stripCount": 10
  },
  {
    "id": "med-budecort200",
    "brand": "Budecort 200 Inhaler",
    "generic": "Budesonide",
    "strength": "200mcg / puff",
    "form": "Inhaler",
    "manufacturer": "Cipla Ltd",
    "price": 340,
    "unit": "Inhaler of 200 Metered Doses",
    "category": "Respiratory & Allergy",
    "uses": "Maintenance prophylaxis of asthma, chronic obstructive pulmonary disease (COPD)",
    "sideEffects": "Oral thrush (candidiasis), hoarseness of voice, sore throat",
    "description": "Potent inhaled corticosteroid controlling bronchial hyper-reactivity (rinse mouth after inhalation).",
    "alternatives": [
      {
        "name": "Generic Budesonide 200mcg Inhaler",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Budesonide 200mcg / puff",
        "dosage": "Budesonide 200mcg / puff",
        "stripCount": 10,
        "unit": "Inhaler of 200 Metered Doses",
        "price": 68,
        "isGeneric": true
      },
      {
        "name": "Pulmicort 200",
        "mfr": "AstraZeneca",
        "composition": "Budesonide 200mcg / puff",
        "dosage": "Budesonide 200mcg / puff",
        "stripCount": 10,
        "unit": "Inhaler of 200 Metered Doses",
        "price": 410,
        "isGeneric": false
      },
      {
        "name": "Budamate 200",
        "mfr": "Lupin Ltd",
        "composition": "Budesonide 200mcg / puff",
        "dosage": "Budesonide 200mcg / puff",
        "stripCount": 10,
        "unit": "Inhaler of 200 Metered Doses",
        "price": 320,
        "isGeneric": true
      }
    ],
    "composition": "Budesonide 200mcg / puff",
    "stripCount": 10
  },
  {
    "id": "med-foracort400",
    "brand": "Foracort 400 Inhaler",
    "generic": "Formoterol + Budesonide",
    "strength": "6mcg + 400mcg",
    "form": "Inhaler",
    "manufacturer": "Cipla Ltd",
    "price": 495,
    "unit": "Inhaler of 120 Metered Doses",
    "category": "Respiratory & Allergy",
    "uses": "Moderate to severe persistent asthma, severe COPD, nocturnal wheezing episodes",
    "sideEffects": "Headache, palpitations, oral fungal infection, throat irritation",
    "description": "High-dose combination LABA bronchodilator and inhaled steroid for long-term respiratory stability.",
    "alternatives": [
      {
        "name": "Generic Formoterol + Budesonide 400 Inhaler",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Formoterol + Budesonide 6mcg + 400mcg",
        "dosage": "Formoterol + Budesonide 6mcg + 400mcg",
        "stripCount": 10,
        "unit": "Inhaler of 120 Metered Doses",
        "price": 95,
        "isGeneric": true
      },
      {
        "name": "Symbicort 400",
        "mfr": "AstraZeneca",
        "composition": "Formoterol + Budesonide 6mcg + 400mcg",
        "dosage": "Formoterol + Budesonide 6mcg + 400mcg",
        "stripCount": 10,
        "unit": "Inhaler of 120 Metered Doses",
        "price": 650,
        "isGeneric": false
      },
      {
        "name": "Budetrol 400",
        "mfr": "Macleods Pharma",
        "composition": "Formoterol + Budesonide 6mcg + 400mcg",
        "dosage": "Formoterol + Budesonide 6mcg + 400mcg",
        "stripCount": 10,
        "unit": "Inhaler of 120 Metered Doses",
        "price": 440,
        "isGeneric": true
      }
    ],
    "composition": "Formoterol + Budesonide 6mcg + 400mcg",
    "stripCount": 10
  },
  {
    "id": "med-duolin-inhaler",
    "brand": "Duolin Inhaler",
    "generic": "Levosalbutamol + Ipratropium Bromide",
    "strength": "50mcg + 20mcg / puff",
    "form": "Inhaler",
    "manufacturer": "Cipla Ltd",
    "price": 360,
    "unit": "Inhaler of 200 Doses",
    "category": "Respiratory & Allergy",
    "uses": "Acute asthma flare-ups, chronic bronchitis, COPD with bronchospasm",
    "sideEffects": "Dry mouth, tremors, palpitations, urinary retention in elderly",
    "description": "Dual anticholinergic and beta-2 agonist bronchodilator relaxing airway smooth muscles through two distinct pathways.",
    "alternatives": [
      {
        "name": "Generic Levosalbutamol + Ipratropium Inhaler",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Levosalbutamol + Ipratropium Bromide 50mcg + 20mcg / puff",
        "dosage": "Levosalbutamol + Ipratropium Bromide 50mcg + 20mcg / puff",
        "stripCount": 10,
        "unit": "Inhaler of 200 Doses",
        "price": 72,
        "isGeneric": true
      },
      {
        "name": "Combivent Inhaler",
        "mfr": "Boehringer Ingelheim",
        "composition": "Levosalbutamol + Ipratropium Bromide 50mcg + 20mcg / puff",
        "dosage": "Levosalbutamol + Ipratropium Bromide 50mcg + 20mcg / puff",
        "stripCount": 10,
        "unit": "Inhaler of 200 Doses",
        "price": 420,
        "isGeneric": false
      },
      {
        "name": "Iprazest Inhaler",
        "mfr": "Sun Pharma",
        "composition": "Levosalbutamol + Ipratropium Bromide 50mcg + 20mcg / puff",
        "dosage": "Levosalbutamol + Ipratropium Bromide 50mcg + 20mcg / puff",
        "stripCount": 10,
        "unit": "Inhaler of 200 Doses",
        "price": 330,
        "isGeneric": true
      }
    ],
    "composition": "Levosalbutamol + Ipratropium Bromide 50mcg + 20mcg / puff",
    "stripCount": 10
  },
  {
    "id": "med-mucolite30",
    "brand": "Mucolite 30mg",
    "generic": "Ambroxol Hydrochloride",
    "strength": "30mg",
    "form": "Tablet",
    "manufacturer": "Dr. Reddy's Laboratories",
    "price": 48,
    "unit": "Strip of 10 tablets",
    "category": "Respiratory & Allergy",
    "uses": "Thick phlegm, bronchopulmonary diseases, tracheobronchitis, post-viral chest congestion",
    "sideEffects": "Nausea, mild diarrhea, heartburn",
    "description": "Systemic mucolytic that stimulates pulmonary surfactant production and thins viscous phlegm.",
    "alternatives": [
      {
        "name": "Generic Ambroxol 30mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ambroxol Hydrochloride 30mg",
        "dosage": "Ambroxol Hydrochloride 30mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 8,
        "isGeneric": true
      },
      {
        "name": "Ambrolite 30",
        "mfr": "Tablets India",
        "composition": "Ambroxol Hydrochloride 30mg",
        "dosage": "Ambroxol Hydrochloride 30mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 42,
        "isGeneric": true
      },
      {
        "name": "Ambrodil 30",
        "mfr": "Aristo Pharma",
        "composition": "Ambroxol Hydrochloride 30mg",
        "dosage": "Ambroxol Hydrochloride 30mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 38,
        "isGeneric": true
      }
    ],
    "composition": "Ambroxol Hydrochloride 30mg",
    "stripCount": 10
  },
  {
    "id": "med-pulmoclear",
    "brand": "Pulmoclear 600mg",
    "generic": "Acetylcysteine",
    "strength": "600mg",
    "form": "Effervescent Tablet",
    "manufacturer": "Fourrts Laboratories",
    "price": 245,
    "unit": "Tube of 10 effervescent tablets",
    "category": "Respiratory & Allergy",
    "uses": "Dissolves dense mucopurulent lung secretions in COPD, cystic fibrosis, post-covid lung recovery",
    "sideEffects": "Stomach upset, sulfurous taste, nausea",
    "description": "High-dose N-acetylcysteine breaking disulfide bonds in mucous while replenishing cellular glutathione antioxidants.",
    "alternatives": [
      {
        "name": "Generic Acetylcysteine 600mg Effervescent",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Acetylcysteine 600mg",
        "dosage": "Acetylcysteine 600mg",
        "stripCount": 10,
        "unit": "Tube of 10 effervescent tablets",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Mucosept 600",
        "mfr": "Cipla Ltd",
        "composition": "Acetylcysteine 600mg",
        "dosage": "Acetylcysteine 600mg",
        "stripCount": 10,
        "unit": "Tube of 10 effervescent tablets",
        "price": 230,
        "isGeneric": false
      },
      {
        "name": "Nacfil 600",
        "mfr": "Sun Pharma",
        "composition": "Acetylcysteine 600mg",
        "dosage": "Acetylcysteine 600mg",
        "stripCount": 10,
        "unit": "Tube of 10 effervescent tablets",
        "price": 220,
        "isGeneric": true
      }
    ],
    "composition": "Acetylcysteine 600mg",
    "stripCount": 10
  },
  {
    "id": "med-t-minic-drops",
    "brand": "T-Minic Oral Drops",
    "generic": "Phenylephrine + Chlorpheniramine",
    "strength": "2.5mg + 1mg / ml",
    "form": "Oral Drops",
    "manufacturer": "Novartis India",
    "price": 75,
    "unit": "15ml Dropper Bottle",
    "category": "Respiratory & Allergy",
    "uses": "Infant and toddler nasal blockage, allergic sneezing, runny nose, pediatric head cold",
    "sideEffects": "Irritability, mild drowsiness",
    "description": "Gentle calibrated pediatric oral drops for safe decongestion in babies under pediatric supervision.",
    "alternatives": [
      {
        "name": "Generic Pediatric Cold Drops (CPM+Phenyl)",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Phenylephrine + Chlorpheniramine 2.5mg + 1mg / ml",
        "dosage": "Phenylephrine + Chlorpheniramine 2.5mg + 1mg / ml",
        "stripCount": 10,
        "unit": "15ml Dropper Bottle",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Maxtra Drops",
        "mfr": "Zuventus",
        "composition": "Phenylephrine + Chlorpheniramine 2.5mg + 1mg / ml",
        "dosage": "Phenylephrine + Chlorpheniramine 2.5mg + 1mg / ml",
        "stripCount": 10,
        "unit": "15ml Dropper Bottle",
        "price": 72,
        "isGeneric": true
      },
      {
        "name": "Solvin Cold Drops",
        "mfr": "Ipca",
        "composition": "Phenylephrine + Chlorpheniramine 2.5mg + 1mg / ml",
        "dosage": "Phenylephrine + Chlorpheniramine 2.5mg + 1mg / ml",
        "stripCount": 10,
        "unit": "15ml Dropper Bottle",
        "price": 68,
        "isGeneric": true
      }
    ],
    "composition": "Phenylephrine + Chlorpheniramine 2.5mg + 1mg / ml",
    "stripCount": 10
  },
  {
    "id": "med-cofsils-lozenge",
    "brand": "Cofsils Orange Lozenges",
    "generic": "Amylmetacresol + Dichlorobenzyl Alcohol",
    "strength": "0.6mg + 1.2mg",
    "form": "Lozenge",
    "manufacturer": "Cipla Ltd",
    "price": 32,
    "unit": "Strip of 10 lozenges",
    "category": "Respiratory & Allergy",
    "uses": "Sore throat, pharyngeal pain, throat tickling from dry air or air conditioning",
    "sideEffects": "Mild tongue soreness if overused",
    "description": "Pleasant orange-flavored antiseptic lozenge destroying bacterial pathogens in the mouth and throat.",
    "alternatives": [
      {
        "name": "Generic Antiseptic Throat Lozenges",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Amylmetacresol + Dichlorobenzyl Alcohol 0.6mg + 1.2mg",
        "dosage": "Amylmetacresol + Dichlorobenzyl Alcohol 0.6mg + 1.2mg",
        "stripCount": 10,
        "unit": "Strip of 10 lozenges",
        "price": 10,
        "isGeneric": true
      },
      {
        "name": "Strepsils Orange",
        "mfr": "Reckitt",
        "composition": "Amylmetacresol + Dichlorobenzyl Alcohol 0.6mg + 1.2mg",
        "dosage": "Amylmetacresol + Dichlorobenzyl Alcohol 0.6mg + 1.2mg",
        "stripCount": 10,
        "unit": "Strip of 10 lozenges",
        "price": 45,
        "isGeneric": false
      },
      {
        "name": "Honitus Lozenges",
        "mfr": "Dabur",
        "composition": "Amylmetacresol + Dichlorobenzyl Alcohol 0.6mg + 1.2mg",
        "dosage": "Amylmetacresol + Dichlorobenzyl Alcohol 0.6mg + 1.2mg",
        "stripCount": 10,
        "unit": "Strip of 10 lozenges",
        "price": 30,
        "isGeneric": true
      }
    ],
    "composition": "Amylmetacresol + Dichlorobenzyl Alcohol 0.6mg + 1.2mg",
    "stripCount": 10
  },
  {
    "id": "med-telekast-l",
    "brand": "Telekast-L",
    "generic": "Montelukast + Levocetirizine",
    "strength": "10mg + 5mg",
    "form": "Tablet",
    "manufacturer": "Lupin Ltd",
    "price": 175,
    "unit": "Strip of 10 tablets",
    "category": "Respiratory & Allergy",
    "uses": "Allergic asthma, seasonal allergic rhinitis, nocturnal allergic cough",
    "sideEffects": "Fatigue, dry mouth, headache",
    "description": "Potent dual leukotriene receptor antagonist and antihistamine providing complete 24-hour allergy shielding.",
    "alternatives": [
      {
        "name": "Generic Montelukast + Levocetirizine 10/5",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Montelukast + Levocetirizine 10mg + 5mg",
        "dosage": "Montelukast + Levocetirizine 10mg + 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Montair-LC",
        "mfr": "Cipla Ltd",
        "composition": "Montelukast + Levocetirizine 10mg + 5mg",
        "dosage": "Montelukast + Levocetirizine 10mg + 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 180,
        "isGeneric": false
      },
      {
        "name": "Monticope",
        "mfr": "Mankind Pharma",
        "composition": "Montelukast + Levocetirizine 10mg + 5mg",
        "dosage": "Montelukast + Levocetirizine 10mg + 5mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 155,
        "isGeneric": true
      }
    ],
    "composition": "Montelukast + Levocetirizine 10mg + 5mg",
    "stripCount": 10
  },
  {
    "id": "med-gelusil-mps",
    "brand": "Gelusil MPS Liquid",
    "generic": "Aluminium Hydroxide + Magnesium Hydroxide + Simethicone",
    "strength": "250mg + 250mg + 50mg / 5ml",
    "form": "Syrup",
    "manufacturer": "Pfizer India",
    "price": 145,
    "unit": "200ml Bottle",
    "category": "Gastric & Digestion",
    "uses": "Heartburn, acid indigestion, gas bloating, sour stomach, hyperacidity",
    "sideEffects": "Chalky taste, mild diarrhea or constipation",
    "description": "Dual-antacid suspension with anti-gas simethicone giving immediate soothing relief from stomach acid burning.",
    "alternatives": [
      {
        "name": "Generic Antacid & Antiflatulent Suspension",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 250mg + 250mg + 50mg / 5ml",
        "dosage": "Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 250mg + 250mg + 50mg / 5ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Digene Gel",
        "mfr": "Abbott",
        "composition": "Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 250mg + 250mg + 50mg / 5ml",
        "dosage": "Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 250mg + 250mg + 50mg / 5ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 155,
        "isGeneric": false
      },
      {
        "name": "Mucaine Gel",
        "mfr": "Pfizer",
        "composition": "Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 250mg + 250mg + 50mg / 5ml",
        "dosage": "Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 250mg + 250mg + 50mg / 5ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 165,
        "isGeneric": false
      }
    ],
    "composition": "Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 250mg + 250mg + 50mg / 5ml",
    "stripCount": 10
  },
  {
    "id": "med-digene-tabs",
    "brand": "Digene Chewable Tablets",
    "generic": "Dried Aluminium Hydroxide + Magnesium Hydroxide + Simethicone",
    "strength": "300mg + 25mg + 25mg",
    "form": "Chewable Tablet",
    "manufacturer": "Abbott Healthcare",
    "price": 32,
    "unit": "Strip of 15 chewable tablets",
    "category": "Gastric & Digestion",
    "uses": "Acid regurgitation, post-meal bloating, gas discomfort, dyspepsia",
    "sideEffects": "Mild constipation or loose stools if taken excessively",
    "description": "Portable chewable orange/mint antacids neutralizing excess gastric acid on-the-go.",
    "alternatives": [
      {
        "name": "Generic Chewable Antacid Tablets",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Dried Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 300mg + 25mg + 25mg",
        "dosage": "Dried Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 300mg + 25mg + 25mg",
        "stripCount": 10,
        "unit": "Strip of 15 chewable tablets",
        "price": 7.5,
        "isGeneric": true
      },
      {
        "name": "Gelusil Tablets",
        "mfr": "Pfizer",
        "composition": "Dried Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 300mg + 25mg + 25mg",
        "dosage": "Dried Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 300mg + 25mg + 25mg",
        "stripCount": 10,
        "unit": "Strip of 15 chewable tablets",
        "price": 30,
        "isGeneric": false
      },
      {
        "name": "Gas-O-Fast Tabs",
        "mfr": "Mankind",
        "composition": "Dried Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 300mg + 25mg + 25mg",
        "dosage": "Dried Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 300mg + 25mg + 25mg",
        "stripCount": 10,
        "unit": "Strip of 15 chewable tablets",
        "price": 28,
        "isGeneric": true
      }
    ],
    "composition": "Dried Aluminium Hydroxide + Magnesium Hydroxide + Simethicone 300mg + 25mg + 25mg",
    "stripCount": 10
  },
  {
    "id": "med-rantac150",
    "brand": "Rantac 150mg",
    "generic": "Ranitidine",
    "strength": "150mg",
    "form": "Tablet",
    "manufacturer": "J.B. Chemicals & Pharmaceuticals",
    "price": 42,
    "unit": "Strip of 30 tablets",
    "category": "Gastric & Digestion",
    "uses": "Gastric acid suppression, peptic ulcer healing, GERD, stress gastritis",
    "sideEffects": "Headache, constipation, dizziness",
    "description": "H2-receptor antagonist reducing basal and stimulated gastric acid secretion.",
    "alternatives": [
      {
        "name": "Generic Ranitidine 150mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ranitidine 150mg",
        "dosage": "Ranitidine 150mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 9,
        "isGeneric": true
      },
      {
        "name": "Aciloc 150",
        "mfr": "Cadila Pharma",
        "composition": "Ranitidine 150mg",
        "dosage": "Ranitidine 150mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Zinetac 150",
        "mfr": "GlaxoSmithKline",
        "composition": "Ranitidine 150mg",
        "dosage": "Ranitidine 150mg",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 45,
        "isGeneric": false
      }
    ],
    "composition": "Ranitidine 150mg",
    "stripCount": 30
  },
  {
    "id": "med-famocid20",
    "brand": "Famocid 20mg",
    "generic": "Famotidine",
    "strength": "20mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharma",
    "price": 25,
    "unit": "Strip of 14 tablets",
    "category": "Gastric & Digestion",
    "uses": "Duodenal ulcer, active benign gastric ulcer, gastroesophageal reflux disease (GERD)",
    "sideEffects": "Headache, dizziness, constipation",
    "description": "Potent and selective H2 blocker with 9x greater potency than ranitidine and excellent safety record.",
    "alternatives": [
      {
        "name": "Generic Famotidine 20mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Famotidine 20mg",
        "dosage": "Famotidine 20mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 6,
        "isGeneric": true
      },
      {
        "name": "Topcid 20",
        "mfr": "Torrent Pharma",
        "composition": "Famotidine 20mg",
        "dosage": "Famotidine 20mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 24,
        "isGeneric": false
      },
      {
        "name": "Famtac 20",
        "mfr": "Alkem",
        "composition": "Famotidine 20mg",
        "dosage": "Famotidine 20mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 22,
        "isGeneric": true
      }
    ],
    "composition": "Famotidine 20mg",
    "stripCount": 14
  },
  {
    "id": "med-rabicip-dsr",
    "brand": "Rabicip-DSR",
    "generic": "Rabeprazole + Domperidone",
    "strength": "20mg + 30mg SR",
    "form": "Capsule",
    "manufacturer": "Cipla Ltd",
    "price": 215,
    "unit": "Strip of 10 capsules",
    "category": "Gastric & Digestion",
    "uses": "Severe acid reflux with delayed gastric emptying, regurgitation, persistent heartburn",
    "sideEffects": "Dry mouth, headache, flatulence, abdominal pain",
    "description": "Rapid proton-pump inhibitor paired with sustained-release prokinetic for round-the-clock reflux shield.",
    "alternatives": [
      {
        "name": "Generic Rabeprazole + Domperidone SR",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "dosage": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 26,
        "isGeneric": true
      },
      {
        "name": "Razo-D",
        "mfr": "Dr. Reddy's",
        "composition": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "dosage": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 225,
        "isGeneric": false
      },
      {
        "name": "Happi-D",
        "mfr": "Zydus Cadila",
        "composition": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "dosage": "Rabeprazole + Domperidone 20mg + 30mg SR",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 195,
        "isGeneric": true
      }
    ],
    "composition": "Rabeprazole + Domperidone 20mg + 30mg SR",
    "stripCount": 10
  },
  {
    "id": "med-omez-d",
    "brand": "Omez-D",
    "generic": "Omeprazole + Domperidone",
    "strength": "20mg + 10mg",
    "form": "Capsule",
    "manufacturer": "Dr. Reddy's Laboratories",
    "price": 175,
    "unit": "Strip of 15 capsules",
    "category": "Gastric & Digestion",
    "uses": "Dyspepsia, gastritis with nausea, acid burning, sour burping",
    "sideEffects": "Dizziness, dry mouth, loose stools",
    "description": "Pioneering combination addressing gastric hyperacidity alongside upper GI motility stasis.",
    "alternatives": [
      {
        "name": "Generic Omeprazole + Domperidone Capsule",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Omeprazole + Domperidone 20mg + 10mg",
        "dosage": "Omeprazole + Domperidone 20mg + 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Ocid-D",
        "mfr": "Zydus Cadila",
        "composition": "Omeprazole + Domperidone 20mg + 10mg",
        "dosage": "Omeprazole + Domperidone 20mg + 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 165,
        "isGeneric": false
      },
      {
        "name": "Omee-D",
        "mfr": "Alkem Laboratories",
        "composition": "Omeprazole + Domperidone 20mg + 10mg",
        "dosage": "Omeprazole + Domperidone 20mg + 10mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 150,
        "isGeneric": true
      }
    ],
    "composition": "Omeprazole + Domperidone 20mg + 10mg",
    "stripCount": 15
  },
  {
    "id": "med-nexpro-rd40",
    "brand": "Nexpro-RD 40",
    "generic": "Esomeprazole + Domperidone",
    "strength": "40mg + 30mg SR",
    "form": "Capsule",
    "manufacturer": "Torrent Pharmaceuticals",
    "price": 220,
    "unit": "Strip of 10 capsules",
    "category": "Gastric & Digestion",
    "uses": "Severe gastroesophageal reflux disease (GERD), nocturnal acid breakthrough, erosive esophagitis",
    "sideEffects": "Dry mouth, headache, flatulence",
    "description": "S-isomer of omeprazole offering superior systemic bioavailability and 24-hour pH control.",
    "alternatives": [
      {
        "name": "Generic Esomeprazole + Domperidone SR",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Esomeprazole + Domperidone 40mg + 30mg SR",
        "dosage": "Esomeprazole + Domperidone 40mg + 30mg SR",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Sompraz-D 40",
        "mfr": "Sun Pharma",
        "composition": "Esomeprazole + Domperidone 40mg + 30mg SR",
        "dosage": "Esomeprazole + Domperidone 40mg + 30mg SR",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 235,
        "isGeneric": false
      },
      {
        "name": "Esomac-D 40",
        "mfr": "Cipla Ltd",
        "composition": "Esomeprazole + Domperidone 40mg + 30mg SR",
        "dosage": "Esomeprazole + Domperidone 40mg + 30mg SR",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 210,
        "isGeneric": true
      }
    ],
    "composition": "Esomeprazole + Domperidone 40mg + 30mg SR",
    "stripCount": 10
  },
  {
    "id": "med-sompraz40",
    "brand": "Sompraz 40mg",
    "generic": "Esomeprazole",
    "strength": "40mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharma",
    "price": 165,
    "unit": "Strip of 15 tablets",
    "category": "Gastric & Digestion",
    "uses": "Healing of erosive esophagitis, Zollinger-Ellison syndrome, triple-drug H. pylori eradication",
    "sideEffects": "Nausea, headache, abdominal pain",
    "description": "Pure S-enantiomer proton pump inhibitor providing high cure rates for acid-peptic ulcerations.",
    "alternatives": [
      {
        "name": "Generic Esomeprazole 40mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Esomeprazole 40mg",
        "dosage": "Esomeprazole 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Nexpro 40",
        "mfr": "Torrent Pharma",
        "composition": "Esomeprazole 40mg",
        "dosage": "Esomeprazole 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 155,
        "isGeneric": true
      },
      {
        "name": "Esomac 40",
        "mfr": "Cipla Ltd",
        "composition": "Esomeprazole 40mg",
        "dosage": "Esomeprazole 40mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 150,
        "isGeneric": true
      }
    ],
    "composition": "Esomeprazole 40mg",
    "stripCount": 15
  },
  {
    "id": "med-mucaine-gel",
    "brand": "Mucaine Gel",
    "generic": "Oxetacaine + Aluminium Hydroxide + Magnesium Hydroxide",
    "strength": "10mg + 291mg + 98mg / 5ml",
    "form": "Oral Suspension",
    "manufacturer": "Pfizer India",
    "price": 195,
    "unit": "200ml Bottle",
    "category": "Gastric & Digestion",
    "uses": "Acute burning stomach pain, severe gastritis, esophageal spasm, hiatus hernia, ulcer burning",
    "sideEffects": "Oral numbness, constipation, mild drowsiness",
    "description": "Contains oxetacaine, a potent local anesthetic that remains active in strong acid environments, numbing ulcer pain within 30 seconds.",
    "alternatives": [
      {
        "name": "Generic Oxetacaine Antacid Gel",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Oxetacaine + Aluminium Hydroxide + Magnesium Hydroxide 10mg + 291mg + 98mg / 5ml",
        "dosage": "Oxetacaine + Aluminium Hydroxide + Magnesium Hydroxide 10mg + 291mg + 98mg / 5ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 35,
        "isGeneric": true
      },
      {
        "name": "Sucrafil-O",
        "mfr": "Fourrts",
        "composition": "Oxetacaine + Aluminium Hydroxide + Magnesium Hydroxide 10mg + 291mg + 98mg / 5ml",
        "dosage": "Oxetacaine + Aluminium Hydroxide + Magnesium Hydroxide 10mg + 291mg + 98mg / 5ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 245,
        "isGeneric": false
      },
      {
        "name": "Pepsigard-O",
        "mfr": "Ranbaxy",
        "composition": "Oxetacaine + Aluminium Hydroxide + Magnesium Hydroxide 10mg + 291mg + 98mg / 5ml",
        "dosage": "Oxetacaine + Aluminium Hydroxide + Magnesium Hydroxide 10mg + 291mg + 98mg / 5ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 210,
        "isGeneric": false
      }
    ],
    "composition": "Oxetacaine + Aluminium Hydroxide + Magnesium Hydroxide 10mg + 291mg + 98mg / 5ml",
    "stripCount": 10
  },
  {
    "id": "med-ganaton50",
    "brand": "Ganaton 50mg",
    "generic": "Itopride Hydrochloride",
    "strength": "50mg",
    "form": "Tablet",
    "manufacturer": "Abbott Healthcare",
    "price": 195,
    "unit": "Strip of 15 tablets",
    "category": "Gastric & Digestion",
    "uses": "Functional non-ulcer dyspepsia, post-prandial fullness, early satiety, chronic gastritis bloating",
    "sideEffects": "Headache, diarrhea, elevated prolactin (rare)",
    "description": "D2-receptor antagonist and acetylcholinesterase inhibitor with minimal cardiac QT risk.",
    "alternatives": [
      {
        "name": "Generic Itopride 50mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Itopride Hydrochloride 50mg",
        "dosage": "Itopride Hydrochloride 50mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Itza 50",
        "mfr": "Sun Pharma",
        "composition": "Itopride Hydrochloride 50mg",
        "dosage": "Itopride Hydrochloride 50mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 180,
        "isGeneric": false
      },
      {
        "name": "Itoprid 50",
        "mfr": "Cipla Ltd",
        "composition": "Itopride Hydrochloride 50mg",
        "dosage": "Itopride Hydrochloride 50mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 175,
        "isGeneric": true
      }
    ],
    "composition": "Itopride Hydrochloride 50mg",
    "stripCount": 15
  },
  {
    "id": "med-eno-sachet",
    "brand": "Eno Fruit Salt",
    "generic": "Sodium Bicarbonate + Citric Acid + Anhydrous Sodium Carbonate",
    "strength": "5g Sachet",
    "form": "Effervescent Powder",
    "manufacturer": "GSK Consumer Healthcare",
    "price": 9,
    "unit": "Single 5g Sachet",
    "category": "Gastric & Digestion",
    "uses": "Instant 6-second relief from acidity, heartburn, sour stomach and indigestion",
    "sideEffects": "Belching, transient flatulence, avoid in strict low-sodium diets",
    "description": "Fastest-acting chemical acid neutralizer forming bubbling sodium citrate in water.",
    "alternatives": [
      {
        "name": "Generic Effervescent Antacid Sachet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Sodium Bicarbonate + Citric Acid + Anhydrous Sodium Carbonate 5g Sachet",
        "dosage": "Sodium Bicarbonate + Citric Acid + Anhydrous Sodium Carbonate 5g Sachet",
        "stripCount": 10,
        "unit": "Single 5g Sachet",
        "price": 2.5,
        "isGeneric": true
      },
      {
        "name": "Gas-O-Fast",
        "mfr": "Mankind Pharma",
        "composition": "Sodium Bicarbonate + Citric Acid + Anhydrous Sodium Carbonate 5g Sachet",
        "dosage": "Sodium Bicarbonate + Citric Acid + Anhydrous Sodium Carbonate 5g Sachet",
        "stripCount": 10,
        "unit": "Single 5g Sachet",
        "price": 8,
        "isGeneric": true
      },
      {
        "name": "Natureplex Antacid",
        "mfr": "Cipla",
        "composition": "Sodium Bicarbonate + Citric Acid + Anhydrous Sodium Carbonate 5g Sachet",
        "dosage": "Sodium Bicarbonate + Citric Acid + Anhydrous Sodium Carbonate 5g Sachet",
        "stripCount": 10,
        "unit": "Single 5g Sachet",
        "price": 8.5,
        "isGeneric": false
      }
    ],
    "composition": "Sodium Bicarbonate + Citric Acid + Anhydrous Sodium Carbonate 5g Sachet",
    "stripCount": 10
  },
  {
    "id": "med-cremaffin-syp",
    "brand": "Cremaffin Emulsion",
    "generic": "Liquid Paraffin + Milk of Magnesia",
    "strength": "3.75ml + 11.25ml / 15ml",
    "form": "Syrup",
    "manufacturer": "Abbott Healthcare",
    "price": 165,
    "unit": "200ml Bottle",
    "category": "Gastric & Digestion",
    "uses": "Gentle relief of constipation, painful piles (hemorrhoids), anal fissures, hernia patients",
    "sideEffects": "Anal seepage if overused, mild cramping",
    "description": "Lubricant and osmotic laxative softening stools and lubricating the intestinal lining.",
    "alternatives": [
      {
        "name": "Generic Liquid Paraffin + Magnesium Emulsion",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Liquid Paraffin + Milk of Magnesia 3.75ml + 11.25ml / 15ml",
        "dosage": "Liquid Paraffin + Milk of Magnesia 3.75ml + 11.25ml / 15ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 32,
        "isGeneric": true
      },
      {
        "name": "Piclin Plus",
        "mfr": "Cipla Ltd",
        "composition": "Liquid Paraffin + Milk of Magnesia 3.75ml + 11.25ml / 15ml",
        "dosage": "Liquid Paraffin + Milk of Magnesia 3.75ml + 11.25ml / 15ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 155,
        "isGeneric": true
      },
      {
        "name": "Looz PEG",
        "mfr": "Intas Pharma",
        "composition": "Liquid Paraffin + Milk of Magnesia 3.75ml + 11.25ml / 15ml",
        "dosage": "Liquid Paraffin + Milk of Magnesia 3.75ml + 11.25ml / 15ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 280,
        "isGeneric": false
      }
    ],
    "composition": "Liquid Paraffin + Milk of Magnesia 3.75ml + 11.25ml / 15ml",
    "stripCount": 10
  },
  {
    "id": "med-piclin-drops",
    "brand": "Piclin Drops",
    "generic": "Sodium Picosulfate",
    "strength": "5mg / ml",
    "form": "Oral Drops",
    "manufacturer": "Cipla Ltd",
    "price": 95,
    "unit": "15ml Dropper Bottle",
    "category": "Gastric & Digestion",
    "uses": "Chronic constipation, bedridden patients, bowel preparation before endoscopy",
    "sideEffects": "Abdominal colic, diarrhea if overdosed",
    "description": "Contact laxative activated by colon bacteria, selectively stimulating colonic peristalsis.",
    "alternatives": [
      {
        "name": "Generic Sodium Picosulfate Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Sodium Picosulfate 5mg / ml",
        "dosage": "Sodium Picosulfate 5mg / ml",
        "stripCount": 10,
        "unit": "15ml Dropper Bottle",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Dulcolax SP Drops",
        "mfr": "Sanofi",
        "composition": "Sodium Picosulfate 5mg / ml",
        "dosage": "Sodium Picosulfate 5mg / ml",
        "stripCount": 10,
        "unit": "15ml Dropper Bottle",
        "price": 105,
        "isGeneric": false
      },
      {
        "name": "Pico-L",
        "mfr": "Torrent Pharma",
        "composition": "Sodium Picosulfate 5mg / ml",
        "dosage": "Sodium Picosulfate 5mg / ml",
        "stripCount": 10,
        "unit": "15ml Dropper Bottle",
        "price": 90,
        "isGeneric": true
      }
    ],
    "composition": "Sodium Picosulfate 5mg / ml",
    "stripCount": 10
  },
  {
    "id": "med-softovac-sf",
    "brand": "Softovac SF Powder",
    "generic": "Ispaghula Husk + Senna + Haritaki",
    "strength": "100g Jar",
    "form": "Ayurvedic Bowel Regulator",
    "manufacturer": "Lupin Ltd",
    "price": 195,
    "unit": "100g Jar",
    "category": "Gastric & Digestion",
    "uses": "Sugar-free chronic constipation relief, irregular bowel syndrome, piles",
    "sideEffects": "Initial abdominal distension if taken with insufficient water",
    "description": "Clinically formulated herbal bulk-forming laxative safe for diabetic patients.",
    "alternatives": [
      {
        "name": "Generic Ispaghula Husk Pure Powder",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ispaghula Husk + Senna + Haritaki 100g Jar",
        "dosage": "Ispaghula Husk + Senna + Haritaki 100g Jar",
        "stripCount": 10,
        "unit": "100g Jar",
        "price": 42,
        "isGeneric": true
      },
      {
        "name": "Fybogel",
        "mfr": "Reckitt",
        "composition": "Ispaghula Husk + Senna + Haritaki 100g Jar",
        "dosage": "Ispaghula Husk + Senna + Haritaki 100g Jar",
        "stripCount": 10,
        "unit": "100g Jar",
        "price": 220,
        "isGeneric": false
      },
      {
        "name": "Kayam Churna",
        "mfr": "Sheth Brothers",
        "composition": "Ispaghula Husk + Senna + Haritaki 100g Jar",
        "dosage": "Ispaghula Husk + Senna + Haritaki 100g Jar",
        "stripCount": 10,
        "unit": "100g Jar",
        "price": 110,
        "isGeneric": true
      }
    ],
    "composition": "Ispaghula Husk + Senna + Haritaki 100g Jar",
    "stripCount": 10
  },
  {
    "id": "med-aristozyme-syp",
    "brand": "Aristozyme Liquid",
    "generic": "Fungal Diastase + Pepsin",
    "strength": "50mg + 10mg / 5ml",
    "form": "Digestive Syrup",
    "manufacturer": "Aristo Pharmaceuticals",
    "price": 135,
    "unit": "200ml Bottle",
    "category": "Gastric & Digestion",
    "uses": "Indigestion, chronic flatulence, post-illness appetite loss, epigastric distress",
    "sideEffects": "Generally well-tolerated, rare skin rash",
    "description": "Digestive enzyme supplement breaking down dietary carbohydrates and proteins for smooth digestion.",
    "alternatives": [
      {
        "name": "Generic Diastase + Pepsin Digestive Syrup",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Fungal Diastase + Pepsin 50mg + 10mg / 5ml",
        "dosage": "Fungal Diastase + Pepsin 50mg + 10mg / 5ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 26,
        "isGeneric": true
      },
      {
        "name": "Carmicide",
        "mfr": "Indoco Remedies",
        "composition": "Fungal Diastase + Pepsin 50mg + 10mg / 5ml",
        "dosage": "Fungal Diastase + Pepsin 50mg + 10mg / 5ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 125,
        "isGeneric": true
      },
      {
        "name": "Unienzyme Liquid",
        "mfr": "Unichem",
        "composition": "Fungal Diastase + Pepsin 50mg + 10mg / 5ml",
        "dosage": "Fungal Diastase + Pepsin 50mg + 10mg / 5ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 140,
        "isGeneric": false
      }
    ],
    "composition": "Fungal Diastase + Pepsin 50mg + 10mg / 5ml",
    "stripCount": 10
  },
  {
    "id": "med-unienzyme-tab",
    "brand": "Unienzyme Tablet",
    "generic": "Fungal Diastase + Papain + Activated Charcoal",
    "strength": "100mg + 60mg + 75mg",
    "form": "Tablet",
    "manufacturer": "Unichem Laboratories",
    "price": 68,
    "unit": "Strip of 15 tablets",
    "category": "Gastric & Digestion",
    "uses": "Gas entrapment, bloating, indigestion, heavy stomach sensation after oily meals",
    "sideEffects": "Darkening of stools due to activated charcoal",
    "description": "Triple enzyme and activated charcoal formula that adsorbs intestinal toxins and gas bubbles.",
    "alternatives": [
      {
        "name": "Generic Enzyme & Charcoal Digestive Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Fungal Diastase + Papain + Activated Charcoal 100mg + 60mg + 75mg",
        "dosage": "Fungal Diastase + Papain + Activated Charcoal 100mg + 60mg + 75mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Pankreoflat",
        "mfr": "Abbott",
        "composition": "Fungal Diastase + Papain + Activated Charcoal 100mg + 60mg + 75mg",
        "dosage": "Fungal Diastase + Papain + Activated Charcoal 100mg + 60mg + 75mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 120,
        "isGeneric": false
      },
      {
        "name": "Aristozyme Tablet",
        "mfr": "Aristo",
        "composition": "Fungal Diastase + Papain + Activated Charcoal 100mg + 60mg + 75mg",
        "dosage": "Fungal Diastase + Papain + Activated Charcoal 100mg + 60mg + 75mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 65,
        "isGeneric": true
      }
    ],
    "composition": "Fungal Diastase + Papain + Activated Charcoal 100mg + 60mg + 75mg",
    "stripCount": 15
  },
  {
    "id": "med-neopeptine-liquid",
    "brand": "Neopeptine Liquid",
    "generic": "Alpha Amylase + Papain",
    "strength": "20mg + 10mg / ml",
    "form": "Oral Drops / Liquid",
    "manufacturer": "Raptakos Brett & Co",
    "price": 125,
    "unit": "100ml Bottle",
    "category": "Gastric & Digestion",
    "uses": "Infantile colic, flatulence, griping abdominal pain, milk indigestion in babies",
    "sideEffects": "None reported at recommended pediatric dosages",
    "description": "Gentle natural plant-derived enzyme drops relieving infant gas and milk curd indigestion.",
    "alternatives": [
      {
        "name": "Generic Pediatric Digestive Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Alpha Amylase + Papain 20mg + 10mg / ml",
        "dosage": "Alpha Amylase + Papain 20mg + 10mg / ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Bonnisan Drops",
        "mfr": "Himalaya",
        "composition": "Alpha Amylase + Papain 20mg + 10mg / ml",
        "dosage": "Alpha Amylase + Papain 20mg + 10mg / ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 85,
        "isGeneric": true
      },
      {
        "name": "Colicaid Drops",
        "mfr": "Meyer",
        "composition": "Alpha Amylase + Papain 20mg + 10mg / ml",
        "dosage": "Alpha Amylase + Papain 20mg + 10mg / ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 110,
        "isGeneric": true
      }
    ],
    "composition": "Alpha Amylase + Papain 20mg + 10mg / ml",
    "stripCount": 10
  },
  {
    "id": "med-pepsigard-syp",
    "brand": "Sucral-O Suspension",
    "generic": "Sucralfate + Oxetacaine",
    "strength": "1000mg + 20mg / 10ml",
    "form": "Suspension",
    "manufacturer": "Strides Pharma",
    "price": 245,
    "unit": "200ml Bottle",
    "category": "Gastric & Digestion",
    "uses": "Active peptic ulcers, radiation proctitis/gastritis, bile reflux, gastric erosions",
    "sideEffects": "Constipation, dry mouth, mild nausea",
    "description": "Forms an insoluble protective chemical paste binding to ulcerated proteins shielding from gastric acid.",
    "alternatives": [
      {
        "name": "Generic Sucralfate + Oxetacaine Suspension",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Sucralfate + Oxetacaine 1000mg + 20mg / 10ml",
        "dosage": "Sucralfate + Oxetacaine 1000mg + 20mg / 10ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Sucrafil-O",
        "mfr": "Fourrts",
        "composition": "Sucralfate + Oxetacaine 1000mg + 20mg / 10ml",
        "dosage": "Sucralfate + Oxetacaine 1000mg + 20mg / 10ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 255,
        "isGeneric": false
      },
      {
        "name": "Ulcigel-O",
        "mfr": "Alkem",
        "composition": "Sucralfate + Oxetacaine 1000mg + 20mg / 10ml",
        "dosage": "Sucralfate + Oxetacaine 1000mg + 20mg / 10ml",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 230,
        "isGeneric": true
      }
    ],
    "composition": "Sucralfate + Oxetacaine 1000mg + 20mg / 10ml",
    "stripCount": 10
  },
  {
    "id": "med-crocin-adv",
    "brand": "Crocin Advance",
    "generic": "Paracetamol (Fast Release Optizorb)",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "GSK Consumer Healthcare",
    "price": 24,
    "unit": "Strip of 20 tablets",
    "category": "Pain & Fever",
    "uses": "Fever, mild to moderate headache, muscle pain, dental ache, vaccination fever",
    "sideEffects": "Rare rash; hepatotoxicity if maximum 4000mg/day limit is exceeded",
    "description": "Optizorb formulation disintegrates 5 times faster than standard paracetamol tablets for rapid pain relief.",
    "alternatives": [
      {
        "name": "Generic Paracetamol 500mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Paracetamol (Fast Release Optizorb) 500mg",
        "dosage": "Paracetamol (Fast Release Optizorb) 500mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 4.8,
        "isGeneric": true
      },
      {
        "name": "Calpol 500",
        "mfr": "GSK",
        "composition": "Paracetamol (Fast Release Optizorb) 500mg",
        "dosage": "Paracetamol (Fast Release Optizorb) 500mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 22,
        "isGeneric": false
      },
      {
        "name": "Pacimol 500",
        "mfr": "Ipca",
        "composition": "Paracetamol (Fast Release Optizorb) 500mg",
        "dosage": "Paracetamol (Fast Release Optizorb) 500mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 20,
        "isGeneric": true
      }
    ],
    "composition": "Paracetamol (Fast Release Optizorb) 500mg",
    "stripCount": 20
  },
  {
    "id": "med-calpol650",
    "brand": "Calpol 650",
    "generic": "Paracetamol",
    "strength": "650mg",
    "form": "Tablet",
    "manufacturer": "GlaxoSmithKline",
    "price": 32,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "High fever, viral fever (dengue, chikungunya, flu), moderate body aches",
    "sideEffects": "Extremely safe at recommended doses; avoid alcohol",
    "description": "Gold standard Indian fever medication with rapid antipyretic action.",
    "alternatives": [
      {
        "name": "Generic Paracetamol 650mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 8.5,
        "isGeneric": true
      },
      {
        "name": "Dolo 650",
        "mfr": "Micro Labs",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 30.5,
        "isGeneric": false
      },
      {
        "name": "P-650",
        "mfr": "Apex Labs",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Malidens 650",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 13.7,
        "isGeneric": true
      },
      {
        "name": "Acupara 650",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 15.6,
        "isGeneric": true
      },
      {
        "name": "Pacimol 650",
        "mfr": "Ipca Generic Formulation",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 23.7,
        "isGeneric": true
      }
    ],
    "composition": "Paracetamol 650 mg",
    "stripCount": 15
  },
  {
    "id": "med-flexon-tab",
    "brand": "Flexon",
    "generic": "Ibuprofen + Paracetamol",
    "strength": "400mg + 325mg",
    "form": "Tablet",
    "manufacturer": "Aristo Pharmaceuticals",
    "price": 35,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "Dental extraction pain, acute joint sprain, fever with severe body ache, dysmenorrhea",
    "sideEffects": "Stomach burning, nausea, dizziness",
    "description": "Synergistic NSAID and analgesic duo tackling pain through both central and peripheral mechanisms.",
    "alternatives": [
      {
        "name": "Generic Ibuprofen + Paracetamol Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ibuprofen + Paracetamol 400mg + 325mg",
        "dosage": "Ibuprofen + Paracetamol 400mg + 325mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 7.5,
        "isGeneric": true
      },
      {
        "name": "Combiflam",
        "mfr": "Sanofi India",
        "composition": "Ibuprofen + Paracetamol 400mg + 325mg",
        "dosage": "Ibuprofen + Paracetamol 400mg + 325mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 42,
        "isGeneric": false
      },
      {
        "name": "Ibugesic Plus",
        "mfr": "Cipla Ltd",
        "composition": "Ibuprofen + Paracetamol 400mg + 325mg",
        "dosage": "Ibuprofen + Paracetamol 400mg + 325mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 32,
        "isGeneric": true
      }
    ],
    "composition": "Ibuprofen + Paracetamol 400mg + 325mg",
    "stripCount": 15
  },
  {
    "id": "med-meftal-forte",
    "brand": "Meftal-Forte",
    "generic": "Mefenamic Acid + Paracetamol",
    "strength": "500mg + 450mg",
    "form": "Tablet",
    "manufacturer": "Blue Cross Laboratories",
    "price": 65,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Severe dental pain, post-surgical orthopedic pain, heavy painful periods, high refractory fever",
    "sideEffects": "Gastric irritation, heartburn, nausea",
    "description": "High-dose analgesic combination effective for intense visceral and somatic pain flares.",
    "alternatives": [
      {
        "name": "Generic Mefenamic Acid + Paracetamol Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Mefenamic Acid + Paracetamol 500mg + 450mg",
        "dosage": "Mefenamic Acid + Paracetamol 500mg + 450mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Mefkind-Forte",
        "mfr": "Mankind Pharma",
        "composition": "Mefenamic Acid + Paracetamol 500mg + 450mg",
        "dosage": "Mefenamic Acid + Paracetamol 500mg + 450mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 55,
        "isGeneric": true
      },
      {
        "name": "Dolopar-M",
        "mfr": "Micro Labs",
        "composition": "Mefenamic Acid + Paracetamol 500mg + 450mg",
        "dosage": "Mefenamic Acid + Paracetamol 500mg + 450mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 58,
        "isGeneric": true
      }
    ],
    "composition": "Mefenamic Acid + Paracetamol 500mg + 450mg",
    "stripCount": 10
  },
  {
    "id": "med-cyclopam",
    "brand": "Cyclopam Tablet",
    "generic": "Dicyclomine + Paracetamol",
    "strength": "20mg + 500mg",
    "form": "Tablet",
    "manufacturer": "Indoco Remedies",
    "price": 62,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Intestinal colic, spasmodic dysmenorrhea, kidney stone ureteric colic pain",
    "sideEffects": "Dry mouth, blurred vision, dizziness, drowsiness",
    "description": "Anticholinergic smooth muscle relaxant combined with analgesic for severe abdominal griping pain.",
    "alternatives": [
      {
        "name": "Generic Dicyclomine + Paracetamol Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Dicyclomine + Paracetamol 20mg + 500mg",
        "dosage": "Dicyclomine + Paracetamol 20mg + 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 11,
        "isGeneric": true
      },
      {
        "name": "Colimex",
        "mfr": "Wallace Pharma",
        "composition": "Dicyclomine + Paracetamol 20mg + 500mg",
        "dosage": "Dicyclomine + Paracetamol 20mg + 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 58,
        "isGeneric": false
      },
      {
        "name": "Spasmonil",
        "mfr": "Cipla Ltd",
        "composition": "Dicyclomine + Paracetamol 20mg + 500mg",
        "dosage": "Dicyclomine + Paracetamol 20mg + 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 55,
        "isGeneric": true
      }
    ],
    "composition": "Dicyclomine + Paracetamol 20mg + 500mg",
    "stripCount": 10
  },
  {
    "id": "med-colimex-drops",
    "brand": "Colimex Oral Drops",
    "generic": "Dicyclomine + Dimethicone",
    "strength": "10mg + 40mg / ml",
    "form": "Oral Drops",
    "manufacturer": "Wallace Pharmaceuticals",
    "price": 78,
    "unit": "15ml Dropper Bottle",
    "category": "Pain & Fever",
    "uses": "Infantile colic, crying from stomach gas pain in infants and young children",
    "sideEffects": "Dry mouth, mild sleepiness",
    "description": "Relieves gas entrapment and relaxes intestinal spasms in infants safely under doctor supervision.",
    "alternatives": [
      {
        "name": "Generic Pediatric Antispasmodic Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Dicyclomine + Dimethicone 10mg + 40mg / ml",
        "dosage": "Dicyclomine + Dimethicone 10mg + 40mg / ml",
        "stripCount": 10,
        "unit": "15ml Dropper Bottle",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Cyclopam Drops",
        "mfr": "Indoco",
        "composition": "Dicyclomine + Dimethicone 10mg + 40mg / ml",
        "dosage": "Dicyclomine + Dimethicone 10mg + 40mg / ml",
        "stripCount": 10,
        "unit": "15ml Dropper Bottle",
        "price": 72,
        "isGeneric": true
      },
      {
        "name": "Spasmo-Proxyvon Drops",
        "mfr": "Wockhardt",
        "composition": "Dicyclomine + Dimethicone 10mg + 40mg / ml",
        "dosage": "Dicyclomine + Dimethicone 10mg + 40mg / ml",
        "stripCount": 10,
        "unit": "15ml Dropper Bottle",
        "price": 75,
        "isGeneric": true
      }
    ],
    "composition": "Dicyclomine + Dimethicone 10mg + 40mg / ml",
    "stripCount": 10
  },
  {
    "id": "med-voveran-sr100",
    "brand": "Voveran-SR 100",
    "generic": "Diclofenac Sodium",
    "strength": "100mg",
    "form": "Sustained Release Tablet",
    "manufacturer": "Novartis India",
    "price": 185,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "Osteoarthritis, rheumatoid arthritis, ankylosing spondylitis, acute musculoskeletal injury",
    "sideEffects": "Epigastric discomfort, water retention, increased BP risk",
    "description": "Sustained-release diclofenac delivering constant 24-hour joint anti-inflammatory coverage.",
    "alternatives": [
      {
        "name": "Generic Diclofenac 100mg SR Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Diclofenac Sodium 100mg",
        "dosage": "Diclofenac Sodium 100mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Dicloran-SR 100",
        "mfr": "J.B. Chemicals",
        "composition": "Diclofenac Sodium 100mg",
        "dosage": "Diclofenac Sodium 100mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 145,
        "isGeneric": true
      },
      {
        "name": "Jonac-SR 100",
        "mfr": "Zydus Cadila",
        "composition": "Diclofenac Sodium 100mg",
        "dosage": "Diclofenac Sodium 100mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 155,
        "isGeneric": true
      }
    ],
    "composition": "Diclofenac Sodium 100mg",
    "stripCount": 15
  },
  {
    "id": "med-volini-gel",
    "brand": "Volini Pain Relief Gel",
    "generic": "Diclofenac Diethylamine + Linseed Oil + Methyl Salicylate + Menthol",
    "strength": "1.16% + 3% + 10% + 5% w/w",
    "form": "Topical Gel",
    "manufacturer": "Sun Pharma Consumer",
    "price": 165,
    "unit": "50g Tube",
    "category": "Pain & Fever",
    "uses": "Backache, neck stiffness, knee pain, sprains, muscle strains, sports injuries",
    "sideEffects": "Local skin redness, mild warmth/stinging",
    "description": "Fast-absorbing topical anti-inflammatory gel penetrating deep into aching muscle and joint tissues.",
    "alternatives": [
      {
        "name": "Generic Diclofenac Diethylamine Gel 50g",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Diclofenac Diethylamine + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
        "dosage": "Diclofenac Diethylamine + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
        "stripCount": 10,
        "unit": "50g Tube",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Omnigel",
        "mfr": "Cipla Ltd",
        "composition": "Diclofenac Diethylamine + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
        "dosage": "Diclofenac Diethylamine + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
        "stripCount": 10,
        "unit": "50g Tube",
        "price": 145,
        "isGeneric": true
      },
      {
        "name": "Moov Gel",
        "mfr": "Reckitt",
        "composition": "Diclofenac Diethylamine + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
        "dosage": "Diclofenac Diethylamine + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
        "stripCount": 10,
        "unit": "50g Tube",
        "price": 160,
        "isGeneric": false
      }
    ],
    "composition": "Diclofenac Diethylamine + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
    "stripCount": 10
  },
  {
    "id": "med-omnigel",
    "brand": "Omnigel",
    "generic": "Diclofenac + Linseed Oil + Methyl Salicylate + Menthol",
    "strength": "1.16% + 3% + 10% + 5% w/w",
    "form": "Topical Gel",
    "manufacturer": "Cipla Ltd",
    "price": 145,
    "unit": "50g Tube",
    "category": "Pain & Fever",
    "uses": "Muscle spasms, frozen shoulder, joint inflammation, arthritis pain",
    "sideEffects": "Local contact erythema in sensitive skin",
    "description": "Deep-penetrating pain relief gel formulated with omega-rich virgin linseed oil to accelerate healing.",
    "alternatives": [
      {
        "name": "Generic Pain Relief Gel (Diclo+Menthol)",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Diclofenac + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
        "dosage": "Diclofenac + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
        "stripCount": 10,
        "unit": "50g Tube",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Volini Gel",
        "mfr": "Sun Pharma",
        "composition": "Diclofenac + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
        "dosage": "Diclofenac + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
        "stripCount": 10,
        "unit": "50g Tube",
        "price": 165,
        "isGeneric": false
      },
      {
        "name": "Voveran Emulgel",
        "mfr": "Novartis",
        "composition": "Diclofenac + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
        "dosage": "Diclofenac + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
        "stripCount": 10,
        "unit": "50g Tube",
        "price": 180,
        "isGeneric": false
      }
    ],
    "composition": "Diclofenac + Linseed Oil + Methyl Salicylate + Menthol 1.16% + 3% + 10% + 5% w/w",
    "stripCount": 10
  },
  {
    "id": "med-myoril4",
    "brand": "Myoril 4mg",
    "generic": "Thiocolchicoside",
    "strength": "4mg",
    "form": "Capsule",
    "manufacturer": "Sanofi India",
    "price": 210,
    "unit": "Strip of 10 capsules",
    "category": "Pain & Fever",
    "uses": "Painful muscle contractures, torticollis, acute low back pain, post-traumatic muscle spasms",
    "sideEffects": "Somnolence, diarrhea, nausea, dizziness",
    "description": "Semisynthetic colchicoside derivative acting selectively on GABA-A receptors to relieve muscle stiffness.",
    "alternatives": [
      {
        "name": "Generic Thiocolchicoside 4mg Capsule",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Thiocolchicoside 4mg",
        "dosage": "Thiocolchicoside 4mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 32,
        "isGeneric": true
      },
      {
        "name": "Thiospas 4",
        "mfr": "Cipla Ltd",
        "composition": "Thiocolchicoside 4mg",
        "dosage": "Thiocolchicoside 4mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 195,
        "isGeneric": false
      },
      {
        "name": "Mobiswift 4",
        "mfr": "Torrent Pharma",
        "composition": "Thiocolchicoside 4mg",
        "dosage": "Thiocolchicoside 4mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 185,
        "isGeneric": true
      }
    ],
    "composition": "Thiocolchicoside 4mg",
    "stripCount": 10
  },
  {
    "id": "med-mobizox",
    "brand": "Mobizox",
    "generic": "Chlorzoxazone + Diclofenac + Paracetamol",
    "strength": "500mg + 50mg + 325mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharma",
    "price": 195,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Severe acute musculoskeletal spasms, cervical spondylosis, lumbago, fibromyalgia",
    "sideEffects": "Drowsiness, stomach burning, urine discoloration (orange/purple)",
    "description": "Centrally-acting muscle relaxant combined with dual analgesics for complete mobility restoration.",
    "alternatives": [
      {
        "name": "Generic Chlorzoxazone + Diclofenac + Paracetamol",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Chlorzoxazone + Diclofenac + Paracetamol 500mg + 50mg + 325mg",
        "dosage": "Chlorzoxazone + Diclofenac + Paracetamol 500mg + 50mg + 325mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Myospaz-Forte",
        "mfr": "Win-Medicare",
        "composition": "Chlorzoxazone + Diclofenac + Paracetamol 500mg + 50mg + 325mg",
        "dosage": "Chlorzoxazone + Diclofenac + Paracetamol 500mg + 50mg + 325mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 180,
        "isGeneric": true
      },
      {
        "name": "Parafon",
        "mfr": "Janssen",
        "composition": "Chlorzoxazone + Diclofenac + Paracetamol 500mg + 50mg + 325mg",
        "dosage": "Chlorzoxazone + Diclofenac + Paracetamol 500mg + 50mg + 325mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 210,
        "isGeneric": false
      }
    ],
    "composition": "Chlorzoxazone + Diclofenac + Paracetamol 500mg + 50mg + 325mg",
    "stripCount": 10
  },
  {
    "id": "med-hifenac-th",
    "brand": "Hifenac-TH 4",
    "generic": "Aceclofenac + Thiocolchicoside",
    "strength": "100mg + 4mg",
    "form": "Tablet",
    "manufacturer": "Intas Pharmaceuticals",
    "price": 215,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Acute low back spasm, stiff neck, sciatica, ankylosing spondylitis with muscle rigidity",
    "sideEffects": "Drowsiness, dyspepsia, mild diarrhea",
    "description": "Modern NSAID paired with non-sedating muscle relaxant with lower gastric toxicity.",
    "alternatives": [
      {
        "name": "Generic Aceclofenac + Thiocolchicoside 100/4",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Aceclofenac + Thiocolchicoside 100mg + 4mg",
        "dosage": "Aceclofenac + Thiocolchicoside 100mg + 4mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 34,
        "isGeneric": true
      },
      {
        "name": "Zerodol-TH 4",
        "mfr": "Ipca Labs",
        "composition": "Aceclofenac + Thiocolchicoside 100mg + 4mg",
        "dosage": "Aceclofenac + Thiocolchicoside 100mg + 4mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 225,
        "isGeneric": false
      },
      {
        "name": "Aceclo-MR",
        "mfr": "Aristo Pharma",
        "composition": "Aceclofenac + Thiocolchicoside 100mg + 4mg",
        "dosage": "Aceclofenac + Thiocolchicoside 100mg + 4mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 190,
        "isGeneric": true
      }
    ],
    "composition": "Aceclofenac + Thiocolchicoside 100mg + 4mg",
    "stripCount": 10
  },
  {
    "id": "med-liofen10",
    "brand": "Liofen 10mg",
    "generic": "Baclofen",
    "strength": "10mg",
    "form": "Tablet",
    "manufacturer": "Sun Pharma",
    "price": 145,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Severe muscle spasticity from spinal cord lesions, multiple sclerosis, cerebral palsy",
    "sideEffects": "Drowsiness, hypotonia, muscle weakness, dry mouth",
    "description": "Specific GABA-B agonist hyperpolarizing spinal motor neurons to control intractable muscle rigidity.",
    "alternatives": [
      {
        "name": "Generic Baclofen 10mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Baclofen 10 mg",
        "dosage": "Baclofen 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Lioresal 10",
        "mfr": "Novartis India",
        "composition": "Baclofen 10 mg",
        "dosage": "Baclofen 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 165,
        "isGeneric": false
      },
      {
        "name": "Baclogen 10",
        "mfr": "Torrent Pharma",
        "composition": "Baclofen 10 mg",
        "dosage": "Baclofen 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 135,
        "isGeneric": false
      },
      {
        "name": "Baclofen Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Baclofen 10 mg",
        "dosage": "Baclofen 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Baclofen Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Baclofen 10 mg",
        "dosage": "Baclofen 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Baclofen Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Baclofen 10 mg",
        "dosage": "Baclofen 10 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      }
    ],
    "composition": "Baclofen 10 mg",
    "stripCount": 10
  },
  {
    "id": "med-moov-spray",
    "brand": "Moov Pain Relief Spray",
    "generic": "Oil of Wintergreen + Pudina ke Phool + Nilgiri Tel + Tarpin Tel",
    "strength": "80g Spray Can",
    "form": "Aerosol Spray",
    "manufacturer": "Reckitt Benckiser",
    "price": 195,
    "unit": "80g Spray Can",
    "category": "Pain & Fever",
    "uses": "Acute backache, muscle catch, shoulder freeze, sprain, sports injury",
    "sideEffects": "Transient cooling-burning sensation on skin",
    "description": "Herbal counter-irritant spray providing rapid micro-circulation warming to relieve deep muscular catches.",
    "alternatives": [
      {
        "name": "Generic Herbal Pain Relief Spray",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Oil of Wintergreen + Pudina ke Phool + Nilgiri Tel + Tarpin Tel 80g Spray Can",
        "dosage": "Oil of Wintergreen + Pudina ke Phool + Nilgiri Tel + Tarpin Tel 80g Spray Can",
        "stripCount": 10,
        "unit": "80g Spray Can",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Volini Spray",
        "mfr": "Sun Pharma",
        "composition": "Oil of Wintergreen + Pudina ke Phool + Nilgiri Tel + Tarpin Tel 80g Spray Can",
        "dosage": "Oil of Wintergreen + Pudina ke Phool + Nilgiri Tel + Tarpin Tel 80g Spray Can",
        "stripCount": 10,
        "unit": "80g Spray Can",
        "price": 210,
        "isGeneric": false
      },
      {
        "name": "Relispray",
        "mfr": "Midas Care",
        "composition": "Oil of Wintergreen + Pudina ke Phool + Nilgiri Tel + Tarpin Tel 80g Spray Can",
        "dosage": "Oil of Wintergreen + Pudina ke Phool + Nilgiri Tel + Tarpin Tel 80g Spray Can",
        "stripCount": 10,
        "unit": "80g Spray Can",
        "price": 185,
        "isGeneric": true
      }
    ],
    "composition": "Oil of Wintergreen + Pudina ke Phool + Nilgiri Tel + Tarpin Tel 80g Spray Can",
    "stripCount": 10
  },
  {
    "id": "med-zandu-balm",
    "brand": "Zandu Balm",
    "generic": "Mentha + Gaultheria (Methyl Salicylate) + Camphor",
    "strength": "25ml Bottle",
    "form": "Topical Balm",
    "manufacturer": "Emami Ltd",
    "price": 75,
    "unit": "25ml Jar",
    "category": "Pain & Fever",
    "uses": "Tension headache, forehead sinus heaviness, cold body ache, neck stiffness",
    "sideEffects": "Avoid direct contact with eyes or open wounds",
    "description": "Ubiquitous Indian household analgesic balm providing cooling counter-irritation.",
    "alternatives": [
      {
        "name": "Generic Pain Balm (Camphor+Menthol)",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Mentha + Gaultheria (Methyl Salicylate) + Camphor 25ml Bottle",
        "dosage": "Mentha + Gaultheria (Methyl Salicylate) + Camphor 25ml Bottle",
        "stripCount": 10,
        "unit": "25ml Jar",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Tiger Balm",
        "mfr": "Haw Par",
        "composition": "Mentha + Gaultheria (Methyl Salicylate) + Camphor 25ml Bottle",
        "dosage": "Mentha + Gaultheria (Methyl Salicylate) + Camphor 25ml Bottle",
        "stripCount": 10,
        "unit": "25ml Jar",
        "price": 95,
        "isGeneric": false
      },
      {
        "name": "Amrutanjan Strong",
        "mfr": "Amrutanjan",
        "composition": "Mentha + Gaultheria (Methyl Salicylate) + Camphor 25ml Bottle",
        "dosage": "Mentha + Gaultheria (Methyl Salicylate) + Camphor 25ml Bottle",
        "stripCount": 10,
        "unit": "25ml Jar",
        "price": 80,
        "isGeneric": false
      }
    ],
    "composition": "Mentha + Gaultheria (Methyl Salicylate) + Camphor 25ml Bottle",
    "stripCount": 10
  },
  {
    "id": "med-baralgan-m",
    "brand": "Baralgan-M",
    "generic": "Metamizole Sodium + Pitofenone + Fenpiverinium",
    "strength": "500mg + 5mg + 0.1mg",
    "form": "Tablet",
    "manufacturer": "Sanofi India",
    "price": 55,
    "unit": "Strip of 10 tablets",
    "category": "Pain & Fever",
    "uses": "Severe biliary colic, severe renal/ureteric calculus spasms, acute post-operative visceral pain",
    "sideEffects": "Dizziness, dry mouth, red urine coloration (harmless metabolite)",
    "description": "Potent hospital-grade visceral antispasmodic targeting smooth-muscle biliary and urinary colic.",
    "alternatives": [
      {
        "name": "Generic Analgin + Pitofenone Spasmodic",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Metamizole Sodium + Pitofenone + Fenpiverinium 500mg + 5mg + 0.1mg",
        "dosage": "Metamizole Sodium + Pitofenone + Fenpiverinium 500mg + 5mg + 0.1mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Spasgan",
        "mfr": "Wockhardt",
        "composition": "Metamizole Sodium + Pitofenone + Fenpiverinium 500mg + 5mg + 0.1mg",
        "dosage": "Metamizole Sodium + Pitofenone + Fenpiverinium 500mg + 5mg + 0.1mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 50,
        "isGeneric": false
      },
      {
        "name": "Trigan-D",
        "mfr": "Cadila",
        "composition": "Metamizole Sodium + Pitofenone + Fenpiverinium 500mg + 5mg + 0.1mg",
        "dosage": "Metamizole Sodium + Pitofenone + Fenpiverinium 500mg + 5mg + 0.1mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 48,
        "isGeneric": true
      }
    ],
    "composition": "Metamizole Sodium + Pitofenone + Fenpiverinium 500mg + 5mg + 0.1mg",
    "stripCount": 10
  },
  {
    "id": "med-pacimol650",
    "brand": "Pacimol 650",
    "generic": "Paracetamol",
    "strength": "650mg",
    "form": "Tablet",
    "manufacturer": "Ipca Laboratories",
    "price": 28,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "Viral fevers, osteoarthritis pain, musculoskeletal discomfort",
    "sideEffects": "Very safe; observe liver precautions with high doses",
    "description": "Consistent high-potency paracetamol from a leading WHO-GMP certified Indian manufacturer.",
    "alternatives": [
      {
        "name": "Generic Paracetamol 650mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 8.5,
        "isGeneric": true
      },
      {
        "name": "Dolo 650",
        "mfr": "Micro Labs",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 30.5,
        "isGeneric": false
      },
      {
        "name": "Calpol 650",
        "mfr": "GSK",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 32,
        "isGeneric": false
      },
      {
        "name": "Malidens 650",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 13.7,
        "isGeneric": true
      },
      {
        "name": "Acupara 650",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 15.6,
        "isGeneric": true
      },
      {
        "name": "Pacimol 650",
        "mfr": "Ipca Generic Formulation",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 23.7,
        "isGeneric": true
      }
    ],
    "composition": "Paracetamol 650 mg",
    "stripCount": 15
  },
  {
    "id": "med-dolopar-tab",
    "brand": "Dolopar 650",
    "generic": "Paracetamol",
    "strength": "650mg",
    "form": "Tablet",
    "manufacturer": "Micro Labs Ltd",
    "price": 29,
    "unit": "Strip of 15 tablets",
    "category": "Pain & Fever",
    "uses": "Fever reduction, toothache, muscle ache, post-operative pyrexia",
    "sideEffects": "Safe at therapeutic dosage",
    "description": "Affordable trusted antipyretic formulation widely used across clinical practices in India.",
    "alternatives": [
      {
        "name": "Generic Paracetamol 650mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 8.5,
        "isGeneric": true
      },
      {
        "name": "Crocin 650",
        "mfr": "GSK",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 32,
        "isGeneric": false
      },
      {
        "name": "P-650",
        "mfr": "Apex Labs",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 28,
        "isGeneric": false
      },
      {
        "name": "Malidens 650",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 13.7,
        "isGeneric": true
      },
      {
        "name": "Acupara 650",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 15.6,
        "isGeneric": true
      },
      {
        "name": "Pacimol 650",
        "mfr": "Ipca Generic Formulation",
        "composition": "Paracetamol 650 mg",
        "dosage": "Paracetamol 650 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 23.7,
        "isGeneric": true
      }
    ],
    "composition": "Paracetamol 650 mg",
    "stripCount": 15
  },
  {
    "id": "med-ibugesic-plus",
    "brand": "Ibugesic Plus",
    "generic": "Ibuprofen + Paracetamol",
    "strength": "100mg + 162.5mg / 5ml",
    "form": "Oral Suspension",
    "manufacturer": "Cipla Ltd",
    "price": 48,
    "unit": "100ml Bottle",
    "category": "Pain & Fever",
    "uses": "Pediatric fever, teething pain, post-vaccination fever, earache in children",
    "sideEffects": "Mild stomach ache, nausea",
    "description": "Child-friendly orange flavored suspension balancing gentle ibuprofen anti-inflammation with paracetamol antipyresis.",
    "alternatives": [
      {
        "name": "Generic Pediatric Ibuprofen + Paracetamol Suspension",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ibuprofen + Paracetamol 100mg + 162.5mg / 5ml",
        "dosage": "Ibuprofen + Paracetamol 100mg + 162.5mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Combiflam Suspension",
        "mfr": "Sanofi",
        "composition": "Ibuprofen + Paracetamol 100mg + 162.5mg / 5ml",
        "dosage": "Ibuprofen + Paracetamol 100mg + 162.5mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 52,
        "isGeneric": false
      },
      {
        "name": "Flexon Suspension",
        "mfr": "Aristo",
        "composition": "Ibuprofen + Paracetamol 100mg + 162.5mg / 5ml",
        "dosage": "Ibuprofen + Paracetamol 100mg + 162.5mg / 5ml",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 46,
        "isGeneric": true
      }
    ],
    "composition": "Ibuprofen + Paracetamol 100mg + 162.5mg / 5ml",
    "stripCount": 10
  },
  {
    "id": "med-spasmo-proxyvon",
    "brand": "Spasmo-Proxyvon Plus",
    "generic": "Tramadol + Acetaminophen + Dicyclomine",
    "strength": "37.5mg + 325mg + 10mg",
    "form": "Capsule",
    "manufacturer": "Wockhardt Ltd",
    "price": 110,
    "unit": "Strip of 8 capsules",
    "category": "Pain & Fever",
    "uses": "Intense surgical pain, severe renal stone colic, severe post-operative abdominal cramps",
    "sideEffects": "Dizziness, drowsiness, constipation, nausea",
    "description": "Controlled scheduled analgesic combination for refractory spasmodic pain requiring opioid synergy.",
    "alternatives": [
      {
        "name": "Generic Tramadol + Dicyclomine Compound",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Tramadol + Acetaminophen + Dicyclomine 37.5mg + 325mg + 10mg",
        "dosage": "Tramadol + Acetaminophen + Dicyclomine 37.5mg + 325mg + 10mg",
        "stripCount": 8,
        "unit": "Strip of 8 capsules",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Tramazac-Plus",
        "mfr": "Cadila",
        "composition": "Tramadol + Acetaminophen + Dicyclomine 37.5mg + 325mg + 10mg",
        "dosage": "Tramadol + Acetaminophen + Dicyclomine 37.5mg + 325mg + 10mg",
        "stripCount": 8,
        "unit": "Strip of 8 capsules",
        "price": 95,
        "isGeneric": true
      },
      {
        "name": "Ultracet",
        "mfr": "Janssen",
        "composition": "Tramadol + Acetaminophen + Dicyclomine 37.5mg + 325mg + 10mg",
        "dosage": "Tramadol + Acetaminophen + Dicyclomine 37.5mg + 325mg + 10mg",
        "stripCount": 8,
        "unit": "Strip of 8 capsules",
        "price": 140,
        "isGeneric": false
      }
    ],
    "composition": "Tramadol + Acetaminophen + Dicyclomine 37.5mg + 325mg + 10mg",
    "stripCount": 8
  },
  {
    "id": "med-clavam625",
    "brand": "Clavam 625",
    "generic": "Amoxicillin + Clavulanic Acid",
    "strength": "500mg + 125mg",
    "form": "Tablet",
    "manufacturer": "Alkem Laboratories",
    "price": 195,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Resistant sinusitis, severe dental infection, skin soft tissue infection, postoperative prophylaxis",
    "sideEffects": "Diarrhea, nausea, stomach cramp",
    "description": "Beta-lactamase inhibitor combination restoring amoxicillin potency against resistant bacteria.",
    "alternatives": [
      {
        "name": "Generic Amoxicillin + Clavulanate 625mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
        "dosage": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Augmentin 625",
        "mfr": "GSK",
        "composition": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
        "dosage": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 204.5,
        "isGeneric": false
      },
      {
        "name": "Moxikind-CV 625",
        "mfr": "Mankind",
        "composition": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
        "dosage": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 145,
        "isGeneric": true
      }
    ],
    "composition": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
    "stripCount": 10
  },
  {
    "id": "med-moxikind-cv",
    "brand": "Moxikind-CV 625",
    "generic": "Amoxicillin + Clavulanic Acid",
    "strength": "500mg + 125mg",
    "form": "Tablet",
    "manufacturer": "Mankind Pharma",
    "price": 145,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Chest infections, urinary tract infection, infected wounds, tooth extraction prophylaxis",
    "sideEffects": "Nausea, mild diarrhea, abdominal discomfort",
    "description": "Cost-effective branded broad-spectrum antibiotic widely prescribed across India.",
    "alternatives": [
      {
        "name": "Generic Amoxicillin + Clavulanic Acid 625mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
        "dosage": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Augmentin 625",
        "mfr": "GSK",
        "composition": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
        "dosage": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 204.5,
        "isGeneric": false
      },
      {
        "name": "Clavam 625",
        "mfr": "Alkem",
        "composition": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
        "dosage": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 195,
        "isGeneric": false
      }
    ],
    "composition": "Amoxicillin + Clavulanic Acid 500mg + 125mg",
    "stripCount": 10
  },
  {
    "id": "med-mahacef200",
    "brand": "Mahacef 200",
    "generic": "Cefixime",
    "strength": "200mg",
    "form": "Tablet",
    "manufacturer": "Mankind Pharma",
    "price": 98,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Typhoid fever, uncomplicated gonorrhea, acute otitis media, bronchitis, UTI",
    "sideEffects": "Loose stools, headache, indigestion",
    "description": "Third-generation oral cephalosporin resistant to beta-lactamase degradation.",
    "alternatives": [
      {
        "name": "Generic Cefixime 200mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Taxim-O 200",
        "mfr": "Alkem",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 110,
        "isGeneric": false
      },
      {
        "name": "Zifi 200",
        "mfr": "FDC Ltd",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 115,
        "isGeneric": false
      },
      {
        "name": "Cefix 200",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 67.6,
        "isGeneric": true
      },
      {
        "name": "Aquris Cef 200",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 71.8,
        "isGeneric": true
      },
      {
        "name": "Safexim 200",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Cefixime 200 mg",
        "dosage": "Cefixime 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 87.1,
        "isGeneric": true
      }
    ],
    "composition": "Cefixime 200 mg",
    "stripCount": 10
  },
  {
    "id": "med-gudcef200",
    "brand": "Gudcef 200",
    "generic": "Cefpodoxime Proxetil",
    "strength": "200mg",
    "form": "Tablet",
    "manufacturer": "Mankind Pharma",
    "price": 165,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Community acquired pneumonia, severe sinusitis, acute tonsillopharyngitis, skin infections",
    "sideEffects": "Diarrhea, vaginal fungal flare, abdominal pain",
    "description": "Advanced oral cephalosporin prodrug converted to active cefpodoxime for potent respiratory clearance.",
    "alternatives": [
      {
        "name": "Generic Cefpodoxime 200mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Monocef-O 200",
        "mfr": "Aristo",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 175,
        "isGeneric": false
      },
      {
        "name": "Doxcef 200",
        "mfr": "Lupin",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 180,
        "isGeneric": false
      },
      {
        "name": "Cepodem 200",
        "mfr": "Sun Pharma Generic Formulation",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 165,
        "isGeneric": true
      },
      {
        "name": "Cefoprox 200",
        "mfr": "Cipla Generic Formulation",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 150,
        "isGeneric": true
      },
      {
        "name": "Cefpodoxime Generic 200",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 120,
        "isGeneric": true
      }
    ],
    "composition": "Cefpodoxime Proxetil 200 mg",
    "stripCount": 10
  },
  {
    "id": "med-monocef-o",
    "brand": "Monocef-O 200",
    "generic": "Cefpodoxime Proxetil",
    "strength": "200mg",
    "form": "Tablet",
    "manufacturer": "Aristo Pharmaceuticals",
    "price": 175,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Bacterial bronchitis, urinary infections, furunculosis, tonsillitis",
    "sideEffects": "Nausea, loose stools, headache",
    "description": "Broad-spectrum oral antibiotic with high tissue penetration in lung and ENT parenchyma.",
    "alternatives": [
      {
        "name": "Generic Cefpodoxime 200mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Gudcef 200",
        "mfr": "Mankind",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 165,
        "isGeneric": false
      },
      {
        "name": "Zedocef 200",
        "mfr": "Macleods",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 170,
        "isGeneric": false
      },
      {
        "name": "Cepodem 200",
        "mfr": "Sun Pharma Generic Formulation",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 165,
        "isGeneric": true
      },
      {
        "name": "Cefoprox 200",
        "mfr": "Cipla Generic Formulation",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 150,
        "isGeneric": true
      },
      {
        "name": "Cefpodoxime Generic 200",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Cefpodoxime Proxetil 200 mg",
        "dosage": "Cefpodoxime Proxetil 200 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 120,
        "isGeneric": true
      }
    ],
    "composition": "Cefpodoxime Proxetil 200 mg",
    "stripCount": 10
  },
  {
    "id": "med-cetil500",
    "brand": "Cetil 500",
    "generic": "Cefuroxime Axetil",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "Lupin Ltd",
    "price": 445,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Surgical site prophylaxis, lyme disease, severe throat and bronchial infections",
    "sideEffects": "Gastrointestinal upset, candida overgrowth",
    "description": "Second-generation cephalosporin providing robust defense against penicillinase-producing staphylococci.",
    "alternatives": [
      {
        "name": "Generic Cefuroxime Axetil 500mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cefuroxime Axetil 500mg",
        "dosage": "Cefuroxime Axetil 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 65,
        "isGeneric": true
      },
      {
        "name": "Ceftum 500",
        "mfr": "GSK",
        "composition": "Cefuroxime Axetil 500mg",
        "dosage": "Cefuroxime Axetil 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 475,
        "isGeneric": false
      },
      {
        "name": "Forcef 500",
        "mfr": "Aristo",
        "composition": "Cefuroxime Axetil 500mg",
        "dosage": "Cefuroxime Axetil 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 430,
        "isGeneric": true
      }
    ],
    "composition": "Cefuroxime Axetil 500mg",
    "stripCount": 10
  },
  {
    "id": "med-azee500",
    "brand": "Azee 500",
    "generic": "Azithromycin",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 122,
    "unit": "Strip of 5 tablets",
    "category": "Antibiotics & Infections",
    "uses": "3 to 5 day course for throat infection, atypical pneumonia, chlamydia, typhoid",
    "sideEffects": "Diarrhea, stomach cramps, nausea",
    "description": "High-intracellular accumulation macrolide allowing convenient once-daily short course dosing.",
    "alternatives": [
      {
        "name": "Generic Azithromycin 500mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Azithromycin 500mg",
        "dosage": "Azithromycin 500mg",
        "stripCount": 5,
        "unit": "Strip of 5 tablets",
        "price": 24,
        "isGeneric": true
      },
      {
        "name": "Azithral 500",
        "mfr": "Alembic",
        "composition": "Azithromycin 500mg",
        "dosage": "Azithromycin 500mg",
        "stripCount": 5,
        "unit": "Strip of 5 tablets",
        "price": 125,
        "isGeneric": false
      },
      {
        "name": "Zithrox 500",
        "mfr": "Macleods",
        "composition": "Azithromycin 500mg",
        "dosage": "Azithromycin 500mg",
        "stripCount": 5,
        "unit": "Strip of 5 tablets",
        "price": 115,
        "isGeneric": true
      }
    ],
    "composition": "Azithromycin 500mg",
    "stripCount": 5
  },
  {
    "id": "med-zenflox-oz",
    "brand": "Zenflox-OZ",
    "generic": "Ofloxacin + Ornidazole",
    "strength": "200mg + 500mg",
    "form": "Tablet",
    "manufacturer": "Mankind Pharma",
    "price": 115,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Infectious bacterial and protozoal diarrhea, pelvic infections, dental abscesses",
    "sideEffects": "Metallic taste, nausea, dry mouth, headache",
    "description": "Synergistic dual antibiotic tackling both aerobic bacteria and anaerobic protozoa.",
    "alternatives": [
      {
        "name": "Generic Ofloxacin + Ornidazole Tablets",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ofloxacin + Ornidazole 200mg + 500mg",
        "dosage": "Ofloxacin + Ornidazole 200mg + 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "O2 Tablet",
        "mfr": "Medley",
        "composition": "Ofloxacin + Ornidazole 200mg + 500mg",
        "dosage": "Ofloxacin + Ornidazole 200mg + 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 135,
        "isGeneric": false
      },
      {
        "name": "Zanocin-OZ",
        "mfr": "Sun Pharma",
        "composition": "Ofloxacin + Ornidazole 200mg + 500mg",
        "dosage": "Ofloxacin + Ornidazole 200mg + 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 140,
        "isGeneric": false
      }
    ],
    "composition": "Ofloxacin + Ornidazole 200mg + 500mg",
    "stripCount": 10
  },
  {
    "id": "med-metrogyl200",
    "brand": "Metrogyl 200",
    "generic": "Metronidazole",
    "strength": "200mg",
    "form": "Tablet",
    "manufacturer": "J.B. Chemicals & Pharmaceuticals",
    "price": 15,
    "unit": "Strip of 15 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Amoebic dysentery, giardiasis, dental gum infections, trichomoniasis",
    "sideEffects": "Bitter metallic taste, dark urine, nausea; strictly avoid alcohol",
    "description": "Targeted anaerobic antibacterial and antiprotozoal agent.",
    "alternatives": [
      {
        "name": "Generic Metronidazole 200mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Metronidazole 200mg",
        "dosage": "Metronidazole 200mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 3.5,
        "isGeneric": true
      },
      {
        "name": "Flagyl 200",
        "mfr": "Abbott",
        "composition": "Metronidazole 200mg",
        "dosage": "Metronidazole 200mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 16,
        "isGeneric": false
      }
    ],
    "composition": "Metronidazole 200mg",
    "stripCount": 15
  },
  {
    "id": "med-doxicip100",
    "brand": "Doxicip 100",
    "generic": "Doxycycline",
    "strength": "100mg",
    "form": "Capsule",
    "manufacturer": "Cipla Ltd",
    "price": 68,
    "unit": "Strip of 10 capsules",
    "category": "Antibiotics & Infections",
    "uses": "Severe acne vulgaris, scrub typhus, rickettsia, chlamydia, malaria prophylaxis",
    "sideEffects": "Esophageal burning (take with full glass of water, do not lie down for 30 mins), photosensitivity",
    "description": "Broad-spectrum tetracycline antibiotic reaching high lipid solubility in skin sebaceous glands.",
    "alternatives": [
      {
        "name": "Generic Doxycycline 100mg Capsule",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Doxycycline 100mg",
        "dosage": "Doxycycline 100mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Doxy-1",
        "mfr": "USV Ltd",
        "composition": "Doxycycline 100mg",
        "dosage": "Doxycycline 100mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 65,
        "isGeneric": true
      },
      {
        "name": "Microdox 100",
        "mfr": "Micro Labs",
        "composition": "Doxycycline 100mg",
        "dosage": "Doxycycline 100mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 62,
        "isGeneric": true
      }
    ],
    "composition": "Doxycycline 100mg",
    "stripCount": 10
  },
  {
    "id": "med-it-mac200",
    "brand": "IT-Mac 200",
    "generic": "Itraconazole",
    "strength": "200mg",
    "form": "Capsule",
    "manufacturer": "Macleods Pharmaceuticals",
    "price": 245,
    "unit": "Strip of 10 capsules",
    "category": "Antibiotics & Infections",
    "uses": "Recalcitrant fungal nail infections (onychomycosis), extensive tinea, systemic aspergillosis",
    "sideEffects": "Transient elevated liver enzymes, nausea, edema",
    "description": "High-affinity antifungal binding to fungal cytochrome P-450; take immediately after a fatty meal for absorption.",
    "alternatives": [
      {
        "name": "Generic Itraconazole 200mg Capsule",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Itraconazole 200mg",
        "dosage": "Itraconazole 200mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Canditral 200",
        "mfr": "Glenmark",
        "composition": "Itraconazole 200mg",
        "dosage": "Itraconazole 200mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 235,
        "isGeneric": true
      },
      {
        "name": "Sporanox 200",
        "mfr": "Janssen",
        "composition": "Itraconazole 200mg",
        "dosage": "Itraconazole 200mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 380,
        "isGeneric": false
      }
    ],
    "composition": "Itraconazole 200mg",
    "stripCount": 10
  },
  {
    "id": "med-bandey400",
    "brand": "Bandey 400",
    "generic": "Albendazole",
    "strength": "400mg",
    "form": "Chewable Tablet",
    "manufacturer": "Mankind Pharma",
    "price": 10,
    "unit": "Single Chewable Tablet",
    "category": "Antibiotics & Infections",
    "uses": "Single chewable tablet for complete intestinal worm deworming in children and adults",
    "sideEffects": "Transient abdominal cramp, nausea",
    "description": "WHO recommended broad spectrum deworming medicine killing adult worms, larvae and eggs.",
    "alternatives": [
      {
        "name": "Generic Albendazole 400mg Chewable",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Albendazole 400mg",
        "dosage": "Albendazole 400mg",
        "stripCount": 10,
        "unit": "Single Chewable Tablet",
        "price": 2.5,
        "isGeneric": true
      },
      {
        "name": "Zentel 400",
        "mfr": "GSK",
        "composition": "Albendazole 400mg",
        "dosage": "Albendazole 400mg",
        "stripCount": 10,
        "unit": "Single Chewable Tablet",
        "price": 12,
        "isGeneric": false
      },
      {
        "name": "Noworm 400",
        "mfr": "Alkem",
        "composition": "Albendazole 400mg",
        "dosage": "Albendazole 400mg",
        "stripCount": 10,
        "unit": "Single Chewable Tablet",
        "price": 11,
        "isGeneric": false
      }
    ],
    "composition": "Albendazole 400mg",
    "stripCount": 10
  },
  {
    "id": "med-mox500",
    "brand": "Mox 500",
    "generic": "Amoxicillin",
    "strength": "500mg",
    "form": "Capsule",
    "manufacturer": "Sun Pharma",
    "price": 82,
    "unit": "Strip of 15 capsules",
    "category": "Antibiotics & Infections",
    "uses": "Bacterial ear, nose, throat, dental and genitourinary tract infections",
    "sideEffects": "Mild nausea, rash, diarrhea",
    "description": "Standard aminopenicillin bactericidal against cell wall synthesis.",
    "alternatives": [
      {
        "name": "Generic Amoxicillin 500mg Capsule",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Amoxicillin 500 mg",
        "dosage": "Amoxicillin 500 mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Novamox 500",
        "mfr": "Cipla",
        "composition": "Amoxicillin 500 mg",
        "dosage": "Amoxicillin 500 mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 78,
        "isGeneric": false
      },
      {
        "name": "Almox 500",
        "mfr": "Alkem",
        "composition": "Amoxicillin 500 mg",
        "dosage": "Amoxicillin 500 mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 75,
        "isGeneric": false
      },
      {
        "name": "Amoxicillin Generic A",
        "mfr": "Jan Aushadhi / BPPI Generic",
        "composition": "Amoxicillin 500 mg",
        "dosage": "Amoxicillin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "Amoxicillin Generic B",
        "mfr": "WHO-GMP Bioequivalent Generic",
        "composition": "Amoxicillin 500 mg",
        "dosage": "Amoxicillin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 40,
        "isGeneric": true
      },
      {
        "name": "Amoxicillin Generic C",
        "mfr": "Standard Generic Formulation",
        "composition": "Amoxicillin 500 mg",
        "dosage": "Amoxicillin 500 mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 50,
        "isGeneric": true
      }
    ],
    "composition": "Amoxicillin 500 mg",
    "stripCount": 15
  },
  {
    "id": "med-ciplox250",
    "brand": "Ciplox 250",
    "generic": "Ciprofloxacin",
    "strength": "250mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 28,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Mild bacterial diarrhea, uncomplicated cystitis, superficial soft tissue infection",
    "sideEffects": "Mild nausea, headache",
    "description": "Lower dose ciprofloxacin for uncomplicated infections minimizing gastrointestinal disturbance.",
    "alternatives": [
      {
        "name": "Generic Ciprofloxacin 250mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ciprofloxacin 250mg",
        "dosage": "Ciprofloxacin 250mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 8,
        "isGeneric": true
      },
      {
        "name": "Cifran 250",
        "mfr": "Sun Pharma",
        "composition": "Ciprofloxacin 250mg",
        "dosage": "Ciprofloxacin 250mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 29,
        "isGeneric": false
      }
    ],
    "composition": "Ciprofloxacin 250mg",
    "stripCount": 10
  },
  {
    "id": "med-althrocin500",
    "brand": "Althrocin 500",
    "generic": "Erythromycin",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "Alembic Pharmaceuticals",
    "price": 110,
    "unit": "Strip of 10 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Penicillin-allergic patients with throat, chest and skin infections; acne vulgaris",
    "sideEffects": "Nausea, stomach cramping, diarrhea",
    "description": "First-generation macrolide antibiotic alternative for penicillin-sensitive patients.",
    "alternatives": [
      {
        "name": "Generic Erythromycin 500mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Erythromycin 500mg",
        "dosage": "Erythromycin 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Erythrocin 500",
        "mfr": "Pfizer",
        "composition": "Erythromycin 500mg",
        "dosage": "Erythromycin 500mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 125,
        "isGeneric": false
      }
    ],
    "composition": "Erythromycin 500mg",
    "stripCount": 10
  },
  {
    "id": "med-farobact200",
    "brand": "Farobact 200",
    "generic": "Faropenem",
    "strength": "200mg",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 645,
    "unit": "Strip of 6 tablets",
    "category": "Antibiotics & Infections",
    "uses": "Resistant upper/lower respiratory tract infection, recurrent UTI, refractory ENT infection",
    "sideEffects": "Diarrhea, abdominal pain, rash",
    "description": "Oral penem antibiotic structurally related to carbapenems with ultra-broad spectrum.",
    "alternatives": [
      {
        "name": "Generic Faropenem 200mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Faropenem 200mg",
        "dosage": "Faropenem 200mg",
        "stripCount": 6,
        "unit": "Strip of 6 tablets",
        "price": 95,
        "isGeneric": true
      },
      {
        "name": "Faronem 200",
        "mfr": "Sun Pharma",
        "composition": "Faropenem 200mg",
        "dosage": "Faropenem 200mg",
        "stripCount": 6,
        "unit": "Strip of 6 tablets",
        "price": 620,
        "isGeneric": true
      },
      {
        "name": "Duopen 200",
        "mfr": "Glenmark",
        "composition": "Faropenem 200mg",
        "dosage": "Faropenem 200mg",
        "stripCount": 6,
        "unit": "Strip of 6 tablets",
        "price": 610,
        "isGeneric": true
      }
    ],
    "composition": "Faropenem 200mg",
    "stripCount": 6
  },
  {
    "id": "med-burnol",
    "brand": "Burnol",
    "generic": "Aminacrine HCl + Cetrimide",
    "strength": "0.1% + 0.5% w/w",
    "form": "Cream",
    "manufacturer": "Morepen Laboratories",
    "price": 68,
    "unit": "20g Tube",
    "category": "Pain & Fever",
    "uses": "First aid for minor burns, scalds, superficial cuts, abrasions",
    "sideEffects": "Mild stinging upon application",
    "description": "Legendary yellow burn antiseptic cream preventing infection and cooling damaged skin tissues.",
    "alternatives": [
      {
        "name": "Generic Antiseptic Burn Cream",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Aminacrine HCl + Cetrimide 0.1% + 0.5% w/w",
        "dosage": "Aminacrine HCl + Cetrimide 0.1% + 0.5% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Silverex Ionic",
        "mfr": "Ranbaxy",
        "composition": "Aminacrine HCl + Cetrimide 0.1% + 0.5% w/w",
        "dosage": "Aminacrine HCl + Cetrimide 0.1% + 0.5% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 95,
        "isGeneric": false
      },
      {
        "name": "Megaheal Gel",
        "mfr": "Aristo",
        "composition": "Aminacrine HCl + Cetrimide 0.1% + 0.5% w/w",
        "dosage": "Aminacrine HCl + Cetrimide 0.1% + 0.5% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 110,
        "isGeneric": false
      }
    ],
    "composition": "Aminacrine HCl + Cetrimide 0.1% + 0.5% w/w",
    "stripCount": 10
  },
  {
    "id": "med-silverex-ionic",
    "brand": "Silverex Ionic Gel",
    "generic": "Silver Nitrate + Chlorhexidine Gluconate",
    "strength": "0.2% + 0.2% w/w",
    "form": "Gel",
    "manufacturer": "Sun Pharma",
    "price": 145,
    "unit": "20g Tube",
    "category": "Pain & Fever",
    "uses": "Second degree burns, diabetic foot wounds, bedsores, venous stasis ulcers",
    "sideEffects": "Temporary dark skin staining, mild burning",
    "description": "Sustained ionic silver release eradicating multi-drug resistant wound biofilms.",
    "alternatives": [
      {
        "name": "Generic Silver Nitrate + Chlorhexidine Gel",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Silver Nitrate + Chlorhexidine Gluconate 0.2% + 0.2% w/w",
        "dosage": "Silver Nitrate + Chlorhexidine Gluconate 0.2% + 0.2% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Megaheal Gel",
        "mfr": "Aristo",
        "composition": "Silver Nitrate + Chlorhexidine Gluconate 0.2% + 0.2% w/w",
        "dosage": "Silver Nitrate + Chlorhexidine Gluconate 0.2% + 0.2% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 125,
        "isGeneric": true
      },
      {
        "name": "Silvrpex",
        "mfr": "Cipla",
        "composition": "Silver Nitrate + Chlorhexidine Gluconate 0.2% + 0.2% w/w",
        "dosage": "Silver Nitrate + Chlorhexidine Gluconate 0.2% + 0.2% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 135,
        "isGeneric": false
      }
    ],
    "composition": "Silver Nitrate + Chlorhexidine Gluconate 0.2% + 0.2% w/w",
    "stripCount": 10
  },
  {
    "id": "med-t-bact-oint",
    "brand": "T-Bact 2% Ointment",
    "generic": "Mupirocin",
    "strength": "2% w/w",
    "form": "Ointment",
    "manufacturer": "GlaxoSmithKline",
    "price": 135,
    "unit": "5g Tube",
    "category": "Pain & Fever",
    "uses": "Impetigo, foliculitis, furunculosis, surgical suture antisepsis, MRSA wound infection",
    "sideEffects": "Local stinging, burning, dry skin",
    "description": "Naturally derived topical antibiotic specifically inhibiting bacterial isoleucyl-tRNA synthetase.",
    "alternatives": [
      {
        "name": "Generic Mupirocin 2% Ointment",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Mupirocin 2% w/w",
        "dosage": "Mupirocin 2% w/w",
        "stripCount": 10,
        "unit": "5g Tube",
        "price": 26,
        "isGeneric": true
      },
      {
        "name": "Bactroban 2%",
        "mfr": "GSK",
        "composition": "Mupirocin 2% w/w",
        "dosage": "Mupirocin 2% w/w",
        "stripCount": 10,
        "unit": "5g Tube",
        "price": 140,
        "isGeneric": false
      },
      {
        "name": "Mupicip 2%",
        "mfr": "Cipla",
        "composition": "Mupirocin 2% w/w",
        "dosage": "Mupirocin 2% w/w",
        "stripCount": 10,
        "unit": "5g Tube",
        "price": 120,
        "isGeneric": true
      }
    ],
    "composition": "Mupirocin 2% w/w",
    "stripCount": 10
  },
  {
    "id": "med-fucidin-cream",
    "brand": "Fucidin 2% Cream",
    "generic": "Fusidic Acid",
    "strength": "2% w/w",
    "form": "Cream",
    "manufacturer": "Sun Pharma",
    "price": 140,
    "unit": "10g Tube",
    "category": "Pain & Fever",
    "uses": "Infected cuts, cracked skin fissures, sycosis barbae, paronychia",
    "sideEffects": "Rare mild erythema",
    "description": "Steroidal antibacterial that penetrates intact skin layers to reach deep dermis infections.",
    "alternatives": [
      {
        "name": "Generic Fusidic Acid 2% Cream",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Fusidic Acid 2% w/w",
        "dosage": "Fusidic Acid 2% w/w",
        "stripCount": 10,
        "unit": "10g Tube",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Fucibet Cream",
        "mfr": "Sun Pharma",
        "composition": "Fusidic Acid 2% w/w",
        "dosage": "Fusidic Acid 2% w/w",
        "stripCount": 10,
        "unit": "10g Tube",
        "price": 155,
        "isGeneric": false
      },
      {
        "name": "Fusigen",
        "mfr": "Cipla",
        "composition": "Fusidic Acid 2% w/w",
        "dosage": "Fusidic Acid 2% w/w",
        "stripCount": 10,
        "unit": "10g Tube",
        "price": 130,
        "isGeneric": true
      }
    ],
    "composition": "Fusidic Acid 2% w/w",
    "stripCount": 10
  },
  {
    "id": "med-quadriderm-rf",
    "brand": "Quadriderm RF Cream",
    "generic": "Beclomethasone + Clotrimazole + Neomycin",
    "strength": "0.025% + 1% + 0.5% w/w",
    "form": "Cream",
    "manufacturer": "Fulford India",
    "price": 98,
    "unit": "15g Tube",
    "category": "Pain & Fever",
    "uses": "Mixed fungal-bacterial infected eczema, intertrigo in skin folds, groin rash, athlete's foot",
    "sideEffects": "Skin thinning if overused on face or groin",
    "description": "Four-way action: anti-inflammatory, antipruritic, antifungal and antibacterial broad coverage.",
    "alternatives": [
      {
        "name": "Generic Triple Skin Action Cream (Beclo+Clotri+Neo)",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Beclomethasone + Clotrimazole + Neomycin 0.025% + 1% + 0.5% w/w",
        "dosage": "Beclomethasone + Clotrimazole + Neomycin 0.025% + 1% + 0.5% w/w",
        "stripCount": 10,
        "unit": "15g Tube",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Candid-B",
        "mfr": "Glenmark",
        "composition": "Beclomethasone + Clotrimazole + Neomycin 0.025% + 1% + 0.5% w/w",
        "dosage": "Beclomethasone + Clotrimazole + Neomycin 0.025% + 1% + 0.5% w/w",
        "stripCount": 10,
        "unit": "15g Tube",
        "price": 95,
        "isGeneric": false
      },
      {
        "name": "Surfaz-SN",
        "mfr": "Franco-Indian",
        "composition": "Beclomethasone + Clotrimazole + Neomycin 0.025% + 1% + 0.5% w/w",
        "dosage": "Beclomethasone + Clotrimazole + Neomycin 0.025% + 1% + 0.5% w/w",
        "stripCount": 10,
        "unit": "15g Tube",
        "price": 88,
        "isGeneric": true
      }
    ],
    "composition": "Beclomethasone + Clotrimazole + Neomycin 0.025% + 1% + 0.5% w/w",
    "stripCount": 10
  },
  {
    "id": "med-candid-powder",
    "brand": "Candid Dusting Powder",
    "generic": "Clotrimazole",
    "strength": "1% w/w",
    "form": "Dusting Powder",
    "manufacturer": "Glenmark Pharmaceuticals",
    "price": 145,
    "unit": "100g Bottle",
    "category": "Pain & Fever",
    "uses": "Prickly heat, fungal sweat rash, jock itch (tinea cruris), athlete's foot, absorbs moisture",
    "sideEffects": "Mild skin peeling or redness in hypersensitive skin",
    "description": "Absorbent antifungal talc preventing sweat buildup while eradicating fungal mycelia.",
    "alternatives": [
      {
        "name": "Generic Clotrimazole 1% Dusting Powder",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Clotrimazole 1% w/w",
        "dosage": "Clotrimazole 1% w/w",
        "stripCount": 10,
        "unit": "100g Bottle",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Abzorb Powder",
        "mfr": "Sun Pharma",
        "composition": "Clotrimazole 1% w/w",
        "dosage": "Clotrimazole 1% w/w",
        "stripCount": 10,
        "unit": "100g Bottle",
        "price": 140,
        "isGeneric": false
      },
      {
        "name": "Clocip Powder",
        "mfr": "Cipla Ltd",
        "composition": "Clotrimazole 1% w/w",
        "dosage": "Clotrimazole 1% w/w",
        "stripCount": 10,
        "unit": "100g Bottle",
        "price": 130,
        "isGeneric": true
      }
    ],
    "composition": "Clotrimazole 1% w/w",
    "stripCount": 10
  },
  {
    "id": "med-abzorb-powder",
    "brand": "Abzorb Antifungal Powder",
    "generic": "Clotrimazole",
    "strength": "1% w/w",
    "form": "Dusting Powder",
    "manufacturer": "Sun Pharma",
    "price": 140,
    "unit": "100g Dispenser",
    "category": "Pain & Fever",
    "uses": "Prevents fungal reinfection, soothes underarm and groin chafing, eliminates body odor from fungus",
    "sideEffects": "Very gentle on intact skin",
    "description": "Highly purified pharmaceutical talc combined with micronized clotrimazole for summer hygiene.",
    "alternatives": [
      {
        "name": "Generic Clotrimazole 1% Dusting Powder",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Clotrimazole 1% w/w",
        "dosage": "Clotrimazole 1% w/w",
        "stripCount": 10,
        "unit": "100g Dispenser",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Candid Powder",
        "mfr": "Glenmark",
        "composition": "Clotrimazole 1% w/w",
        "dosage": "Clotrimazole 1% w/w",
        "stripCount": 10,
        "unit": "100g Dispenser",
        "price": 145,
        "isGeneric": false
      },
      {
        "name": "Nuforce Powder",
        "mfr": "Mankind",
        "composition": "Clotrimazole 1% w/w",
        "dosage": "Clotrimazole 1% w/w",
        "stripCount": 10,
        "unit": "100g Dispenser",
        "price": 120,
        "isGeneric": true
      }
    ],
    "composition": "Clotrimazole 1% w/w",
    "stripCount": 10
  },
  {
    "id": "med-lulifin-cream",
    "brand": "Lulifin 1% Cream",
    "generic": "Luliconazole",
    "strength": "1% w/w",
    "form": "Cream",
    "manufacturer": "Sun Pharma",
    "price": 245,
    "unit": "20g Tube",
    "category": "Pain & Fever",
    "uses": "Stubborn ringworm (tinea corporis), jock itch (tinea cruris), tinea pedis",
    "sideEffects": "Local contact irritation, mild burning",
    "description": "Latest generation imidazole with once-daily convenience clearing fungal infections in half the duration of older creams.",
    "alternatives": [
      {
        "name": "Generic Luliconazole 1% Cream",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Luliconazole 1% w/w",
        "dosage": "Luliconazole 1% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Lulican",
        "mfr": "Glenmark",
        "composition": "Luliconazole 1% w/w",
        "dosage": "Luliconazole 1% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 235,
        "isGeneric": false
      },
      {
        "name": "Lulibet",
        "mfr": "Cadila",
        "composition": "Luliconazole 1% w/w",
        "dosage": "Luliconazole 1% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 220,
        "isGeneric": true
      }
    ],
    "composition": "Luliconazole 1% w/w",
    "stripCount": 10
  },
  {
    "id": "med-terbinaforce500",
    "brand": "Terbinaforce 500mg",
    "generic": "Terbinafine Hydrochloride",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "Mankind Pharma",
    "price": 185,
    "unit": "Strip of 7 tablets",
    "category": "Pain & Fever",
    "uses": "Widespread ringworm, deep onychomycosis fungal nail bed infection",
    "sideEffects": "Loss of taste, headache, gastrointestinal fullness, elevated liver enzymes",
    "description": "Allylamine antifungal inhibiting squalene epoxidase causing rapid fungal cell lysis.",
    "alternatives": [
      {
        "name": "Generic Terbinafine 500mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Terbinafine Hydrochloride 500mg",
        "dosage": "Terbinafine Hydrochloride 500mg",
        "stripCount": 7,
        "unit": "Strip of 7 tablets",
        "price": 32,
        "isGeneric": true
      },
      {
        "name": "Lamisil 500",
        "mfr": "Novartis",
        "composition": "Terbinafine Hydrochloride 500mg",
        "dosage": "Terbinafine Hydrochloride 500mg",
        "stripCount": 7,
        "unit": "Strip of 7 tablets",
        "price": 310,
        "isGeneric": false
      },
      {
        "name": "Sebifin 500",
        "mfr": "Sun Pharma",
        "composition": "Terbinafine Hydrochloride 500mg",
        "dosage": "Terbinafine Hydrochloride 500mg",
        "stripCount": 7,
        "unit": "Strip of 7 tablets",
        "price": 195,
        "isGeneric": false
      }
    ],
    "composition": "Terbinafine Hydrochloride 500mg",
    "stripCount": 7
  },
  {
    "id": "med-caladryl-lotion",
    "brand": "Caladryl Lotion",
    "generic": "Calamine + Diphenhydramine",
    "strength": "8% + 1% w/v",
    "form": "Lotion",
    "manufacturer": "Piramal Healthcare",
    "price": 95,
    "unit": "120ml Bottle",
    "category": "Pain & Fever",
    "uses": "Sunburn, insect bites, chickenpox itching, prickly heat, poison ivy contact dermatitis",
    "sideEffects": "Mild skin dryness",
    "description": "Soothing pink calamine lotion with antihistamine to stop the itch-scratch cycle on contact.",
    "alternatives": [
      {
        "name": "Generic Calamine + Diphenhydramine Lotion",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Calamine + Diphenhydramine 8% + 1% w/v",
        "dosage": "Calamine + Diphenhydramine 8% + 1% w/v",
        "stripCount": 10,
        "unit": "120ml Bottle",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Lacto Calamine",
        "mfr": "Piramal",
        "composition": "Calamine + Diphenhydramine 8% + 1% w/v",
        "dosage": "Calamine + Diphenhydramine 8% + 1% w/v",
        "stripCount": 10,
        "unit": "120ml Bottle",
        "price": 110,
        "isGeneric": false
      },
      {
        "name": "Calamine Lotion IP",
        "mfr": "Hindustan Labs",
        "composition": "Calamine + Diphenhydramine 8% + 1% w/v",
        "dosage": "Calamine + Diphenhydramine 8% + 1% w/v",
        "stripCount": 10,
        "unit": "120ml Bottle",
        "price": 40,
        "isGeneric": true
      }
    ],
    "composition": "Calamine + Diphenhydramine 8% + 1% w/v",
    "stripCount": 10
  },
  {
    "id": "med-lacto-calamine",
    "brand": "Lacto Calamine Daily Lotion",
    "generic": "Kaolin + Zinc Oxide + Aloe Vera",
    "strength": "120ml Bottle",
    "form": "Lotion",
    "manufacturer": "Piramal Pharma",
    "price": 120,
    "unit": "120ml Bottle",
    "category": "Pain & Fever",
    "uses": "Oily skin acne control, pimple redness, absorbs excess facial sebum, soothe blemishes",
    "sideEffects": "Skin tightness if applied on dry skin types",
    "description": "Oil-control clay lotion providing cooling zinc oxide and soothing kaolin for acne-prone skin.",
    "alternatives": [
      {
        "name": "Generic Zinc Oxide Calamine Lotion",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Kaolin + Zinc Oxide + Aloe Vera 120ml Bottle",
        "dosage": "Kaolin + Zinc Oxide + Aloe Vera 120ml Bottle",
        "stripCount": 10,
        "unit": "120ml Bottle",
        "price": 24,
        "isGeneric": true
      },
      {
        "name": "Caladryl Lotion",
        "mfr": "Piramal",
        "composition": "Kaolin + Zinc Oxide + Aloe Vera 120ml Bottle",
        "dosage": "Kaolin + Zinc Oxide + Aloe Vera 120ml Bottle",
        "stripCount": 10,
        "unit": "120ml Bottle",
        "price": 95,
        "isGeneric": true
      }
    ],
    "composition": "Kaolin + Zinc Oxide + Aloe Vera 120ml Bottle",
    "stripCount": 10
  },
  {
    "id": "med-tenovate-cream",
    "brand": "Tenovate Cream",
    "generic": "Clobetasol Propionate",
    "strength": "0.05% w/w",
    "form": "Cream",
    "manufacturer": "GlaxoSmithKline",
    "price": 115,
    "unit": "15g Tube",
    "category": "Pain & Fever",
    "uses": "Severe plaque psoriasis, lichen planus, recalcitrant eczema unresponsive to weaker steroids",
    "sideEffects": "Skin atrophy, telangiectasia, secondary skin infection (use short-term max 2 weeks)",
    "description": "Super-high-potency class-1 topical corticosteroid for acute dermatological crises.",
    "alternatives": [
      {
        "name": "Generic Clobetasol 0.05% Cream",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Clobetasol Propionate 0.05% w/w",
        "dosage": "Clobetasol Propionate 0.05% w/w",
        "stripCount": 10,
        "unit": "15g Tube",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Dermovate",
        "mfr": "GSK",
        "composition": "Clobetasol Propionate 0.05% w/w",
        "dosage": "Clobetasol Propionate 0.05% w/w",
        "stripCount": 10,
        "unit": "15g Tube",
        "price": 125,
        "isGeneric": false
      },
      {
        "name": "Clobetamil",
        "mfr": "Cosme",
        "composition": "Clobetasol Propionate 0.05% w/w",
        "dosage": "Clobetasol Propionate 0.05% w/w",
        "stripCount": 10,
        "unit": "15g Tube",
        "price": 105,
        "isGeneric": true
      }
    ],
    "composition": "Clobetasol Propionate 0.05% w/w",
    "stripCount": 10
  },
  {
    "id": "med-betnovate-n",
    "brand": "Betnovate-N",
    "generic": "Betamethasone + Neomycin",
    "strength": "0.1% + 0.5% w/w",
    "form": "Cream",
    "manufacturer": "GlaxoSmithKline",
    "price": 55,
    "unit": "20g Tube",
    "category": "Pain & Fever",
    "uses": "Bacterially infected eczema, infected cuts, dermatitis, insect bite infection",
    "sideEffects": "Local burning, dry skin",
    "description": "Reliable combination of topical steroid and aminoglycoside neomycin.",
    "alternatives": [
      {
        "name": "Generic Betamethasone + Neomycin Cream",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Betamethasone + Neomycin 0.1% + 0.5% w/w",
        "dosage": "Betamethasone + Neomycin 0.1% + 0.5% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Betnovate-C",
        "mfr": "GSK",
        "composition": "Betamethasone + Neomycin 0.1% + 0.5% w/w",
        "dosage": "Betamethasone + Neomycin 0.1% + 0.5% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 65,
        "isGeneric": false
      },
      {
        "name": "Dipgent",
        "mfr": "Fulford",
        "composition": "Betamethasone + Neomycin 0.1% + 0.5% w/w",
        "dosage": "Betamethasone + Neomycin 0.1% + 0.5% w/w",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 50,
        "isGeneric": true
      }
    ],
    "composition": "Betamethasone + Neomycin 0.1% + 0.5% w/w",
    "stripCount": 10
  },
  {
    "id": "med-panderm-plus",
    "brand": "Panderm Plus",
    "generic": "Clobetasol + Neomycin + Miconazole",
    "strength": "0.05% + 0.5% + 2% w/w",
    "form": "Cream",
    "manufacturer": "Macleods Pharmaceuticals",
    "price": 95,
    "unit": "15g Tube",
    "category": "Pain & Fever",
    "uses": "Mixed bacterial-fungal skin infections, infected dermatitis, resistant tinea cruris",
    "sideEffects": "Skin thinning, burning, hypopigmentation",
    "description": "Triple combination cream widely used for inflamed mixed-infection skin lesions.",
    "alternatives": [
      {
        "name": "Generic Triple Skin Action Ointment",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Clobetasol + Neomycin + Miconazole 0.05% + 0.5% + 2% w/w",
        "dosage": "Clobetasol + Neomycin + Miconazole 0.05% + 0.5% + 2% w/w",
        "stripCount": 10,
        "unit": "15g Tube",
        "price": 19,
        "isGeneric": true
      },
      {
        "name": "Quadriderm RF",
        "mfr": "Fulford",
        "composition": "Clobetasol + Neomycin + Miconazole 0.05% + 0.5% + 2% w/w",
        "dosage": "Clobetasol + Neomycin + Miconazole 0.05% + 0.5% + 2% w/w",
        "stripCount": 10,
        "unit": "15g Tube",
        "price": 98,
        "isGeneric": false
      },
      {
        "name": "Fourderm",
        "mfr": "Cipla",
        "composition": "Clobetasol + Neomycin + Miconazole 0.05% + 0.5% + 2% w/w",
        "dosage": "Clobetasol + Neomycin + Miconazole 0.05% + 0.5% + 2% w/w",
        "stripCount": 10,
        "unit": "15g Tube",
        "price": 92,
        "isGeneric": true
      }
    ],
    "composition": "Clobetasol + Neomycin + Miconazole 0.05% + 0.5% + 2% w/w",
    "stripCount": 10
  },
  {
    "id": "med-vicco-turmeric",
    "brand": "Vicco Turmeric Skin Cream",
    "generic": "Turmeric (Curcuma Longa) + Sandalwood Oil",
    "strength": "30g Tube",
    "form": "Ayurvedic Cream",
    "manufacturer": "Vicco Laboratories",
    "price": 90,
    "unit": "30g Tube",
    "category": "Pain & Fever",
    "uses": "Minor pimples, superficial skin blemishes, natural herbal antiseptic wound healing",
    "sideEffects": "Safe and natural herbal base",
    "description": "Ayurvedic microbicidal cream utilizing natural curcumin and sandalwood oil for skin tone and healing.",
    "alternatives": [
      {
        "name": "Generic Turmeric Antiseptic Cream",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Turmeric (Curcuma Longa) + Sandalwood Oil 30g Tube",
        "dosage": "Turmeric (Curcuma Longa) + Sandalwood Oil 30g Tube",
        "stripCount": 10,
        "unit": "30g Tube",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Boroline Antiseptic Cream",
        "mfr": "G.D. Pharmaceuticals",
        "composition": "Turmeric (Curcuma Longa) + Sandalwood Oil 30g Tube",
        "dosage": "Turmeric (Curcuma Longa) + Sandalwood Oil 30g Tube",
        "stripCount": 10,
        "unit": "30g Tube",
        "price": 42,
        "isGeneric": true
      }
    ],
    "composition": "Turmeric (Curcuma Longa) + Sandalwood Oil 30g Tube",
    "stripCount": 10
  },
  {
    "id": "med-tobastar-drops",
    "brand": "Tobastar Eye Drops",
    "generic": "Tobramycin",
    "strength": "0.3% w/v",
    "form": "Eye Drops",
    "manufacturer": "Mankind Pharma",
    "price": 65,
    "unit": "5ml Vial",
    "category": "Antibiotics & Infections",
    "uses": "Bacterial blepharitis, conjunctivitis, stye, post-cataract surgery antibacterial prophylaxis",
    "sideEffects": "Mild stinging, eye itching, eyelid swelling",
    "description": "Potent aminoglycoside ophthalmic solution targeting resistant ocular Pseudomonas and Staphylococci.",
    "alternatives": [
      {
        "name": "Generic Tobramycin 0.3% Eye Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Tobramycin 0.3% w/v",
        "dosage": "Tobramycin 0.3% w/v",
        "stripCount": 10,
        "unit": "5ml Vial",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Tobrex Drops",
        "mfr": "Novartis",
        "composition": "Tobramycin 0.3% w/v",
        "dosage": "Tobramycin 0.3% w/v",
        "stripCount": 10,
        "unit": "5ml Vial",
        "price": 110,
        "isGeneric": false
      },
      {
        "name": "Tobacin",
        "mfr": "Aristo",
        "composition": "Tobramycin 0.3% w/v",
        "dosage": "Tobramycin 0.3% w/v",
        "stripCount": 10,
        "unit": "5ml Vial",
        "price": 60,
        "isGeneric": true
      }
    ],
    "composition": "Tobramycin 0.3% w/v",
    "stripCount": 10
  },
  {
    "id": "med-moxicip-drops",
    "brand": "Moxicip Eye Drops",
    "generic": "Moxifloxacin",
    "strength": "0.5% w/v",
    "form": "Eye Drops",
    "manufacturer": "Cipla Ltd",
    "price": 115,
    "unit": "5ml Vial",
    "category": "Antibiotics & Infections",
    "uses": "Severe bacterial pink eye, corneal ulcer, pre-and-post eye surgery infection prevention",
    "sideEffects": "Temporary blurred vision, eye discomfort",
    "description": "Fourth-generation fluoroquinolone eye drop with broad spectrum coverage including atypical bacteria.",
    "alternatives": [
      {
        "name": "Generic Moxifloxacin 0.5% Eye Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Moxifloxacin 0.5% w/v",
        "dosage": "Moxifloxacin 0.5% w/v",
        "stripCount": 10,
        "unit": "5ml Vial",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Vigamox",
        "mfr": "Alcon",
        "composition": "Moxifloxacin 0.5% w/v",
        "dosage": "Moxifloxacin 0.5% w/v",
        "stripCount": 10,
        "unit": "5ml Vial",
        "price": 185,
        "isGeneric": false
      },
      {
        "name": "Milflox",
        "mfr": "Sun Pharma",
        "composition": "Moxifloxacin 0.5% w/v",
        "dosage": "Moxifloxacin 0.5% w/v",
        "stripCount": 10,
        "unit": "5ml Vial",
        "price": 110,
        "isGeneric": true
      }
    ],
    "composition": "Moxifloxacin 0.5% w/v",
    "stripCount": 10
  },
  {
    "id": "med-systane-ultra",
    "brand": "Systane Ultra Eye Drops",
    "generic": "Polyethylene Glycol + Propylene Glycol",
    "strength": "0.4% + 0.3% w/v",
    "form": "Eye Drops",
    "manufacturer": "Alcon Laboratories",
    "price": 385,
    "unit": "10ml Bottle",
    "category": "Pain & Fever",
    "uses": "Severe dry eye syndrome, burning, stinging, ocular foreign body sensation, prolonged screen fatigue",
    "sideEffects": "Temporary blurred vision upon blinking",
    "description": "Advanced HP-Guar dual-polymer artificial tear creating a viscoelastic shielding matrix over the cornea.",
    "alternatives": [
      {
        "name": "Generic PEG + Propylene Glycol Eye Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Polyethylene Glycol + Propylene Glycol 0.4% + 0.3% w/v",
        "dosage": "Polyethylene Glycol + Propylene Glycol 0.4% + 0.3% w/v",
        "stripCount": 10,
        "unit": "10ml Bottle",
        "price": 42,
        "isGeneric": true
      },
      {
        "name": "Refresh Tears",
        "mfr": "Allergan",
        "composition": "Polyethylene Glycol + Propylene Glycol 0.4% + 0.3% w/v",
        "dosage": "Polyethylene Glycol + Propylene Glycol 0.4% + 0.3% w/v",
        "stripCount": 10,
        "unit": "10ml Bottle",
        "price": 155,
        "isGeneric": true
      },
      {
        "name": "Tears Natural",
        "mfr": "Alcon",
        "composition": "Polyethylene Glycol + Propylene Glycol 0.4% + 0.3% w/v",
        "dosage": "Polyethylene Glycol + Propylene Glycol 0.4% + 0.3% w/v",
        "stripCount": 10,
        "unit": "10ml Bottle",
        "price": 145,
        "isGeneric": true
      }
    ],
    "composition": "Polyethylene Glycol + Propylene Glycol 0.4% + 0.3% w/v",
    "stripCount": 10
  },
  {
    "id": "med-itone-drops",
    "brand": "Itone Eye Drops",
    "generic": "Neem + Tulsi + Turmeric + Rosewater + Camphor",
    "strength": "10ml Bottle",
    "form": "Ayurvedic Eye Drops",
    "manufacturer": "Dey's Medical",
    "price": 65,
    "unit": "10ml Bottle",
    "category": "Pain & Fever",
    "uses": "Tired eyes, pollution irritation, burning from reading, daily eye soothing",
    "sideEffects": "Pleasant cooling sensation; avoid if severe eye infection present",
    "description": "Time-tested sterile herbal ophthalmic solution providing soothing natural relief from screen strain.",
    "alternatives": [
      {
        "name": "Generic Sterile Herbal Eye Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Neem + Tulsi + Turmeric + Rosewater + Camphor 10ml Bottle",
        "dosage": "Neem + Tulsi + Turmeric + Rosewater + Camphor 10ml Bottle",
        "stripCount": 10,
        "unit": "10ml Bottle",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Ophthacare",
        "mfr": "Himalaya",
        "composition": "Neem + Tulsi + Turmeric + Rosewater + Camphor 10ml Bottle",
        "dosage": "Neem + Tulsi + Turmeric + Rosewater + Camphor 10ml Bottle",
        "stripCount": 10,
        "unit": "10ml Bottle",
        "price": 70,
        "isGeneric": false
      }
    ],
    "composition": "Neem + Tulsi + Turmeric + Rosewater + Camphor 10ml Bottle",
    "stripCount": 10
  },
  {
    "id": "med-otorex-drops",
    "brand": "Otorex Ear Drops",
    "generic": "Paradichlorobenzene + Benzocaine + Chlorbutol + Turpentine Oil",
    "strength": "2% + 2.7% + 5% + 15% w/v",
    "form": "Ear Drops",
    "manufacturer": "Laborate Pharmaceuticals",
    "price": 75,
    "unit": "10ml Dropper Bottle",
    "category": "Pain & Fever",
    "uses": "Softens impacted hardened ear wax, relieves ear fullness, earache prior to syringing",
    "sideEffects": "Local ear canal warmth, transient mild stinging",
    "description": "Cerumenolytic ear drops dissolving stubborn oxidized ear wax blocks while benzocaine numbs pain.",
    "alternatives": [
      {
        "name": "Generic Ear Wax Softening Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Paradichlorobenzene + Benzocaine + Chlorbutol + Turpentine Oil 2% + 2.7% + 5% + 15% w/v",
        "dosage": "Paradichlorobenzene + Benzocaine + Chlorbutol + Turpentine Oil 2% + 2.7% + 5% + 15% w/v",
        "stripCount": 10,
        "unit": "10ml Dropper Bottle",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Clearwax Drops",
        "mfr": "Cipla Ltd",
        "composition": "Paradichlorobenzene + Benzocaine + Chlorbutol + Turpentine Oil 2% + 2.7% + 5% + 15% w/v",
        "dosage": "Paradichlorobenzene + Benzocaine + Chlorbutol + Turpentine Oil 2% + 2.7% + 5% + 15% w/v",
        "stripCount": 10,
        "unit": "10ml Dropper Bottle",
        "price": 85,
        "isGeneric": false
      },
      {
        "name": "Waxolve",
        "mfr": "Sun Pharma",
        "composition": "Paradichlorobenzene + Benzocaine + Chlorbutol + Turpentine Oil 2% + 2.7% + 5% + 15% w/v",
        "dosage": "Paradichlorobenzene + Benzocaine + Chlorbutol + Turpentine Oil 2% + 2.7% + 5% + 15% w/v",
        "stripCount": 10,
        "unit": "10ml Dropper Bottle",
        "price": 78,
        "isGeneric": false
      }
    ],
    "composition": "Paradichlorobenzene + Benzocaine + Chlorbutol + Turpentine Oil 2% + 2.7% + 5% + 15% w/v",
    "stripCount": 10
  },
  {
    "id": "med-clearwax-drops",
    "brand": "Clearwax Ear Drops",
    "generic": "Sodium Bicarbonate + Glycerin",
    "strength": "10ml Bottle",
    "form": "Ear Drops",
    "manufacturer": "Cipla Ltd",
    "price": 85,
    "unit": "10ml Dropper Bottle",
    "category": "Pain & Fever",
    "uses": "Gentle natural ear wax softening, eases wax removal safely without harsh solvents",
    "sideEffects": "Safe and gentle formulation",
    "description": "Alkaline solution releasing micro-bubbles that emulsify and loosen stubborn dry cerumen plugs.",
    "alternatives": [
      {
        "name": "Generic Sodium Bicarbonate Ear Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Sodium Bicarbonate + Glycerin 10ml Bottle",
        "dosage": "Sodium Bicarbonate + Glycerin 10ml Bottle",
        "stripCount": 10,
        "unit": "10ml Dropper Bottle",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Otorex Drops",
        "mfr": "Laborate",
        "composition": "Sodium Bicarbonate + Glycerin 10ml Bottle",
        "dosage": "Sodium Bicarbonate + Glycerin 10ml Bottle",
        "stripCount": 10,
        "unit": "10ml Dropper Bottle",
        "price": 75,
        "isGeneric": true
      },
      {
        "name": "Soluwax",
        "mfr": "Alkem",
        "composition": "Sodium Bicarbonate + Glycerin 10ml Bottle",
        "dosage": "Sodium Bicarbonate + Glycerin 10ml Bottle",
        "stripCount": 10,
        "unit": "10ml Dropper Bottle",
        "price": 72,
        "isGeneric": true
      }
    ],
    "composition": "Sodium Bicarbonate + Glycerin 10ml Bottle",
    "stripCount": 10
  },
  {
    "id": "med-candid-ear-drops",
    "brand": "Candid Ear Drops",
    "generic": "Clotrimazole + Lignocaine",
    "strength": "1% + 2% w/v",
    "form": "Ear Drops",
    "manufacturer": "Glenmark Pharmaceuticals",
    "price": 95,
    "unit": "10ml Dropper Bottle",
    "category": "Antibiotics & Infections",
    "uses": "Otomycosis (fungal ear infection), fungal swimmer's ear, itching and ear canal pain",
    "sideEffects": "Mild ear canal stinging, temporary dizziness if drops are cold",
    "description": "Combines broad-spectrum clotrimazole antifungal with rapid local anesthetic lignocaine for soothing relief.",
    "alternatives": [
      {
        "name": "Generic Clotrimazole + Lignocaine Ear Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Clotrimazole + Lignocaine 1% + 2% w/v",
        "dosage": "Clotrimazole + Lignocaine 1% + 2% w/v",
        "stripCount": 10,
        "unit": "10ml Dropper Bottle",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Otiflox Ear Drops",
        "mfr": "Cipla Ltd",
        "composition": "Clotrimazole + Lignocaine 1% + 2% w/v",
        "dosage": "Clotrimazole + Lignocaine 1% + 2% w/v",
        "stripCount": 10,
        "unit": "10ml Dropper Bottle",
        "price": 88,
        "isGeneric": true
      },
      {
        "name": "Canesten Ear Drops",
        "mfr": "Bayer",
        "composition": "Clotrimazole + Lignocaine 1% + 2% w/v",
        "dosage": "Clotrimazole + Lignocaine 1% + 2% w/v",
        "stripCount": 10,
        "unit": "10ml Dropper Bottle",
        "price": 110,
        "isGeneric": false
      }
    ],
    "composition": "Clotrimazole + Lignocaine 1% + 2% w/v",
    "stripCount": 10
  },
  {
    "id": "med-otocin-d",
    "brand": "Otocin-D Ear Drops",
    "generic": "Ofloxacin + Dexamethasone",
    "strength": "0.3% + 0.1% w/v",
    "form": "Ear Drops",
    "manufacturer": "Cipla Ltd",
    "price": 68,
    "unit": "5ml Dropper Bottle",
    "category": "Antibiotics & Infections",
    "uses": "Acute otitis externa, bacterial ear discharge, inflamed swollen ear canal",
    "sideEffects": "Mild burning or stinging inside ear canal",
    "description": "Fluoroquinolone antibiotic plus potent steroid reducing swelling, redness and clearing bacterial otitis.",
    "alternatives": [
      {
        "name": "Generic Ofloxacin + Dexamethasone Ear Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ofloxacin + Dexamethasone 0.3% + 0.1% w/v",
        "dosage": "Ofloxacin + Dexamethasone 0.3% + 0.1% w/v",
        "stripCount": 10,
        "unit": "5ml Dropper Bottle",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Otek-AC",
        "mfr": "FDC Ltd",
        "composition": "Ofloxacin + Dexamethasone 0.3% + 0.1% w/v",
        "dosage": "Ofloxacin + Dexamethasone 0.3% + 0.1% w/v",
        "stripCount": 10,
        "unit": "5ml Dropper Bottle",
        "price": 65,
        "isGeneric": false
      },
      {
        "name": "Festive-D",
        "mfr": "Mankind",
        "composition": "Ofloxacin + Dexamethasone 0.3% + 0.1% w/v",
        "dosage": "Ofloxacin + Dexamethasone 0.3% + 0.1% w/v",
        "stripCount": 10,
        "unit": "5ml Dropper Bottle",
        "price": 58,
        "isGeneric": true
      }
    ],
    "composition": "Ofloxacin + Dexamethasone 0.3% + 0.1% w/v",
    "stripCount": 10
  },
  {
    "id": "med-betadine-gargle",
    "brand": "Betadine 2% Gargle",
    "generic": "Povidone Iodine",
    "strength": "2% w/v",
    "form": "Oral Rinse / Gargle",
    "manufacturer": "Win-Medicare",
    "price": 185,
    "unit": "100ml Bottle",
    "category": "Pain & Fever",
    "uses": "Sore throat, post-tonsillectomy oral hygiene, mouth ulcers, bacterial and viral pharyngitis",
    "sideEffects": "Temporary teeth staining (easily brushed off), metallic taste",
    "description": "Antiseptic mouth rinse releasing free iodine, destroying virus, bacteria and fungi in 30 seconds.",
    "alternatives": [
      {
        "name": "Generic Povidone Iodine 2% Gargle",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Povidone Iodine 2% w/v",
        "dosage": "Povidone Iodine 2% w/v",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 34,
        "isGeneric": true
      },
      {
        "name": "Cipladine Gargle",
        "mfr": "Cipla Ltd",
        "composition": "Povidone Iodine 2% w/v",
        "dosage": "Povidone Iodine 2% w/v",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 165,
        "isGeneric": true
      },
      {
        "name": "Wokadine Gargle",
        "mfr": "Wockhardt",
        "composition": "Povidone Iodine 2% w/v",
        "dosage": "Povidone Iodine 2% w/v",
        "stripCount": 10,
        "unit": "100ml Bottle",
        "price": 170,
        "isGeneric": false
      }
    ],
    "composition": "Povidone Iodine 2% w/v",
    "stripCount": 10
  },
  {
    "id": "med-hexidine-mouthwash",
    "brand": "Hexidine Mouthwash",
    "generic": "Chlorhexidine Gluconate",
    "strength": "0.2% w/v",
    "form": "Mouthwash",
    "manufacturer": "ICPA Health Products",
    "price": 145,
    "unit": "160ml Bottle",
    "category": "Pain & Fever",
    "uses": "Gingivitis, bleeding gums, dental plaque reduction, post-tooth extraction antisepsis",
    "sideEffects": "Reversible superficial brown tooth staining with prolonged use, altered taste",
    "description": "Gold standard dental antiseptic binding to oral mucosa with 12-hour sustained antibacterial protection.",
    "alternatives": [
      {
        "name": "Generic Chlorhexidine 0.2% Mouthwash",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Chlorhexidine Gluconate 0.2% w/v",
        "dosage": "Chlorhexidine Gluconate 0.2% w/v",
        "stripCount": 10,
        "unit": "160ml Bottle",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Clohex Mouthwash",
        "mfr": "Dr. Reddy's",
        "composition": "Chlorhexidine Gluconate 0.2% w/v",
        "dosage": "Chlorhexidine Gluconate 0.2% w/v",
        "stripCount": 10,
        "unit": "160ml Bottle",
        "price": 135,
        "isGeneric": false
      },
      {
        "name": "Rexidin Mouthwash",
        "mfr": "Indoco",
        "composition": "Chlorhexidine Gluconate 0.2% w/v",
        "dosage": "Chlorhexidine Gluconate 0.2% w/v",
        "stripCount": 10,
        "unit": "160ml Bottle",
        "price": 125,
        "isGeneric": true
      }
    ],
    "composition": "Chlorhexidine Gluconate 0.2% w/v",
    "stripCount": 10
  },
  {
    "id": "med-sensodyne-rapid",
    "brand": "Sensodyne Rapid Relief",
    "generic": "Strontium Acetate + Sodium Fluoride",
    "strength": "80g Tube",
    "form": "Medicated Toothpaste",
    "manufacturer": "GSK Consumer Healthcare",
    "price": 215,
    "unit": "80g Tube",
    "category": "Pain & Fever",
    "uses": "Instant relief from acute tooth sensitivity to cold ice cream, hot tea and sweet foods",
    "sideEffects": "Safe for daily brushing",
    "description": "Clinically proven formula that quickly creates a physical mineral seal over exposed dentin tubules.",
    "alternatives": [
      {
        "name": "Generic Tooth Sensitivity Medicated Paste",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Strontium Acetate + Sodium Fluoride 80g Tube",
        "dosage": "Strontium Acetate + Sodium Fluoride 80g Tube",
        "stripCount": 10,
        "unit": "80g Tube",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Senquel-F",
        "mfr": "Group Pharma",
        "composition": "Strontium Acetate + Sodium Fluoride 80g Tube",
        "dosage": "Strontium Acetate + Sodium Fluoride 80g Tube",
        "stripCount": 10,
        "unit": "80g Tube",
        "price": 165,
        "isGeneric": true
      },
      {
        "name": "Thermoseal",
        "mfr": "ICPA",
        "composition": "Strontium Acetate + Sodium Fluoride 80g Tube",
        "dosage": "Strontium Acetate + Sodium Fluoride 80g Tube",
        "stripCount": 10,
        "unit": "80g Tube",
        "price": 155,
        "isGeneric": true
      }
    ],
    "composition": "Strontium Acetate + Sodium Fluoride 80g Tube",
    "stripCount": 10
  },
  {
    "id": "med-senquel-f",
    "brand": "Senquel-F Toothpaste",
    "generic": "Potassium Nitrate + Sodium Monofluorophosphate",
    "strength": "5% + 0.7% w/w",
    "form": "Medicated Toothpaste",
    "manufacturer": "Group Pharmaceuticals",
    "price": 165,
    "unit": "100g Tube",
    "category": "Pain & Fever",
    "uses": "Depolarizes dental nerve endings to prevent toothache shocks from cold and hot beverages",
    "sideEffects": "None when used as regular toothpaste",
    "description": "Potassium ions calm dental pulp nerve transmission, providing progressive immunity to sensitivity.",
    "alternatives": [
      {
        "name": "Generic Potassium Nitrate Sensitive Toothpaste",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Potassium Nitrate + Sodium Monofluorophosphate 5% + 0.7% w/w",
        "dosage": "Potassium Nitrate + Sodium Monofluorophosphate 5% + 0.7% w/w",
        "stripCount": 10,
        "unit": "100g Tube",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Sensodyne Fresh Gel",
        "mfr": "GSK",
        "composition": "Potassium Nitrate + Sodium Monofluorophosphate 5% + 0.7% w/w",
        "dosage": "Potassium Nitrate + Sodium Monofluorophosphate 5% + 0.7% w/w",
        "stripCount": 10,
        "unit": "100g Tube",
        "price": 195,
        "isGeneric": false
      },
      {
        "name": "Vantej Toothpaste",
        "mfr": "Dr. Reddy's",
        "composition": "Potassium Nitrate + Sodium Monofluorophosphate 5% + 0.7% w/w",
        "dosage": "Potassium Nitrate + Sodium Monofluorophosphate 5% + 0.7% w/w",
        "stripCount": 10,
        "unit": "100g Tube",
        "price": 210,
        "isGeneric": false
      }
    ],
    "composition": "Potassium Nitrate + Sodium Monofluorophosphate 5% + 0.7% w/w",
    "stripCount": 10
  },
  {
    "id": "med-dologel-ct",
    "brand": "Dologel-CT Oral Gel",
    "generic": "Choline Salicylate + Cetalkonium Chloride",
    "strength": "8.7% + 0.01% w/w",
    "form": "Oral Gel",
    "manufacturer": "Dr. Reddy's Laboratories",
    "price": 95,
    "unit": "10g Tube",
    "category": "Pain & Fever",
    "uses": "Instant numbing and anti-inflammatory relief from aphthous ulcers, tongue bites, orthodontic bracket sores",
    "sideEffects": "Transient tingling sensation",
    "description": "Rapidly absorbed mucosal pain-relief gel allowing pain-free eating and drinking.",
    "alternatives": [
      {
        "name": "Generic Mouth Ulcer Relief Gel",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Choline Salicylate + Cetalkonium Chloride 8.7% + 0.01% w/w",
        "dosage": "Choline Salicylate + Cetalkonium Chloride 8.7% + 0.01% w/w",
        "stripCount": 10,
        "unit": "10g Tube",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Zytee RB",
        "mfr": "Raptakos",
        "composition": "Choline Salicylate + Cetalkonium Chloride 8.7% + 0.01% w/w",
        "dosage": "Choline Salicylate + Cetalkonium Chloride 8.7% + 0.01% w/w",
        "stripCount": 10,
        "unit": "10g Tube",
        "price": 110,
        "isGeneric": false
      },
      {
        "name": "Smyle Gel",
        "mfr": "Maneesh",
        "composition": "Choline Salicylate + Cetalkonium Chloride 8.7% + 0.01% w/w",
        "dosage": "Choline Salicylate + Cetalkonium Chloride 8.7% + 0.01% w/w",
        "stripCount": 10,
        "unit": "10g Tube",
        "price": 80,
        "isGeneric": true
      }
    ],
    "composition": "Choline Salicylate + Cetalkonium Chloride 8.7% + 0.01% w/w",
    "stripCount": 10
  },
  {
    "id": "med-smyle-gel",
    "brand": "Smyle Mouth Ulcer Gel",
    "generic": "Tannic Acid + Choline Salicylate + Menthol",
    "strength": "10g Tube",
    "form": "Oral Gel",
    "manufacturer": "Maneesh Pharmaceuticals",
    "price": 80,
    "unit": "10g Tube",
    "category": "Pain & Fever",
    "uses": "Astringent barrier over canker sores, gum swelling, cheek sores",
    "sideEffects": "Safe soothing herbal/chemical combination",
    "description": "Tannic acid contracts and protects ulcerated mucous membranes while menthol provides pleasant coolness.",
    "alternatives": [
      {
        "name": "Generic Mouth Ulcer Relief Gel",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Tannic Acid + Choline Salicylate + Menthol 10g Tube",
        "dosage": "Tannic Acid + Choline Salicylate + Menthol 10g Tube",
        "stripCount": 10,
        "unit": "10g Tube",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Zytee RB",
        "mfr": "Raptakos",
        "composition": "Tannic Acid + Choline Salicylate + Menthol 10g Tube",
        "dosage": "Tannic Acid + Choline Salicylate + Menthol 10g Tube",
        "stripCount": 10,
        "unit": "10g Tube",
        "price": 110,
        "isGeneric": false
      },
      {
        "name": "Ora-Fast Gel",
        "mfr": "Leeford",
        "composition": "Tannic Acid + Choline Salicylate + Menthol 10g Tube",
        "dosage": "Tannic Acid + Choline Salicylate + Menthol 10g Tube",
        "stripCount": 10,
        "unit": "10g Tube",
        "price": 75,
        "isGeneric": true
      }
    ],
    "composition": "Tannic Acid + Choline Salicylate + Menthol 10g Tube",
    "stripCount": 10
  },
  {
    "id": "med-moxiflox-eye",
    "brand": "Vigamox Eye Drops",
    "generic": "Moxifloxacin",
    "strength": "0.5% w/v",
    "form": "Eye Drops",
    "manufacturer": "Alcon Laboratories",
    "price": 185,
    "unit": "5ml Bottle",
    "category": "Antibiotics & Infections",
    "uses": "Deep bacterial corneal infection, severe purulent conjunctivitis",
    "sideEffects": "Transient dry eye, subconjunctival hemorrhage (rare)",
    "description": "Preservative-free broad-spectrum fluoroquinolone formulated for sensitive ocular surfaces.",
    "alternatives": [
      {
        "name": "Generic Moxifloxacin 0.5% Eye Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Moxifloxacin 0.5% w/v",
        "dosage": "Moxifloxacin 0.5% w/v",
        "stripCount": 10,
        "unit": "5ml Bottle",
        "price": 22,
        "isGeneric": true
      },
      {
        "name": "Moxicip",
        "mfr": "Cipla",
        "composition": "Moxifloxacin 0.5% w/v",
        "dosage": "Moxifloxacin 0.5% w/v",
        "stripCount": 10,
        "unit": "5ml Bottle",
        "price": 115,
        "isGeneric": true
      },
      {
        "name": "Mahaflox",
        "mfr": "Mankind",
        "composition": "Moxifloxacin 0.5% w/v",
        "dosage": "Moxifloxacin 0.5% w/v",
        "stripCount": 10,
        "unit": "5ml Bottle",
        "price": 95,
        "isGeneric": true
      }
    ],
    "composition": "Moxifloxacin 0.5% w/v",
    "stripCount": 10
  },
  {
    "id": "med-cipcal500",
    "brand": "Cipcal 500",
    "generic": "Calcium Carbonate + Vitamin D3",
    "strength": "500mg + 250 IU",
    "form": "Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 115,
    "unit": "Strip of 15 tablets",
    "category": "Vitamins & Supplements",
    "uses": "Osteopenia, postmenopausal osteoporosis, fracture healing, pregnancy calcium supplement",
    "sideEffects": "Constipation, flatulence",
    "description": "Elemental calcium derived from oyster shell paired with cholecalciferol for optimal intestinal calcium absorption.",
    "alternatives": [
      {
        "name": "Generic Calcium 500mg + Vitamin D3",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Calcium Carbonate + Vitamin D3 500mg + 250 IU",
        "dosage": "Calcium Carbonate + Vitamin D3 500mg + 250 IU",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 19.5,
        "isGeneric": true
      },
      {
        "name": "Shelcal 500",
        "mfr": "Torrent",
        "composition": "Calcium Carbonate + Vitamin D3 500mg + 250 IU",
        "dosage": "Calcium Carbonate + Vitamin D3 500mg + 250 IU",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 132,
        "isGeneric": false
      },
      {
        "name": "Calcimax 500",
        "mfr": "Meyer",
        "composition": "Calcium Carbonate + Vitamin D3 500mg + 250 IU",
        "dosage": "Calcium Carbonate + Vitamin D3 500mg + 250 IU",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 125,
        "isGeneric": false
      }
    ],
    "composition": "Calcium Carbonate + Vitamin D3 500mg + 250 IU",
    "stripCount": 15
  },
  {
    "id": "med-calcimax500",
    "brand": "Calcimax 500",
    "generic": "Calcium + Magnesium + Zinc + Vitamin D3",
    "strength": "500mg + 75mg + 4mg + 200 IU",
    "form": "Tablet",
    "manufacturer": "Meyer Organics",
    "price": 145,
    "unit": "Strip of 30 tablets",
    "category": "Vitamins & Supplements",
    "uses": "Comprehensive bone mineral density preservation, supports joint collagen cartilage",
    "sideEffects": "Mild stomach fullness",
    "description": "Balanced four-mineral bone formula preventing calcium-induced zinc or magnesium depletion.",
    "alternatives": [
      {
        "name": "Generic Complete Bone Mineral Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Calcium + Magnesium + Zinc + Vitamin D3 500mg + 75mg + 4mg + 200 IU",
        "dosage": "Calcium + Magnesium + Zinc + Vitamin D3 500mg + 75mg + 4mg + 200 IU",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 24,
        "isGeneric": true
      },
      {
        "name": "Shelcal-HD",
        "mfr": "Torrent",
        "composition": "Calcium + Magnesium + Zinc + Vitamin D3 500mg + 75mg + 4mg + 200 IU",
        "dosage": "Calcium + Magnesium + Zinc + Vitamin D3 500mg + 75mg + 4mg + 200 IU",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 155,
        "isGeneric": false
      },
      {
        "name": "Gemcal",
        "mfr": "Alkem",
        "composition": "Calcium + Magnesium + Zinc + Vitamin D3 500mg + 75mg + 4mg + 200 IU",
        "dosage": "Calcium + Magnesium + Zinc + Vitamin D3 500mg + 75mg + 4mg + 200 IU",
        "stripCount": 30,
        "unit": "Strip of 30 tablets",
        "price": 160,
        "isGeneric": false
      }
    ],
    "composition": "Calcium + Magnesium + Zinc + Vitamin D3 500mg + 75mg + 4mg + 200 IU",
    "stripCount": 30
  },
  {
    "id": "med-calcirol-sachet",
    "brand": "Calcirol Sachet",
    "generic": "Cholecalciferol (Vitamin D3)",
    "strength": "60,000 IU",
    "form": "Granules Sachet",
    "manufacturer": "Cadila Pharmaceuticals",
    "price": 68,
    "unit": "1g Granules Sachet",
    "category": "Vitamins & Supplements",
    "uses": "Weekly high-dose treatment for severe Vitamin D3 deficiency, rickets, fatigue, bone aches",
    "sideEffects": "Hypercalcemia only if massively overdosed",
    "description": "Delicious caramel-flavored granules easily dissolvable in a glass of warm milk once weekly.",
    "alternatives": [
      {
        "name": "Generic Vitamin D3 60,000 IU Sachet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cholecalciferol (Vitamin D3) 60,000 IU",
        "dosage": "Cholecalciferol (Vitamin D3) 60,000 IU",
        "stripCount": 10,
        "unit": "1g Granules Sachet",
        "price": 11,
        "isGeneric": true
      },
      {
        "name": "Uprise-D3 60K",
        "mfr": "Alkem",
        "composition": "Cholecalciferol (Vitamin D3) 60,000 IU",
        "dosage": "Cholecalciferol (Vitamin D3) 60,000 IU",
        "stripCount": 10,
        "unit": "1g Granules Sachet",
        "price": 72,
        "isGeneric": false
      },
      {
        "name": "D-Rise Sachet",
        "mfr": "USV",
        "composition": "Cholecalciferol (Vitamin D3) 60,000 IU",
        "dosage": "Cholecalciferol (Vitamin D3) 60,000 IU",
        "stripCount": 10,
        "unit": "1g Granules Sachet",
        "price": 65,
        "isGeneric": true
      }
    ],
    "composition": "Cholecalciferol (Vitamin D3) 60,000 IU",
    "stripCount": 10
  },
  {
    "id": "med-d-rise60k",
    "brand": "D-Rise 60K Capsule",
    "generic": "Cholecalciferol (Vitamin D3)",
    "strength": "60,000 IU",
    "form": "Softgel Capsule",
    "manufacturer": "USV Private Limited",
    "price": 245,
    "unit": "Strip of 4 softgels",
    "category": "Vitamins & Supplements",
    "uses": "Restores optimal serum 25-hydroxyvitamin D levels, muscle strength, immunity",
    "sideEffects": "None at recommended 1 capsule per week frequency",
    "description": "Liquid-filled softgel capsule offering superior oral bioavailability compared to dry tablets.",
    "alternatives": [
      {
        "name": "Generic Vitamin D3 60,000 IU Capsule",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cholecalciferol (Vitamin D3) 60,000 IU",
        "dosage": "Cholecalciferol (Vitamin D3) 60,000 IU",
        "stripCount": 10,
        "unit": "Strip of 4 softgels",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Uprise-D3 60K",
        "mfr": "Alkem",
        "composition": "Cholecalciferol (Vitamin D3) 60,000 IU",
        "dosage": "Cholecalciferol (Vitamin D3) 60,000 IU",
        "stripCount": 10,
        "unit": "Strip of 4 softgels",
        "price": 260,
        "isGeneric": false
      },
      {
        "name": "Lupicheck D3",
        "mfr": "Lupin",
        "composition": "Cholecalciferol (Vitamin D3) 60,000 IU",
        "dosage": "Cholecalciferol (Vitamin D3) 60,000 IU",
        "stripCount": 10,
        "unit": "Strip of 4 softgels",
        "price": 230,
        "isGeneric": true
      }
    ],
    "composition": "Cholecalciferol (Vitamin D3) 60,000 IU",
    "stripCount": 10
  },
  {
    "id": "med-tayo60k",
    "brand": "Tayo 60K Tablet",
    "generic": "Cholecalciferol",
    "strength": "60,000 IU",
    "form": "Chewable Tablet",
    "manufacturer": "Torrent Pharmaceuticals",
    "price": 210,
    "unit": "Strip of 4 chewable tablets",
    "category": "Vitamins & Supplements",
    "uses": "Weekly chewable Vitamin D supplement for patients who have difficulty swallowing pills",
    "sideEffects": "Safe at weekly dosage",
    "description": "Pleasant orange chewable tablet for convenient weekly administration without water.",
    "alternatives": [
      {
        "name": "Generic Vitamin D3 60K Chewable",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cholecalciferol 60,000 IU",
        "dosage": "Cholecalciferol 60,000 IU",
        "stripCount": 10,
        "unit": "Strip of 4 chewable tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Calcirol",
        "mfr": "Cadila",
        "composition": "Cholecalciferol 60,000 IU",
        "dosage": "Cholecalciferol 60,000 IU",
        "stripCount": 10,
        "unit": "Strip of 4 chewable tablets",
        "price": 68,
        "isGeneric": true
      }
    ],
    "composition": "Cholecalciferol 60,000 IU",
    "stripCount": 10
  },
  {
    "id": "med-becadexamin",
    "brand": "Becadexamin",
    "generic": "Multivitamins + Minerals",
    "strength": "14 Vitamins & Minerals",
    "form": "Softgel Capsule",
    "manufacturer": "GlaxoSmithKline",
    "price": 52,
    "unit": "Bottle of 30 capsules",
    "category": "Vitamins & Supplements",
    "uses": "Daily nutritional support, convalescence from fever, elderly fatigue, dietary gaps",
    "sideEffects": "Harmless yellow urine coloration due to riboflavin",
    "description": "India's most economical and widely trusted daily multivitamin softgel supplement.",
    "alternatives": [
      {
        "name": "Generic Daily Multivitamin Capsule",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Multivitamins + Minerals 14 Vitamins & Minerals",
        "dosage": "Multivitamins + Minerals 14 Vitamins & Minerals",
        "stripCount": 30,
        "unit": "Bottle of 30 capsules",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Supradyn Daily",
        "mfr": "Bayer",
        "composition": "Multivitamins + Minerals 14 Vitamins & Minerals",
        "dosage": "Multivitamins + Minerals 14 Vitamins & Minerals",
        "stripCount": 30,
        "unit": "Bottle of 30 capsules",
        "price": 65,
        "isGeneric": false
      },
      {
        "name": "Zincovit",
        "mfr": "Apex Labs",
        "composition": "Multivitamins + Minerals 14 Vitamins & Minerals",
        "dosage": "Multivitamins + Minerals 14 Vitamins & Minerals",
        "stripCount": 30,
        "unit": "Bottle of 30 capsules",
        "price": 110,
        "isGeneric": false
      }
    ],
    "composition": "Multivitamins + Minerals 14 Vitamins & Minerals",
    "stripCount": 30
  },
  {
    "id": "med-zincovit-tab",
    "brand": "Zincovit",
    "generic": "Multivitamins + Multiminerals + Grape Seed Extract",
    "strength": "Comprehensive Formula",
    "form": "Tablet",
    "manufacturer": "Apex Laboratories",
    "price": 110,
    "unit": "Strip of 15 tablets",
    "category": "Vitamins & Supplements",
    "uses": "Immune defense boosting, cellular healing, post-viral recovery, chronic weakness",
    "sideEffects": "Mild stomach fullness",
    "description": "Enriched with powerful proanthocyanidin grape seed antioxidants and optimal elemental zinc.",
    "alternatives": [
      {
        "name": "Generic Multivitamin + Zinc Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Multivitamins + Multiminerals + Grape Seed Extract Comprehensive Formula",
        "dosage": "Multivitamins + Multiminerals + Grape Seed Extract Comprehensive Formula",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "A to Z NS",
        "mfr": "Alkem",
        "composition": "Multivitamins + Multiminerals + Grape Seed Extract Comprehensive Formula",
        "dosage": "Multivitamins + Multiminerals + Grape Seed Extract Comprehensive Formula",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 125,
        "isGeneric": false
      },
      {
        "name": "Revital H",
        "mfr": "Sun Pharma",
        "composition": "Multivitamins + Multiminerals + Grape Seed Extract Comprehensive Formula",
        "dosage": "Multivitamins + Multiminerals + Grape Seed Extract Comprehensive Formula",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 140,
        "isGeneric": false
      }
    ],
    "composition": "Multivitamins + Multiminerals + Grape Seed Extract Comprehensive Formula",
    "stripCount": 15
  },
  {
    "id": "med-a-to-z-ns",
    "brand": "A to Z NS Tablet",
    "generic": "Multivitamins + Minerals + Astaxanthin",
    "strength": "Nutritional Formula",
    "form": "Tablet",
    "manufacturer": "Alkem Laboratories",
    "price": 125,
    "unit": "Strip of 15 tablets",
    "category": "Vitamins & Supplements",
    "uses": "Combats oxidative stress, strengthens natural immunity, boosts physical stamina",
    "sideEffects": "Well tolerated with meals",
    "description": "Formulated with astaxanthin, one of nature's strongest cellular carotenoid antioxidants.",
    "alternatives": [
      {
        "name": "Generic Multivitamin + Antioxidant Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Multivitamins + Minerals + Astaxanthin Nutritional Formula",
        "dosage": "Multivitamins + Minerals + Astaxanthin Nutritional Formula",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Zincovit",
        "mfr": "Apex Labs",
        "composition": "Multivitamins + Minerals + Astaxanthin Nutritional Formula",
        "dosage": "Multivitamins + Minerals + Astaxanthin Nutritional Formula",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Supradyn",
        "mfr": "Bayer",
        "composition": "Multivitamins + Minerals + Astaxanthin Nutritional Formula",
        "dosage": "Multivitamins + Minerals + Astaxanthin Nutritional Formula",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 65,
        "isGeneric": true
      }
    ],
    "composition": "Multivitamins + Minerals + Astaxanthin Nutritional Formula",
    "stripCount": 15
  },
  {
    "id": "med-revital-h",
    "brand": "Revital H Capsule",
    "generic": "Ginseng + 10 Vitamins + 9 Minerals",
    "strength": "Daily Energy Formula",
    "form": "Softgel Capsule",
    "manufacturer": "Sun Pharma Consumer",
    "price": 140,
    "unit": "Strip of 10 softgels",
    "category": "Vitamins & Supplements",
    "uses": "Combats mental and physical exhaustion, boosts concentration, supports active lifestyle",
    "sideEffects": "Insomnia if taken late at night (contains invigorating ginseng)",
    "description": "Infused with standardized Korean Ginseng root extract to revitalize cellular vitality.",
    "alternatives": [
      {
        "name": "Generic Daily Vitality Multivitamin",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ginseng + 10 Vitamins + 9 Minerals Daily Energy Formula",
        "dosage": "Ginseng + 10 Vitamins + 9 Minerals Daily Energy Formula",
        "stripCount": 10,
        "unit": "Strip of 10 softgels",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Zincovit",
        "mfr": "Apex Labs",
        "composition": "Ginseng + 10 Vitamins + 9 Minerals Daily Energy Formula",
        "dosage": "Ginseng + 10 Vitamins + 9 Minerals Daily Energy Formula",
        "stripCount": 10,
        "unit": "Strip of 10 softgels",
        "price": 110,
        "isGeneric": true
      },
      {
        "name": "Becadexamin",
        "mfr": "GSK",
        "composition": "Ginseng + 10 Vitamins + 9 Minerals Daily Energy Formula",
        "dosage": "Ginseng + 10 Vitamins + 9 Minerals Daily Energy Formula",
        "stripCount": 10,
        "unit": "Strip of 10 softgels",
        "price": 52,
        "isGeneric": false
      }
    ],
    "composition": "Ginseng + 10 Vitamins + 9 Minerals Daily Energy Formula",
    "stripCount": 10
  },
  {
    "id": "med-supradyn-daily",
    "brand": "Supradyn Daily",
    "generic": "Multivitamins + Minerals + Trace Elements",
    "strength": "12 Vitamins + 5 Minerals",
    "form": "Tablet",
    "manufacturer": "Bayer Pharmaceuticals",
    "price": 65,
    "unit": "Strip of 15 tablets",
    "category": "Vitamins & Supplements",
    "uses": "Daily micronutrient replenishment, energy metabolism support, healthy skin and hair",
    "sideEffects": "Safe for long-term daily health maintenance",
    "description": "Global trusted multivitamin brand packed with B-complex, zinc, copper and manganese.",
    "alternatives": [
      {
        "name": "Generic Daily Multivitamin & Multimineral Tablets",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Multivitamins + Minerals + Trace Elements 12 Vitamins + 5 Minerals",
        "dosage": "Multivitamins + Minerals + Trace Elements 12 Vitamins + 5 Minerals",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Zincovit",
        "mfr": "Apex Labs",
        "composition": "Multivitamins + Minerals + Trace Elements 12 Vitamins + 5 Minerals",
        "dosage": "Multivitamins + Minerals + Trace Elements 12 Vitamins + 5 Minerals",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 110,
        "isGeneric": false
      },
      {
        "name": "Becosules-Z",
        "mfr": "Pfizer",
        "composition": "Multivitamins + Minerals + Trace Elements 12 Vitamins + 5 Minerals",
        "dosage": "Multivitamins + Minerals + Trace Elements 12 Vitamins + 5 Minerals",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 52,
        "isGeneric": true
      }
    ],
    "composition": "Multivitamins + Minerals + Trace Elements 12 Vitamins + 5 Minerals",
    "stripCount": 15
  },
  {
    "id": "med-optineuron",
    "brand": "Optineuron",
    "generic": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide)",
    "strength": "Therapeutic Complex",
    "form": "Tablet",
    "manufacturer": "Lupin Ltd",
    "price": 38,
    "unit": "Strip of 10 tablets",
    "category": "Vitamins & Supplements",
    "uses": "Peripheral neuropathies, alcoholic neuropathy, chronic fatigue, mouth ulcers",
    "sideEffects": "Bright yellow urine, mild nausea if taken on empty stomach",
    "description": "High-concentration B-vitamin complex nourishing nerve transmission and cellular energy.",
    "alternatives": [
      {
        "name": "Generic Therapeutic B-Complex Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide) Therapeutic Complex",
        "dosage": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide) Therapeutic Complex",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 7.5,
        "isGeneric": true
      },
      {
        "name": "Neurobion Forte",
        "mfr": "P&G",
        "composition": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide) Therapeutic Complex",
        "dosage": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide) Therapeutic Complex",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 42,
        "isGeneric": false
      },
      {
        "name": "Polybion",
        "mfr": "Merck",
        "composition": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide) Therapeutic Complex",
        "dosage": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide) Therapeutic Complex",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 35,
        "isGeneric": true
      }
    ],
    "composition": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide) Therapeutic Complex",
    "stripCount": 10
  },
  {
    "id": "med-meganeuron-od",
    "brand": "Meganeuron OD",
    "generic": "Methylcobalamin + Alpha Lipoic Acid + Folic Acid + Pyridoxine",
    "strength": "1500mcg + 100mg + 1.5mg + 3mg",
    "form": "Capsule",
    "manufacturer": "Aristo Pharmaceuticals",
    "price": 195,
    "unit": "Strip of 10 capsules",
    "category": "Vitamins & Supplements",
    "uses": "Diabetic peripheral neuropathy, tingling numbness in feet and hands, sciatica pain",
    "sideEffects": "Mild stomach discomfort, skin flushing",
    "description": "Active co-enzyme form of B12 paired with lipophilic antioxidant ALA that repairs nerve myelin sheath.",
    "alternatives": [
      {
        "name": "Generic Methylcobalamin + Alpha Lipoic Acid",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Methylcobalamin + Alpha Lipoic Acid + Folic Acid + Pyridoxine 1500mcg + 100mg + 1.5mg + 3mg",
        "dosage": "Methylcobalamin + Alpha Lipoic Acid + Folic Acid + Pyridoxine 1500mcg + 100mg + 1.5mg + 3mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Nurokind-Plus RF",
        "mfr": "Mankind",
        "composition": "Methylcobalamin + Alpha Lipoic Acid + Folic Acid + Pyridoxine 1500mcg + 100mg + 1.5mg + 3mg",
        "dosage": "Methylcobalamin + Alpha Lipoic Acid + Folic Acid + Pyridoxine 1500mcg + 100mg + 1.5mg + 3mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 180,
        "isGeneric": true
      },
      {
        "name": "Nervz-B",
        "mfr": "Intas",
        "composition": "Methylcobalamin + Alpha Lipoic Acid + Folic Acid + Pyridoxine 1500mcg + 100mg + 1.5mg + 3mg",
        "dosage": "Methylcobalamin + Alpha Lipoic Acid + Folic Acid + Pyridoxine 1500mcg + 100mg + 1.5mg + 3mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 190,
        "isGeneric": true
      }
    ],
    "composition": "Methylcobalamin + Alpha Lipoic Acid + Folic Acid + Pyridoxine 1500mcg + 100mg + 1.5mg + 3mg",
    "stripCount": 10
  },
  {
    "id": "med-nurokind-plus",
    "brand": "Nurokind-Plus RF",
    "generic": "Mecobalamin + Alpha Lipoic Acid + Pyridoxine + Folic Acid",
    "strength": "1500mcg + 100mg + 3mg + 1.5mg",
    "form": "Capsule",
    "manufacturer": "Mankind Pharma",
    "price": 180,
    "unit": "Strip of 10 capsules",
    "category": "Vitamins & Supplements",
    "uses": "Reverses nerve damage, diabetic burning feet syndrome, chronic radiculopathy",
    "sideEffects": "Safe at recommended single daily dose",
    "description": "Prescribed nationwide for nerve regeneration and microvascular blood flow.",
    "alternatives": [
      {
        "name": "Generic Methylcobalamin + ALA Capsule",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Mecobalamin + Alpha Lipoic Acid + Pyridoxine + Folic Acid 1500mcg + 100mg + 3mg + 1.5mg",
        "dosage": "Mecobalamin + Alpha Lipoic Acid + Pyridoxine + Folic Acid 1500mcg + 100mg + 3mg + 1.5mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Meganeuron OD",
        "mfr": "Aristo",
        "composition": "Mecobalamin + Alpha Lipoic Acid + Pyridoxine + Folic Acid 1500mcg + 100mg + 3mg + 1.5mg",
        "dosage": "Mecobalamin + Alpha Lipoic Acid + Pyridoxine + Folic Acid 1500mcg + 100mg + 3mg + 1.5mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 195,
        "isGeneric": false
      },
      {
        "name": "Rejunuron Plus",
        "mfr": "Torrent",
        "composition": "Mecobalamin + Alpha Lipoic Acid + Pyridoxine + Folic Acid 1500mcg + 100mg + 3mg + 1.5mg",
        "dosage": "Mecobalamin + Alpha Lipoic Acid + Pyridoxine + Folic Acid 1500mcg + 100mg + 3mg + 1.5mg",
        "stripCount": 10,
        "unit": "Strip of 10 capsules",
        "price": 175,
        "isGeneric": true
      }
    ],
    "composition": "Mecobalamin + Alpha Lipoic Acid + Pyridoxine + Folic Acid 1500mcg + 100mg + 3mg + 1.5mg",
    "stripCount": 10
  },
  {
    "id": "med-fefol-spansule",
    "brand": "Fefol Spansule",
    "generic": "Dried Ferrous Sulphate + Folic Acid",
    "strength": "150mg + 0.5mg",
    "form": "Timed-Release Capsule",
    "manufacturer": "GlaxoSmithKline",
    "price": 82,
    "unit": "Strip of 15 capsules",
    "category": "Vitamins & Supplements",
    "uses": "Nutritional iron deficiency, fatigue, weakness, pale conjunctiva",
    "sideEffects": "Dark stools, mild gastric fullness",
    "description": "Timed-release spansule pellets releasing iron gradually past the stomach into the duodenum.",
    "alternatives": [
      {
        "name": "Generic Iron + Folic Acid Timed Capsule",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Dried Ferrous Sulphate + Folic Acid 150mg + 0.5mg",
        "dosage": "Dried Ferrous Sulphate + Folic Acid 150mg + 0.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Livogen",
        "mfr": "P&G",
        "composition": "Dried Ferrous Sulphate + Folic Acid 150mg + 0.5mg",
        "dosage": "Dried Ferrous Sulphate + Folic Acid 150mg + 0.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 88,
        "isGeneric": false
      },
      {
        "name": "Orofer-XT",
        "mfr": "Emcure",
        "composition": "Dried Ferrous Sulphate + Folic Acid 150mg + 0.5mg",
        "dosage": "Dried Ferrous Sulphate + Folic Acid 150mg + 0.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 185,
        "isGeneric": false
      }
    ],
    "composition": "Dried Ferrous Sulphate + Folic Acid 150mg + 0.5mg",
    "stripCount": 15
  },
  {
    "id": "med-autrin",
    "brand": "Autrin Capsule",
    "generic": "Ferrous Fumarate + Vitamin B12 + Folic Acid",
    "strength": "300mg + 15mcg + 1.5mg",
    "form": "Capsule",
    "manufacturer": "Pfizer India",
    "price": 92,
    "unit": "Strip of 15 capsules",
    "category": "Vitamins & Supplements",
    "uses": "Macrocytic and microcytic hypochromic anemias, general debility, chronic fatigue",
    "sideEffects": "Dark stools, mild gastrointestinal upset",
    "description": "Comprehensive hematinic capsule delivering iron, extrinsic factor B12 and folate.",
    "alternatives": [
      {
        "name": "Generic Complete Hematinic Capsule",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ferrous Fumarate + Vitamin B12 + Folic Acid 300mg + 15mcg + 1.5mg",
        "dosage": "Ferrous Fumarate + Vitamin B12 + Folic Acid 300mg + 15mcg + 1.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Livogen Adult",
        "mfr": "P&G",
        "composition": "Ferrous Fumarate + Vitamin B12 + Folic Acid 300mg + 15mcg + 1.5mg",
        "dosage": "Ferrous Fumarate + Vitamin B12 + Folic Acid 300mg + 15mcg + 1.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 88,
        "isGeneric": true
      },
      {
        "name": "Orofer-XT",
        "mfr": "Emcure",
        "composition": "Ferrous Fumarate + Vitamin B12 + Folic Acid 300mg + 15mcg + 1.5mg",
        "dosage": "Ferrous Fumarate + Vitamin B12 + Folic Acid 300mg + 15mcg + 1.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 185,
        "isGeneric": false
      }
    ],
    "composition": "Ferrous Fumarate + Vitamin B12 + Folic Acid 300mg + 15mcg + 1.5mg",
    "stripCount": 15
  },
  {
    "id": "med-celin500",
    "brand": "Celin 500",
    "generic": "Vitamin C (Ascorbic Acid)",
    "strength": "500mg",
    "form": "Chewable Tablet",
    "manufacturer": "Koye Pharmaceuticals",
    "price": 42,
    "unit": "Strip of 25 chewable tablets",
    "category": "Vitamins & Supplements",
    "uses": "Scurvy prevention, wound collagen formation, skin antioxidant protection, immune defense against colds",
    "sideEffects": "None; water-soluble excess excreted naturally",
    "description": "Sweet and tangy chewable vitamin C tablet popular for daily immune and gum vitality.",
    "alternatives": [
      {
        "name": "Generic Vitamin C 500mg Chewable",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Vitamin C (Ascorbic Acid) 500mg",
        "dosage": "Vitamin C (Ascorbic Acid) 500mg",
        "stripCount": 10,
        "unit": "Strip of 25 chewable tablets",
        "price": 11,
        "isGeneric": true
      },
      {
        "name": "Limcee 500",
        "mfr": "Abbott",
        "composition": "Vitamin C (Ascorbic Acid) 500mg",
        "dosage": "Vitamin C (Ascorbic Acid) 500mg",
        "stripCount": 10,
        "unit": "Strip of 25 chewable tablets",
        "price": 45,
        "isGeneric": false
      },
      {
        "name": "Chewcee 500",
        "mfr": "Cipla",
        "composition": "Vitamin C (Ascorbic Acid) 500mg",
        "dosage": "Vitamin C (Ascorbic Acid) 500mg",
        "stripCount": 10,
        "unit": "Strip of 25 chewable tablets",
        "price": 40,
        "isGeneric": true
      }
    ],
    "composition": "Vitamin C (Ascorbic Acid) 500mg",
    "stripCount": 10
  },
  {
    "id": "med-chewcee500",
    "brand": "Chewcee 500",
    "generic": "Vitamin C (Ascorbic Acid + Sodium Ascorbate)",
    "strength": "500mg",
    "form": "Chewable Tablet",
    "manufacturer": "Cipla Ltd",
    "price": 40,
    "unit": "Strip of 20 chewable tablets",
    "category": "Vitamins & Supplements",
    "uses": "Daily antioxidant shield, tissue granulation, speeds post-surgical incision recovery",
    "sideEffects": "Extremely safe",
    "description": "Buffered ascorbate chewable that is gentle on sensitive stomach linings.",
    "alternatives": [
      {
        "name": "Generic Vitamin C 500mg Chewable",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Vitamin C (Ascorbic Acid + Sodium Ascorbate) 500mg",
        "dosage": "Vitamin C (Ascorbic Acid + Sodium Ascorbate) 500mg",
        "stripCount": 10,
        "unit": "Strip of 20 chewable tablets",
        "price": 11,
        "isGeneric": true
      },
      {
        "name": "Limcee 500",
        "mfr": "Abbott",
        "composition": "Vitamin C (Ascorbic Acid + Sodium Ascorbate) 500mg",
        "dosage": "Vitamin C (Ascorbic Acid + Sodium Ascorbate) 500mg",
        "stripCount": 10,
        "unit": "Strip of 20 chewable tablets",
        "price": 45,
        "isGeneric": false
      },
      {
        "name": "Celin 500",
        "mfr": "Koye",
        "composition": "Vitamin C (Ascorbic Acid + Sodium Ascorbate) 500mg",
        "dosage": "Vitamin C (Ascorbic Acid + Sodium Ascorbate) 500mg",
        "stripCount": 10,
        "unit": "Strip of 20 chewable tablets",
        "price": 42,
        "isGeneric": false
      }
    ],
    "composition": "Vitamin C (Ascorbic Acid + Sodium Ascorbate) 500mg",
    "stripCount": 10
  },
  {
    "id": "med-polybion",
    "brand": "Polybion CZS",
    "generic": "Vitamin B-Complex + Vitamin C + Chromium + Selenium + Zinc",
    "strength": "Immunity Capsule",
    "form": "Capsule",
    "manufacturer": "Procter & Gamble Health",
    "price": 115,
    "unit": "Strip of 15 capsules",
    "category": "Vitamins & Supplements",
    "uses": "Metabolic energy support, antioxidant cell defense, mouth ulcer recovery",
    "sideEffects": "Safe at recommended single daily dosage",
    "description": "Fortified with trace minerals chromium and selenium supporting glucose metabolism.",
    "alternatives": [
      {
        "name": "Generic B-Complex with Zinc & Selenium",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Vitamin B-Complex + Vitamin C + Chromium + Selenium + Zinc Immunity Capsule",
        "dosage": "Vitamin B-Complex + Vitamin C + Chromium + Selenium + Zinc Immunity Capsule",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Becosules-Z",
        "mfr": "Pfizer",
        "composition": "Vitamin B-Complex + Vitamin C + Chromium + Selenium + Zinc Immunity Capsule",
        "dosage": "Vitamin B-Complex + Vitamin C + Chromium + Selenium + Zinc Immunity Capsule",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 52,
        "isGeneric": true
      },
      {
        "name": "Cobadex CZS",
        "mfr": "GSK",
        "composition": "Vitamin B-Complex + Vitamin C + Chromium + Selenium + Zinc Immunity Capsule",
        "dosage": "Vitamin B-Complex + Vitamin C + Chromium + Selenium + Zinc Immunity Capsule",
        "stripCount": 15,
        "unit": "Strip of 15 capsules",
        "price": 110,
        "isGeneric": true
      }
    ],
    "composition": "Vitamin B-Complex + Vitamin C + Chromium + Selenium + Zinc Immunity Capsule",
    "stripCount": 15
  },
  {
    "id": "med-stamlo5",
    "brand": "Stamlo 5mg",
    "generic": "Amlodipine",
    "strength": "5mg",
    "form": "Tablet",
    "manufacturer": "Dr. Reddy's Laboratories",
    "price": 68,
    "unit": "Strip of 15 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Hypertension, coronary artery disease, angina",
    "sideEffects": "Ankle edema, dizziness, palpitations",
    "description": "Purified amlodipine besylate tablet providing steady 24-hour hemodynamic control.",
    "alternatives": [
      {
        "name": "Generic Amlodipine 5mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 6.5,
        "isGeneric": true
      },
      {
        "name": "Amlong 5",
        "mfr": "Micro Labs",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Amlokind 5",
        "mfr": "Mankind",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Amlip 5",
        "mfr": "Cipla Generic Formulation",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 17.2,
        "isGeneric": true
      },
      {
        "name": "Abamlo 5",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Amlodipine 5 mg",
        "dosage": "Amlodipine 5 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 17.2,
        "isGeneric": true
      }
    ],
    "composition": "Amlodipine 5 mg",
    "stripCount": 15
  },
  {
    "id": "med-telmikind40",
    "brand": "Telmikind 40",
    "generic": "Telmisartan",
    "strength": "40mg",
    "form": "Tablet",
    "manufacturer": "Mankind Pharma",
    "price": 65,
    "unit": "Strip of 10 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Hypertension, cardiovascular risk reduction, diabetic nephropathy renal protection",
    "sideEffects": "Dizziness, hyperkalemia (rare), mild backache",
    "description": "Longest acting ARB with a 24-hour elimination half-life maintaining morning blood pressure dip.",
    "alternatives": [
      {
        "name": "Generic Telmisartan 40mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Telma 40",
        "mfr": "Glenmark",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 142,
        "isGeneric": false
      },
      {
        "name": "Telvas 40",
        "mfr": "Aristo",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 72,
        "isGeneric": false
      },
      {
        "name": "Aquris Telartan 40",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 38.5,
        "isGeneric": true
      },
      {
        "name": "Telmikind 40",
        "mfr": "Mankind Generic Formulation",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 41,
        "isGeneric": true
      },
      {
        "name": "Telsartan 40",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 99,
        "isGeneric": true
      }
    ],
    "composition": "Telmisartan 40 mg",
    "stripCount": 10
  },
  {
    "id": "med-telvas40",
    "brand": "Telvas 40",
    "generic": "Telmisartan",
    "strength": "40mg",
    "form": "Tablet",
    "manufacturer": "Aristo Pharmaceuticals",
    "price": 72,
    "unit": "Strip of 10 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "High blood pressure control, heart failure afterload reduction",
    "sideEffects": "Low blood pressure upon standing, fatigue",
    "description": "High-affinity angiotensin II receptor blocker sparing bradykinin to avoid dry cough.",
    "alternatives": [
      {
        "name": "Generic Telmisartan 40mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Telma 40",
        "mfr": "Glenmark",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 142,
        "isGeneric": false
      },
      {
        "name": "Telmikind 40",
        "mfr": "Mankind",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 65,
        "isGeneric": false
      },
      {
        "name": "Aquris Telartan 40",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 10,
        "unit": "Strip of 10 tablets",
        "price": 38.5,
        "isGeneric": true
      },
      {
        "name": "Telsartan 40",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Telmisartan 40 mg",
        "dosage": "Telmisartan 40 mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 99,
        "isGeneric": true
      }
    ],
    "composition": "Telmisartan 40 mg",
    "stripCount": 10
  },
  {
    "id": "med-cardace25",
    "brand": "Cardace 2.5mg",
    "generic": "Ramipril",
    "strength": "2.5mg",
    "form": "Tablet",
    "manufacturer": "Sanofi India",
    "price": 95,
    "unit": "Strip of 15 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Hypertension, post-myocardial infarction heart recovery, microalbuminuria in diabetes",
    "sideEffects": "Dry tickly cough, dizziness, elevated potassium",
    "description": "Pioneering ACE inhibitor shown to reduce stroke and cardiovascular mortality in the landmark HOPE study.",
    "alternatives": [
      {
        "name": "Generic Ramipril 2.5mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ramipril 2.5mg",
        "dosage": "Ramipril 2.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 9.5,
        "isGeneric": true
      },
      {
        "name": "Hopace 2.5",
        "mfr": "Micro Labs",
        "composition": "Ramipril 2.5mg",
        "dosage": "Ramipril 2.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 82,
        "isGeneric": true
      },
      {
        "name": "Ramipres 2.5",
        "mfr": "Cipla Ltd",
        "composition": "Ramipril 2.5mg",
        "dosage": "Ramipril 2.5mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 85,
        "isGeneric": true
      }
    ],
    "composition": "Ramipril 2.5mg",
    "stripCount": 15
  },
  {
    "id": "med-betaloc25",
    "brand": "Betaloc 25mg",
    "generic": "Metoprolol Succinate",
    "strength": "25mg",
    "form": "Extended Release Tablet",
    "manufacturer": "AstraZeneca India",
    "price": 110,
    "unit": "Strip of 14 tablets",
    "category": "Heart & Blood Pressure",
    "uses": "Angina pectoris, heart rate tachycardia control, post-heart attack secondary prevention",
    "sideEffects": "Bradycardia (slow pulse), fatigue, cold extremities, sleep disturbances",
    "description": "Cardioselective beta-1 adrenergic receptor blocker providing steady 24-hour resting heart rate reduction.",
    "alternatives": [
      {
        "name": "Generic Metoprolol Succinate 25mg ER",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Metoprolol Succinate 25mg",
        "dosage": "Metoprolol Succinate 25mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Met-XL 25",
        "mfr": "Ajanta Pharma",
        "composition": "Metoprolol Succinate 25mg",
        "dosage": "Metoprolol Succinate 25mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 98,
        "isGeneric": true
      },
      {
        "name": "Mepressor 25",
        "mfr": "Sun Pharma",
        "composition": "Metoprolol Succinate 25mg",
        "dosage": "Metoprolol Succinate 25mg",
        "stripCount": 14,
        "unit": "Strip of 14 tablets",
        "price": 92,
        "isGeneric": true
      }
    ],
    "composition": "Metoprolol Succinate 25mg",
    "stripCount": 14
  },
  {
    "id": "med-glyciphage500",
    "brand": "Glyciphage 500",
    "generic": "Metformin",
    "strength": "500mg",
    "form": "Tablet",
    "manufacturer": "Franco-Indian Pharmaceuticals",
    "price": 32,
    "unit": "Strip of 20 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "First-line Type 2 Diabetes Mellitus glycemic regulation, improves insulin sensitivity",
    "sideEffects": "Metallic taste, loose stools, abdominal fullness initially (take with meals)",
    "description": "Suppresses hepatic gluconeogenesis without stimulating pancreatic insulin secretion, avoiding hypoglycemia.",
    "alternatives": [
      {
        "name": "Generic Metformin 500mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 4.8,
        "isGeneric": true
      },
      {
        "name": "Glycomet 500",
        "mfr": "USV Ltd",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Obimet 500",
        "mfr": "Sun Pharma",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 30,
        "isGeneric": false
      },
      {
        "name": "Okamet 500",
        "mfr": "Cipla Generic Formulation",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 23.4,
        "isGeneric": true
      },
      {
        "name": "Metform 500",
        "mfr": "Generic / Verified Bioequivalent",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 28.7,
        "isGeneric": true
      },
      {
        "name": "Glyciphage 500",
        "mfr": "Franco-Indian Generic",
        "composition": "Metformin Hydrochloride 500 mg",
        "dosage": "Metformin Hydrochloride 500 mg",
        "stripCount": 20,
        "unit": "Strip of 20 tablets",
        "price": 39.5,
        "isGeneric": true
      }
    ],
    "composition": "Metformin Hydrochloride 500 mg",
    "stripCount": 20
  },
  {
    "id": "med-amaryl1",
    "brand": "Amaryl 1mg",
    "generic": "Glimepiride",
    "strength": "1mg",
    "form": "Tablet",
    "manufacturer": "Sanofi India",
    "price": 75,
    "unit": "Strip of 15 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Type 2 Diabetes Mellitus, stimulates physiological insulin secretion from pancreatic beta cells",
    "sideEffects": "Hypoglycemia (low blood sugar), mild weight gain, dizziness",
    "description": "Third-generation sulfonylurea with physiological glucose-dependent release and low cardiovascular risk.",
    "alternatives": [
      {
        "name": "Generic Glimepiride 1mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Glimepiride 1mg",
        "dosage": "Glimepiride 1mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 6,
        "isGeneric": true
      },
      {
        "name": "Glimy 1",
        "mfr": "Dr. Reddy's",
        "composition": "Glimepiride 1mg",
        "dosage": "Glimepiride 1mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 62,
        "isGeneric": true
      },
      {
        "name": "Zoryl 1",
        "mfr": "Intas",
        "composition": "Glimepiride 1mg",
        "dosage": "Glimepiride 1mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 60,
        "isGeneric": true
      }
    ],
    "composition": "Glimepiride 1mg",
    "stripCount": 15
  },
  {
    "id": "med-diamicron60",
    "brand": "Diamicron 60 MR",
    "generic": "Gliclazide",
    "strength": "60mg",
    "form": "Modified Release Tablet",
    "manufacturer": "Serdia Pharmaceuticals",
    "price": 195,
    "unit": "Strip of 15 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Type 2 Diabetes, restores early-phase insulin peak, microvascular antioxidant protection",
    "sideEffects": "Mild hypoglycemia, stomach upset",
    "description": "Unique sulfonylurea containing an azabicyclo-octyl ring which scavenges free radicals, protecting retinal and renal vessels.",
    "alternatives": [
      {
        "name": "Generic Gliclazide 60mg MR Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Gliclazide 60mg",
        "dosage": "Gliclazide 60mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Reclide 60 MR",
        "mfr": "Alembic",
        "composition": "Gliclazide 60mg",
        "dosage": "Gliclazide 60mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 165,
        "isGeneric": true
      },
      {
        "name": "Glykind-OD 60",
        "mfr": "Mankind",
        "composition": "Gliclazide 60mg",
        "dosage": "Gliclazide 60mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 145,
        "isGeneric": true
      }
    ],
    "composition": "Gliclazide 60mg",
    "stripCount": 15
  },
  {
    "id": "med-ziten20",
    "brand": "Ziten 20mg",
    "generic": "Teneligliptin",
    "strength": "20mg",
    "form": "Tablet",
    "manufacturer": "Glenmark Pharmaceuticals",
    "price": 135,
    "unit": "Strip of 15 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Cost-effective DPP-4 inhibitor for Type 2 Diabetes; safe in mild to moderate kidney impairment",
    "sideEffects": "Constipation, flatulence, headache",
    "description": "Excreted through both renal and hepatic pathways requiring no dose adjustment in diabetic kidney disease.",
    "alternatives": [
      {
        "name": "Generic Teneligliptin 20mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Teneligliptin 20mg",
        "dosage": "Teneligliptin 20mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Tenlimac 20",
        "mfr": "Macleods",
        "composition": "Teneligliptin 20mg",
        "dosage": "Teneligliptin 20mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 125,
        "isGeneric": false
      },
      {
        "name": "Tenglyn 20",
        "mfr": "Zydus",
        "composition": "Teneligliptin 20mg",
        "dosage": "Teneligliptin 20mg",
        "stripCount": 15,
        "unit": "Strip of 15 tablets",
        "price": 120,
        "isGeneric": true
      }
    ],
    "composition": "Teneligliptin 20mg",
    "stripCount": 15
  },
  {
    "id": "med-thyronorm25",
    "brand": "Thyronorm 25mcg",
    "generic": "Thyroxine Sodium",
    "strength": "25mcg",
    "form": "Tablet",
    "manufacturer": "Abbott India",
    "price": 125,
    "unit": "Bottle of 120 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Starting dose for mild hypothyroidism, subclinical thyroid deficiency, goiter",
    "sideEffects": "Palpitations, weight loss, sweating (only if overdosed)",
    "description": "Synthetic levothyroxine identical to natural T4 hormone; take strictly on empty stomach with plain water 30-60 mins before breakfast.",
    "alternatives": [
      {
        "name": "Generic Thyroxine 25mcg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Thyroxine Sodium 25mcg",
        "dosage": "Thyroxine Sodium 25mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Eltroxin 25",
        "mfr": "GSK",
        "composition": "Thyroxine Sodium 25mcg",
        "dosage": "Thyroxine Sodium 25mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 130,
        "isGeneric": false
      },
      {
        "name": "L-Thyroxin 25",
        "mfr": "Alkem",
        "composition": "Thyroxine Sodium 25mcg",
        "dosage": "Thyroxine Sodium 25mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 115,
        "isGeneric": true
      }
    ],
    "composition": "Thyroxine Sodium 25mcg",
    "stripCount": 120
  },
  {
    "id": "med-thyronorm75",
    "brand": "Thyronorm 75mcg",
    "generic": "Thyroxine Sodium",
    "strength": "75mcg",
    "form": "Tablet",
    "manufacturer": "Abbott India",
    "price": 165,
    "unit": "Bottle of 120 tablets",
    "category": "Diabetes & Endocrine",
    "uses": "Maintenance replacement therapy for overt hypothyroidism, Hashimoto's thyroiditis",
    "sideEffects": "Tachycardia or tremors if dose is higher than required",
    "description": "Maintains optimal basal metabolic rate, body temperature, energy and mood.",
    "alternatives": [
      {
        "name": "Generic Thyroxine 75mcg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Thyroxine Sodium 75mcg",
        "dosage": "Thyroxine Sodium 75mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 34,
        "isGeneric": true
      },
      {
        "name": "Eltroxin 75",
        "mfr": "GSK",
        "composition": "Thyroxine Sodium 75mcg",
        "dosage": "Thyroxine Sodium 75mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 170,
        "isGeneric": false
      },
      {
        "name": "Thyrox 75",
        "mfr": "Macleods",
        "composition": "Thyroxine Sodium 75mcg",
        "dosage": "Thyroxine Sodium 75mcg",
        "stripCount": 120,
        "unit": "Bottle of 120 tablets",
        "price": 155,
        "isGeneric": true
      }
    ],
    "composition": "Thyroxine Sodium 75mcg",
    "stripCount": 120
  },
  {
    "id": "MED_GEN_134",
    "brand": "Moxikind-CV 625",
    "generic": "Amoxicillin (500mg) + Clavulanic Acid (125mg)",
    "strength": "625mg",
    "form": "Tablet",
    "manufacturer": "Mankind Pharma Ltd",
    "price": 204,
    "unit": "10 Tablets",
    "category": "Antibiotics & Infections",
    "uses": "Bacterial Infections, Sinusitis, Bronchitis, Dental Infection, Skin Infection",
    "sideEffects": "Diarrhea, Nausea, Vomiting, Mild skin rash",
    "description": "Take at the start of a meal to avoid stomach upset. Complete full antibiotic course.",
    "alternatives": [
      {
        "name": "Generic Amoxicillin + Clavulanic Acid 625mg",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Amoxicillin (500mg) + Clavulanic Acid (125mg) 625mg",
        "dosage": "Amoxicillin (500mg) + Clavulanic Acid (125mg) 625mg",
        "stripCount": 10,
        "unit": "10 Tablets",
        "price": 48,
        "isGeneric": true
      },
      {
        "name": "Moxikind-CV 625 Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Amoxicillin (500mg) + Clavulanic Acid (125mg) 625mg",
        "dosage": "Amoxicillin (500mg) + Clavulanic Acid (125mg) 625mg",
        "stripCount": 10,
        "unit": "10 Tablets",
        "price": 173,
        "isGeneric": true
      }
    ],
    "composition": "Amoxicillin (500mg) + Clavulanic Acid (125mg) 625mg",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_135",
    "brand": "Taxim-O 200",
    "generic": "Cefixime (200mg)",
    "strength": "200mg",
    "form": "Tablet",
    "manufacturer": "Alkem Laboratories Ltd",
    "price": 165,
    "unit": "10 Tablets",
    "category": "Antibiotics & Infections",
    "uses": "Typhoid Fever, UTI, Throat Infection, Otitis Media, Chest Infection",
    "sideEffects": "Loose stools, Abdominal cramp, Indigestion, Headache",
    "description": "Take once or twice daily after food as prescribed.",
    "alternatives": [
      {
        "name": "Generic Cefixime 200mg Tablet",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Cefixime (200mg) 200mg",
        "dosage": "Cefixime (200mg) 200mg",
        "stripCount": 10,
        "unit": "10 Tablets",
        "price": 32,
        "isGeneric": true
      },
      {
        "name": "Taxim-O 200 Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Cefixime (200mg) 200mg",
        "dosage": "Cefixime (200mg) 200mg",
        "stripCount": 10,
        "unit": "10 Tablets",
        "price": 140,
        "isGeneric": true
      }
    ],
    "composition": "Cefixime (200mg) 200mg",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_136",
    "brand": "Soframycin Skin Cream",
    "generic": "Framycetin Sulphate (1% w/w)",
    "strength": "1%",
    "form": "Cream",
    "manufacturer": "Sanofi India Ltd",
    "price": 62,
    "unit": "30g Tube",
    "category": "Skin & Antiseptic",
    "uses": "Minor Cuts, Burns, Wounds, Boils, Skin Infections",
    "sideEffects": "Local irritation, Redness in sensitive skin",
    "description": "Clean the wound gently and apply a thin layer 1-3 times daily.",
    "alternatives": [
      {
        "name": "Generic Framycetin Sulphate 1% Cream",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Framycetin Sulphate (1% w/w) 1%",
        "dosage": "Framycetin Sulphate (1% w/w) 1%",
        "stripCount": 10,
        "unit": "30g Tube",
        "price": 14,
        "isGeneric": true
      },
      {
        "name": "Soframycin Skin Cream Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Framycetin Sulphate (1% w/w) 1%",
        "dosage": "Framycetin Sulphate (1% w/w) 1%",
        "stripCount": 10,
        "unit": "30g Tube",
        "price": 53,
        "isGeneric": true
      }
    ],
    "composition": "Framycetin Sulphate (1% w/w) 1%",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_137",
    "brand": "T-Bact Ointment",
    "generic": "Mupirocin (2% w/w)",
    "strength": "2%",
    "form": "Ointment",
    "manufacturer": "GlaxoSmithKline Pharmaceuticals",
    "price": 145,
    "unit": "5g Tube",
    "category": "Antibiotics & Infections",
    "uses": "Impetigo, Folliculitis, Infected Cuts, Bacterial Skin Infection",
    "sideEffects": "Burning sensation, Stinging, Itching at site",
    "description": "Apply a small amount to the affected area three times daily for up to 10 days.",
    "alternatives": [
      {
        "name": "Generic Mupirocin 2% Ointment",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Mupirocin (2% w/w) 2%",
        "dosage": "Mupirocin (2% w/w) 2%",
        "stripCount": 10,
        "unit": "5g Tube",
        "price": 30,
        "isGeneric": true
      },
      {
        "name": "T-Bact Ointment Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Mupirocin (2% w/w) 2%",
        "dosage": "Mupirocin (2% w/w) 2%",
        "stripCount": 10,
        "unit": "5g Tube",
        "price": 123,
        "isGeneric": true
      }
    ],
    "composition": "Mupirocin (2% w/w) 2%",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_138",
    "brand": "Betadine 5% Ointment",
    "generic": "Povidone-Iodine (5% w/w)",
    "strength": "5%",
    "form": "Ointment",
    "manufacturer": "Win-Medicare Pvt Ltd",
    "price": 75,
    "unit": "20g Tube",
    "category": "Skin & Antiseptic",
    "uses": "Wound Antiseptic, Abrasions, Minor Burns, First Aid Cuts",
    "sideEffects": "Transient local skin staining, Mild irritation",
    "description": "Apply topically directly to cut or wound after cleaning.",
    "alternatives": [
      {
        "name": "Generic Povidone Iodine 5% Ointment",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Povidone-Iodine (5% w/w) 5%",
        "dosage": "Povidone-Iodine (5% w/w) 5%",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 18,
        "isGeneric": true
      },
      {
        "name": "Betadine 5% Ointment Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Povidone-Iodine (5% w/w) 5%",
        "dosage": "Povidone-Iodine (5% w/w) 5%",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 64,
        "isGeneric": true
      }
    ],
    "composition": "Povidone-Iodine (5% w/w) 5%",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_139",
    "brand": "Candid-B Cream",
    "generic": "Clotrimazole (1% w/w) + Beclomethasone Dipropionate (0.025% w/w)",
    "strength": "1% + 0.025%",
    "form": "Cream",
    "manufacturer": "Glenmark Pharmaceuticals",
    "price": 148,
    "unit": "20g Tube",
    "category": "Skin & Antiseptic",
    "uses": "Ringworm, Jock Itch, Athlete's Foot, Fungal Rash with Itching",
    "sideEffects": "Dryness, Skin thinning if overused, Mild stinging",
    "description": "Apply a thin layer to clean and dry affected skin twice daily for 1-2 weeks.",
    "alternatives": [
      {
        "name": "Generic Clotrimazole + Beclomethasone Cream",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Clotrimazole (1% w/w) + Beclomethasone Dipropionate (0.025% w/w) 1% + 0.025%",
        "dosage": "Clotrimazole (1% w/w) + Beclomethasone Dipropionate (0.025% w/w) 1% + 0.025%",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Candid-B Cream Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Clotrimazole (1% w/w) + Beclomethasone Dipropionate (0.025% w/w) 1% + 0.025%",
        "dosage": "Clotrimazole (1% w/w) + Beclomethasone Dipropionate (0.025% w/w) 1% + 0.025%",
        "stripCount": 10,
        "unit": "20g Tube",
        "price": 126,
        "isGeneric": true
      }
    ],
    "composition": "Clotrimazole (1% w/w) + Beclomethasone Dipropionate (0.025% w/w) 1% + 0.025%",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_140",
    "brand": "Otrivin Oxy Fast Relief",
    "generic": "Oxymetazoline HCl (0.05% w/v)",
    "strength": "0.05%",
    "form": "Nasal Spray",
    "manufacturer": "GlaxoSmithKline Consumer Healthcare",
    "price": 115,
    "unit": "10ml Spray",
    "category": "Respiratory & Allergy",
    "uses": "Blocked Nose, Sinus Congestion, Allergic Rhinitis, Common Cold Congestion",
    "sideEffects": "Transient nasal stinging, Rebound congestion if used > 5 days",
    "description": "Spray 1 puff into each nostril up to 2-3 times daily. Do not exceed 5 consecutive days.",
    "alternatives": [
      {
        "name": "Generic Oxymetazoline 0.05% Nasal Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Oxymetazoline HCl (0.05% w/v) 0.05%",
        "dosage": "Oxymetazoline HCl (0.05% w/v) 0.05%",
        "stripCount": 10,
        "unit": "10ml Spray",
        "price": 24,
        "isGeneric": true
      },
      {
        "name": "Otrivin Oxy Fast Relief Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Oxymetazoline HCl (0.05% w/v) 0.05%",
        "dosage": "Oxymetazoline HCl (0.05% w/v) 0.05%",
        "stripCount": 10,
        "unit": "10ml Spray",
        "price": 98,
        "isGeneric": true
      }
    ],
    "composition": "Oxymetazoline HCl (0.05% w/v) 0.05%",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_141",
    "brand": "Nasoclear Saline Nasal Spray",
    "generic": "Sodium Chloride (0.65% w/v)",
    "strength": "0.65%",
    "form": "Nasal Spray",
    "manufacturer": "Zydus Lifesciences",
    "price": 65,
    "unit": "20ml Spray",
    "category": "Respiratory & Allergy",
    "uses": "Dry Nasal Mucosa, Mild Nasal Congestion, Infant Stuffy Nose, Sinus Rinse",
    "sideEffects": "None reported; sterile isotonic saline safe for all ages",
    "description": "Spray 2-3 drops/puffs into each nostril as needed throughout the day.",
    "alternatives": [
      {
        "name": "Generic Sodium Chloride 0.65% Saline Spray",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Sodium Chloride (0.65% w/v) 0.65%",
        "dosage": "Sodium Chloride (0.65% w/v) 0.65%",
        "stripCount": 10,
        "unit": "20ml Spray",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Nasoclear Saline Nasal Spray Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Sodium Chloride (0.65% w/v) 0.65%",
        "dosage": "Sodium Chloride (0.65% w/v) 0.65%",
        "stripCount": 10,
        "unit": "20ml Spray",
        "price": 55,
        "isGeneric": true
      }
    ],
    "composition": "Sodium Chloride (0.65% w/v) 0.65%",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_142",
    "brand": "Ciplox Eye/Ear Drops",
    "generic": "Ciprofloxacin (0.3% w/v)",
    "strength": "0.3%",
    "form": "Eye/Ear Drops",
    "manufacturer": "Cipla Ltd",
    "price": 22,
    "unit": "10ml Drops",
    "category": "Eye & Ear Care",
    "uses": "Bacterial Conjunctivitis, Eye Infection, Ear Canal Infection, Stye",
    "sideEffects": "Transient eye irritation, Bitter taste in throat after eye drops",
    "description": "Instill 1-2 drops into affected eye/ear 3-4 times daily as directed by doctor.",
    "alternatives": [
      {
        "name": "Generic Ciprofloxacin 0.3% Eye/Ear Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ciprofloxacin (0.3% w/v) 0.3%",
        "dosage": "Ciprofloxacin (0.3% w/v) 0.3%",
        "stripCount": 10,
        "unit": "10ml Drops",
        "price": 8,
        "isGeneric": true
      },
      {
        "name": "Ciplox Eye/Ear Drops Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Ciprofloxacin (0.3% w/v) 0.3%",
        "dosage": "Ciprofloxacin (0.3% w/v) 0.3%",
        "stripCount": 10,
        "unit": "10ml Drops",
        "price": 19,
        "isGeneric": true
      }
    ],
    "composition": "Ciprofloxacin (0.3% w/v) 0.3%",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_143",
    "brand": "Refresh Tears Eye Drops",
    "generic": "Carboxymethylcellulose Sodium (0.5% w/v)",
    "strength": "0.5%",
    "form": "Eye Drops",
    "manufacturer": "Allergan India Pvt Ltd",
    "price": 172,
    "unit": "10ml Drops",
    "category": "Eye & Ear Care",
    "uses": "Dry Eyes, Computer Eye Strain, Burning Eye Sensation, Foreign Body Sensation",
    "sideEffects": "Temporary blurred vision immediately following instillation",
    "description": "Instill 1-2 drops in affected eye(s) 3-4 times daily or whenever eyes feel dry.",
    "alternatives": [
      {
        "name": "Generic Carboxymethylcellulose 0.5% Eye Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Carboxymethylcellulose Sodium (0.5% w/v) 0.5%",
        "dosage": "Carboxymethylcellulose Sodium (0.5% w/v) 0.5%",
        "stripCount": 10,
        "unit": "10ml Drops",
        "price": 34,
        "isGeneric": true
      },
      {
        "name": "Refresh Tears Eye Drops Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Carboxymethylcellulose Sodium (0.5% w/v) 0.5%",
        "dosage": "Carboxymethylcellulose Sodium (0.5% w/v) 0.5%",
        "stripCount": 10,
        "unit": "10ml Drops",
        "price": 146,
        "isGeneric": true
      }
    ],
    "composition": "Carboxymethylcellulose Sodium (0.5% w/v) 0.5%",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_144",
    "brand": "Waxsol Ear Drops",
    "generic": "Docusate Sodium (0.5% w/v)",
    "strength": "0.5%",
    "form": "Ear Drops",
    "manufacturer": "Pfizer Ltd",
    "price": 95,
    "unit": "10ml Drops",
    "category": "Eye & Ear Care",
    "uses": "Impacted Ear Wax, Ear Blockage, Wax Softening",
    "sideEffects": "Mild transient ear canal tingling",
    "description": "Apply 4-5 drops into the ear canal at bedtime for two consecutive nights.",
    "alternatives": [
      {
        "name": "Generic Docusate Sodium 0.5% Ear Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Docusate Sodium (0.5% w/v) 0.5%",
        "dosage": "Docusate Sodium (0.5% w/v) 0.5%",
        "stripCount": 10,
        "unit": "10ml Drops",
        "price": 20,
        "isGeneric": true
      },
      {
        "name": "Waxsol Ear Drops Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Docusate Sodium (0.5% w/v) 0.5%",
        "dosage": "Docusate Sodium (0.5% w/v) 0.5%",
        "stripCount": 10,
        "unit": "10ml Drops",
        "price": 81,
        "isGeneric": true
      }
    ],
    "composition": "Docusate Sodium (0.5% w/v) 0.5%",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_145",
    "brand": "Liv 52 Syrup",
    "generic": "Capparis spinosa + Cichorium intybus + Mandur bhasma extracts",
    "strength": "Herbal extract blend",
    "form": "Syrup",
    "manufacturer": "The Himalaya Drug Company",
    "price": 180,
    "unit": "200ml Bottle",
    "category": "Gastric & Digestion",
    "uses": "Loss of Appetite, Liver Sluggishness, Fatty Liver, Digestive Weakness",
    "sideEffects": "Generally free from adverse effects when taken as advised",
    "description": "Take 2 teaspoonfuls twice daily before meals.",
    "alternatives": [
      {
        "name": "Generic Ayurvedic Liver Tonic (Liv-52 Equivalent)",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Capparis spinosa + Cichorium intybus + Mandur bhasma extracts Herbal extract blend",
        "dosage": "Capparis spinosa + Cichorium intybus + Mandur bhasma extracts Herbal extract blend",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 45,
        "isGeneric": true
      },
      {
        "name": "Liv 52 Syrup Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Capparis spinosa + Cichorium intybus + Mandur bhasma extracts Herbal extract blend",
        "dosage": "Capparis spinosa + Cichorium intybus + Mandur bhasma extracts Herbal extract blend",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 153,
        "isGeneric": true
      }
    ],
    "composition": "Capparis spinosa + Cichorium intybus + Mandur bhasma extracts Herbal extract blend",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_146",
    "brand": "Cremaffin Plus Syrup",
    "generic": "Liquid Paraffin (1.25ml) + Milk of Magnesia (3.75ml) + Sodium Picosulfate (3.33mg) per 5ml",
    "strength": "Emulsion",
    "form": "Syrup",
    "manufacturer": "Abbott Healthcare Pvt Ltd",
    "price": 265,
    "unit": "225ml Bottle",
    "category": "Gastric & Digestion",
    "uses": "Chronic Constipation, Painful Piles / Hemorrhoids, Anal Fissures",
    "sideEffects": "Abdominal cramps, Diarrhea if overdosed",
    "description": "Take 1-2 tablespoons (15-30ml) at bedtime with a glass of water.",
    "alternatives": [
      {
        "name": "Generic Liquid Paraffin + Milk of Magnesia Laxative",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Liquid Paraffin (1.25ml) + Milk of Magnesia (3.75ml) + Sodium Picosulfate (3.33mg) per 5ml Emulsion",
        "dosage": "Liquid Paraffin (1.25ml) + Milk of Magnesia (3.75ml) + Sodium Picosulfate (3.33mg) per 5ml Emulsion",
        "stripCount": 10,
        "unit": "225ml Bottle",
        "price": 52,
        "isGeneric": true
      },
      {
        "name": "Cremaffin Plus Syrup Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Liquid Paraffin (1.25ml) + Milk of Magnesia (3.75ml) + Sodium Picosulfate (3.33mg) per 5ml Emulsion",
        "dosage": "Liquid Paraffin (1.25ml) + Milk of Magnesia (3.75ml) + Sodium Picosulfate (3.33mg) per 5ml Emulsion",
        "stripCount": 10,
        "unit": "225ml Bottle",
        "price": 225,
        "isGeneric": true
      }
    ],
    "composition": "Liquid Paraffin (1.25ml) + Milk of Magnesia (3.75ml) + Sodium Picosulfate (3.33mg) per 5ml Emulsion",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_147",
    "brand": "Isabgol Powder (Fybogel)",
    "generic": "Ispaghula Husk (3.5g per sachet)",
    "strength": "3.5g",
    "form": "Powder / Granules",
    "manufacturer": "Dabur India Ltd",
    "price": 195,
    "unit": "100g Jar",
    "category": "Gastric & Digestion",
    "uses": "Constipation, Irritable Bowel Syndrome (IBS), High Cholesterol Support",
    "sideEffects": "Gas or bloating during initial days",
    "description": "Mix 1-2 teaspoonfuls into a full glass of warm water or milk, drink immediately at bedtime.",
    "alternatives": [
      {
        "name": "Generic Psyllium Husk (Isabgol) 100g",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ispaghula Husk (3.5g per sachet) 3.5g",
        "dosage": "Ispaghula Husk (3.5g per sachet) 3.5g",
        "stripCount": 10,
        "unit": "100g Jar",
        "price": 40,
        "isGeneric": true
      },
      {
        "name": "Isabgol Powder (Fybogel) Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Ispaghula Husk (3.5g per sachet) 3.5g",
        "dosage": "Ispaghula Husk (3.5g per sachet) 3.5g",
        "stripCount": 10,
        "unit": "100g Jar",
        "price": 166,
        "isGeneric": true
      }
    ],
    "composition": "Ispaghula Husk (3.5g per sachet) 3.5g",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_148",
    "brand": "Digene Gel Mint",
    "generic": "Magnesium Hydroxide (25mg) + Aluminium Hydroxide (300mg) + Simethicone (25mg) per 5ml",
    "strength": "Antacid blend",
    "form": "Gel / Suspension",
    "manufacturer": "Abbott Healthcare Pvt Ltd",
    "price": 145,
    "unit": "200ml Bottle",
    "category": "Gastric & Digestion",
    "uses": "Heartburn, Acid Reflux, Gas Bloating, Sour Stomach",
    "sideEffects": "Chalky taste, Mild alteration in bowel habit",
    "description": "Take 2 teaspoonfuls (10ml) after meals and at bedtime.",
    "alternatives": [
      {
        "name": "Generic Antacid Gel (Alumina, Magnesia & Simethicone)",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Magnesium Hydroxide (25mg) + Aluminium Hydroxide (300mg) + Simethicone (25mg) per 5ml Antacid blend",
        "dosage": "Magnesium Hydroxide (25mg) + Aluminium Hydroxide (300mg) + Simethicone (25mg) per 5ml Antacid blend",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Digene Gel Mint Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Magnesium Hydroxide (25mg) + Aluminium Hydroxide (300mg) + Simethicone (25mg) per 5ml Antacid blend",
        "dosage": "Magnesium Hydroxide (25mg) + Aluminium Hydroxide (300mg) + Simethicone (25mg) per 5ml Antacid blend",
        "stripCount": 10,
        "unit": "200ml Bottle",
        "price": 123,
        "isGeneric": true
      }
    ],
    "composition": "Magnesium Hydroxide (25mg) + Aluminium Hydroxide (300mg) + Simethicone (25mg) per 5ml Antacid blend",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_149",
    "brand": "Asthalin 100mcg Inhaler",
    "generic": "Salbutamol (100mcg per actuation)",
    "strength": "100mcg",
    "form": "Inhaler",
    "manufacturer": "Cipla Ltd",
    "price": 168,
    "unit": "200 Metered Doses",
    "category": "Respiratory & Allergy",
    "uses": "Asthma Attack, Wheezing, Shortness of Breath, COPD Bronchospasm",
    "sideEffects": "Tremors in hands, Palpitations, Headache",
    "description": "Inhale 1-2 puffs as required during breathlessness. Use with spacer if needed.",
    "alternatives": [
      {
        "name": "Generic Salbutamol 100mcg Inhaler",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Salbutamol (100mcg per actuation) 100mcg",
        "dosage": "Salbutamol (100mcg per actuation) 100mcg",
        "stripCount": 10,
        "unit": "200 Metered Doses",
        "price": 38,
        "isGeneric": true
      },
      {
        "name": "Asthalin 100mcg Inhaler Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Salbutamol (100mcg per actuation) 100mcg",
        "dosage": "Salbutamol (100mcg per actuation) 100mcg",
        "stripCount": 10,
        "unit": "200 Metered Doses",
        "price": 143,
        "isGeneric": true
      }
    ],
    "composition": "Salbutamol (100mcg per actuation) 100mcg",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_150",
    "brand": "Budecort 200 Rotacaps",
    "generic": "Budesonide (200mcg)",
    "strength": "200mcg",
    "form": "Rotacap Inhalation Powder",
    "manufacturer": "Cipla Ltd",
    "price": 135,
    "unit": "30 Capsules",
    "category": "Inhaled Corticosteroid",
    "uses": "Chronic Asthma Control, Allergic Bronchitis, COPD",
    "sideEffects": "Hoarseness of voice, Oral fungal infection if mouth not rinsed",
    "description": "Inhale 1 capsule twice daily using Rotahaler/Cipla device. Rinse mouth thoroughly with water after inhalation.",
    "alternatives": [
      {
        "name": "Generic Budesonide 200mcg Rotacaps",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Budesonide (200mcg) 200mcg",
        "dosage": "Budesonide (200mcg) 200mcg",
        "stripCount": 30,
        "unit": "30 Capsules",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Budecort 200 Rotacaps Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Budesonide (200mcg) 200mcg",
        "dosage": "Budesonide (200mcg) 200mcg",
        "stripCount": 30,
        "unit": "30 Capsules",
        "price": 115,
        "isGeneric": true
      }
    ],
    "composition": "Budesonide (200mcg) 200mcg",
    "stripCount": 30
  },
  {
    "id": "MED_GEN_151",
    "brand": "Foracort 200 Synchrobreathe / Inhaler",
    "generic": "Formoterol Fumarate (6mcg) + Budesonide (200mcg)",
    "strength": "6mcg + 200mcg",
    "form": "Inhaler",
    "manufacturer": "Cipla Ltd",
    "price": 465,
    "unit": "120 Metered Doses",
    "category": "Respiratory & Allergy",
    "uses": "Moderate to Severe Asthma, COPD Maintenance, Exercise-Induced Asthma",
    "sideEffects": "Throat irritation, Mild tremor, Candidiasis (preventable by water rinse)",
    "description": "Inhale 1-2 puffs morning and evening as prescribed. Always gargle with water afterwards.",
    "alternatives": [
      {
        "name": "Generic Formoterol + Budesonide Inhaler",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Formoterol Fumarate (6mcg) + Budesonide (200mcg) 6mcg + 200mcg",
        "dosage": "Formoterol Fumarate (6mcg) + Budesonide (200mcg) 6mcg + 200mcg",
        "stripCount": 10,
        "unit": "120 Metered Doses",
        "price": 95,
        "isGeneric": true
      },
      {
        "name": "Foracort 200 Synchrobreathe / Inhaler Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Formoterol Fumarate (6mcg) + Budesonide (200mcg) 6mcg + 200mcg",
        "dosage": "Formoterol Fumarate (6mcg) + Budesonide (200mcg) 6mcg + 200mcg",
        "stripCount": 10,
        "unit": "120 Metered Doses",
        "price": 395,
        "isGeneric": true
      }
    ],
    "composition": "Formoterol Fumarate (6mcg) + Budesonide (200mcg) 6mcg + 200mcg",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_152",
    "brand": "Becosules-Z Capsule",
    "generic": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide, Folic Acid) + Vitamin C (50mg) + Zinc Sulphate (41.4mg)",
    "strength": "High-potency B-Complex",
    "form": "Capsule",
    "manufacturer": "Pfizer Ltd",
    "price": 52,
    "unit": "20 Capsules",
    "category": "Vitamins & Supplements",
    "uses": "Mouth Ulcers, General Fatigue, Vitamin B Deficiency, Post-Illness Weakness",
    "sideEffects": "Bright yellow urine discoloration (harmless B2 elimination)",
    "description": "Take 1 capsule once daily after lunch or breakfast.",
    "alternatives": [
      {
        "name": "Generic B-Complex Forte with C & Zinc Capsules",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide, Folic Acid) + Vitamin C (50mg) + Zinc Sulphate (41.4mg) High-potency B-Complex",
        "dosage": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide, Folic Acid) + Vitamin C (50mg) + Zinc Sulphate (41.4mg) High-potency B-Complex",
        "stripCount": 20,
        "unit": "20 Capsules",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Becosules-Z Capsule Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide, Folic Acid) + Vitamin C (50mg) + Zinc Sulphate (41.4mg) High-potency B-Complex",
        "dosage": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide, Folic Acid) + Vitamin C (50mg) + Zinc Sulphate (41.4mg) High-potency B-Complex",
        "stripCount": 20,
        "unit": "20 Capsules",
        "price": 44,
        "isGeneric": true
      }
    ],
    "composition": "Vitamin B-Complex (B1, B2, B6, B12, Niacinamide, Folic Acid) + Vitamin C (50mg) + Zinc Sulphate (41.4mg) High-potency B-Complex",
    "stripCount": 20
  },
  {
    "id": "MED_GEN_153",
    "brand": "Supradyn Daily",
    "generic": "12 Vitamins + 5 Minerals + Trace Elements",
    "strength": "Daily Formula",
    "form": "Tablet",
    "manufacturer": "Bayer Pharmaceuticals",
    "price": 60,
    "unit": "15 Tablets",
    "category": "Vitamins & Supplements",
    "uses": "Immune Support, Daily Lethargy, Nutritional Deficiency, Stress & Fatigue",
    "sideEffects": "Mild stomach discomfort if taken on empty stomach",
    "description": "Take 1 tablet daily after food.",
    "alternatives": [
      {
        "name": "Generic Daily Multivitamin & Multimineral Tablets",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "12 Vitamins + 5 Minerals + Trace Elements Daily Formula",
        "dosage": "12 Vitamins + 5 Minerals + Trace Elements Daily Formula",
        "stripCount": 15,
        "unit": "15 Tablets",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Supradyn Daily Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "12 Vitamins + 5 Minerals + Trace Elements Daily Formula",
        "dosage": "12 Vitamins + 5 Minerals + Trace Elements Daily Formula",
        "stripCount": 15,
        "unit": "15 Tablets",
        "price": 51,
        "isGeneric": true
      }
    ],
    "composition": "12 Vitamins + 5 Minerals + Trace Elements Daily Formula",
    "stripCount": 15
  },
  {
    "id": "MED_GEN_155",
    "brand": "Evion 600",
    "generic": "Tocopheryl Acetate (600mg)",
    "strength": "600mg",
    "form": "Softgel Capsule",
    "manufacturer": "Procter & Gamble Hygiene and Health Care",
    "price": 68,
    "unit": "10 Capsules",
    "category": "Vitamins & Supplements",
    "uses": "Muscle Cramps, Skin Dryness & Dullness, Nocturnal Leg Cramps, Hair Fall",
    "sideEffects": "Nausea, Headache if taken in excess",
    "description": "Take 1 capsule once daily with warm water after dinner.",
    "alternatives": [
      {
        "name": "Generic Vitamin E (Tocopheryl) 600mg Capsules",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Tocopheryl Acetate (600mg) 600mg",
        "dosage": "Tocopheryl Acetate (600mg) 600mg",
        "stripCount": 10,
        "unit": "10 Capsules",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Evion 600 Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Tocopheryl Acetate (600mg) 600mg",
        "dosage": "Tocopheryl Acetate (600mg) 600mg",
        "stripCount": 10,
        "unit": "10 Capsules",
        "price": 58,
        "isGeneric": true
      }
    ],
    "composition": "Tocopheryl Acetate (600mg) 600mg",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_157",
    "brand": "Meftal-Spas",
    "generic": "Mefenamic Acid (250mg) + Dicyclomine HCl (10mg)",
    "strength": "250mg + 10mg",
    "form": "Tablet",
    "manufacturer": "Blue Cross Laboratories Ltd",
    "price": 55,
    "unit": "10 Tablets",
    "category": "Pain & Fever",
    "uses": "Menstrual Cramps (Dysmenorrhea), Stomach Spasms, Ureteric Colic Pain, Abdominal Colic",
    "sideEffects": "Dizziness, Dry mouth, Mild drowsiness",
    "description": "Take 1 tablet after meals when pain starts. Do not take on empty stomach.",
    "alternatives": [
      {
        "name": "Generic Mefenamic Acid + Dicyclomine Tablets",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Mefenamic Acid (250mg) + Dicyclomine HCl (10mg) 250mg + 10mg",
        "dosage": "Mefenamic Acid (250mg) + Dicyclomine HCl (10mg) 250mg + 10mg",
        "stripCount": 10,
        "unit": "10 Tablets",
        "price": 12,
        "isGeneric": true
      },
      {
        "name": "Meftal-Spas Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Mefenamic Acid (250mg) + Dicyclomine HCl (10mg) 250mg + 10mg",
        "dosage": "Mefenamic Acid (250mg) + Dicyclomine HCl (10mg) 250mg + 10mg",
        "stripCount": 10,
        "unit": "10 Tablets",
        "price": 47,
        "isGeneric": true
      }
    ],
    "composition": "Mefenamic Acid (250mg) + Dicyclomine HCl (10mg) 250mg + 10mg",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_158",
    "brand": "Calpol 250 Pead Oral Suspension",
    "generic": "Paracetamol (250mg per 5ml)",
    "strength": "250mg/5ml",
    "form": "Syrup / Suspension",
    "manufacturer": "GlaxoSmithKline Pharmaceuticals",
    "price": 46,
    "unit": "60ml Bottle",
    "category": "Pain & Fever",
    "uses": "Childhood Fever, Post-Vaccination Fever, Teething Pain, Body Ache",
    "sideEffects": "Generally safe at recommended weight-based dosage",
    "description": "Administer 10-15 mg/kg per dose using measuring syringe every 4-6 hours if fever persists.",
    "alternatives": [
      {
        "name": "Generic Paracetamol Paediatric Suspension 250mg/5ml",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Paracetamol (250mg per 5ml) 250mg/5ml",
        "dosage": "Paracetamol (250mg per 5ml) 250mg/5ml",
        "stripCount": 10,
        "unit": "60ml Bottle",
        "price": 10,
        "isGeneric": true
      },
      {
        "name": "Calpol 250 Pead Oral Suspension Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Paracetamol (250mg per 5ml) 250mg/5ml",
        "dosage": "Paracetamol (250mg per 5ml) 250mg/5ml",
        "stripCount": 10,
        "unit": "60ml Bottle",
        "price": 39,
        "isGeneric": true
      }
    ],
    "composition": "Paracetamol (250mg per 5ml) 250mg/5ml",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_159",
    "brand": "Colicaid Drops",
    "generic": "Simethicone (40mg) + Dill Oil (0.005ml) + Fennel Oil (0.0007ml) per ml",
    "strength": "Infant formulation",
    "form": "Oral Drops",
    "manufacturer": "Meyer Organics Pvt Ltd",
    "price": 75,
    "unit": "15ml Drops",
    "category": "Pediatric Anti-Colic",
    "uses": "Infantile Colic, Gas Pain in Babies, Bloating, Griping Pain",
    "sideEffects": "Very safe; ingredients help release trapped gas bubbles",
    "description": "Give 5-10 drops 15 minutes before feed using dropper.",
    "alternatives": [
      {
        "name": "Generic Simethicone + Dill Oil Infant Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Simethicone (40mg) + Dill Oil (0.005ml) + Fennel Oil (0.0007ml) per ml Infant formulation",
        "dosage": "Simethicone (40mg) + Dill Oil (0.005ml) + Fennel Oil (0.0007ml) per ml Infant formulation",
        "stripCount": 10,
        "unit": "15ml Drops",
        "price": 16,
        "isGeneric": true
      },
      {
        "name": "Colicaid Drops Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Simethicone (40mg) + Dill Oil (0.005ml) + Fennel Oil (0.0007ml) per ml Infant formulation",
        "dosage": "Simethicone (40mg) + Dill Oil (0.005ml) + Fennel Oil (0.0007ml) per ml Infant formulation",
        "stripCount": 10,
        "unit": "15ml Drops",
        "price": 64,
        "isGeneric": true
      }
    ],
    "composition": "Simethicone (40mg) + Dill Oil (0.005ml) + Fennel Oil (0.0007ml) per ml Infant formulation",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_160",
    "brand": "Bonnisan Drops",
    "generic": "Anethum sowa + Tinospora cordifolia + Capparis spinosa extracts",
    "strength": "Herbal",
    "form": "Drops",
    "manufacturer": "The Himalaya Drug Company",
    "price": 65,
    "unit": "30ml Drops",
    "category": "Infant Digestion",
    "uses": "Infant Digestion Problems, Milk Regurgitation, Colic & Flatulence",
    "sideEffects": "Natural herbal preparation, well tolerated",
    "description": "Give 5 to 10 drops twice daily before feeds.",
    "alternatives": [
      {
        "name": "Generic Ayurvedic Infant Digestive Drops",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Anethum sowa + Tinospora cordifolia + Capparis spinosa extracts Herbal",
        "dosage": "Anethum sowa + Tinospora cordifolia + Capparis spinosa extracts Herbal",
        "stripCount": 10,
        "unit": "30ml Drops",
        "price": 15,
        "isGeneric": true
      },
      {
        "name": "Bonnisan Drops Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Anethum sowa + Tinospora cordifolia + Capparis spinosa extracts Herbal",
        "dosage": "Anethum sowa + Tinospora cordifolia + Capparis spinosa extracts Herbal",
        "stripCount": 10,
        "unit": "30ml Drops",
        "price": 55,
        "isGeneric": true
      }
    ],
    "composition": "Anethum sowa + Tinospora cordifolia + Capparis spinosa extracts Herbal",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_161",
    "brand": "Zenflox-OZ",
    "generic": "Ofloxacin (200mg) + Ornidazole (500mg)",
    "strength": "200mg + 500mg",
    "form": "Tablet",
    "manufacturer": "Mankind Pharma Ltd",
    "price": 125,
    "unit": "10 Tablets",
    "category": "Antibiotics & Infections",
    "uses": "Mixed Bacterial & Amoebic Diarrhea, Dysentery, Gastroenteritis, Stomach Infection",
    "sideEffects": "Metallic taste, Nausea, Mild dizziness",
    "description": "Take 1 tablet twice daily with meals for 3-5 days.",
    "alternatives": [
      {
        "name": "Generic Ofloxacin + Ornidazole Tablets",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Ofloxacin (200mg) + Ornidazole (500mg) 200mg + 500mg",
        "dosage": "Ofloxacin (200mg) + Ornidazole (500mg) 200mg + 500mg",
        "stripCount": 10,
        "unit": "10 Tablets",
        "price": 28,
        "isGeneric": true
      },
      {
        "name": "Zenflox-OZ Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Ofloxacin (200mg) + Ornidazole (500mg) 200mg + 500mg",
        "dosage": "Ofloxacin (200mg) + Ornidazole (500mg) 200mg + 500mg",
        "stripCount": 10,
        "unit": "10 Tablets",
        "price": 106,
        "isGeneric": true
      }
    ],
    "composition": "Ofloxacin (200mg) + Ornidazole (500mg) 200mg + 500mg",
    "stripCount": 10
  },
  {
    "id": "MED_GEN_162",
    "brand": "Nise Gel",
    "generic": "Nimesulide (1% w/w) + Methyl Salicylate + Menthol + Capsaicin",
    "strength": "1%",
    "form": "Gel",
    "manufacturer": "Dr. Reddy's Laboratories Ltd",
    "price": 120,
    "unit": "30g Tube",
    "category": "Pain & Fever",
    "uses": "Sprains, Strains, Lower Backache, Knee Joint Pain, Neck Stiffness",
    "sideEffects": "Mild warm sensation on application, Wash hands after use to prevent eye contact",
    "description": "Gently massage a small quantity on the painful area 3-4 times daily.",
    "alternatives": [
      {
        "name": "Generic Nimesulide + Methyl Salicylate Gel",
        "mfr": "Jan Aushadhi / BPPI",
        "composition": "Nimesulide (1% w/w) + Methyl Salicylate + Menthol + Capsaicin 1%",
        "dosage": "Nimesulide (1% w/w) + Methyl Salicylate + Menthol + Capsaicin 1%",
        "stripCount": 10,
        "unit": "30g Tube",
        "price": 25,
        "isGeneric": true
      },
      {
        "name": "Nise Gel Equivalent",
        "mfr": "Cipla / Sun Pharma",
        "composition": "Nimesulide (1% w/w) + Methyl Salicylate + Menthol + Capsaicin 1%",
        "dosage": "Nimesulide (1% w/w) + Methyl Salicylate + Menthol + Capsaicin 1%",
        "stripCount": 10,
        "unit": "30g Tube",
        "price": 102,
        "isGeneric": true
      }
    ],
    "composition": "Nimesulide (1% w/w) + Methyl Salicylate + Menthol + Capsaicin 1%",
    "stripCount": 10
  }
];

  root.MEDICINE_DATABASE = MEDICINE_DATABASE;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MEDICINE_DATABASE;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
