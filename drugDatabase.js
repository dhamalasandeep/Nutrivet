
const drugLibrary = {

  antibiotics: {

    betaLactams: {

      penicillins: [

        { name: "Penicillin G" },
        { name: "Amoxicillin" },
        { name: "Ampicillin" },
        { name: "Amoxicillin + Clavulanate" }

      ],

      cephalosporins: [

        { name: "Cefalexin" },
        { name: "Cefadroxil" },
        { name: "Cefotaxime" },
        { name: "Ceftriaxone" },
        { name: "Cefpodoxime" },
        { name: "Cefovecin" }

      ],

      carbapenems: [],

      monobactams: []

    },

    aminoglycosides: [],

    tetracyclines: [],

    fluoroquinolones: [],

    macrolides: [],

    lincosamides: [],

    sulfonamides: [],

    phenicols: [],

    nitroimidazoles: [],

    polymyxins: []

  },

  antifungals: {},

  anthelmintics: {},

  nsaids: {},

  sedatives: {},

  antiemetics: {},
  gastrointestinal: {},
  analgesics: {},
  opioids: {},
  cardiovascular: {},
  emergencyAndAntidotes: {},
  antineoplastics: {},
  dermatological: {},
  ophthalmic: {},
  otic: {},
  endocrine: {},
  reproductiveHormonal: {},



};
const drugs = {

 "Amoxicillin": {

class:"Aminopenicillin",

dogDose:"11-30 mg/kg",

catDose:"11-30 mg/kg",

route:"PO",

frequency:"q12h",

uses:"Skin infections, respiratory infections, urinary tract infections, soft tissue infections",

sideEffects:"Vomiting, diarrhea, hypersensitivity reactions",

contraindications:"Known penicillin hypersensitivity",

brands:[
"Novamox",
"Moxikind"
],

source:"Plumb's Veterinary Drug Handbook"

},

 "Ampicillin": {

class:"Aminopenicillin",

dogDose:"10-40 mg/kg",

catDose:"10-40 mg/kg",

route:"PO/IV/IM",

frequency:"q8h",

uses:"Respiratory infections, urinary tract infections, gastrointestinal infections",

sideEffects:"Diarrhea, vomiting, hypersensitivity reactions",

contraindications:"Known penicillin hypersensitivity",

brands:[
"Ampoxin",
"Ampilox"
],

source:"Merck Veterinary Manual"


  },

  "Penicillin G": {

class:"Natural Penicillin",

dogDose:"20000-40000 IU/kg",

catDose:"20000-40000 IU/kg",

route:"IM/IV/SC",

frequency:"q6-8h",

uses:"Streptococcal infections, susceptible gram positive bacterial infections, wound infections",

sideEffects:"Injection site pain, hypersensitivity reactions, vomiting",

contraindications:"Known penicillin hypersensitivity",

brands:[
"Penidure",
"Penicillin G Sodium"
],

source:"Plumb's Veterinary Drug Handbook"

},

  "Amoxicillin + Clavulanate": {

class:"Aminopenicillin + Beta Lactamase Inhibitor",

dogDose:"12.5-25 mg/kg",

catDose:"12.5-25 mg/kg",

route:"PO",

frequency:"q12h",

uses:"Skin infections, pyoderma, wound infections, urinary tract infections",

sideEffects:"Vomiting, diarrhea, hypersensitivity reactions",

contraindications:"Known penicillin hypersensitivity",

brands:[
"Clavamox",
"Augmentin",
"Moxclav"
],

source:"Plumb's Veterinary Drug Handbook"

},

 "Cefotaxime": {

class:"3rd Generation Cephalosporin",

dogDose:"20-40 mg/kg",

catDose:"20-40 mg/kg",

route:"IV/IM",

frequency:"q6-8h",

uses:"Septicemia, respiratory infections, urinary tract infections, severe bacterial infections",

sideEffects:"Injection site reactions, vomiting, diarrhea",

contraindications:"Known cephalosporin hypersensitivity",

brands:[
"Taxim",
"Cefotax"
],

source:"Plumb's Veterinary Drug Handbook"

},

 "Ceftriaxone": {

class:"3rd Generation Cephalosporin",

dogDose:"25 mg/kg",

catDose:"25 mg/kg",

route:"IV/IM",

frequency:"q12-24h",

uses:"Severe bacterial infections, septicemia, respiratory infections, urinary tract infections",

sideEffects:"Vomiting, diarrhea, injection site pain",

contraindications:"Known cephalosporin hypersensitivity",

brands:[
"Monocef",
"Rocephin"
],

source:"Plumb's Veterinary Drug Handbook"

},

 "Cefalexin": {

class:"1st Generation Cephalosporin",

dogDose:"20-30 mg/kg",

catDose:"20-30 mg/kg",

route:"PO",

frequency:"q8-12h",

uses:"Pyoderma, wound infections, urinary tract infections, respiratory infections",

sideEffects:"Vomiting, diarrhea, hypersensitivity reactions",

contraindications:"Known cephalosporin hypersensitivity",

brands:[
"Rilexine",
"Cefolac"
],

source:"Plumb's Veterinary Drug Handbook"

},
"Cefovecin": {

class:"3rd Generation Cephalosporin",

dogDose:"8 mg/kg",

catDose:"8 mg/kg",

route:"SC",

frequency:"Single injection every 14 days",

uses:"Skin infections, abscesses, wound infections, urinary tract infections",

sideEffects:"Vomiting, diarrhea, lethargy",

contraindications:"Known cephalosporin hypersensitivity",

brands:[
"Convenia"
],

source:"Plumb's Veterinary Drug Handbook"

},
"Cefadroxil": {

class:"1st Generation Cephalosporin",

dogDose:"20-30 mg/kg",

catDose:"20-30 mg/kg",

route:"PO",

frequency:"q12h",

uses:"Skin infections, urinary tract infections, soft tissue infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Known cephalosporin hypersensitivity",

brands:[
"Droxyl",
"Cefadrox"
],

source:"Plumb's Veterinary Drug Handbook"

},
"Cefpodoxime": {

class:"3rd Generation Cephalosporin",

dogDose:"5-10 mg/kg",

catDose:"5-10 mg/kg",

route:"PO",

frequency:"q24h",

uses:"Pyoderma, wound infections, urinary tract infections, respiratory infections",

sideEffects:"Vomiting, diarrhea, decreased appetite",

contraindications:"Known cephalosporin hypersensitivity",

brands:[
"Simplicef",
"Cepodem"
],

source:"Plumb's Veterinary Drug Handbook"

},

"Gentamicin": {

class:"Aminoglycoside",

dogDose:"10-14 mg/kg",

catDose:"5-8 mg/kg",

route:"IV/IM/SC",

frequency:"q24h",

uses:"Gram negative bacterial infections, urinary tract infections, septicemia",

sideEffects:"Nephrotoxicity, ototoxicity, vomiting",

contraindications:"Renal disease, dehydration, concurrent nephrotoxic drugs",

brands:[
"Genticin",
"Gentavet"
],

source:"MSD Veterinary Manual / Merck Veterinary Manual"

},

"Amikacin": {

class:"Aminoglycoside",

dogDose:"15-30 mg/kg",

catDose:"10-15 mg/kg",

route:"IV/IM/SC",

frequency:"q24h",

uses:"Severe gram negative infections, resistant bacterial infections, septicemia",

sideEffects:"Nephrotoxicity, ototoxicity",

contraindications:"Renal disease, dehydration",

brands:[
"Amikacin Sulfate"
],

source:"MSD Veterinary Manual / Merck Veterinary Manual"

},

"Neomycin": {

class:"Aminoglycoside",

dogDose:"20 mg/kg PO",

catDose:"20 mg/kg PO",

route:"PO",

frequency:"q6-8h",

uses:"Hepatic encephalopathy, gastrointestinal infections, bowel decontamination",

sideEffects:"Nephrotoxicity, ototoxicity, diarrhea",

contraindications:"Renal disease, dehydration",

brands:[
"Neomycin Sulfate"
],

source:"Veterinary Drug Handbook references / Vet Drugs List"

},

"Streptomycin": {

class:"Aminoglycoside",

dogDose:"5-11 mg/kg",

catDose:"5-11 mg/kg",

route:"IM",

frequency:"q12h",

uses:"Leptospirosis, susceptible gram-negative infections",

sideEffects:"Nephrotoxicity, ototoxicity, injection site pain",

contraindications:"Renal disease, dehydration, concurrent aminoglycosides",

brands:[
"Streptomycin Sulfate"
],

source:"Merck Veterinary Manual"

},

"Doxycycline": {

class:"Tetracycline",

dogDose:"5-10 mg/kg",

catDose:"5-10 mg/kg",

route:"PO/IV",

frequency:"q12-24h",

uses:"Ehrlichiosis, Anaplasmosis, Lyme disease, Leptospirosis, Mycoplasmosis, Respiratory infections",

sideEffects:"Vomiting, diarrhea, esophagitis (especially in cats)",

contraindications:"Pregnancy, growing animals, tetracycline hypersensitivity",

brands:[
"Doxicip",
"Doxt",
"Doxy-1-L-Dr",
"Vibramycin"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},

"Oxytetracycline": {

class:"Tetracycline",

dogDose:"10-20 mg/kg",

catDose:"10-20 mg/kg",

route:"IV/IM/PO",

frequency:"q8-12h",

uses:"Leptospirosis, respiratory infections, susceptible bacterial infections",

sideEffects:"GI upset, injection site irritation",

contraindications:"Pregnancy, severe renal disease",

brands:[
"Terramycin"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},

"Tetracycline": {

class:"Tetracycline",

dogDose:"22 mg/kg",

catDose:"22 mg/kg",

route:"PO",

frequency:"q8h",

uses:"Respiratory infections, susceptible bacterial infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Pregnancy, tetracycline hypersensitivity",

brands:[
"Achromycin"
],

source:"Veterinary Formulary References",

verificationStatus:"Verified"

},
"Minocycline": {

class:"Tetracycline",

dogDose:"5-10 mg/kg",

catDose:"5-10 mg/kg",

route:"PO",

frequency:"q12h",

uses:"Tick-borne diseases, respiratory infections, skin infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Tetracycline hypersensitivity",

brands:[
"Minocin"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},

"Ofloxacin": {

class:"Fluoroquinolone",

dogDose:"5-10 mg/kg",

catDose:"5-10 mg/kg",

route:"PO/Ophthalmic/Otic",

frequency:"q12-24h",

uses:"Eye infections, ear infections, susceptible bacterial infections",

sideEffects:"GI upset",

contraindications:"Fluoroquinolone hypersensitivity",

brands:[
"Oflox"
],

source:"Veterinary References",

verificationStatus:"Needs Review"

},
"Enrofloxacin": {

class:"Fluoroquinolone",

dogDose:"5-20 mg/kg",

catDose:"5 mg/kg",

route:"PO/IV/SC",

frequency:"q24h",

uses:"Urinary tract infections, respiratory infections, skin infections, soft tissue infections, gram negative bacterial infections",

sideEffects:"Vomiting, diarrhea, cartilage damage in growing animals, retinal toxicity at high doses in cats",

contraindications:"Growing puppies, high doses in cats, known fluoroquinolone hypersensitivity",

brands:[
"Baytril",
"Enroxil",
"Enrocin"
],

source:"Merck Veterinary Manual, Bayer Baytril Product Information, BSAVA Formulary",

verificationStatus:"Verified"

},

"Marbofloxacin": {

class:"Fluoroquinolone",

dogDose:"2.75-5.5 mg/kg",

catDose:"2.75-5.5 mg/kg",

route:"PO",

frequency:"q24h",

uses:"Skin infections, urinary tract infections, respiratory infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Growing animals, fluoroquinolone hypersensitivity",

brands:[
"Marbocyl",
"Marbox"
],

source:"Merck Veterinary Manual, Manufacturer Label",

verificationStatus:"Verified"

},
"Orbifloxacin": {

class:"Fluoroquinolone",

dogDose:"2.5-7.5 mg/kg",

catDose:"2.5-7.5 mg/kg",

route:"PO",

frequency:"q24h",

uses:"Skin infections, urinary tract infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Growing animals",

brands:[
"Orbax"
],

source:"Manufacturer Label, BSAVA",

verificationStatus:"Verified"

},

"Pradofloxacin": {

class:"Fluoroquinolone",

dogDose:"3 mg/kg",

catDose:"5 mg/kg",

route:"PO",

frequency:"q24h",

uses:"Skin infections, abscesses, respiratory infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Fluoroquinolone hypersensitivity",

brands:[
"Veraflox"
],

source:"Manufacturer Label, BSAVA",

verificationStatus:"Verified"

},

"Ciprofloxacin": {

class:"Fluoroquinolone",

dogDose:"10-20 mg/kg",

catDose:"10-15 mg/kg",

route:"PO",

frequency:"q12h",

uses:"Gram negative infections, urinary tract infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Growing animals",

brands:[
"Ciplox",
"Cifran"
],

source:"Veterinary Formulary References",

verificationStatus:"Needs Review"

},

"Azithromycin": {

class:"Macrolide",

dogDose:"5-10 mg/kg",

catDose:"5-10 mg/kg",

route:"PO",

frequency:"q24h",

uses:"Respiratory infections, skin infections, Bartonella infections, atypical bacterial infections",

sideEffects:"Vomiting, diarrhea, anorexia",

contraindications:"Known macrolide hypersensitivity",

brands:[
"Azithral",
"Azee",
"Zithromax"
],

source:"Plumb's Veterinary Drug Handbook, BSAVA Formulary",

verificationStatus:"Verified"

},
"Erythromycin": {

class:"Macrolide",

dogDose:"10-15 mg/kg",

catDose:"10-15 mg/kg",

route:"PO",

frequency:"q8h",

uses:"Respiratory infections, Campylobacter infections, gram positive infections",

sideEffects:"Vomiting, diarrhea, abdominal pain",

contraindications:"Severe liver disease, macrolide hypersensitivity",

brands:[
"Erythrocin"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},
"Clarithromycin": {

class:"Macrolide",

dogDose:"5-10 mg/kg",

catDose:"5-10 mg/kg",

route:"PO",

frequency:"q12h",

uses:"Mycobacterial infections, respiratory infections, Helicobacter therapy",

sideEffects:"Vomiting, diarrhea",

contraindications:"Macrolide hypersensitivity",

brands:[
"Klacid",
"Claribid"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},

"Tylosin": {

class:"Macrolide",

dogDose:"10-20 mg/kg",

catDose:"10 mg/kg",

route:"PO",

frequency:"q12h",

uses:"Chronic enteropathy, antibiotic responsive diarrhea, respiratory infections",

sideEffects:"GI upset, diarrhea",

contraindications:"Macrolide hypersensitivity",

brands:[
"Tylan"
],

source:"Plumb's Veterinary Drug Handbook, BSAVA Formulary",

verificationStatus:"Verified"

},
"Tulathromycin": {

class:"Macrolide",

dogDose:"Not Established",

catDose:"Not Established",

route:"SC",

frequency:"Veterinary Extra-label Use",

uses:"Primarily food animal respiratory disease",

sideEffects:"Injection site reactions",

contraindications:"Not routinely recommended in dogs and cats",

brands:[
"Draxxin"
],

source:"Manufacturer Label, Merck Veterinary References",

verificationStatus:"Not Recommended For Routine Small Animal Use"

},

"Trimethoprim-Sulfamethoxazole": {

class:"Potentiated Sulfonamide",

dogDose:"15-30 mg/kg",

catDose:"15-30 mg/kg",

route:"PO",

frequency:"q12h",

uses:"Urinary tract infections, respiratory infections, skin infections, susceptible bacterial infections",

sideEffects:"Vomiting, diarrhea, keratoconjunctivitis sicca (dogs), blood dyscrasias",

contraindications:"Sulfonamide hypersensitivity, severe liver disease",

brands:[
"Septran",
"Bactrim"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},
"Trimethoprim-Sulfadiazine": {

class:"Potentiated Sulfonamide",

dogDose:"15-30 mg/kg",

catDose:"15-30 mg/kg",

route:"PO",

frequency:"q12h",

uses:"Respiratory infections, urinary tract infections, skin infections, coccidiosis",

sideEffects:"Vomiting, diarrhea, KCS, hepatotoxicity",

contraindications:"Sulfonamide hypersensitivity",

brands:[
"Tribrissen"
],

source:"Plumb's Veterinary Drug Handbook, BSAVA Formulary",

verificationStatus:"Verified"

},

"Sulfadimethoxine": {

class:"Sulfonamide",

dogDose:"50-55 mg/kg first dose, then 25-27.5 mg/kg",

catDose:"50-55 mg/kg first dose, then 25-27.5 mg/kg",

route:"PO",

frequency:"q24h",

uses:"Coccidiosis, bacterial enteritis, susceptible bacterial infections",

sideEffects:"Vomiting, diarrhea, crystalluria",

contraindications:"Sulfonamide hypersensitivity",

brands:[
"Albon"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},
"Sulfamethazine": {

class:"Sulfonamide",

dogDose:"55 mg/kg first dose, then 27.5 mg/kg",

catDose:"55 mg/kg first dose, then 27.5 mg/kg",

route:"PO",

frequency:"q24h",

uses:"Coccidiosis, susceptible bacterial infections",

sideEffects:"Vomiting, diarrhea, crystalluria",

contraindications:"Sulfonamide hypersensitivity",

brands:[
"Sulfamezathine"
],

source:"Veterinary Formulary References",

verificationStatus:"Needs Review"

},
"Sulfasalazine": {

class:"Sulfonamide",

dogDose:"10-25 mg/kg",

catDose:"Use With Caution",

route:"PO",

frequency:"q8-12h",

uses:"Inflammatory bowel disease, colitis",

sideEffects:"Keratoconjunctivitis sicca, vomiting, diarrhea",

contraindications:"Sulfonamide hypersensitivity",

brands:[
"Salazopyrin"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},

"Clindamycin": {

class:"Lincosamide",

dogDose:"5.5-11 mg/kg",

catDose:"5.5-11 mg/kg",

route:"PO/IM",

frequency:"q12h",

uses:"Dental infections, osteomyelitis, toxoplasmosis, skin infections",

sideEffects:"Vomiting, diarrhea, esophagitis in cats",

contraindications:"Hypersensitivity to lincosamides",

brands:[
"Antirobe",
"Dalacin C"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},

"Lincomycin": {

class:"Lincosamide",

dogDose:"15-25 mg/kg",

catDose:"10-20 mg/kg",

route:"PO/IM",

frequency:"q12h",

uses:"Skin infections, respiratory infections, susceptible gram positive infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Hypersensitivity to lincosamides",

brands:[
"Lincocin"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},

"Chloramphenicol": {

class:"Phenicol",

dogDose:"40-50 mg/kg",

catDose:"10-25 mg/kg",

route:"PO",

frequency:"q8h",

uses:"Anaerobic infections, CNS infections, ocular infections, resistant bacterial infections",

sideEffects:"Vomiting, diarrhea, bone marrow suppression (rare)",

contraindications:"Breeding animals, severe liver disease",

brands:[
"Chloromycetin"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},

"Florfenicol": {

class:"Phenicol",

dogDose:"Not Established",

catDose:"Not Established",

route:"IM/SC",

frequency:"N/A",

uses:"Primarily food animal respiratory disease",

sideEffects:"Injection site reactions, GI upset",

contraindications:"Not routinely recommended in dogs and cats",

brands:[
"Nuflor"
],

source:"FDA Label, Merck Veterinary Manual",

verificationStatus:"Not Recommended For Routine Small Animal Use"

},
"Thiamphenicol": {

class:"Phenicol",

dogDose:"Verification Pending",

catDose:"Verification Pending",

route:"PO/IM",

frequency:"Verification Pending",

uses:"Respiratory infections, susceptible bacterial infections",

sideEffects:"GI upset",

contraindications:"Phenicol hypersensitivity",

brands:[
"Various International Brands"
],

source:"Verification Pending",

verificationStatus:"Pending"

},

"Metronidazole": {

class:"Nitroimidazole",

dogDose:"10-15 mg/kg",

catDose:"10-15 mg/kg",

route:"PO/IV",

frequency:"q12h",

uses:"Giardiasis, anaerobic infections, inflammatory bowel disease, Clostridial diarrhea",

sideEffects:"Vomiting, diarrhea, neurotoxicity at high doses",

contraindications:"Severe liver disease, known hypersensitivity",

brands:[
"Metrogyl",
"Flagyl"
],

source:"Merck Veterinary Manual, Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},
"Ronidazole": {

class:"Nitroimidazole",

dogDose:"Verification Pending",

catDose:"30 mg/kg",

route:"PO",

frequency:"q24h",

uses:"Tritrichomonas foetus infection in cats",

sideEffects:"Neurological signs at overdose",

contraindications:"Use cautiously in neurologic patients",

brands:[
"Ronidazole Capsules"
],

source:"Feline Medicine References, Plumb's",

verificationStatus:"Partially Verified"

}
,
"Tinidazole": {

class:"Nitroimidazole",

dogDose:"20-30 mg/kg",

catDose:"Verification Pending",

route:"PO",

frequency:"q24h",

uses:"Giardiasis, anaerobic infections",

sideEffects:"Vomiting, anorexia",

contraindications:"Nitroimidazole hypersensitivity",

brands:[
"Tiniba"
],

source:"Veterinary Formulary References",

verificationStatus:"Needs Review"

},
"Ornidazole": {

class:"Nitroimidazole",

dogDose:"20-25 mg/kg",

catDose:"Verification Pending",

route:"PO",

frequency:"q24h",

uses:"Giardiasis, anaerobic bacterial infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Nitroimidazole hypersensitivity",

brands:[
"Ornida"
],

source:"Veterinary References",

verificationStatus:"Needs Review"

},

"Polymyxin B": {

class:"Polymyxin",

dogDose:"6000-10000 IU/kg",

catDose:"6000-10000 IU/kg",

route:"IV",

frequency:"q8-12h",

uses:"Severe multidrug-resistant gram negative infections, endotoxemia adjunct therapy",

sideEffects:"Nephrotoxicity, neurotoxicity",

contraindications:"Renal disease, dehydration",

brands:[
"Poly B",
"Polyxin B"
],

source:"Merck Veterinary Manual, Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},

"Colistin": {

class:"Polymyxin",

dogDose:"Verification Pending",

catDose:"Verification Pending",

route:"PO/IV",

frequency:"Verification Pending",

uses:"Multidrug-resistant gram negative infections",

sideEffects:"Nephrotoxicity, neurotoxicity",

contraindications:"Renal disease",

brands:[
"Colimycin",
"Colistin Sulfate"
],

source:"Merck Veterinary Manual, WHO Antimicrobial References",

verificationStatus:"Pending"

},

"Imipenem": {

class:"Carbapenem",

dogDose:"5-10 mg/kg",

catDose:"5-10 mg/kg",

route:"IV",

frequency:"q6-8h",

uses:"Severe multidrug-resistant bacterial infections, septicemia, hospital-acquired infections",

sideEffects:"Vomiting, diarrhea, seizures (rare)",

contraindications:"Known beta-lactam hypersensitivity",

brands:[
"Tienam"
],

source:"Merck Veterinary Manual, Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},
"Meropenem": {

class:"Carbapenem",

dogDose:"8-12 mg/kg",

catDose:"8-12 mg/kg",

route:"IV",

frequency:"q8h",

uses:"Severe gram-negative infections, septicemia, MDR infections",

sideEffects:"GI upset, injection site reactions",

contraindications:"Known beta-lactam hypersensitivity",

brands:[
"Meronem"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},
"Ertapenem": {

class:"Carbapenem",

dogDose:"20-30 mg/kg",

catDose:"20-30 mg/kg",

route:"IV/SC",

frequency:"q24h",

uses:"Multidrug-resistant bacterial infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Known beta-lactam hypersensitivity",

brands:[
"Invanz"
],

source:"Veterinary Formulary References",

verificationStatus:"Needs Review"

},

"Aztreonam": {

class:"Monobactam",

dogDose:"15-30 mg/kg",

catDose:"15-30 mg/kg",

route:"IV/IM",

frequency:"q6-8h",

uses:"Gram-negative bacterial infections, resistant infections",

sideEffects:"Injection site reactions, diarrhea",

contraindications:"Monobactam hypersensitivity",

brands:[
"Azactam"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},
"Ketoconazole": {

class:"Azole Antifungal",

dogDose:"5-10 mg/kg",

catDose:"5-10 mg/kg",

route:"PO",

frequency:"q12-24h",

uses:"Malassezia dermatitis, dermatophytosis, systemic fungal infections",

sideEffects:"Vomiting, diarrhea, hepatotoxicity",

contraindications:"Liver disease, pregnancy",

brands:[
"Nizral",
"Ketostar"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},

"Itraconazole": {

class:"Azole Antifungal",

dogDose:"5 mg/kg",

catDose:"5-10 mg/kg",

route:"PO",

frequency:"q24h",

uses:"Dermatophytosis, blastomycosis, histoplasmosis, cryptococcosis",

sideEffects:"GI upset, hepatotoxicity",

contraindications:"Liver disease",

brands:[
"Sporanox",
"Itaspor"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},

"Fluconazole": {

class:"Azole Antifungal",

dogDose:"5-10 mg/kg",

catDose:"5-10 mg/kg",

route:"PO/IV",

frequency:"q12-24h",

uses:"Cryptococcosis, CNS fungal infections, candidiasis",

sideEffects:"Vomiting, diarrhea",

contraindications:"Hypersensitivity",

brands:[
"Forcan",
"Zocon"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},
"Voriconazole": {

class:"Azole Antifungal",

dogDose:"3-4 mg/kg",

catDose:"Avoid / Use With Extreme Caution",

route:"PO/IV",

frequency:"q12h",

uses:"Aspergillosis, resistant fungal infections",

sideEffects:"Neurological signs, GI upset",

contraindications:"Cats (toxicity concern)",

brands:[
"Vfend"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},

"Amphotericin B": {

class:"Polyene Antifungal",

dogDose:"0.5-1 mg/kg",

catDose:"0.5-1 mg/kg",

route:"IV",

frequency:"Per Protocol",

uses:"Severe systemic fungal infections",

sideEffects:"Nephrotoxicity, fever, vomiting",

contraindications:"Renal disease",

brands:[
"Fungizone"
],

source:"Merck Veterinary Manual, Plumb's",

verificationStatus:"Verified"

},
"Nystatin": {

class:"Polyene Antifungal",

dogDose:"50000-150000 IU/kg",

catDose:"100000 IU/kg",

route:"PO/Topical",

frequency:"q8-12h",

uses:"Oral candidiasis, GI fungal infections",

sideEffects:"Rare GI upset",

contraindications:"Hypersensitivity",

brands:[
"Mycostatin"
],

source:"Veterinary Formulary References",

verificationStatus:"Verified"

},

"Terbinafine": {

class:"Allylamine Antifungal",

dogDose:"20-30 mg/kg",

catDose:"20-30 mg/kg",

route:"PO",

frequency:"q24h",

uses:"Dermatophytosis, fungal skin infections",

sideEffects:"Vomiting, anorexia",

contraindications:"Severe liver disease",

brands:[
"Terbicip",
"Sebifin"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},

"Caspofungin": {

class:"Echinocandin Antifungal",

dogDose:"1 mg/kg",

catDose:"1 mg/kg",

route:"IV",

frequency:"q24h",

uses:"Invasive candidiasis, resistant fungal infections",

sideEffects:"Fever, vomiting, injection site reactions",

contraindications:"Hypersensitivity",

brands:[
"Cancidas"
],

source:"Veterinary Case Reports, Human Label References",

verificationStatus:"Needs Review"

},

"Micafungin": {

class:"Echinocandin Antifungal",

dogDose:"1-2 mg/kg",

catDose:"1-2 mg/kg",

route:"IV",

frequency:"q24h",

uses:"Candida infections, invasive fungal infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Hypersensitivity",

brands:[
"Mycamine"
],

source:"Veterinary Literature References",

verificationStatus:"Needs Review"

},
"Anidulafungin": {

class:"Echinocandin Antifungal",

dogDose:"Verification Pending",

catDose:"Verification Pending",

route:"IV",

frequency:"q24h",

uses:"Resistant Candida infections",

sideEffects:"Infusion reactions",

contraindications:"Hypersensitivity",

brands:[
"Eraxis"
],

source:"Limited Veterinary References",

verificationStatus:"Pending"

},

"Fenbendazole": {

class:"Benzimidazole Anthelmintic",

dogDose:"50 mg/kg",

catDose:"50 mg/kg",

route:"PO",

frequency:"q24h for 3-5 days (depending on indication)",

uses:"Roundworms, hookworms, whipworms, Taenia spp., Giardia (adjunct protocol), lungworms",

sideEffects:"Rare; vomiting, diarrhea, hypersalivation",

contraindications:"Hypersensitivity to benzimidazoles; use under veterinary supervision during pregnancy",

brands:[
"Panacur",
"Safe-Guard",
"Kiwof Plus (combination products)"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},

"Albendazole": {

class:"Benzimidazole Anthelmintic",

dogDose:"Not Routinely Recommended",

catDose:"Not Routinely Recommended",

route:"PO",

frequency:"N/A",

uses:"Limited extra-label use only under specialist supervision",

sideEffects:"Bone marrow suppression, anemia, leukopenia, vomiting, diarrhea",

contraindications:"Pregnancy, young animals, pre-existing bone marrow disease",

brands:[
"Zentel",
"Alben"
],

source:"Merck Veterinary Manual, Plumb's Veterinary Drug Handbook",

verificationStatus:"Not Recommended For Routine Small Animal Use"

},

"Mebendazole": {

class:"Benzimidazole Anthelmintic",

dogDose:"Needs Review",

catDose:"Needs Review",

route:"PO",

frequency:"Needs Review",

uses:"Roundworms, hookworms, whipworms",

sideEffects:"Vomiting, diarrhea",

contraindications:"Pregnancy, hypersensitivity",

brands:[
"Vermox"
],

source:"Limited Small Animal References",

verificationStatus:"Needs Review"

},

"Oxfendazole": {

class:"Benzimidazole Anthelmintic",

dogDose:"Needs Review",

catDose:"Needs Review",

route:"PO",

frequency:"Needs Review",

uses:"Primarily livestock gastrointestinal nematodes",

sideEffects:"Vomiting, diarrhea",

contraindications:"Hypersensitivity",

brands:[
"Synanthic"
],

source:"Limited Small Animal References",

verificationStatus:"Needs Review"

},

"Ivermectin": {

class:"Macrocyclic Lactone",

dogDose:"0.2-0.6 mg/kg (indication dependent)",

catDose:"0.2-0.4 mg/kg (indication dependent)",

route:"PO/SC",

frequency:"Single dose or repeated according to indication",

uses:"Sarcoptic mange, demodicosis (extra-label), ear mites, gastrointestinal nematodes, heartworm prevention (low-dose products)",

sideEffects:"Ataxia, hypersalivation, mydriasis, tremors, CNS depression",

contraindications:"MDR1 gene mutation (Collies, Australian Shepherds and related breeds), puppies <6 weeks, hypersensitivity",

brands:[
"Ivomec",
"Neomec",
"Ivercare"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},
"Doramectin": {

class:"Macrocyclic Lactone",

dogDose:"0.2-0.6 mg/kg",

catDose:"Not Established",

route:"SC",

frequency:"Repeat every 1-2 weeks as indicated",

uses:"Demodicosis (extra-label), sarcoptic mange",

sideEffects:"Ataxia, tremors, lethargy",

contraindications:"MDR1 mutation, hypersensitivity",

brands:[
"Dectomax"
],

source:"Veterinary Literature, Merck Veterinary Manual",

verificationStatus:"Needs Review"

},

"Moxidectin": {

class:"Macrocyclic Lactone",

dogDose:"0.2-0.4 mg/kg (extra-label PO); 2.5 mg/kg topical in combination products",

catDose:"Topical combination products as labeled",

route:"PO/Topical",

frequency:"Monthly (preventive products) or according to indication",

uses:"Heartworm prevention, gastrointestinal nematodes, demodicosis, ear mites, sarcoptic mange",

sideEffects:"Lethargy, vomiting, neurologic signs (overdose)",

contraindications:"Use cautiously in MDR1 mutation dogs",

brands:[
"Advocate",
"Advantage Multi"
],

source:"Merck Veterinary Manual, Product Labels",

verificationStatus:"Verified"

},

"Selamectin": {

class:"Macrocyclic Lactone",

dogDose:"6 mg/kg",

catDose:"6 mg/kg",

route:"Topical",

frequency:"Every 30 days",

uses:"Fleas, ear mites, sarcoptic mange, roundworms, hookworms, heartworm prevention",

sideEffects:"Transient alopecia, pruritus, hypersalivation (rare)",

contraindications:"Hypersensitivity",

brands:[
"Revolution",
"Stronghold"
],

source:"Merck Veterinary Manual, Product Label",

verificationStatus:"Verified"

},

"Milbemycin Oxime": {

class:"Macrocyclic Lactone",

dogDose:"0.5 mg/kg (intestinal parasites/heartworm prevention)",

catDose:"2 mg/kg",

route:"PO",

frequency:"Monthly",

uses:"Roundworms, hookworms, whipworms, heartworm prevention; higher extra-label doses for mange",

sideEffects:"Vomiting, diarrhea, lethargy",

contraindications:"Use cautiously in MDR1 mutation dogs",

brands:[
"Interceptor",
"Milbemax"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},


"Pyrantel Pamoate": {
    class: "Tetrahydropyrimidine Anthelmintic",

    dogDose: "5 mg/kg PO (dose basis must match product label)",
    catDose: "5 mg/kg PO (dose basis must match product label)",

    route: "PO",
    frequency: "Single dose; repeat in 7-14 days when indicated by parasite and product protocol",

    uses: "Roundworms and hookworms; activity depends on parasite species",

    sideEffects: "Vomiting, diarrhea, reduced appetite; adverse effects are generally uncommon",

    contraindications: "Hypersensitivity; use veterinary guidance in debilitated animals and verify age restrictions on the product label",

    brands: [
        "Nemex",
        "Drontal (combination products; formulation varies)"
    ],

    source: "Merck Veterinary Manual — Core Antiparasitic Administration in Shelter Medicine",

    verificationStatus: "Dose basis and local product label require verification"
},


"Pyrantel Tartrate": {
    class: "Tetrahydropyrimidine Anthelmintic",

    dogDose: "Not established here — verify species-specific product label",
    catDose: "Not established here — verify species-specific product label",

    route: "Product dependent",
    frequency: "Follow the verified product label",

    uses: "Anthelmintic; target parasites depend on formulation and species",

    sideEffects: "Gastrointestinal upset may occur",

    contraindications: "Verify species, age restrictions, formulation and contraindications before use",

    brands: [],

    source: "Species-specific veterinary product label required",

    verificationStatus: "Dose pending verification"
},

"Morantel": {
    class: "Tetrahydropyrimidine Anthelmintic",

    dogDose: "Not established for routine use",
    catDose: "Not established for routine use",

    route: "Formulation dependent",

    frequency: "Follow the species-specific product label",

    uses: "Anthelmintic used primarily in livestock; susceptible nematodes depend on species and formulation",

    sideEffects: "May cause gastrointestinal or cholinergic-type adverse effects",

    contraindications: "Do not extrapolate livestock doses to dogs or cats; check product label and withdrawal periods",

    brands: [],

    source: "Veterinary product label and species-specific references required",

    verificationStatus: "Companion-animal dose not verified"
},


"Praziquantel": {
    class: "Pyrazinoisoquinoline Anthelmintic",

    dogDose: "5-12.5 mg/kg PO once for listed canine cestode indications; verify product label",
    catDose: "Commonly 5 mg/kg PO once for listed cestode indications; verify product label",

    route: "PO; injectable or topical routes are formulation dependent",

    frequency: "Usually single dose for susceptible intestinal tapeworms; indication dependent",

    uses: "Tapeworms including Dipylidium caninum and Taenia spp.; other indications depend on species and protocol",

    sideEffects: "Vomiting, diarrhea, reduced appetite, lethargy or transient discomfort",

    contraindications: "Check minimum age, weight, pregnancy precautions and combination-product ingredients",

    brands: [
        "Droncit",
        "Drontal (combination product; formulation varies)"
    ],

    source: "Merck Veterinary Manual — Tapeworms in Dogs and Cats",

    verificationStatus: "Verify indication, dose and formulation before clinical use"
},

"Epsiprantel": {
    class: "Pyrazino-benzazepine Anthelmintic",

    dogDose: "5.5 mg/kg PO once",
    catDose: "2.75 mg/kg PO once",

    route: "PO",

    frequency: "Single dose; retreatment may be needed if reinfection occurs",

    uses: "Tapeworms: Dipylidium caninum and susceptible Taenia species",

    sideEffects: "Generally well tolerated; occasional vomiting may occur",

    contraindications: "Do not use in puppies or kittens under 7 weeks; verify current product label",

    brands: [
        "Cestex"
    ],

    source: "Cestex label — DailyMed; US eCFR",

    verificationStatus: "Label-based doses; verify local availability and approved indications"
},

"Emodepside": {
    class: "Cyclooctadepsipeptide Anthelmintic",

    dogDose: "Product-specific; do not use the feline topical dose",
    catDose: "3 mg/kg topical when used with praziquantel 12 mg/kg in an approved combination product",

    route: "Topical; formulation dependent",

    frequency: "Single application for labelled indications",

    uses: "Feline roundworms, hookworms and tapeworms when used in an approved emodepside-praziquantel combination",

    sideEffects: "Application-site reactions; salivation or vomiting if product is licked or ingested",

    contraindications: "Verify minimum age and weight; check interactions with P-glycoprotein substrates or inhibitors",

    brands: [
        "Profender",
        "Dronspot"
    ],

    source: "US eCFR § 524.775; veterinary product label",

    verificationStatus: "Combination-product dosing; verify local label"
},

"Nitroscanate": {
    class: "Diphenyl Ether Anthelmintic",

    dogDose: "50 mg/kg PO — verify specific product label",
    catDose: "Not routinely recommended; dose not established here",

    route: "PO",

    frequency: "Follow product-specific dosing instructions",

    uses: "Susceptible gastrointestinal roundworms and tapeworms in dogs",

    sideEffects: "Gastrointestinal adverse effects may occur",

    contraindications: "Do not extrapolate dog dosing to cats; verify age, weight and formulation restrictions",

    brands: [
        "Lopatol"
    ],

    source: "Parasitipedia — Nitroscanate",

    verificationStatus: "Verify local product label before use"
},

"Carprofen": {

class:"NSAID",

dogDose:"2.2 mg/kg",

catDose:"Not Routinely Recommended",

route:"PO/SC",

frequency:"q12h",

uses:"Osteoarthritis, post-operative pain",

sideEffects:"Vomiting, diarrhea, hepatotoxicity",

contraindications:"Liver disease, GI ulceration",

brands:[
"Rimadyl",
"Carodyl"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},

"Meloxicam": {

class:"NSAID",

dogDose:"0.1 mg/kg first dose, then 0.05 mg/kg",

catDose:"0.1 mg/kg",

route:"PO/SC/IV",

frequency:"q24h",

uses:"Pain, inflammation, osteoarthritis, post-operative analgesia",

sideEffects:"Vomiting, diarrhea, GI ulceration",

contraindications:"Renal disease, dehydration, GI ulceration",

brands:[
"Melonex",
"Metacam",
"Melonex Plus"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},
"Piroxicam": {

class:"NSAID",

dogDose:"0.3 mg/kg",

catDose:"0.3 mg/kg",

route:"PO",

frequency:"q24-48h",

uses:"Transitional cell carcinoma, chronic pain, inflammation",

sideEffects:"GI ulceration, vomiting",

contraindications:"Renal disease, GI ulceration",

brands:[
"Dolonex",
"Pirox"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},
"Firocoxib": {

class:"COX-2 Selective NSAID",

dogDose:"5 mg/kg",

catDose:"Not Established",

route:"PO",

frequency:"q24h",

uses:"Osteoarthritis, post-operative pain",

sideEffects:"Vomiting, diarrhea",

contraindications:"GI ulceration, renal disease",

brands:[
"Previcox"
],

source:"Merck Veterinary Manual, Product Label",

verificationStatus:"Verified"

},

"Robenacoxib": {

class:"COX-2 Selective NSAID",

dogDose:"1-2 mg/kg",

catDose:"1-2 mg/kg",

route:"PO/SC",

frequency:"q24h",

uses:"Pain, inflammation, surgery",

sideEffects:"Vomiting, diarrhea",

contraindications:"Severe renal/hepatic disease",

brands:[
"Onsior"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},
"Ketoprofen": {

class:"NSAID",

dogDose:"1-2 mg/kg",

catDose:"2 mg/kg",

route:"SC/IV/IM",

frequency:"q24h",

uses:"Pain, inflammation, fever",

sideEffects:"GI irritation, vomiting",

contraindications:"GI ulceration, renal disease",

brands:[
"Ketofen"
],

source:"Merck Veterinary Manual",

verificationStatus:"Verified",
 note:"ketoprofen is banned in INDIA  "


},


   

"Flunixin Meglumine": {

class:"NSAID",

dogDose:"0.5-2.2 mg/kg",

catDose:"0.25-1 mg/kg",

route:"IV/IM/PO",

frequency:"q24h",

uses:"Pain, inflammation, fever, endotoxemia",

sideEffects:"GI ulceration, vomiting, renal toxicity",

contraindications:"Renal disease, dehydration, GI ulceration",

brands:[
"Banamine",
"Finadyne"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},

"Tolfenamic Acid": {

class:"NSAID",

dogDose:"4 mg/kg",

catDose:"4 mg/kg",

route:"PO/SC",

frequency:"q24h",

uses:"Pain, inflammation, fever",

sideEffects:"Vomiting, diarrhea",

contraindications:"GI ulceration",

brands:[
"Tolfedine"
],

source:"Veterinary Product Information",

verificationStatus:"Verified"

},
"Xylazine": {
    class: "Alpha-2 Adrenergic Receptor Agonist",

    dogDose: "0.2-0.5 mg/kg IV or IM — protocol dependent",
    catDose: "0.2-0.5 mg/kg IV or IM — protocol dependent",

    route: "IV, IM; other routes only under a specific protocol",

    frequency: "Single dose; reassess sedation and cardiorespiratory status before any repeat",

    uses: "Sedation, chemical restraint and analgesia as part of veterinary protocols",

    sideEffects: "Bradycardia, vomiting, reduced cardiac output, respiratory depression and altered blood pressure",

    contraindications: "Use caution in cardiovascular disease, shock, respiratory compromise and debilitated patients; assess pregnancy and concurrent drugs",

    brands: [
        "Rompun"
    ],

    source: "WSAVA Global Small Animal Dental Guidelines",

    verificationStatus: "Reference-based range; select dose according to species, protocol and patient condition"
},

"Diazepam": {
    class: "Benzodiazepine",

    dogDose: "0.2-0.5 mg/kg IV for selected sedation or premedication protocols",
    catDose: "0.2-0.5 mg/kg IV for selected sedation or premedication protocols",

    route: "IV; IM absorption is unreliable",

    frequency: "Single dose or protocol-specific repeat; monitor response",

    uses: "Anxiolysis, muscle relaxation, anticonvulsant therapy and anesthetic induction adjunct",

    sideEffects: "Sedation, ataxia, paradoxical excitation and agitation",

    contraindications: "Use caution in hepatic disease and respiratory compromise; oral diazepam has been associated with severe hepatic reactions in cats",

    brands: [
        "Valium"
    ],

    source: "Merck Veterinary Manual; WSAVA Global Small Animal Dental Guidelines",

    verificationStatus: "Indication-specific dose; verify the relevant clinical protocol"
}, 


"Midazolam": {
    class: "Short-Acting Benzodiazepine",

    dogDose: "0.2-0.5 mg/kg IV or IM in selected premedication protocols",
    catDose: "0.2-0.5 mg/kg IV or IM in selected premedication protocols",

    route: "IV, IM; intranasal route for selected emergency protocols",

    frequency: "Single dose or protocol-specific repeat; monitor respiratory and cardiovascular status",

    uses: "Sedation, muscle relaxation, seizure control and anesthetic induction adjunct",

    sideEffects: "Sedation, ataxia, lethargy, paradoxical excitation and respiratory or cardiovascular depression",

    contraindications: "Use caution in respiratory compromise and glaucoma; dose and route depend on indication",

    brands: [
        "Dormicum",
        "Versed"
    ],

    source: "Merck Veterinary Manual — Anticonvulsants for Emergency Treatment of Seizures in Dogs and Cats; WSAVA Guidelines",

    verificationStatus: "Protocol-dependent dose; verify indication and route"
},

"Acepromazine": {
    class: "Phenothiazine Tranquilizer",

    dogDose: "0.01-0.05 mg/kg IM, IV or SC — protocol dependent",
    catDose: "0.01-0.05 mg/kg IM, IV or SC — protocol dependent",

    route: "IM, IV or SC",

    frequency: "Usually a single premedication dose; effect may persist for several hours",

    uses: "Tranquilization, preanesthetic medication and reduction of stress",

    sideEffects: "Hypotension, sedation, ataxia, hypothermia and paradoxical excitation",

    contraindications: "Use caution in hypotension, hypovolemia, shock and brachycephalic patients with airway compromise; it does not provide analgesia",

    brands: [
        "PromAce"
    ],

    source: "WSAVA Global Small Animal Dental Guidelines; Merck Veterinary Manual",

    verificationStatus: "Reference-based range; assess cardiovascular status and individual patient risk"
},

"Dexmedetomidine": {
  class: "Alpha-2 Adrenergic Agonist",
  dogDose: "Sedation: 500 mcg/m² IM or 375 mcg/m² IV. Preanaesthesia: 125–375 mcg/m² IM.",
  catDose: "40 mcg/kg IM for sedation, analgesia and preanaesthesia.",
  route: "Dog: IM/IV; Cat: IM",
  frequency: "Single dose; repeat dosing not established in product label.",
  uses: "Sedation, analgesia and preanaesthetic medication.",
  sideEffects: "Bradycardia, vasoconstriction, blood pressure changes, respiratory depression, hypothermia and vomiting.",
  contraindications: "Cardiovascular disease, respiratory disorders, hepatic or renal disease, shock, hypoxia, pre-existing bradycardia or severe debilitation.",
  brands: ["Dexdomitor"],
  source: "Zoetis DEXDOMITOR official prescribing information.",
  verificationStatus: "Verified - product-label based; dose depends on species and indication."
},

"Medetomidine": {
  class: "Alpha-2 Adrenergic Agonist",
  dogDose: "Sedation: 750 mcg/m² IV or 1000 mcg/m² IM (medetomidine HCl). Premedication: 10–40 mcg/kg.",
  catDose: "Moderate-deep sedation: 50–150 mcg/kg IM. Anaesthesia with ketamine: 80 mcg/kg IM.",
  route: "Dog: IM/IV; Cat: IM",
  frequency: "Single dose; combination protocols depend on procedure and anaesthetic plan.",
  uses: "Sedation, restraint and preanaesthetic medication; in cats, may be combined with ketamine for short procedures.",
  sideEffects: "Vomiting, bradycardia, heart block, vasoconstriction, hypertension, reduced cardiac output, respiratory depression and hypothermia.",
  contraindications: "Severe cardiovascular or respiratory disease, hepatic or renal impairment, pregnancy, diabetes mellitus, shock and severe debilitation.",
  brands: ["Medetor"],
  source: "Medetor 1 mg/mL Summary of Product Characteristics, June 2025.",
  verificationStatus: "Verified - product-label based; formulation and indication dependent."
},

"Ketamine": {
  class: "Dissociative Anesthetic (NMDA Receptor Antagonist)",
  dogDose: "5–10 mg/kg IM when combined with medetomidine 10–30 mcg/kg IM for short-term anaesthesia. IV dose must be reduced according to the product label and protocol.",
  catDose: "2.5–7.5 mg/kg IM when combined with medetomidine 10–80 mcg/kg IM. Dose depends on the medetomidine dose.",
  route: "IM/IV",
  frequency: "Single induction dose; additional dosing only under an anaesthetic protocol.",
  uses: "Induction and maintenance of dissociative anaesthesia, chemical restraint and analgesic adjunct.",
  sideEffects: "Muscle rigidity, increased muscle tone, salivation, tachycardia, hypertension, dysphoria and prolonged recovery.",
  contraindications: "Use cautiously in cardiovascular disease, hypertension, severe hepatic or renal impairment and conditions where increased intraocular or intracranial pressure is undesirable.",
  brands: ["Ketamine veterinary injection"],
  source: "Veterinary ketamine product SPC; VMD product information, 2026.",
  verificationStatus: "Verified - combination protocol based; not a universal standalone dose."
},

"Propofol": {
  class: "Intravenous General Anaesthetic (GABA-A Modulator)",
  dogDose: "Induction: 6.5 mg/kg IV unpremedicated; 4 mg/kg with non-alpha-2 premedication; 1 mg/kg with alpha-2 premedication. Titrate to effect.",
  catDose: "Induction: 8 mg/kg IV unpremedicated; 6 mg/kg with non-alpha-2 premedication; 1.2 mg/kg with alpha-2 premedication. Titrate to effect.",
  route: "IV only",
  frequency: "Single induction dose; incremental doses may be administered to effect under anaesthetic monitoring.",
  uses: "Induction of general anaesthesia and short-term IV anaesthetic maintenance.",
  sideEffects: "Apnoea, respiratory depression, hypotension, cardiac depression, excitation during recovery and prolonged recovery with repeated exposure.",
  contraindications: "Hypersensitivity to propofol or formulation excipients; use cautiously in cardiac, respiratory, hepatic or renal impairment and hypovolaemia.",
  brands: ["Propoflo", "Propoflo Plus"],
  source: "Propoflo Plus 10 mg/mL Summary of Product Characteristics, January 2025.",
  verificationStatus: "Verified - label-based induction doses; premedication and formulation dependent."
}
,


"Pregabalin": {

class:"Neuropathic Analgesic",

dogDose:"2-4 mg/kg",

catDose:"2-4 mg/kg",

route:"PO",

frequency:"q12h",

uses:"Neuropathic pain, seizure adjunct",

sideEffects:"Sedation, ataxia",

contraindications:"Use cautiously in renal disease",

brands:[
"Lyrica",
"Pregalin"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},
"Buprenorphine": {

class:"Partial Opioid Agonist",

dogDose:"0.01-0.02 mg/kg",

catDose:"0.01-0.02 mg/kg",

route:"IV/IM/Buccal",

frequency:"q6-12h",

uses:"Moderate pain, perioperative analgesia",

sideEffects:"Sedation, bradycardia",

contraindications:"Hypersensitivity",

brands:[
"Temgesic",
"Buprenex"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},
"Butorphanol": {

class:"Opioid Agonist-Antagonist",

dogDose:"0.2-0.4 mg/kg",

catDose:"0.2-0.4 mg/kg",

route:"IV/IM/SC",

frequency:"q2-4h",

uses:"Mild to moderate pain, cough suppression, sedation",

sideEffects:"Sedation, respiratory depression",

contraindications:"Hypersensitivity",

brands:[
"Torbugesic",
"Dolorex"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},

"Tramadol": {

class:"Opioid Analgesic",

dogDose:"2-5 mg/kg",

catDose:"1-2 mg/kg",

route:"PO/IV/IM",

frequency:"q8-12h",

uses:"Acute pain, chronic pain, post-operative analgesia",

sideEffects:"Sedation, vomiting, constipation, dysphoria",

contraindications:"Seizure disorders, MAOI therapy",

brands:[
"Tramal",
"Ultram",
"Contramal"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},

"Gabapentin": {

class:"Neuropathic Analgesic",

dogDose:"10-20 mg/kg",

catDose:"5-10 mg/kg",

route:"PO",

frequency:"q8-12h",

uses:"Neuropathic pain, chronic pain, anticonvulsant adjunct",

sideEffects:"Sedation, ataxia",

contraindications:"Use cautiously in renal disease",

brands:[
"Gabapin",
"Neurontin",
"Gabantin"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},





"Morphine": {

class:"Pure Opioid Agonist",

dogDose:"0.2-1 mg/kg",

catDose:"0.1-0.3 mg/kg",

route:"IV/IM/SC/Epidural",

frequency:"q4h",

uses:"Severe pain, perioperative analgesia, trauma",

sideEffects:"Sedation, respiratory depression, vomiting, bradycardia",

contraindications:"Respiratory depression, head trauma (use with caution)",

brands:[
"Duramorph",
"Morphine Sulfate"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},
"Fentanyl": {

class:"Synthetic Opioid",

dogDose:"2-5 µg/kg",

catDose:"2-5 µg/kg",

route:"IV/CRI/Transdermal",

frequency:"CRI or Patch",

uses:"Severe pain, anesthesia, perioperative analgesia",

sideEffects:"Respiratory depression, bradycardia, sedation",

contraindications:"Respiratory compromise",

brands:[
"Duragesic",
"Sublimaze"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},
"Amoxicillin + Sulbactam": {

class:"Aminopenicillin + Beta Lactamase Inhibitor",

dogDose:"10-20 mg/kg",

catDose:"10-20 mg/kg",

route:"PO/IV",

frequency:"q12h",

uses:"Skin infections, respiratory infections, urinary tract infections, resistant bacterial infections",

sideEffects:"Vomiting, diarrhea, hypersensitivity reactions",

contraindications:"Known penicillin hypersensitivity",

brands:[
"Moxclav-S",
"Amoxyclav-S"
],

source:"Plumb's Veterinary Drug Handbook"

},

"Ampicillin + Sulbactam": {

class:"Aminopenicillin + Beta Lactamase Inhibitor",

dogDose:"10-30 mg/kg",

catDose:"10-30 mg/kg",

route:"IV/IM",

frequency:"q8h",

uses:"Soft tissue infections, respiratory infections, urinary tract infections",

sideEffects:"Vomiting, diarrhea, allergic reactions",

contraindications:"Known penicillin hypersensitivity",

brands:[
"Unasyn"
],

source:"Plumb's Veterinary Drug Handbook"

},

"Ceftriaxone + Sulbactam": {

class:"3rd Generation Cephalosporin + Beta Lactamase Inhibitor",

dogDose:"25-50 mg/kg",

catDose:"25-50 mg/kg",

route:"IV/IM",

frequency:"q12-24h",

uses:"Severe respiratory infections, septicemia, urinary tract infections, resistant bacterial infections",

sideEffects:"Vomiting, diarrhea, injection site pain",

contraindications:"Known cephalosporin hypersensitivity",

brands:[
"Monocef-SB",
"Rosuvas-SB"
],

source:"Plumb's Veterinary Drug Handbook"

},
"Cefoperazone + Sulbactam": {

class:"3rd Generation Cephalosporin + Beta Lactamase Inhibitor",

dogDose:"25-50 mg/kg",

catDose:"25-50 mg/kg",

route:"IV/IM",

frequency:"q12h",

uses:"Severe gram negative infections, respiratory infections, septicemia",

sideEffects:"Vomiting, diarrhea, hypersensitivity reactions",

contraindications:"Known cephalosporin hypersensitivity",

brands:[
"Magnex",
"Cefobid-S"
],

source:"Plumb's Veterinary Drug Handbook"

},
"Piperacillin + Tazobactam": {

class:"Extended Spectrum Penicillin + Beta Lactamase Inhibitor",

dogDose:"50 mg/kg",

catDose:"50 mg/kg",

route:"IV",

frequency:"q6-8h",

uses:"Severe bacterial infections, septicemia, hospital acquired infections, pseudomonas infections",

sideEffects:"Diarrhea, injection site reactions, hypersensitivity",

contraindications:"Known beta-lactam allergy",

brands:[
"Piptaz",
"Zosyn"
],

source:"Plumb's Veterinary Drug Handbook"

},

"Cefepime + Tazobactam": {

class:"4th Generation Cephalosporin + Beta Lactamase Inhibitor",

dogDose:"20-40 mg/kg",

catDose:"20-40 mg/kg",

route:"IV",

frequency:"q8-12h",

uses:"Hospital acquired infections, severe gram negative infections, septicemia",

sideEffects:"Vomiting, diarrhea, injection site reactions",

contraindications:"Known cephalosporin hypersensitivity",

brands:[
"Cefepime-TZ"
],

source:"Plumb's Veterinary Drug Handbook"

},

"Ticarcillin + Clavulanate": {

class:"Antipseudomonal Penicillin + Beta Lactamase Inhibitor",

dogDose:"50 mg/kg",

catDose:"50 mg/kg",

route:"IV",

frequency:"q6-8h",

uses:"Pseudomonas infections, severe gram negative infections, septicemia",

sideEffects:"Vomiting, diarrhea, hypersensitivity reactions",

contraindications:"Known beta-lactam allergy",

brands:[
"Timentin"
],

source:"Plumb's Veterinary Drug Handbook"

},
"Levofloxacin": {

class:"Fluoroquinolone",

dogDose:"10 mg/kg",

catDose:"10 mg/kg",

route:"PO/IV",

frequency:"q24h",

uses:"Respiratory infections, urinary tract infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Growing animals",

brands:[
"Levoflox"
],

source:"Veterinary References",

verificationStatus:"Needs Review"

},


"Danofloxacin": {

class:"Fluoroquinolone",

dogDose:"Not Established",

catDose:"Not Established",

route:"Veterinary Food Animal Use",

frequency:"N/A",

uses:"Primarily respiratory infections in cattle, pigs and poultry",

sideEffects:"See species-specific label",

contraindications:"Not routinely recommended in dogs and cats",

brands:[
"Advocin",
"Advocid"
],

source:"MSD Veterinary Manual, FDA, FAO",

verificationStatus:"Not Recommended For Small Animal Database"

},

"Difloxacin": {

class:"Fluoroquinolone",

dogDose:"5-10 mg/kg",

catDose:"Not Recommended",

route:"PO",

frequency:"q24h",

uses:"Skin infections, soft tissue infections, urinary tract infections",

sideEffects:"Vomiting, diarrhea, anorexia, arthropathy in growing dogs",

contraindications:"Growing dogs, CNS disorders, fluoroquinolone hypersensitivity",

brands:[
"Dicural"
],

source:"MSD Veterinary Manual, EMA Dicural Product Information",

verificationStatus:"Verified"

},
"Tobramycin": {
    class: "Aminoglycoside",
    dogDose: "Coming Soon",
    catDose: "Coming Soon",
    route: "Ophthalmic/IV",
    frequency: "Coming Soon"
},

"Kanamycin": {
    class: "Aminoglycoside",
    dogDose: "Coming Soon",
    catDose: "Coming Soon",
    route: "IM/IV",
    frequency: "Coming Soon"
},

"Paromomycin": {
    class: "Aminoglycoside",
    dogDose: "Coming Soon",
    catDose: "Coming Soon",
    route: "PO",
    frequency: "Coming Soon"
},
"Demeclocycline": {

class:"Tetracycline",

dogDose:"22 mg/kg",

catDose:"22 mg/kg",

route:"PO",

frequency:"q8-12h",

uses:"Susceptible bacterial infections",

sideEffects:"Vomiting, diarrhea",

contraindications:"Pregnancy, tetracycline hypersensitivity",

brands:[
"Declomycin"
],

source:"Veterinary Drug References",

verificationStatus:"Needs Review"

},

"Chlortetracycline": {

class:"Tetracycline",

dogDose:"22 mg/kg",

catDose:"22 mg/kg",

route:"PO",

frequency:"q8h",

uses:"Susceptible bacterial infections",

sideEffects:"GI upset",

contraindications:"Pregnancy, tetracycline hypersensitivity",

brands:[
"Aureomycin"
],

source:"Veterinary Drug References",

verificationStatus:"Needs Review"

},
"Spiramycin": {

class:"Macrolide",

dogDose:"75,000 IU/kg",

catDose:"75,000 IU/kg",

route:"PO",

frequency:"q12h",

uses:"Periodontal infections, oral infections, toxoplasmosis combination therapy",

sideEffects:"Vomiting, diarrhea",

contraindications:"Macrolide hypersensitivity",

brands:[
"Stomorgyl"
],

source:"Plumb's Veterinary Drug Handbook, European Veterinary Formularies",

verificationStatus:"Verified"

},
"Tilmicosin": {

class:"Macrolide",

dogDose:"Contraindicated",

catDose:"Contraindicated",

route:"N/A",

frequency:"N/A",

uses:"Food animal respiratory infections",

sideEffects:"Severe cardiotoxicity",

contraindications:"Dogs, Cats, Humans",

brands:[
"Micotil"
],

source:"FDA, Merck Veterinary Manual",

verificationStatus:"Contraindicated In Dogs And Cats"

},

"Gamithromycin": {

class:"Macrolide",

dogDose:"Not Established",

catDose:"Not Established",

route:"SC",

frequency:"N/A",

uses:"Bovine respiratory disease",

sideEffects:"Injection site swelling",

contraindications:"Not routinely used in dogs and cats",

brands:[
"Zactran"
],

source:"EMA/FDA Product Information",

verificationStatus:"Not Recommended For Small Animal Use"

},
"Levamisole": {
    class: "Imidazothiazole Anthelmintic",

    dogDose: "Not established here — verify species-specific reference",
    catDose: "Not established here — verify species-specific reference",

    route: "Formulation and species dependent",

    frequency: "Follow verified species-specific protocol",

    uses: "Antinematodal activity; susceptible parasites depend on animal species and formulation",

    sideEffects: "Excess exposure may cause cholinergic signs, including salivation, vomiting, tremors and weakness",

    contraindications: "Avoid unverified dosing; check species, formulation, concurrent medications and withdrawal periods where applicable",

    brands: [],

    source: "Merck Veterinary Manual — Pharmacokinetics of Anthelmintics in Animals",

    verificationStatus: "Companion-animal dose pending verification"
},

"Febantel": {

class:"Probenzimidazole Anthelmintic",

dogDose:"10-15 mg/kg",

catDose:"Not Routinely Recommended",

route:"PO",

frequency:"Single dose; repeat as indicated or according to parasite control protocol",

uses:"Roundworms, hookworms, whipworms; commonly used in combination with pyrantel and praziquantel for broad-spectrum deworming",

sideEffects:"Vomiting, diarrhea, hypersalivation, transient anorexia",

contraindications:"Hypersensitivity to benzimidazoles; use cautiously during early pregnancy",

brands:[
"Drontal Plus",
"Various Febantel Combination Products"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual, Product Labels",

verificationStatus:"Verified"

},


"Closantel": {
    class: "Salicylanilide Anthelmintic",

    dogDose: "Not established here — do not extrapolate livestock dose",
    catDose: "Not established here — do not extrapolate livestock dose",

    route: "Product and species dependent",

    frequency: "Follow species-specific product label",

    uses: "Selected liver flukes and blood-feeding nematodes in susceptible livestock species",

    sideEffects: "Overdose can cause serious toxicity, including visual impairment or blindness",

    contraindications: "Species-specific use only; verify formulation, dose and withdrawal periods",

    brands: [],

    source: "Merck Veterinary Manual — Pharmacokinetics of Anthelmintics in Animals",

    verificationStatus: "Livestock-oriented entry; companion-animal dosing not verified"
},

"Nitazoxanide": {
    class: "Thiazolide Antiprotozoal Agent",
    dogDose: "50 mg/kg PO (reported single-dose canine giardiasis study; off-label)",
    catDose: "Not established; routine use not recommended",
    route: "PO",
    frequency: "Single dose in reported canine study; protocols vary",
    uses: "Treatment of selected protozoal infections, particularly Giardia; investigational/off-label veterinary use",
    sideEffects: "Nausea, vomiting, reduced appetite, diarrhea and lethargy",
    contraindications: "Not approved for routine veterinary use; safety and efficacy are not well established in dogs and cats. Use cautiously in hepatic or renal dysfunction",
    brands: ["Alinia (human formulation)", "Navigator (withdrawn equine product)"],
    source: "Today's Veterinary Practice (2023) — Giardiasis; PubMed — Efficacy of a single dose of nitazoxanide in dogs naturally infected with Giardia duodenalis",
    verificationStatus: "Limited clinical evidence; canine off-label dose reported"
},

"Rafoxanide": {
    class: "Salicylanilide Anthelmintic",
    dogDose: "Not established",
    catDose: "Not established",
    cattleDose: "11.25 mg/kg PO",
    sheepDose: "7.5 mg/kg PO",
    route: "PO (product-dependent formulations may differ)",
    frequency: "Single administration; repeat only according to product label and veterinary advice",
    uses: "Treatment of mature and immature liver flukes (Fasciola spp.); activity against selected nematodes and sheep nasal bot larvae",
    sideEffects: "No adverse reactions reported in some product labels; overdose may cause toxicity",
    contraindications: "Do not use outside the target species and approved product instructions. Observe product-specific pregnancy, milk and meat withdrawal restrictions",
    brands: ["Ranide", "Rafoxin"],
    source: "HPRA — Rafoxanide Product Information; Univet Ranide 30 mg/ml Product Information",
    verificationStatus: "Verified (cattle and sheep oral doses; product-specific)"
}
,
"Atipamezole": {
    class: "Selective Alpha-2 Adrenergic Antagonist; Reversal Agent",
    dogDose: "5 times the previous medetomidine dose or 10 times the dexmedetomidine dose (mcg/kg)",
    catDose: "2.5 times the previous medetomidine dose or 5 times the dexmedetomidine dose (mcg/kg); use may be off-label",
    route: "IM",
    frequency: "Single injection, generally 15-60 minutes after alpha-2 agonist administration",
    uses: "Reversal of medetomidine- and dexmedetomidine-induced sedation and analgesia",
    sideEffects: "Transient hypotension, tachycardia, excitement, tremors, vomiting",
    contraindications: "Use cautiously in hepatic or renal disease; not recommended in breeding animals according to product information",
    brands: ["Antisedan", "Revertor"],
    source: "Virbac Revertor Product Information; Today's Veterinary Practice",
    verificationStatus: "Verified (dose calculated from previous alpha-2 agonist)"
},

"Yohimbine": {
    class: "Alpha-2 Adrenergic Antagonist",
    dogDose: "0.11 mg/kg IV slowly",
    catDose: "Not established in cited official product information",
    route: "IV",
    frequency: "Single dose; monitor response",
    uses: "Reversal of xylazine-induced sedation",
    sideEffects: "Tachycardia, hypertension, CNS excitation, tremors",
    contraindications: "Use cautiously in cardiovascular disorders; not for food-producing animals under cited US label",
    brands: ["Yobine"],
    source: "US FDA Animal Drug Regulations; Plumb's Veterinary Drug Handbook",
    verificationStatus: "Verified (canine dose only)"
},

"Alfaxalone": {
    class: "Neuroactive Steroid General Anesthetic",
    dogDose: "1.5-4.5 mg/kg IV (unpremedicated); 0.2-3.5 mg/kg IV (premedicated)",
    catDose: "2.2-9.7 mg/kg IV (unpremedicated); 1.0-10.8 mg/kg IV (premedicated)",
    route: "IV",
    frequency: "Single induction dose, titrated slowly to effect; additional doses for maintenance as required",
    uses: "Induction and maintenance of general anesthesia; induction before inhalant anesthesia",
    sideEffects: "Apnea, respiratory depression, hypotension, transient excitement during recovery",
    contraindications: "Use cautiously in patients with cardiopulmonary compromise; requires airway and respiratory monitoring",
    brands: ["Alfaxan"],
    source: "Zoetis Alfaxan Multidose Official Prescribing Information",
    verificationStatus: "Verified"
},

"Tiletamine + Zolazepam": {
    class: "Dissociative Anesthetic + Benzodiazepine Combination",
    dogDose: "6.6-9.9 mg/kg IM (diagnostic restraint); 9.9-13.2 mg/kg IM (minor procedures); 2.2-4.4 mg/kg IV for induction",
    catDose: "9.7-11.9 mg/kg IM (diagnostic/dental procedures); 10.6-12.5 mg/kg IM (minor procedures)",
    route: "Dogs: IM/IV; Cats: IM",
    frequency: "Single dose; supplemental dosing depends on procedure and product label",
    uses: "Chemical restraint, short procedures, induction of general anesthesia",
    sideEffects: "Prolonged recovery, hypersalivation, tachycardia, respiratory depression, emergence excitement",
    contraindications: "Use cautiously in cardiopulmonary disease and patients with impaired renal function; avoid in pancreatic disease according to product label",
    brands: ["Telazol", "Zoletil"],
    source: "Zoetis Telazol Official Prescribing Information; Virbac Zoletil Product Information",
    verificationStatus: "Verified"
},



"Isoflurane": {
    class: "Volatile Inhalation General Anesthetic",
    dogDose: "Induction: Up to 5%; Maintenance: 1.5-2.5%",
    catDose: "Induction: Up to 4%; Maintenance: 1.5-3%",
    route: "Inhalation",
    frequency: "Continuous; titrate to anesthetic depth",
    uses: "Induction and maintenance of general anesthesia; maintenance following injectable induction",
    sideEffects: "Dose-dependent respiratory depression, hypotension, reduced cardiac output",
    contraindications: "Known hypersensitivity to isoflurane or other halogenated anesthetics; use cautiously in cardiovascular or respiratory compromise",
    brands: ["Isofane", "Attane"],
    source: "Veterinary Medicines Directorate — Isoflurane Product Information",
    verificationStatus: "Verified"
},

"Sevoflurane": {
    class: "Volatile Inhalation General Anesthetic",
    dogDose: "Induction: 5-7%; Maintenance: 3.3-3.8% (depending on premedication)",
    catDose: "Induction: 6-8%; Maintenance: 3.7-4.5%",
    route: "Inhalation",
    frequency: "Continuous; titrate to anesthetic depth",
    uses: "Mask induction and maintenance of general anesthesia",
    sideEffects: "Respiratory depression, hypotension, dose-dependent cardiovascular depression",
    contraindications: "Known hypersensitivity to sevoflurane or other halogenated anesthetics; use cautiously in cardiopulmonary compromise",
    brands: ["SevoFlo", "Sevohale"],
    source: "Veterinary Medicines Directorate — SevoFlo Product Information",
    verificationStatus: "Verified"
}
,
"Deracoxib": {

class:"COX-2 Selective NSAID",

dogDose:"1-2 mg/kg",

catDose:"Not Established",

route:"PO",

frequency:"q24h",

uses:"Osteoarthritis, post-operative pain",

sideEffects:"Vomiting, diarrhea",

contraindications:"GI ulceration, renal disease",

brands:[
"Deramaxx"
],

source:"Product Label, Plumb's",

verificationStatus:"Verified"

},

"Mavacoxib": {

class:"COX-2 Selective NSAID",

dogDose:"2 mg/kg",

catDose:"Not Established",

route:"PO",

frequency:"Monthly",

uses:"Chronic osteoarthritis",

sideEffects:"GI upset",

contraindications:"GI ulceration, renal disease",

brands:[
"Trocoxil"
],

source:"EMA Product Information",

verificationStatus:"Verified"

},

"Grapiprant": {

class:"EP4 Receptor Antagonist NSAID",

dogDose:"2 mg/kg",

catDose:"Not Established",

route:"PO",

frequency:"q24h",

uses:"Osteoarthritis pain",

sideEffects:"Vomiting, diarrhea, decreased appetite",

contraindications:"Hypersensitivity",

brands:[
"Galliprant"
],

source:"Product Label, Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},
"Aspirin": {

class:"NSAID",

dogDose:"10-25 mg/kg",

catDose:"10 mg/kg",

route:"PO",

frequency:"Dog: q12h | Cat: q48-72h",

uses:"Mild pain, inflammation, antiplatelet therapy, osteoarthritis",

sideEffects:"Vomiting, GI ulceration, melena, anorexia",

contraindications:"GI ulceration, bleeding disorders, renal disease, concurrent NSAID use",

brands:[
"Disprin",
"Ecosprin",
"Aspirin"
],

source:"Plumb's Veterinary Drug Handbook, Merck Veterinary Manual",

verificationStatus:"Verified"

},
"Amantadine": {

class:"NMDA Receptor Antagonist",

dogDose:"3-5 mg/kg",

catDose:"3-5 mg/kg",

route:"PO",

frequency:"q24h",

uses:"Chronic pain, osteoarthritis, neuropathic pain (adjunct)",

sideEffects:"GI upset, agitation",

contraindications:"Use cautiously in seizure disorders",

brands:[
"Symmetrel"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},
"Acetaminophen": {

class:"Non-opioid Analgesic",

dogDose:"10-15 mg/kg",

catDose:"CONTRAINDICATED",

route:"PO",

frequency:"q8-12h",

uses:"Pain, fever (dogs only)",

sideEffects:"Hepatotoxicity, methemoglobinemia",

contraindications:"Cats, liver disease",

brands:[
"Crocin",
"Calpol",
"Dolo 650"
],

source:"Merck Veterinary Manual, Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},
"Codeine": {

class:"Opioid Analgesic",

dogDose:"1-2 mg/kg",

catDose:"0.5-1 mg/kg",

route:"PO",

frequency:"q6-8h",

uses:"Mild pain, antitussive",

sideEffects:"Sedation, constipation, vomiting",

contraindications:"Respiratory depression",

brands:[
"Codeine Phosphate"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},

"Methadone": {

class:"Pure Opioid Agonist",

dogDose:"0.2-0.5 mg/kg",

catDose:"0.2-0.4 mg/kg",

route:"IV/IM/SC",

frequency:"q4-6h",

uses:"Moderate to severe pain, perioperative analgesia",

sideEffects:"Sedation, bradycardia, respiratory depression",

contraindications:"Respiratory disease, hypersensitivity",

brands:[
"Physeptone",
"Methadone Injection"
],

source:"Plumb's Veterinary Drug Handbook",

verificationStatus:"Verified"

},
"Hydromorphone": {
    class: "Opioid Analgesic",
    dogDose: "Coming Soon",
    catDose: "Coming Soon",
    route: "IV/IM",
    frequency: "Coming Soon"
},

"Maropitant": {

    class: "NK-1 Receptor Antagonist",

    dogDose: "Acute vomiting: 2 mg/kg PO or 1 mg/kg SC q24h; motion sickness: 8 mg/kg PO q24h",

    catDose: "1 mg/kg SC q24h (injectable formulation)",

    route: "PO/SC",

    frequency: "q24h; duration depends on indication",

    uses: "Acute vomiting, motion sickness, chemotherapy-associated emesis",

    sideEffects: "Lethargy, anorexia, diarrhea, hypersalivation, injection site pain",

    contraindications: "Use cautiously in hepatic dysfunction; follow age and formulation restrictions",

    brands: ["Cerenia"],

    source: "Merck Veterinary Manual",

    verificationStatus: "Needs Review"

},

"Ondansetron": {

    class: "5-HT3 Receptor Antagonist",

    dogDose: "0.1-0.2 mg/kg PO q12-24h; IV: 0.1-0.15 mg/kg q8-12h",

    catDose: "0.5-1 mg/kg PO/SC/IM/IV q8h (reference-dependent)",

    route: "PO/IV/SC/IM",

    frequency: "q8-24h depending on route and species",

    uses: "Nausea, vomiting,antiemesis, chemotherapy-induced emesis",

    sideEffects: "Constipation, diarrhea, lethargy",

    contraindications: "Hypersensitivity; use caution with cardiac arrhythmias and concurrent QT-prolonging drugs",

    brands: ["Zofran"],

    source: "Merck Veterinary Manual",

    verificationStatus: "Needs Review"

},

"Metoclopramide": {

    class: "Dopamine D2 Receptor Antagonist; Prokinetic",

    dogDose: "0.1-0.5 mg/kg PO/SC/IM q6-8h; IV CRI: 0.01-0.02 mg/kg/hour",

    catDose: "0.2-0.5 mg/kg PO/SC/IM q6-8h; IV CRI: 1-2 mg/kg/day",

    route: "PO/SC/IM/IV",

    frequency: "q6-8h; CRI as per protocol",

    uses: "Vomiting, delayed gastric emptying, gastroesophageal reflux, gastrointestinal hypomotility",

    sideEffects: "Restlessness, agitation, drowsiness, extrapyramidal signs",

    contraindications: "Suspected GI obstruction, perforation or hemorrhage; use cautiously in seizure disorders",

    brands: ["Reglan", "Maxolon"],

    source: "Merck Veterinary Manual",

    verificationStatus: "Needs Review"

},

"Dolasetron": {

    class: "5-HT3 Receptor Antagonist",

    dogDose: "0.6-1 mg/kg IV q24h",

    catDose: "0.6 mg/kg IV/PO q24h",

    route: "IV/PO",

    frequency: "q24h",

    uses: "Chemotherapy-associated nausea and vomiting",

    sideEffects: "Constipation, diarrhea, headache, possible cardiac effects",

    contraindications: "Hypersensitivity; use caution in patients with cardiac conduction abnormalities",

    brands: ["Anzemet"],

    source: "Merck Veterinary Manual",

    verificationStatus: "Needs Review"

},

"Omeprazole": {

    class: "Proton Pump Inhibitor (PPI)",

    dogDose: "0.5-1.5 mg/kg",

    catDose: "Not specified in cited Merck antiulcerative table",

    route: "PO",

    frequency: "q12-24h; indication dependent",

    uses: "Gastric and duodenal ulceration, acid-related disorders, esophagitis",

    sideEffects: "Vomiting, diarrhea, altered gastrointestinal flora",

    contraindications: "Hypersensitivity; use cautiously with hepatic dysfunction and interacting drugs",

    brands: ["Prilosec", "Losec"],

    source: "Merck Veterinary Manual — Antiulcerative Drugs; Gastrointestinal Ulcers in Small Animals",

    verificationStatus: "Verified (canine dose; feline dose not listed in cited reference)"

},

"Famotidine": {

    class: "Histamine H2-Receptor Antagonist",

    dogDose: "0.5-1 mg/kg",

    catDose: "0.2-0.25 mg/kg",

    route: "PO/SC/IV",

    frequency: "q12-24h",

    uses: "Gastric acid reduction, acid-related gastrointestinal disorders",

    sideEffects: "Vomiting, diarrhea, rarely lethargy",

    contraindications: "Hypersensitivity; dose adjustment may be needed in renal dysfunction",

    brands: ["Pepcid"],

    source: "MSD Veterinary Manual — Monitoring the Critically Ill Small Animal; Merck Veterinary Manual",

    verificationStatus: "Verified"

},

"Sucralfate": {

    class: "Gastrointestinal Mucosal Protectant",

    dogDose: "0.5-1 g/dog",

    catDose: "0.25 g/cat",

    route: "PO",

    frequency: "q8-12h",

    uses: "Gastric and duodenal ulcers, esophagitis, gastrointestinal mucosal injury",

    sideEffects: "Constipation; generally well tolerated",

    contraindications: "Use cautiously in renal failure due to aluminum absorption",

    brands: ["Carafate"],

    source: "Merck Veterinary Manual — Gastrointestinal Ulcers in Small Animals",

    verificationStatus: "Verified"

},

"Cisapride": {

    class: "Serotonin 5-HT4 Receptor Agonist; Prokinetic",

    dogDose: "0.1-0.5 mg/kg",

    catDose: "2.5 mg/cat (<5 kg); 5 mg/cat (>5 kg)",

    route: "PO",

    frequency: "Dogs: q8-12h; Cats: q8h",

    uses: "Gastrointestinal hypomotility, constipation, megacolon, delayed gastric emptying",

    sideEffects: "Abdominal discomfort, diarrhea",

    contraindications: "Mechanical gastrointestinal obstruction; caution with drugs that prolong QT interval",

    brands: [],

    source: "Merck Veterinary Manual — Gastrointestinal Prokinetic Drugs Used in Monogastric Animals",

    verificationStatus: "Verified"

},

"Lactulose": {

    class: "Osmotic Laxative; Ammonia-Lowering Agent",

    dogDose: "0.25-0.5 mL/kg",

    catDose: "0.5-5 mL/cat",

    route: "PO",

    frequency: "Dogs: q6-8h; Cats: q8-12h",

    uses: "Constipation, hepatic encephalopathy, hyperammonemia",

    sideEffects: "Flatulence, abdominal cramping, diarrhea, dehydration",

    contraindications: "Suspected intestinal obstruction; use cautiously in dehydrated patients",

    brands: ["Duphalac"],

    source: "Merck Veterinary Manual — Cathartic and Laxative Drugs; BSAVA Small Animal Formulary",

    verificationStatus: "Verified"

},

"Pantoprazole": {
    class: "Proton Pump Inhibitor (PPI)",
    dogDose: "0.7-1 mg/kg",
    catDose: "0.7-1 mg/kg",
    route: "PO/IV",
    frequency: "q12-24h",
    uses: "Gastric and duodenal ulcers, esophagitis, gastroesophageal reflux",
    sideEffects: "Vomiting, diarrhea, reduced appetite",
    contraindications: "Hypersensitivity; use cautiously with hepatic dysfunction and interacting drugs",
    brands: ["Protonix"],
    source: "Merck Veterinary Manual — Antiulcerative Drugs",
    verificationStatus: "Verified"
},

"Misoprostol": {
    class: "Synthetic Prostaglandin E1 Analogue",
    dogDose: "2-5 mcg/kg",
    catDose: "Not established in cited reference",
    route: "PO",
    frequency: "q6-8h",
    uses: "Prevention of NSAID-induced gastric ulceration",
    sideEffects: "Diarrhea, flatulence, abdominal discomfort",
    contraindications: "Pregnancy; may induce uterine contractions and abortion",
    brands: ["Cytotec"],
    source: "Merck Veterinary Manual — Drugs Used to Treat Gastrointestinal Ulcers",
    verificationStatus: "Verified (canine dose only)"
},

"Cimetidine": {
    class: "Histamine H2-Receptor Antagonist",
    dogDose: "5-10 mg/kg",
    catDose: "Not specified in cited Merck antiulcerative table",
    route: "PO",
    frequency: "q6h",
    uses: "Reduction of gastric acid secretion, gastric and duodenal ulceration",
    sideEffects: "Vomiting, diarrhea; may cause drug interactions",
    contraindications: "Hypersensitivity; use cautiously in hepatic or renal dysfunction",
    brands: ["Tagamet"],
    source: "Merck Veterinary Manual — Antiulcerative Drugs",
    verificationStatus: "Verified (canine dose; feline dose not listed)"
},

"Kaolin-Pectin": {
    class: "Intestinal Adsorbent and Mucosal Protectant",
    dogDose: "1-2 mL/kg",
    catDose: "1-2 mL/kg",
    route: "PO",
    frequency: "q6h",
    uses: "Supportive management of diarrhea",
    sideEffects: "Constipation; may interfere with absorption of other oral medications",
    contraindications: "Use cautiously in intestinal obstruction and severe constipation",
    brands: ["Kaopectate"],
    source: "Merck Veterinary Manual — Drugs Used to Treat Diarrhea in Monogastric Animals",
    verificationStatus: "Verified"
},

"Bisacodyl": {
    class: "Stimulant Laxative",
    dogDose: "5-20 mg/dog",
    catDose: "2.5-5 mg/cat",
    route: "PO",
    frequency: "q12-24h",
    uses: "Constipation and bowel evacuation",
    sideEffects: "Abdominal cramping, diarrhea, dehydration",
    contraindications: "Intestinal obstruction, severe dehydration",
    brands: ["Dulcolax"],
    source: "Merck Veterinary Manual — Cathartic and Laxative Drugs",
    verificationStatus: "Verified"
},

"Polyethylene Glycol 3350": {
    class: "Osmotic Laxative",
    dogDose: "Not specified in cited Merck dosage table",
    catDose: "0.3-0.6 g/cat",
    route: "PO",
    frequency: "Cats: q12h; adjust according to stool consistency",
    uses: "Chronic constipation and stool softening",
    sideEffects: "Diarrhea, vomiting, flatulence, abdominal discomfort",
    contraindications: "Suspected intestinal obstruction; use cautiously in dehydration",
    brands: ["MiraLAX"],
    source: "Merck Veterinary Manual — Cathartic and Laxative Drugs; VCA Animal Hospitals",
    verificationStatus: "Verified (feline dose only)"
},

"Docusate Sodium": {
    class: "Stool Softener; Emollient Laxative",
    dogDose: "2 mg/kg",
    catDose: "2 mg/kg",
    route: "PO",
    frequency: "q24h",
    uses: "Constipation and prevention of hard feces",
    sideEffects: "Diarrhea, abdominal cramping",
    contraindications: "Intestinal obstruction; avoid concurrent mineral oil administration",
    brands: ["Colace"],
    source: "Merck Veterinary Manual — Cathartic and Laxative Drugs",
    verificationStatus: "Verified"
},

"Magnesium Hydroxide": {
    class: "Osmotic Saline Laxative; Antacid",
    dogDose: "5-10 mL/dog",
    catDose: "2-6 mL/cat",
    route: "PO",
    frequency: "As needed",
    uses: "Constipation and gastric acid neutralization",
    sideEffects: "Diarrhea, dehydration, electrolyte disturbances",
    contraindications: "Renal dysfunction, intestinal obstruction; use cautiously in dehydrated patients",
    brands: ["Milk of Magnesia"],
    source: "Merck Veterinary Manual — Cathartic and Laxative Drugs",
    verificationStatus: "Verified (volume dose; formulation concentration dependent)"
},

"Domperidone": {
    class: "Peripheral Dopamine D2-Receptor Antagonist; Prokinetic",
    dogDose: "0.1-0.5 mg/kg IM; 0.5-1 mg/kg PO",
    catDose: "0.1-0.5 mg/kg IM; 0.5-1 mg/kg PO",
    route: "IM/PO",
    frequency: "As prescribed; frequency depends on indication",
    uses: "Gastrointestinal hypomotility and delayed gastric emptying",
    sideEffects: "Diarrhea, abdominal discomfort; possible hyperprolactinemia",
    contraindications: "Gastrointestinal obstruction, gastrointestinal hemorrhage or perforation",
    brands: ["Motilium"],
    source: "Merck Veterinary Manual — Gastrointestinal Prokinetic Drugs Used in Monogastric Animals",
    verificationStatus: "Verified (dose; frequency not specified in cited table)"
},

"Ranitidine": {
    class: "Histamine H2-Receptor Antagonist; Prokinetic",
    dogDose: "1-2 mg/kg",
    catDose: "1-2 mg/kg",
    route: "PO",
    frequency: "q12h",
    uses: "Reduction of gastric acid secretion; gastrointestinal hypomotility",
    sideEffects: "Vomiting, diarrhea, reduced appetite",
    contraindications: "Hypersensitivity; use cautiously in renal dysfunction",
    brands: ["Zantac"],
    source: "Merck Veterinary Manual — Gastrointestinal Prokinetic Drugs Used in Monogastric Animals",
    verificationStatus: "Verified"
},

"Nizatidine": {
    class: "Histamine H2-Receptor Antagonist; Prokinetic",
    dogDose: "2.5-5 mg/kg",
    catDose: "2.5-5 mg/kg",
    route: "PO",
    frequency: "q12h",
    uses: "Gastric acid reduction and gastrointestinal hypomotility",
    sideEffects: "Vomiting, diarrhea, reduced appetite",
    contraindications: "Hypersensitivity; use cautiously in renal dysfunction",
    brands: ["Axid"],
    source: "Merck Veterinary Manual — Gastrointestinal Prokinetic Drugs Used in Monogastric Animals",
    verificationStatus: "Verified"
},

"Erythromycin": {
    class: "Macrolide Antibiotic; Low-Dose Prokinetic",
    dogDose: "0.5-1 mg/kg",
    catDose: "Not specified in cited prokinetic table",
    route: "PO",
    frequency: "q8-12h",
    uses: "Gastrointestinal prokinetic action; stimulation of gastric motility",
    sideEffects: "Vomiting, diarrhea, abdominal discomfort",
    contraindications: "Hypersensitivity; use cautiously in hepatic dysfunction and with interacting drugs",
    brands: ["Erythrocin"],
    source: "Merck Veterinary Manual — Gastrointestinal Prokinetic Drugs Used in Monogastric Animals",
    verificationStatus: "Verified (canine prokinetic dose only)"
},

"Loperamide": {
    class: "Peripheral Opioid Receptor Agonist; Antidiarrheal",
    dogDose: "0.08 mg/kg",
    catDose: "0.08 mg/kg",
    route: "PO",
    frequency: "q6-8h",
    uses: "Symptomatic control of selected cases of diarrhea",
    sideEffects: "Constipation, abdominal distension, ileus, CNS depression",
    contraindications: "Infectious diarrhea, intestinal obstruction, ABCB1/MDR1 mutation without veterinary assessment",
    brands: ["Imodium"],
    source: "Merck Veterinary Manual — Drugs Used to Treat Diarrhea in Monogastric Animals",
    verificationStatus: "Verified (dose listed for dogs and cats)"
},

"Diphenoxylate": {
    class: "Peripheral Opioid Antidiarrheal",
    dogDose: "0.05-0.1 mg/kg",
    catDose: "0.05-0.1 mg/kg",
    route: "PO",
    frequency: "q8-12h",
    uses: "Symptomatic management of selected cases of diarrhea",
    sideEffects: "Constipation, abdominal distension, ileus, CNS effects",
    contraindications: "Infectious diarrhea, intestinal obstruction, severe ileus",
    brands: ["Lomotil"],
    source: "Merck Veterinary Manual — Drugs Used to Treat Diarrhea in Monogastric Animals",
    verificationStatus: "Verified (dose listed for dogs and cats)"
},

"Bismuth Subsalicylate": {
    class: "Gastrointestinal Protectant; Salicylate Compound",
    dogDose: "1-3 mL/kg/day in divided doses (formulation dependent; no precise dose established)",
    catDose: "Avoid — risk of salicylate toxicity",
    route: "PO",
    frequency: "Divided doses over 24 hours",
    uses: "Supportive management of selected cases of diarrhea and gastrointestinal irritation",
    sideEffects: "Black feces, salicylate toxicity, gastrointestinal irritation",
    contraindications: "Cats, salicylate hypersensitivity, bleeding disorders; use cautiously with NSAIDs",
    brands: ["Pepto-Bismol"],
    source: "Merck Veterinary Manual — Drugs Used to Treat Diarrhea in Monogastric Animals",
    verificationStatus: "Dose not precisely established; feline use avoided"
},

"Enalapril": {
    class: "Angiotensin-Converting Enzyme (ACE) Inhibitor",
    dogDose: "0.25-0.5 mg/kg",
    catDose: "0.25-0.5 mg/kg",
    route: "PO",
    frequency: "Dogs: q12-24h; Cats: q12-24h",
    uses: "Congestive heart failure, systemic hypertension and cardiac disease management",
    sideEffects: "Hypotension, vomiting, diarrhea, azotemia, hyperkalemia",
    contraindications: "Hypersensitivity; use cautiously in dehydration, hypotension and renal dysfunction. Avoid during pregnancy",
    brands: ["Enacard", "Enalapril"],
    source: "Merck Veterinary Manual — ACE Inhibitors for Use in Animals; Commonly Used Cardiovascular Drugs and Dosages",
    verificationStatus: "Verified"
},



"Benazepril": {
    class: "Angiotensin-Converting Enzyme (ACE) Inhibitor",
    dogDose: "0.25-0.5 mg/kg",
    catDose: "0.25-0.5 mg/kg",
    route: "PO",
    frequency: "Dogs: q12-24h; Cats: q12-24h",
    uses: "Congestive heart failure, systemic hypertension and protein-losing renal disease",
    sideEffects: "Hypotension, vomiting, diarrhea, azotemia, hyperkalemia",
    contraindications: "Hypersensitivity; use cautiously in dehydration, hypotension and renal dysfunction. Avoid during pregnancy",
    brands: ["Fortekor", "Benazepril"],
    source: "Merck Veterinary Manual — ACE Inhibitors for Use in Animals",
    verificationStatus: "Verified"
},

"Pimobendan": {
    class: "Calcium Sensitizer; Phosphodiesterase III Inhibitor; Positive Inotrope",
    dogDose: "0.25-0.3 mg/kg",
    catDose: "0.25 mg/kg (off-label)",
    route: "PO",
    frequency: "Dogs: q8-12h; Cats: q12h (off-label)",
    uses: "Congestive heart failure associated with dilated cardiomyopathy and myxomatous mitral valve disease",
    sideEffects: "Vomiting, diarrhea, reduced appetite, tachycardia and arrhythmias",
    contraindications: "Hypertrophic cardiomyopathy, aortic stenosis and other conditions where increased cardiac output is inappropriate",
    brands: ["Vetmedin"],
    source: "Merck Veterinary Manual — Principles of Therapy of Cardiovascular Disease in Animals",
    verificationStatus: "Verified (feline use is extra-label)"
},

"Amlodipine": {
    class: "Dihydropyridine Calcium Channel Blocker",
    dogDose: "0.1-0.2 mg/kg q12h or 0.2-0.4 mg/kg q24h",
    catDose: "0.625-1.25 mg/cat",
    route: "PO",
    frequency: "Dogs: q12-24h; Cats: q12-24h",
    uses: "Systemic hypertension, especially feline hypertension; arterial vasodilation",
    sideEffects: "Hypotension, lethargy, gingival hyperplasia, tachycardia",
    contraindications: "Hypersensitivity; use cautiously in hypotension, severe cardiac disease and hepatic dysfunction",
    brands: ["Amlodipine", "Norvasc"],
    source: "Merck Veterinary Manual — Vasoactive Drugs for Use in Animals",
    verificationStatus: "Verified"
},

"Furosemide": {
    class: "Loop Diuretic",
    dogDose: "Acute: 2-4 mg/kg IV/IM; Long-term: 1-6 mg/kg PO",
    catDose: "Acute: 0.5-2 mg/kg IV/IM; Long-term: 1-2 mg/kg PO",
    route: "PO/IV/IM",
    frequency: "Dogs: Acute q1-6h; PO q8-12h. Cats: Acute q1-8h; PO q12-24h",
    uses: "Congestive heart failure, pulmonary edema, pleural effusion and fluid overload",
    sideEffects: "Dehydration, hypokalemia, hyponatremia, azotemia, hypotension",
    contraindications: "Anuria, severe dehydration and electrolyte depletion; use cautiously in renal dysfunction",
    brands: ["Lasix", "Frusemide"],
    source: "Merck Veterinary Manual — Principles of Therapy of Cardiovascular Disease in Animals",
    verificationStatus: "Verified"
},

"Amiodarone": {
    class: "Class III Antiarrhythmic; Potassium Channel Blocker",
    dogDose: "Loading: 8-10 mg/kg; PO q12h for 7-10 days. Maintenance: 4-6 mg/kg PO q24h",
    catDose: "Not routinely established in the cited dosage table",
    route: "PO/IV",
    frequency: "Loading followed by maintenance; IV infusion protocols are different",
    uses: "Management of selected refractory ventricular and supraventricular arrhythmias",
    sideEffects: "Anorexia, vomiting, hepatotoxicity, bradycardia and thyroid dysfunction",
    contraindications: "Use cautiously in hepatic disease, bradycardia and conduction abnormalities; monitor ECG and hepatic parameters",
    brands: ["Cordarone", "Pacerone"],
    source: "Merck Veterinary Manual — Commonly Used Cardiovascular Drugs and Dosages",
    verificationStatus: "Verified (canine dose)"
},

"Sotalol": {
    class: "Class III Antiarrhythmic; Non-selective Beta Blocker",
    dogDose: "1-2.5 mg/kg",
    catDose: "1-2.5 mg/kg",
    route: "PO",
    frequency: "q12h",
    uses: "Treatment of ventricular arrhythmias and selected supraventricular arrhythmias",
    sideEffects: "Bradycardia, hypotension, fatigue, negative inotropic effects and proarrhythmia",
    contraindications: "Severe bradycardia, advanced AV block and decompensated heart failure; avoid combination with other beta blockers or Class III antiarrhythmics without specialist supervision",
    brands: ["Sotacor", "Betapace"],
    source: "Merck Veterinary Manual — Antiarrhythmics for Use in Animals",
    verificationStatus: "Verified"
},

"Lidocaine": {
    class: "Class IB Antiarrhythmic; Sodium Channel Blocker",
    dogDose: "Loading: 2 mg/kg IV slowly; cumulative maximum 8 mg/kg over 30 minutes. CRI: 25-80 mcg/kg/min",
    catDose: "Loading: 0.1-0.4 mg/kg IV slowly; CRI: 10-20 mcg/kg/min if effective",
    route: "IV",
    frequency: "Loading dose followed by continuous rate infusion when required",
    uses: "Acute management of ventricular arrhythmias",
    sideEffects: "CNS excitation, tremors, seizures, hypotension and cardiac depression",
    contraindications: "Use cautiously in hepatic dysfunction and patients with conduction abnormalities; cats are more sensitive to toxicity",
    brands: ["Xylocaine", "Lignocaine"],
    source: "Merck Veterinary Manual — Antiarrhythmics for Use in Animals",
    verificationStatus: "Verified"
},

"Procainamide": {
    class: "Class IA Antiarrhythmic; Sodium Channel Blocker",
    dogDose: "IV loading: 2 mg/kg slowly, then titrate to maximum 20 mg/kg; CRI: 25-40 mcg/kg/min. Oral: 4-6 mg/kg q2-4h (immediate release)",
    catDose: "Not established in cited dosage table",
    route: "PO/IV/IM/SC",
    frequency: "Depends on formulation and route",
    uses: "Treatment of selected ventricular and supraventricular arrhythmias",
    sideEffects: "Hypotension, AV block, proarrhythmia, vomiting and diarrhea",
    contraindications: "Use cautiously in hypotension, conduction disorders and renal dysfunction; requires ECG monitoring",
    brands: ["Pronestyl", "Procan"],
    source: "Merck Veterinary Manual — Principles of Therapy of Cardiovascular Disease in Animals",
    verificationStatus: "Verified (canine dose)"
},

"Mexiletine": {
    class: "Class IB Antiarrhythmic; Oral Sodium Channel Blocker",
    dogDose: "4-6 mg/kg",
    catDose: "Not established in cited dosage table",
    route: "PO",
    frequency: "q8h",
    uses: "Long-term management of ventricular arrhythmias, often in combination with sotalol",
    sideEffects: "Vomiting, anorexia, tremors, CNS excitation and hepatotoxicity",
    contraindications: "Use cautiously in hepatic dysfunction and significant conduction abnormalities",
    brands: ["Mexitil"],
    source: "Merck Veterinary Manual — Antiarrhythmics for Use in Animals",
    verificationStatus: "Verified (canine dose)"
},

"Propranolol": {
    class: "Non-selective Beta-Adrenergic Receptor Blocker",
    dogDose: "0.2-1.5 mg/kg",
    catDose: "0.4-1.2 mg/kg (2.5-5 mg/cat)",
    route: "PO",
    frequency: "q8h",
    uses: "Supraventricular tachyarrhythmias, selected ventricular arrhythmias and selected cases of systemic hypertension",
    sideEffects: "Bradycardia, hypotension, lethargy, bronchoconstriction and reduced cardiac output",
    contraindications: "Bradycardia, advanced AV block, decompensated heart failure and primary respiratory disease such as asthma",
    brands: ["Inderal", "Ciplar"],
    source: "Merck Veterinary Manual — Antiarrhythmics for Use in Animals",
    verificationStatus: "Verified"
},

"Metoprolol": {
    class: "Selective Beta-1 Adrenergic Receptor Blocker",
    dogDose: "0.4-1 mg/kg; initiate at 0.2 mg/kg",
    catDose: "Not specified in cited dosage table",
    route: "PO",
    frequency: "Dogs: q12h; initiate at low dose and titrate gradually",
    uses: "Selected supraventricular tachyarrhythmias, systemic hypertension and cardiac conditions requiring beta-1 blockade",
    sideEffects: "Bradycardia, hypotension, lethargy, weakness and reduced cardiac output",
    contraindications: "Severe bradycardia, advanced AV block and decompensated heart failure; use cautiously in respiratory disease",
    brands: ["Betaloc", "Lopressor"],
    source: "Merck Veterinary Manual — Antiarrhythmics for Use in Animals",
    verificationStatus: "Verified (canine dose)"
},

"Carvedilol": {
    class: "Non-selective Beta Blocker; Alpha-1 Adrenergic Antagonist",
    dogDose: "Initial: 0.2-0.4 mg/kg",
    catDose: "1.6-3.125 mg/cat",
    route: "PO",
    frequency: "q12h; gradual dose titration under veterinary supervision",
    uses: "Selected cases of canine dilated cardiomyopathy and cardiovascular disease; potential adjunctive heart failure therapy",
    sideEffects: "Bradycardia, hypotension, lethargy and gastrointestinal disturbances",
    contraindications: "Severe bradycardia, hypotension and decompensated heart failure; avoid initiating during active pulmonary edema",
    brands: ["Coreg", "Carvil"],
    source: "Merck Veterinary Manual — Principles of Therapy of Cardiovascular Disease in Animals",
    verificationStatus: "Verified (veterinary evidence is limited)"
},

"Captopril": {
    class: "Angiotensin-Converting Enzyme (ACE) Inhibitor",
    dogDose: "0.5-2 mg/kg",
    catDose: "3.125-6.25 mg/cat",
    route: "PO",
    frequency: "Dogs: q8h; Cats: q8-12h",
    uses: "Congestive heart failure, systemic hypertension and reduction of angiotensin-mediated effects",
    sideEffects: "Hypotension, vomiting, anorexia, hyperkalemia and azotemia",
    contraindications: "Hypersensitivity; use cautiously in dehydration, renal dysfunction and hypotension. Avoid during pregnancy",
    brands: ["Capoten", "Aceten"],
    source: "Merck Veterinary Manual — Commonly Used Cardiovascular Drugs and Dosages",
    verificationStatus: "Verified"
},

"Clopidogrel": {
    class: "Antiplatelet Agent; P2Y12 ADP Receptor Inhibitor",
    dogDose: "Maintenance: 1-2 mg/kg; loading dose: 10 mg/kg",
    catDose: "18.75 mg/cat",
    route: "PO",
    frequency: "Dogs: q24h; Cats: q24h",
    uses: "Prevention of arterial thromboembolism; particularly important in cats with cardiomyopathy and risk of aortic thromboembolism",
    sideEffects: "Vomiting, anorexia, diarrhea and bleeding",
    contraindications: "Active bleeding, severe thrombocytopenia and hypersensitivity; use cautiously in animals with bleeding disorders",
    brands: ["Plavix", "Clopilet"],
    source: "Merck Veterinary Manual — Antithrombotic Drugs for Use in Animals",
    verificationStatus: "Verified"
}
,

"Dobutamine": {
    class: "Synthetic Catecholamine; Beta-1 Adrenergic Agonist; Positive Inotrope",
    dogDose: "2.5-15 mcg/kg/min",
    catDose: "0.5-5 mcg/kg/min",
    route: "IV CRI",
    frequency: "Continuous infusion; titrate according to cardiac output and clinical response",
    uses: "Short-term support of cardiac contractility in low-output states, cardiogenic shock and selected cases of refractory heart failure",
    sideEffects: "Tachycardia, ventricular arrhythmias, increased myocardial oxygen demand and blood pressure changes",
    contraindications: "Use cautiously in tachyarrhythmias and hypertrophic obstructive conditions; requires continuous cardiovascular monitoring",
    brands: ["Dobutrex"],
    source: "Merck Veterinary Manual — Positive Inotropes for Use in Animals",
    verificationStatus: "Verified"
},

"Dopamine": {
    class: "Endogenous Catecholamine; Adrenergic and Dopaminergic Agonist",
    dogDose: "1-15 mcg/kg/min",
    catDose: "1-15 mcg/kg/min (individual titration required)",
    route: "IV CRI",
    frequency: "Continuous infusion; titrate to blood pressure and perfusion",
    uses: "Cardiovascular support in selected cases of hypotension, cardiogenic shock and impaired perfusion",
    sideEffects: "Tachycardia, ventricular arrhythmias, vasoconstriction and tissue injury following extravasation",
    contraindications: "Ventricular arrhythmias and suspected pheochromocytoma; correct hypovolemia before administration",
    brands: ["Intropin"],
    source: "Merck Veterinary Manual — Positive Inotropes for Use in Animals",
    verificationStatus: "Verified (CRI dosing)"
},

"Norepinephrine": {
    class: "Endogenous Catecholamine; Alpha-1 and Beta-1 Adrenergic Agonist; Vasopressor",
    dogDose: "0.05-2 mcg/kg/min",
    catDose: "0.05-2 mcg/kg/min (titrate individually)",
    route: "IV CRI",
    frequency: "Continuous infusion; titrate to blood pressure and tissue perfusion",
    uses: "Management of persistent hypotension and vasodilatory shock after adequate intravascular volume assessment",
    sideEffects: "Peripheral vasoconstriction, hypertension, reflex bradycardia, arrhythmias and tissue ischemia",
    contraindications: "Uncorrected hypovolemia; use cautiously in peripheral or mesenteric ischemia and cardiac arrhythmias",
    brands: ["Levophed"],
    source: "Merck Veterinary Manual — Initial Triage and Resuscitation of Small Animal Emergency Patients",
    verificationStatus: "Verified (hospital CRI dosing)"
},

"Enoxaparin": {
    class: "Low Molecular Weight Heparin; Anticoagulant",
    dogDose: "0.8 mg/kg",
    catDose: "0.75-1 mg/kg",
    route: "SC",
    frequency: "Dogs: q6h; Cats: q6-12h",
    uses: "Prevention and treatment of thromboembolic disorders; inhibition of factor Xa through antithrombin",
    sideEffects: "Bleeding, anemia, thrombocytopenia and injection-site reactions",
    contraindications: "Active major bleeding, severe thrombocytopenia and hypersensitivity; use cautiously in renal dysfunction",
    brands: ["Clexane", "Lovenox"],
    source: "Merck Veterinary Manual — Principles of Therapy of Cardiovascular Disease in Animals; Anticoagulants for Use in Animals",
    verificationStatus: "Verified (antithrombotic dosing)"
},

"Rivaroxaban": {
    class: "Direct Oral Anticoagulant; Factor Xa Inhibitor",
    dogDose: "1-2 mg/kg",
    catDose: "0.5-1 mg/kg",
    route: "PO",
    frequency: "q24h (antithrombotic protocols are indication-dependent)",
    uses: "Prevention and management of selected thromboembolic disorders",
    sideEffects: "Bleeding, anemia, gastrointestinal disturbances and bruising",
    contraindications: "Active bleeding and significant bleeding disorders; use cautiously in renal or hepatic dysfunction",
    brands: ["Xarelto"],
    source: "Merck Veterinary Manual — Antithrombotic Drugs for Use in Animals",
    verificationStatus: "Verified (antithrombotic dosing)"
}
,

"Hydralazine": {
    class: "Direct Arteriolar Vasodilator",
    dogDose: "Initial: 0.5 mg/kg PO; titrate up to 1-3 mg/kg",
    catDose: "Acute: 0.2-0.5 mg/cat SC; repeat after 15 minutes if required",
    route: "PO/SC",
    frequency: "Dogs: q12h after titration; cats: acute administration as required",
    uses: "Systemic hypertension, hypertensive crisis and selected cases of congestive heart failure",
    sideEffects: "Hypotension, reflex tachycardia, vomiting and anorexia",
    contraindications: "Pre-existing hypotension; use cautiously with other vasodilators and monitor blood pressure",
    brands: ["Apresoline", "Hydralazine"],
    source: "Merck Veterinary Manual — Cardiac Medications of Dogs and Cats",
    verificationStatus: "Verified (species- and indication-specific dosing)"
},

"Nitroglycerin": {
    class: "Organic Nitrate; Venous Vasodilator",
    dogDose: "2% ointment: 6.3 mm (0.25 inch) ribbon per 5-10 kg body weight",
    catDose: "2% ointment: 6.3 mm (0.25 inch) ribbon per 5-10 kg body weight",
    route: "Topical",
    frequency: "q8h during the first 24 hours; short-term emergency adjunct",
    uses: "Short-term adjunctive management of congestive heart failure and pulmonary edema",
    sideEffects: "Hypotension, headache-like discomfort, reflex tachycardia and local skin irritation",
    contraindications: "Severe hypotension; avoid concurrent phosphodiesterase-5 inhibitors such as sildenafil due to risk of profound hypotension",
    brands: ["Nitro-Bid", "Nitro-Dur"],
    source: "Merck Veterinary Manual — Cardiac Medications of Dogs and Cats; Vasoactive Drugs for Use in Animals",
    verificationStatus: "Verified (2% ointment; short-term use)"
},

"Sodium Nitroprusside": {
    class: "Potent Arterial and Venous Vasodilator; Nitric Oxide Donor",
    dogDose: "Initial: 1 mcg/kg/min IV CRI; titrate to effect up to 10-15 mcg/kg/min",
    catDose: "Initial: 1 mcg/kg/min IV CRI; titrate up to 3 mcg/kg/min if required",
    route: "IV CRI",
    frequency: "Continuous infusion; generally limited to 24-48 hours",
    uses: "Hypertensive crisis, severe acute congestive heart failure and controlled afterload reduction",
    sideEffects: "Severe hypotension, reflex tachycardia and cyanide/thiocyanate toxicity",
    contraindications: "Use only with intensive blood pressure and cardiovascular monitoring; prolonged administration increases cyanide toxicity risk",
    brands: ["Nipride"],
    source: "Merck Veterinary Manual — Principles of Therapy of Cardiovascular Disease in Animals",
    verificationStatus: "Verified (ICU infusion dosing)"
},

"Sildenafil": {
    class: "Phosphodiesterase Type-5 (PDE-5) Inhibitor",
    dogDose: "1-3 mg/kg",
    catDose: "1-3 mg/kg",
    route: "PO",
    frequency: "q8h",
    uses: "Pulmonary hypertension and reduction of pulmonary vascular resistance",
    sideEffects: "Hypotension, gastrointestinal disturbances, flushing and nasal congestion",
    contraindications: "Avoid concurrent nitroglycerin or other organic nitrates; use cautiously in systemic hypotension",
    brands: ["Viagra", "Revatio"],
    source: "Merck Veterinary Manual — Vasoactive Drugs for Use in Animals",
    verificationStatus: "Verified (veterinary use; indication-dependent)"
},

"Hydrochlorothiazide": {
    class: "Thiazide Diuretic",
    dogDose: "2-4 mg/kg",
    catDose: "0.5-2 mg/kg",
    route: "PO",
    frequency: "Dogs: q12h; Cats: q12-24h",
    uses: "Adjunctive management of edema, fluid retention and selected cases of systemic hypertension",
    sideEffects: "Hypokalemia, hyponatremia, dehydration, azotemia and hypercalcemia",
    contraindications: "Anuria and severe electrolyte depletion; use cautiously in renal dysfunction and dehydration",
    brands: ["HydroDIURIL", "Esidrix"],
    source: "Merck Veterinary Manual — Commonly Used Cardiovascular Drugs and Dosages",
    verificationStatus: "Verified"
},

"Digoxin": {
    class: "Cardiac Glycoside; Positive Inotropic Agent",
    dogDose: "0.0025-0.005 mg/kg",
    catDose: "Cats <3 kg: 0.01 mg/kg q48h; 3-6 kg: 1/4 of 0.125 mg tablet q24-48h; >6 kg: 1/4 of 0.125 mg tablet q12-24h",
    route: "PO",
    frequency: "Dogs: q12h; Cats: weight-dependent",
    uses: "Adjunctive treatment of selected supraventricular arrhythmias, particularly atrial fibrillation, and selected cases of chronic congestive heart failure",
    sideEffects: "Anorexia, vomiting, diarrhea, bradycardia, AV block and cardiac arrhythmias",
    contraindications: "Significant bradycardia, AV block and rapid ventricular tachycardia; use cautiously in renal dysfunction and electrolyte abnormalities",
    brands: ["Lanoxin", "Digoxin"],
    source: "Merck Veterinary Manual — Cardiac Medications of Dogs and Cats; Positive Inotropes for Use in Animals",
    verificationStatus: "Verified (narrow therapeutic index; serum monitoring required)"
},

"Atenolol": {
    class: "Selective Beta-1 Adrenergic Receptor Blocker",
    dogDose: "0.2-1 mg/kg",
    catDose: "1-2.5 mg/kg or 6.25-12.5 mg/cat",
    route: "PO",
    frequency: "q12h",
    uses: "Supraventricular tachyarrhythmias, selected cases of systemic hypertension and feline hypertrophic cardiomyopathy",
    sideEffects: "Bradycardia, hypotension, lethargy, weakness and exercise intolerance",
    contraindications: "Severe bradycardia, advanced AV block and decompensated heart failure; use cautiously in respiratory disease",
    brands: ["Tenormin", "Aten"],
    source: "Merck Veterinary Manual — Commonly Used Cardiovascular Drugs and Dosages",
    verificationStatus: "Verified"
},

"Diltiazem": {
    class: "Non-Dihydropyridine Calcium Channel Blocker",
    dogDose: "Immediate release: 0.5-2.5 mg/kg; sustained release: 1-4 mg/kg",
    catDose: "Immediate release: 7.5 mg/cat; sustained release: 30-60 mg/cat",
    route: "PO",
    frequency: "Dogs: q8h immediate release or q12h sustained release; Cats: q8h immediate release or q12-24h sustained release",
    uses: "Rate control in atrial fibrillation and management of selected supraventricular tachyarrhythmias",
    sideEffects: "Bradycardia, hypotension, lethargy, vomiting and reduced appetite",
    contraindications: "Severe hypotension, significant bradycardia and advanced AV block; use cautiously in systolic myocardial dysfunction",
    brands: ["Cardizem", "Dilzem"],
    source: "Merck Veterinary Manual — Commonly Used Cardiovascular Drugs and Dosages",
    verificationStatus: "Verified (formulation-dependent dosing)"
},

"Spironolactone": {
    class: "Potassium-Sparing Diuretic; Aldosterone Antagonist",
    dogDose: "1-2 mg/kg q12h or 2-4 mg/kg q24h",
    catDose: "1-2 mg/kg",
    route: "PO",
    frequency: "Dogs: q12-24h; Cats: q12-24h",
    uses: "Adjunctive treatment of congestive heart failure; cardioprotective and antifibrotic effects",
    sideEffects: "Hyperkalemia, vomiting, diarrhea, lethargy; facial excoriation reported in cats",
    contraindications: "Hyperkalemia, anuria and severe renal dysfunction; use cautiously with ACE inhibitors",
    brands: ["Aldactone", "Prilactone"],
    source: "Merck Veterinary Manual — Diuretics for Use in Animals; Cardiac Medications of Dogs and Cats",
    verificationStatus: "Verified"
},

"Torsemide": {
    class: "Loop Diuretic",
    dogDose: "0.1-0.4 mg/kg",
    catDose: "0.05-0.25 mg/kg or 1.25 mg/cat",
    route: "PO",
    frequency: "q12-24h",
    uses: "Management of congestive heart failure and fluid retention; alternative loop diuretic to furosemide",
    sideEffects: "Dehydration, hypokalemia, hyponatremia, azotemia and hypotension",
    contraindications: "Anuria, severe dehydration and significant electrolyte depletion; use cautiously in renal dysfunction",
    brands: ["UpCard", "Demadex"],
    source: "Merck Veterinary Manual — Cardiac Medications of Dogs and Cats",
    verificationStatus: "Verified"
},

"Epinephrine": {
    class: "Sympathomimetic; Alpha and Beta Adrenergic Agonist",
    dogDose: "0.01 mg/kg",
    catDose: "0.01 mg/kg",
    route: "IV or IO",
    frequency: "CPR: every 3-5 minutes when indicated",
    uses: "Cardiopulmonary resuscitation, anaphylaxis and severe hypotension",
    sideEffects: "Tachycardia, arrhythmias, hypertension and increased myocardial oxygen demand",
    contraindications: "Use cautiously in tachyarrhythmias and severe cardiovascular disease",
    brands: ["Adrenaline", "Epinephrine"],
    source: "RECOVER 2024 CPR Guidelines; Merck Veterinary Manual",
    verificationStatus: "Verified (CPR dose)"
},

"Atropine": {
    class: "Anticholinergic; Muscarinic Receptor Antagonist",
    dogDose: "0.04-0.05 mg/kg",
    catDose: "0.04-0.05 mg/kg",
    route: "IV or IO",
    frequency: "CPR: single early dose when indicated",
    uses: "Symptomatic bradycardia and selected non-shockable cardiac arrest rhythms",
    sideEffects: "Tachycardia, mydriasis, dry mucous membranes and reduced gastrointestinal motility",
    contraindications: "Use cautiously in tachyarrhythmias and gastrointestinal obstruction",
    brands: ["Atropen", "Atropine Sulphate"],
    source: "RECOVER 2024 CPR Guidelines; Merck Veterinary Manual",
    verificationStatus: "Verified (CPR dose)"
},

"Vasopressin": {
    class: "Vasopressor; Vasopressin V1 Receptor Agonist",
    dogDose: "0.8 U/kg",
    catDose: "0.8 U/kg",
    route: "IV or IO",
    frequency: "CPR: alternative vasopressor according to resuscitation protocol",
    uses: "Cardiopulmonary resuscitation and selected cases of vasodilatory shock",
    sideEffects: "Peripheral vasoconstriction, reduced tissue perfusion and possible ischemia",
    contraindications: "Use cautiously in peripheral vascular disease and conditions with compromised tissue perfusion",
    brands: ["Pitressin", "Vasopressin"],
    source: "RECOVER 2024 CPR Guidelines",
    verificationStatus: "Verified (CPR dose)"
},

"Diazepam": {
    class: "Benzodiazepine; GABA-A Receptor Positive Allosteric Modulator",
    dogDose: "0.5 mg/kg IV; 1-2 mg/kg rectally",
    catDose: "0.5 mg/kg IV; 1-2 mg/kg rectally",
    route: "IV or PR",
    frequency: "May repeat IV bolus every 5-10 minutes when indicated",
    uses: "Status epilepticus, acute seizures and muscle relaxation",
    sideEffects: "Sedation, ataxia, respiratory depression and paradoxical excitation",
    contraindications: "Use cautiously in severe respiratory depression and hepatic dysfunction",
    brands: ["Valium", "Calmpose"],
    source: "Merck Veterinary Manual — Anticonvulsants for Emergency Treatment of Seizures",
    verificationStatus: "Verified"
},

"Midazolam": {
    class: "Benzodiazepine; GABA-A Receptor Positive Allosteric Modulator",
    dogDose: "0.1-0.25 mg/kg IV; 0.2 mg/kg IN",
    catDose: "0.1-0.25 mg/kg IV; intranasal use is protocol-dependent",
    route: "IV or IN",
    frequency: "May repeat according to seizure response and emergency protocol",
    uses: "Status epilepticus, acute seizures and emergency sedation",
    sideEffects: "Sedation, ataxia, respiratory depression and paradoxical excitation",
    contraindications: "Use cautiously in severe respiratory or cardiovascular compromise",
    brands: ["Dormicum", "Midazolam"],
    source: "Merck Veterinary Manual; ACVIM Consensus Statement on Status Epilepticus",
    verificationStatus: "Verified (species and route dependent)"
},

"Dextrose 50%": {
    class: "Hypertonic Glucose Solution",
    dogDose: "0.5-1 mL/kg of 50% solution, diluted before IV administration",
    catDose: "0.5-1 mL/kg of 50% solution, diluted before IV administration",
    route: "IV or IO",
    frequency: "Single bolus; repeat only after blood glucose reassessment",
    uses: "Emergency treatment of symptomatic hypoglycemia",
    sideEffects: "Hyperglycemia, phlebitis, hemolysis and tissue injury following extravasation",
    contraindications: "Avoid unnecessary administration in normoglycemic or hyperglycemic patients; use cautiously in insulinoma",
    brands: ["Dextrose 50%", "Glucose 50%"],
    source: "2024 AAHA Fluid Therapy Guidelines; Merck Veterinary Manual",
    verificationStatus: "Verified (dilution and glucose monitoring essential)"
},

"Calcium Gluconate": {
    class: "Calcium Supplement; Electrolyte Replacement",
    dogDose: "10% solution: 0.5-1.5 mL/kg IV slowly",
    catDose: "10% solution: 0.5-1.5 mL/kg IV slowly",
    route: "IV",
    frequency: "Slow administration over 10-30 minutes; guided by ECG and clinical response",
    uses: "Acute hypocalcemia, puerperal eclampsia and cardioprotection in hyperkalemia",
    sideEffects: "Bradycardia, arrhythmias, hypercalcemia and tissue injury after extravasation",
    contraindications: "Hypercalcemia; use cautiously in cardiac disease and renal dysfunction",
    brands: ["Calcium Sandoz", "Calcium Gluconate"],
    source: "Merck Veterinary Manual — Hypocalcemia in Dogs and Cats",
    verificationStatus: "Verified (ECG monitoring required)"
},

"Sodium Bicarbonate": {
    class: "Systemic Alkalinizing Agent; Buffer",
    dogDose: "1 mEq/kg IV when specifically indicated",
    catDose: "1 mEq/kg IV when specifically indicated",
    route: "IV",
    frequency: "As indicated by blood gas and electrolyte assessment",
    uses: "Selected cases of severe metabolic acidosis and prolonged CPR with appropriate indication",
    sideEffects: "Metabolic alkalosis, hypernatremia, hypokalemia and paradoxical intracellular acidosis",
    contraindications: "Alkalosis and situations without an appropriate indication; ensure adequate ventilation",
    brands: ["Sodamint", "Sodium Bicarbonate"],
    source: "Merck Veterinary Manual — CPR of Small Animals",
    verificationStatus: "Verified (not for routine CPR use)"
},

"Naloxone": {
    class: "Opioid Antagonist; Mu, Kappa and Delta Receptor Antagonist",
    dogDose: "0.01-0.04 mg/kg IV",
    catDose: "0.01-0.04 mg/kg IV",
    route: "IV, IM or IN",
    frequency: "Repeat as needed according to clinical response",
    uses: "Reversal of opioid-induced respiratory depression and CNS depression",
    sideEffects: "Acute withdrawal signs, agitation, tachycardia and recurrence of pain",
    contraindications: "Use cautiously in opioid-dependent patients and monitor for recurrence of respiratory depression",
    brands: ["Narcan", "Naloxone"],
    source: "Merck Veterinary Manual — Opioid Toxicoses in Animals; RECOVER Guidelines",
    verificationStatus: "Verified"
},

"Flumazenil": {
    class: "Benzodiazepine Receptor Antagonist",
    dogDose: "0.01 mg/kg IV",
    catDose: "0.01 mg/kg IV",
    route: "IV",
    frequency: "May repeat according to response and monitoring protocol",
    uses: "Reversal of benzodiazepine-induced sedation and respiratory or CNS depression",
    sideEffects: "Seizures, agitation, vomiting and resedation",
    contraindications: "Use cautiously in patients with seizure disorders or chronic benzodiazepine exposure",
    brands: ["Anexate", "Flumazenil"],
    source: "RECOVER 2024 CPR Guidelines; Merck Veterinary Manual",
    verificationStatus: "Verified (monitoring required)"
},

"Neostigmine": {
    class: "Reversible Acetylcholinesterase Inhibitor",
    dogDose: "0.02-0.04 mg/kg",
    catDose: "0.02-0.04 mg/kg",
    route: "IV",
    frequency: "Single dose for neuromuscular blockade reversal; reassess response",
    uses: "Reversal of non-depolarizing neuromuscular blockade after anesthesia",
    sideEffects: "Bradycardia, salivation, bronchial secretions, vomiting and muscle fasciculations",
    contraindications: "Mechanical intestinal or urinary obstruction; use cautiously in bradycardia and bronchospasm",
    brands: ["Prostigmin", "Neostigmine"],
    source: "Merck Veterinary Manual — Neuromuscular Blocking Agents for Animals",
    verificationStatus: "Verified (administer with atropine or glycopyrrolate)"
},

"Pralidoxime": {
    class: "Cholinesterase Reactivator; Oxime Antidote",
    dogDose: "20-50 mg/kg",
    catDose: "20-50 mg/kg",
    route: "Slow IV or IM",
    frequency: "May repeat according to clinical response and poisoning severity",
    uses: "Treatment of organophosphate poisoning; reactivates inhibited acetylcholinesterase",
    sideEffects: "Tachycardia, muscle weakness, hypertension and vomiting",
    contraindications: "Limited benefit in carbamate poisoning; efficacy decreases with delayed administration",
    brands: ["2-PAM", "Protopam"],
    source: "MSD Veterinary Manual — Organophosphate Toxicosis in Animals",
    verificationStatus: "Verified (early administration is important)"
},

"N-Acetylcysteine": {
    class: "Glutathione Precursor; Antioxidant",
    dogDose: "Loading: 140 mg/kg; maintenance: 70 mg/kg",
    catDose: "Loading: 140 mg/kg; maintenance: 70 mg/kg",
    route: "PO or IV",
    frequency: "Loading dose followed by 70 mg/kg q6h for 6-7 doses",
    uses: "Antidote for acetaminophen toxicity; replenishes hepatic glutathione",
    sideEffects: "Nausea, vomiting and hypersensitivity-like reactions with IV administration",
    contraindications: "Use cautiously in patients with a history of hypersensitivity",
    brands: ["Mucomyst", "Acetadote", "Parvolex"],
    source: "IVIS Veterinary Toxicology; VCA Animal Hospitals — Acetylcysteine",
    verificationStatus: "Verified"
},

"Vitamin K1": {
    class: "Fat-Soluble Vitamin; Coagulation Factor Cofactor",
    dogDose: "Initial: 2.2 mg/kg SC; oral maintenance: 1.1 mg/kg",
    catDose: "Initial: 2.2 mg/kg SC; oral maintenance: 1.1 mg/kg",
    route: "SC or PO",
    frequency: "Initial dose followed by oral treatment q12h; duration depends on rodenticide involved",
    uses: "Antidote for anticoagulant rodenticide poisoning; restores synthesis of vitamin K-dependent clotting factors",
    sideEffects: "Injection-site reactions and rare hypersensitivity reactions",
    contraindications: "Not useful for non-anticoagulant rodenticide poisoning or thrombocytopenia",
    brands: ["Konakion", "Mephyton", "Aquamephyton"],
    source: "Cornell University College of Veterinary Medicine — Vitamin K Therapy",
    verificationStatus: "Verified (monitor PT and treatment duration)"
},

"Methylene Blue": {
    class: "Antimethemoglobinemic Agent; Redox Dye",
    dogDose: "4 mg/kg IV in a 1% solution (specialist-guided)",
    catDose: "1.5 mg/kg IV in nitrite-induced methemoglobinemia (reported use)",
    route: "Slow IV",
    frequency: "Single dose; repeat only after reassessment",
    uses: "Treatment of selected cases of methemoglobinemia, particularly nitrite toxicity",
    sideEffects: "Heinz body formation, hemolytic anemia and paradoxical methemoglobinemia",
    contraindications: "Avoid unnecessary or repeated doses; use extreme caution in cats",
    brands: ["Methylene Blue Injection"],
    source: "IVIS Veterinary Toxicology — Methemoglobin Producers",
    verificationStatus: "Needs Review (limited veterinary evidence; species-specific toxicity)"
},

"Fomepizole": {
    class: "Alcohol Dehydrogenase Inhibitor",
    dogDose: "20 mg/kg initially IV; 15 mg/kg at 12 and 24h; 5 mg/kg at 36h",
    catDose: "125 mg/kg initially IV; 31.3 mg/kg at 12, 24 and 36h",
    route: "IV",
    frequency: "Specific multi-dose protocol for ethylene glycol poisoning",
    uses: "Antidote for ethylene glycol (antifreeze) poisoning; prevents formation of toxic metabolites",
    sideEffects: "Vomiting, hypersalivation and CNS effects",
    contraindications: "Requires very early administration; effectiveness decreases after toxic metabolites have formed",
    brands: ["Antizol", "Fomepizole"],
    source: "MSD Veterinary Manual — Ethylene Glycol Toxicosis in Animals",
    verificationStatus: "Verified (species-specific protocol)"
},

"Deferoxamine": {
    class: "Iron Chelating Agent",
    dogDose: "40 mg/kg IM q4-8h or 15 mg/kg/h IV infusion",
    catDose: "40 mg/kg IM q4-8h or 15 mg/kg/h IV infusion",
    route: "IM or slow IV infusion",
    frequency: "Continue according to serum iron levels, clinical response and urine colour",
    uses: "Treatment of severe acute iron poisoning; chelates free iron for excretion",
    sideEffects: "Hypotension, vomiting and hypersensitivity reactions",
    contraindications: "Use cautiously in severe renal dysfunction; rapid IV administration may cause hypotension",
    brands: ["Desferal", "Deferoxamine"],
    source: "BSAVA Small Animal Formulary; MSD Veterinary Manual — Iron Toxicosis",
    verificationStatus: "Verified (specialist monitoring required)"
},

"Protamine Sulfate": {
    class: "Heparin Antagonist; Basic Protein",
    dogDose: "Approximately 1 mg per 100 units of unfractionated heparin to be neutralized",
    catDose: "Approximately 1 mg per 100 units of unfractionated heparin to be neutralized",
    route: "Slow IV",
    frequency: "Single calculated dose; adjust for time elapsed since heparin administration",
    uses: "Reversal of excessive anticoagulant effect of unfractionated heparin",
    sideEffects: "Hypotension, bradycardia, anaphylactoid reactions and pulmonary vascular effects",
    contraindications: "Use cautiously in patients with previous protamine hypersensitivity",
    brands: ["Protamine Sulfate Injection"],
    source: "Veterinary Drug Handbook; DVM360 — Heparin Reversal",
    verificationStatus: "Verified (dose depends on residual heparin)"
},

"Activated Charcoal": {
    class: "Gastrointestinal Adsorbent",
    dogDose: "1-2 g/kg",
    catDose: "1-2 g/kg",
    route: "PO or via gastric tube",
    frequency: "Single dose; repeated doses only for selected toxins",
    uses: "Gastrointestinal decontamination after ingestion of adsorbable toxic substances",
    sideEffects: "Vomiting, aspiration, constipation, diarrhea and hypernatremia",
    contraindications: "Unprotected airway, impaired consciousness, ileus and ingestion of substances not adsorbed by charcoal",
    brands: ["Actidose", "Charcodote", "Activated Charcoal"],
    source: "MSD Veterinary Manual — Principles of Toxicosis Treatment in Animals",
    verificationStatus: "Verified (toxin-dependent use)"
},

"Lipid Emulsion 20%": {
    class: "Intravenous Lipid Emulsion; Lipid Rescue Therapy",
    dogDose: "Protocol-dependent; commonly 1.5 mL/kg IV bolus followed by 0.25 mL/kg/min infusion",
    catDose: "Protocol-dependent; commonly 1.5 mL/kg IV bolus followed by 0.25 mL/kg/min infusion",
    route: "IV",
    frequency: "Bolus followed by controlled infusion; reassess clinical response",
    uses: "Adjunctive treatment of selected lipophilic drug toxicities, including permethrin and local anesthetic toxicity",
    sideEffects: "Lipemia, pancreatitis, fat overload and interference with laboratory testing",
    contraindications: "Use cautiously in severe hyperlipidemia and disorders of lipid metabolism",
    brands: ["Intralipid 20%", "Liposyn III"],
    source: "MSPCA-Angell — Intravenous Lipids; Veterinary Poisons Information Service",
    verificationStatus: "Needs Review (adjunctive therapy; protocol-dependent)"
},

"Hydroxocobalamin": {
    class: "Cyanide Antidote; Vitamin B12a",
    dogDose: "75-150 mg/kg IV",
    catDose: "At least 70 mg/kg IV; specialist-guided",
    route: "IV infusion",
    frequency: "Single dose; repeat if necessary according to response",
    uses: "Treatment of acute cyanide poisoning; binds cyanide to form cyanocobalamin",
    sideEffects: "Red discoloration of urine, hypersensitivity reactions, GI upset and infusion-site reactions",
    contraindications: "No absolute contraindication in life-threatening cyanide poisoning",
    brands: ["Cyanokit", "Hydroxocobalamin"],
    source: "MSD Veterinary Manual — Cyanide Poisoning in Animals",
    verificationStatus: "Verified (species-specific evidence)"
},

"Sodium Thiosulfate": {
    class: "Cyanide Antidote; Sulfur Donor",
    dogDose: "At least 413 mg/kg IV",
    catDose: "Veterinary dose not well established",
    route: "Slow IV",
    frequency: "Single administration; repeat if clinically indicated",
    uses: "Cyanide poisoning; provides sulfur for conversion of cyanide into thiocyanate",
    sideEffects: "Vomiting and hypotension",
    contraindications: "Use cautiously in hypotension and renal dysfunction",
    brands: ["Sodium Thiosulfate Injection"],
    source: "MSD Veterinary Manual — Cyanide Poisoning in Animals",
    verificationStatus: "Verified (species-specific evidence)"
},

"Calcium Disodium EDTA": {
    class: "Heavy Metal Chelating Agent",
    dogDose: "25 mg/kg IV or SC q6h for 2-5 days",
    catDose: "27.5 mg/kg SC q6h for 5 days",
    route: "IV or SC",
    frequency: "Every 6 hours; treatment duration depends on species and response",
    uses: "Chelation therapy for lead poisoning",
    sideEffects: "Nephrotoxicity, injection-site pain and depletion of essential minerals",
    contraindications: "Severe renal dysfunction; never substitute disodium EDTA for calcium disodium EDTA",
    brands: ["Calcium Disodium Versenate", "CaEDTA"],
    source: "MSD Veterinary Manual — Lead Poisoning in Animals",
    verificationStatus: "Verified (renal monitoring required)"
},

"Succimer": {
    class: "Heavy Metal Chelating Agent; DMSA",
    dogDose: "10 mg/kg PO q8h for 10 days",
    catDose: "Species-specific dose not sufficiently established",
    route: "PO",
    frequency: "Dogs: q8h for 10 days; reassess before repeating",
    uses: "Chelation therapy for lead poisoning; also used in selected arsenic and mercury toxicities",
    sideEffects: "Vomiting, diarrhea and possible liver enzyme elevation",
    contraindications: "Use cautiously in hepatic or renal dysfunction",
    brands: ["Chemet", "Succimer"],
    source: "MSD Veterinary Manual — Lead Poisoning in Animals",
    verificationStatus: "Verified (canine dose; feline dose requires review)"
},

"Cyproheptadine": {
    class: "Serotonin and Histamine Receptor Antagonist",
    dogDose: "1.1 mg/kg PO or PR",
    catDose: "2-4 mg/cat PO or PR",
    route: "PO or PR",
    frequency: "Every 4-6 hours until clinical signs resolve",
    uses: "Treatment of serotonin syndrome and selected serotonergic toxicoses",
    sideEffects: "Sedation, dry mouth, tachycardia and GI disturbances",
    contraindications: "Use cautiously in glaucoma, urinary retention and GI obstruction",
    brands: ["Periactin", "Ciplactin"],
    source: "MSD Veterinary Manual — Toxicoses From Human Antidepressants",
    verificationStatus: "Verified"
},

"Methocarbamol": {
    class: "Centrally Acting Skeletal Muscle Relaxant",
    dogDose: "50-100 mg/kg IV or PO",
    catDose: "50-100 mg/kg IV or PO",
    route: "Slow IV or PO",
    frequency: "Every 6-8 hours as needed; maximum 330 mg/kg/day",
    uses: "Control of severe muscle tremors and rigidity associated with toxicities such as tremorgenic mycotoxins and pyrethroids",
    sideEffects: "Sedation, weakness, ataxia and respiratory depression at high doses",
    contraindications: "Use cautiously in respiratory depression and severe CNS depression",
    brands: ["Robaxin", "Methocarbamol"],
    source: "MSD Veterinary Manual — Toxicoses From Human Recreational Drugs",
    verificationStatus: "Verified"
},

"Dimercaprol": {
    class: "Heavy Metal Chelating Agent; British Anti-Lewisite",
    dogDose: "2.5-5 mg/kg IM",
    catDose: "2.5-5 mg/kg IM",
    route: "IM",
    frequency: "Every 4 hours for 2 days; every 8 hours on day 3; then every 12 hours for 10 days",
    uses: "Treatment of selected arsenic and heavy metal poisonings",
    sideEffects: "Painful injection, tachycardia, hypertension, salivation and vomiting",
    contraindications: "Use cautiously in renal dysfunction; avoid in iron or cadmium poisoning",
    brands: ["BAL", "Dimercaprol"],
    source: "MSD Veterinary Manual — Arsenical Toxicosis in Animals",
    verificationStatus: "Verified (specialist-supervised treatment)"
},

"Sodium Nitrite": {
    class: "Cyanide Antidote; Methemoglobin Inducer",
    dogDose: "10-20 mg/kg IV slowly",
    catDose: "Species-specific dose not sufficiently established",
    route: "Slow IV",
    frequency: "Single dose; guided by methemoglobin assessment",
    uses: "Cyanide poisoning; induces methemoglobin which binds cyanide",
    sideEffects: "Methemoglobinemia, hypotension and reduced oxygen-carrying capacity",
    contraindications: "Avoid when nitrate or nitrite poisoning is suspected; use cautiously in hypoxia",
    brands: ["Sodium Nitrite Injection"],
    source: "MSD Veterinary Manual — Cyanide Poisoning in Animals",
    verificationStatus: "Verified (species-specific evidence)"
},

"Pyridoxine": {
    class: "Vitamin B6; Isoniazid Antidote",
    dogDose: "71 mg/kg IV if ingested amount is unknown; if known, dose mg-for-mg with isoniazid",
    catDose: "Species-specific dose not sufficiently established",
    route: "Slow IV infusion",
    frequency: "Single initial dose; reassess persistent seizures and CNS toxicity",
    uses: "Antidote for isoniazid poisoning; restores GABA synthesis and controls seizures",
    sideEffects: "Generally well tolerated in acute antidotal use; excessive dosing may cause adverse neurological effects",
    contraindications: "No absolute contraindication in life-threatening isoniazid poisoning",
    brands: ["Vitamin B6", "Pyridoxine Hydrochloride"],
    source: "Clinicians Brief — Isoniazid Toxicosis in Dogs",
    verificationStatus: "Verified (canine dose)"
},

"D-Penicillamine": {
    class: "Heavy Metal Chelating Agent",
    dogDose: "Lead poisoning: 30-110 mg/kg/day PO divided q6-8h for 1-2 weeks",
    catDose: "125 mg/cat PO q12h for 5 days (reported lead poisoning regimen)",
    route: "PO",
    frequency: "Species- and toxin-specific treatment duration",
    uses: "Chelation therapy for selected lead and arsenic poisonings",
    sideEffects: "Vomiting, nephrotoxicity, anorexia and hematological abnormalities",
    contraindications: "Avoid in pregnancy; do not start lead treatment until GI lead sources have been removed",
    brands: ["Cuprimine", "Depen"],
    source: "MSD Veterinary Manual — Lead Poisoning and Arsenical Toxicosis in Animals",
    verificationStatus: "Verified (toxin-specific dosing)"
}
,

"Ethanol": {
    class: "Alcohol Dehydrogenase Inhibitor; Competitive Antidote",
    dogDose: "20% solution: 5.5 mL/kg IV q4h for 5 doses, then q6h for 4 doses",
    catDose: "20% solution: 5 mL/kg IV q6h for 5 doses, then q8h for 4 doses",
    route: "IV (diluted solution)",
    frequency: "Species-specific protocol for ethylene glycol poisoning",
    uses: "Alternative antidote for ethylene glycol poisoning when fomepizole is unavailable",
    sideEffects: "CNS depression, respiratory depression, hypoglycemia and metabolic complications",
    contraindications: "Use cautiously in patients with CNS depression and respiratory compromise",
    brands: ["Medical Grade Ethanol"],
    source: "MSD Veterinary Manual — Ethylene Glycol Toxicosis in Animals",
    verificationStatus: "Verified (requires intensive monitoring)"
},

"Mannitol": {
    class: "Osmotic Diuretic",
    dogDose: "0.5-1 g/kg IV over 15-30 minutes",
    catDose: "0.5-1 g/kg IV over 15-30 minutes",
    route: "IV",
    frequency: "Repeat only after reassessment of intracranial pressure and hydration",
    uses: "Reduction of increased intracranial pressure and cerebral edema",
    sideEffects: "Dehydration, electrolyte disturbances, hypotension and acute kidney injury",
    contraindications: "Hypovolemia, anuria and severe dehydration",
    brands: ["Osmitrol", "Mannitol Injection"],
    source: "2024 AAHA Fluid Therapy Guidelines",
    verificationStatus: "Verified"
},

"Hypertonic Saline": {
    class: "Hyperosmolar Crystalloid Solution",
    dogDose: "7.2% NaCl: 1-6 mL/kg IV over approximately 15 minutes",
    catDose: "7.2% NaCl: 1-6 mL/kg IV over approximately 15 minutes",
    route: "IV",
    frequency: "Single bolus; repeat only after electrolyte and clinical reassessment",
    uses: "Management of increased intracranial pressure, cerebral edema and selected cases of hypovolemic shock",
    sideEffects: "Hypernatremia, hyperchloremia, fluid overload and electrolyte disturbances",
    contraindications: "Use cautiously in hypernatremia, severe dehydration and cardiac dysfunction",
    brands: ["Hypertonic Saline 7.2%", "NaCl Injection"],
    source: "2024 AAHA Fluid Therapy Guidelines",
    verificationStatus: "Verified (serum sodium monitoring required)"
},

"Levetiracetam": {
    class: "Anticonvulsant; SV2A Ligand",
    dogDose: "60 mg/kg IV loading dose",
    catDose: "60 mg/kg IV loading dose",
    route: "IV",
    frequency: "Single loading dose followed by maintenance therapy as indicated",
    uses: "Emergency management of status epilepticus and cluster seizures",
    sideEffects: "Sedation, ataxia, lethargy and occasional gastrointestinal disturbances",
    contraindications: "Use cautiously in renal dysfunction; dose adjustment may be required",
    brands: ["Keppra", "Levepsy"],
    source: "ACVIM Consensus Statement on Status Epilepticus and Cluster Seizures",
    verificationStatus: "Verified (emergency loading dose)"
},

"Phenobarbital": {
    class: "Barbiturate; GABA-A Receptor Modulator",
    dogDose: "Total loading dose: 16-20 mg/kg IV, divided into smaller doses",
    catDose: "Total loading dose: 16-20 mg/kg IV, divided into smaller doses",
    route: "Slow IV",
    frequency: "Divided loading doses with cardiorespiratory monitoring",
    uses: "Control of status epilepticus and recurrent seizures",
    sideEffects: "Sedation, respiratory depression, hypotension and ataxia",
    contraindications: "Severe respiratory depression and significant hepatic dysfunction",
    brands: ["Gardenal", "Luminal"],
    source: "MSD Veterinary Manual — Anticonvulsants for Emergency Treatment of Seizures",
    verificationStatus: "Verified (loading protocol; monitoring essential)"
},

"Propofol": {
    class: "Intravenous General Anesthetic; GABA-A Agonist",
    dogDose: "1-3.5 mg/kg IV to effect; CRI 0.1-0.25 mg/kg/min",
    catDose: "1-3.5 mg/kg IV to effect; CRI 0.1-0.25 mg/kg/min",
    route: "IV",
    frequency: "Titrate to effect; CRI duration according to clinical response",
    uses: "Induction of anesthesia and control of refractory status epilepticus",
    sideEffects: "Apnea, hypotension, bradycardia and respiratory depression",
    contraindications: "Use cautiously in cardiovascular instability and severe respiratory compromise; repeated administration in cats may cause Heinz body anemia",
    brands: ["Diprivan", "Recofol"],
    source: "Basic Triage in Dogs and Cats — Emergency Seizure Management",
    verificationStatus: "Verified (anesthetic monitoring required)"
},

"Glycopyrrolate": {
    class: "Anticholinergic; Muscarinic Receptor Antagonist",
    dogDose: "0.005-0.01 mg/kg",
    catDose: "0.005-0.01 mg/kg",
    route: "IV or IM",
    frequency: "Single dose; repeat only after cardiovascular reassessment",
    uses: "Management of selected vagally mediated bradycardia and reduction of excessive secretions",
    sideEffects: "Tachycardia, reduced gastrointestinal motility, dry mucous membranes and urinary retention",
    contraindications: "Use cautiously in tachyarrhythmias and gastrointestinal obstruction",
    brands: ["Robinul", "Glycopyrrolate Injection"],
    source: "MSPCA-Angell — Anticholinergics in Dogs and Cats",
    verificationStatus: "Verified"
},

"Terbutaline": {
    class: "Selective Beta-2 Adrenergic Agonist",
    dogDose: "0.01 mg/kg SC for selected symptomatic bradycardia protocols",
    catDose: "0.01 mg/kg SC for selected symptomatic bradycardia protocols",
    route: "SC or PO",
    frequency: "SC q4h in selected emergency protocols",
    uses: "Selected cases of symptomatic bradycardia and bronchoconstriction",
    sideEffects: "Tachycardia, tremors, restlessness and hypokalemia",
    contraindications: "Use cautiously in tachyarrhythmias and cardiovascular disease",
    brands: ["Bricanyl", "Terbutaline"],
    source: "Basic Triage in Dogs and Cats — Bradyarrhythmia Management",
    verificationStatus: "Verified (indication-specific use)"
},

"Dantrolene": {
    class: "Direct-Acting Skeletal Muscle Relaxant; Ryanodine Receptor Antagonist",
    dogDose: "2-3 mg/kg IV (malignant hyperthermia protocol)",
    catDose: "2-3 mg/kg IV (specialist-guided)",
    route: "IV",
    frequency: "Initial dose; further administration guided by temperature and clinical response",
    uses: "Treatment of malignant hyperthermia and severe muscle hypermetabolism",
    sideEffects: "Muscle weakness, respiratory depression, gastrointestinal disturbances and hepatotoxicity",
    contraindications: "Use cautiously in pre-existing hepatic dysfunction and respiratory weakness",
    brands: ["Dantrium", "Revonto"],
    source: "Veterinary Anesthesia and Analgesia — Malignant Hyperthermia Management",
    verificationStatus: "Needs Review (species-specific protocol)"
},

"Thiamine": {
    class: "Vitamin B1; Water-Soluble Vitamin",
    dogDose: "10-25 mg per animal",
    catDose: "25-100 mg per animal",
    route: "SC or IM",
    frequency: "Daily; duration according to clinical response and underlying deficiency",
    uses: "Treatment of thiamine deficiency and supportive management of selected toxicities",
    sideEffects: "Rare hypersensitivity reactions and injection-site reactions",
    contraindications: "No major contraindication at therapeutic doses; use cautiously in patients with previous hypersensitivity",
    brands: ["Benerva", "Thiamine Hydrochloride"],
    source: "MSD Veterinary Manual — Thiamine Deficiency in Animals",
    verificationStatus: "Needs Review (dose varies with species and indication)"
}








};
