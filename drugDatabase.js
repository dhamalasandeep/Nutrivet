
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

"Nitazoxanide": {
    class: "Antiprotozoal / Anthelmintic",
    dogDose: "Coming Soon",
    catDose: "Coming Soon",
    route: "PO",
    frequency: "Coming Soon"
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
"Rafoxanide": {
    class: "Salicylanilide Anthelmintic",
    dogDose: "Coming Soon",
    catDose: "Coming Soon",
    route: "PO",
    frequency: "Coming Soon"
},
"Atipamezole": {
    class: "Alpha-2 Antagonist",
    dogDose: "Coming Soon",
    catDose: "Coming Soon",
    route: "IM",
    frequency: "Coming Soon"
},

"Yohimbine": {
    class: "Alpha-2 Antagonist",
    dogDose: "Coming Soon",
    catDose: "Coming Soon",
    route: "IV/IM",
    frequency: "Coming Soon"
},

"Alfaxalone": {
    class: "Neuroactive Steroid Anesthetic",
    dogDose: "Coming Soon",
    catDose: "Coming Soon",
    route: "IV/IM",
    frequency: "Coming Soon"
},

"Tiletamine + Zolazepam": {
    class: "Dissociative Anesthetic + Benzodiazepine",
    dogDose: "Coming Soon",
    catDose: "Coming Soon",
    route: "IV/IM",
    frequency: "Coming Soon"
},

"Isoflurane": {
    class: "Inhalation Anesthetic",
    dogDose: "Coming Soon",
    catDose: "Coming Soon",
    route: "Inhalation",
    frequency: "Continuous"
},

"Sevoflurane": {
    class: "Inhalation Anesthetic",
    dogDose: "Coming Soon",
    catDose: "Coming Soon",
    route: "Inhalation",
    frequency: "Continuous"
},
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

};