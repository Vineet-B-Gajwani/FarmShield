// ================================================
// Mock Data - All demo data for the frontend
// ================================================

export const mockUser = {
  id: 1,
  name: 'Aryan Singh',
  farm_name: 'Green Valley Farm',
  email: 'aryan@farmportal.com',
  phone: '+91 9876543210',
  address: '123 Farm Road, Rural District',
  farm_location: 'Punjab, India',
  number_of_animals: 250,
  created_at: '2024-01-15',
};

export const mockAnimals = [
  { id: 1, animal_type: 'Poultry', count: 120, healthy: 110, sick: 10 },
  { id: 2, animal_type: 'Cattle', count: 45, healthy: 42, sick: 3 },
  { id: 3, animal_type: 'Goat', count: 60, healthy: 58, sick: 2 },
  { id: 4, animal_type: 'Pig', count: 25, healthy: 23, sick: 2 },
];

export const mockDashboardStats = {
  totalAnimals: 250,
  healthyAnimals: 233,
  sickAnimals: 17,
  antibioticsThisMonth: 8,
};

export const mockDiseaseTrendData = [
  { month: 'Jan', respiratory: 4, digestive: 2, skin: 1 },
  { month: 'Feb', respiratory: 3, digestive: 3, skin: 2 },
  { month: 'Mar', respiratory: 6, digestive: 1, skin: 1 },
  { month: 'Apr', respiratory: 2, digestive: 4, skin: 3 },
  { month: 'May', respiratory: 5, digestive: 2, skin: 2 },
  { month: 'Jun', respiratory: 3, digestive: 3, skin: 1 },
  { month: 'Jul', respiratory: 7, digestive: 2, skin: 4 },
];

export const mockMedicineUsageData = [
  { month: 'Jan', count: 3 },
  { month: 'Feb', count: 5 },
  { month: 'Mar', count: 4 },
  { month: 'Apr', count: 7 },
  { month: 'May', count: 6 },
  { month: 'Jun', count: 9 },
  { month: 'Jul', count: 8 },
];

export const mockRiskDistribution = [
  { name: 'Low Risk', value: 5, color: '#16a34a' },
  { name: 'Medium Risk', value: 3, color: '#f59e0b' },
  { name: 'High Risk', value: 2, color: '#dc2626' },
];

export const mockHealthData = [
  { name: 'Healthy', value: 233, color: '#16a34a' },
  { name: 'Sick', value: 17, color: '#dc2626' },
];

export const mockRecentActivities = [
  { id: 1, date: '2026-07-15', animal: 'Poultry (PTR-042)', activity: 'Amoxicillin Treatment Started', status: 'Active' },
  { id: 2, date: '2026-07-14', animal: 'Cattle (CTL-012)', activity: 'Vaccination - FMD Booster', status: 'Completed' },
  { id: 3, date: '2026-07-13', animal: 'Goat (GT-007)', activity: 'Risk Assessment Conducted', status: 'Low Risk' },
  { id: 4, date: '2026-07-12', animal: 'Pig (PIG-003)', activity: 'Quarantine Released', status: 'Completed' },
  { id: 5, date: '2026-07-11', animal: 'Cattle (CTL-018)', activity: 'Sick Animal Isolated', status: 'Monitoring' },
  { id: 6, date: '2026-07-10', animal: 'Poultry (PTR-091)', activity: 'Newcastle Vaccine Applied', status: 'Completed' },
];

export const mockRiskAssessments = [
  {
    id: 1,
    date: '2026-07-15',
    farm_name: 'Green Valley Farm',
    animal_type: 'Poultry',
    number_of_animals: 120,
    location: 'Punjab, India',
    water_quality: 'Yes',
    feed_protection: 'Yes',
    shed_cleaning: 'Clean & Dry',
    quarantine_protocol: 'Yes',
    sick_animal_isolation: 'Yes',
    vaccination_status: 'Yes',
    pest_control: 'Within 1 week',
    risk_score: 0,
    risk_level: 'Low Risk',
    recommendation: 'Excellent biosecurity! Continue current practices. Schedule next assessment in 2 weeks.',
  },
  {
    id: 2,
    date: '2026-07-10',
    farm_name: 'Green Valley Farm',
    animal_type: 'Cattle',
    number_of_animals: 45,
    location: 'Punjab, India',
    water_quality: 'Yes',
    feed_protection: 'No',
    shed_cleaning: 'Damp',
    quarantine_protocol: 'No',
    sick_animal_isolation: 'Yes',
    vaccination_status: 'Pending',
    pest_control: 'Within 2 weeks',
    risk_score: 55,
    risk_level: 'High Risk',
    recommendation: 'Critical: Seal feed storage immediately. Fix quarantine protocol for new animals. Update vaccination schedule.',
  },
  {
    id: 3,
    date: '2026-07-05',
    farm_name: 'Green Valley Farm',
    animal_type: 'Goat',
    number_of_animals: 60,
    location: 'Punjab, India',
    water_quality: 'Yes',
    feed_protection: 'Yes',
    shed_cleaning: 'Damp',
    quarantine_protocol: 'No new animals brought in',
    sick_animal_isolation: 'Yes',
    vaccination_status: 'Yes',
    pest_control: 'Within 1 week',
    risk_score: 10,
    risk_level: 'Low Risk',
    recommendation: 'Good biosecurity overall. Fix shed dampness to prevent fungal growth.',
  },
];

export const mockAntibiotics = [
  {
    id: 1,
    medicine_name: 'Amoxicillin',
    animal_type: 'Poultry',
    animal_id: 'PTR-042',
    disease: 'Respiratory Infection',
    reason: 'Treatment of bacterial respiratory infection',
    dosage: '10mg/kg body weight',
    frequency: 'Twice daily',
    start_date: '2026-07-01',
    end_date: '2026-07-07',
    withdrawal_period: 5,
    veterinarian: 'Dr. Ramesh Kumar',
    batch_number: 'AMX-2024-001',
    notes: 'Monitor for improvement after 3 days',
    compliance_status: 'Completed',
  },
  {
    id: 2,
    medicine_name: 'Oxytetracycline',
    animal_type: 'Cattle',
    animal_id: 'CTL-012',
    disease: 'Foot and Mouth Disease',
    reason: 'Prophylactic treatment post-exposure',
    dosage: '5mg/kg body weight',
    frequency: 'Once daily',
    start_date: '2026-07-10',
    end_date: '2026-07-17',
    withdrawal_period: 21,
    veterinarian: 'Dr. Priya Sharma',
    batch_number: 'OTC-2024-005',
    notes: 'Strict withdrawal period - do not sell milk',
    compliance_status: 'Active',
  },
  {
    id: 3,
    medicine_name: 'Enrofloxacin',
    animal_type: 'Pig',
    animal_id: 'PIG-007',
    disease: 'Swine Fever Prevention',
    reason: 'Preventive treatment during outbreak risk',
    dosage: '2.5mg/kg body weight',
    frequency: 'Once daily',
    start_date: '2026-07-05',
    end_date: '2026-07-12',
    withdrawal_period: 10,
    veterinarian: 'Dr. Anil Verma',
    batch_number: 'ENR-2024-003',
    notes: 'Check feed intake daily',
    compliance_status: 'Completed',
  },
  {
    id: 4,
    medicine_name: 'Tylosin',
    animal_type: 'Poultry',
    animal_id: 'PTR-091',
    disease: 'Mycoplasma Infection',
    reason: 'Treat mycoplasma gallisepticum in flock',
    dosage: '500mg/L drinking water',
    frequency: 'Once daily in water',
    start_date: '2026-07-12',
    end_date: '2026-07-19',
    withdrawal_period: 3,
    veterinarian: 'Dr. Ramesh Kumar',
    batch_number: 'TYL-2024-002',
    notes: 'Administer via drinking water only',
    compliance_status: 'Active',
  },
];

export const mockNotifications = [
  {
    id: 1,
    title: 'FMD Outbreak Alert in Nearby District',
    description: 'Foot and Mouth Disease cases reported in neighboring districts. Immediate vaccination recommended for all cattle and pigs. Contact your local veterinary officer immediately.',
    category: 'Disease Outbreak',
    priority: 'High',
    is_read: false,
    created_at: '2026-07-15T10:30:00',
  },
  {
    id: 2,
    title: 'Amoxicillin Batch Expiring Soon',
    description: 'Your logged antibiotic batch #AMX-2024-001 expires in 7 days. Please use or dispose of it properly following biosafety guidelines.',
    category: 'Medicine Expiry',
    priority: 'Medium',
    is_read: false,
    created_at: '2026-07-14T09:15:00',
  },
  {
    id: 3,
    title: 'Newcastle Disease Vaccination Due',
    description: 'Quarterly Newcastle Disease vaccination for your poultry flock of 120 birds is due this week. Book your veterinary appointment.',
    category: 'Vaccination Reminder',
    priority: 'High',
    is_read: false,
    created_at: '2026-07-13T14:00:00',
  },
  {
    id: 4,
    title: 'Withdrawal Period Active - Animal CTL-012',
    description: 'Cattle CTL-012 is currently within the 21-day withdrawal period for Oxytetracycline. Do NOT sell milk or meat until July 7, 2026.',
    category: 'Compliance Reminder',
    priority: 'High',
    is_read: false,
    created_at: '2026-07-12T11:00:00',
  },
  {
    id: 5,
    title: 'Government Advisory: Biosecurity Guidelines Updated',
    description: 'State Animal Husbandry Dept has issued updated biosecurity guidelines for poultry farms. New requirements for visitor logs and equipment disinfection apply from August 2026.',
    category: 'Government Advisory',
    priority: 'Low',
    is_read: true,
    created_at: '2026-07-11T08:00:00',
  },
  {
    id: 6,
    title: 'Hemorrhagic Septicemia Alert',
    description: 'HS cases reported 50km away. Ensure all cattle vaccination is up to date immediately. Check with Dr. Priya Sharma for HS vaccine availability.',
    category: 'Disease Outbreak',
    priority: 'High',
    is_read: false,
    created_at: '2026-07-10T16:30:00',
  },
  {
    id: 7,
    title: 'Ranikhet Vaccine Booster Due',
    description: 'Annual Ranikhet (Newcastle Disease) booster for your 120 poultry birds is scheduled next week. Ensure cold chain is maintained for the vaccine.',
    category: 'Vaccination Reminder',
    priority: 'Medium',
    is_read: true,
    created_at: '2026-07-09T12:00:00',
  },
];

export const chatbotSuggestions = [
  'My chicken has fever. What should I do?',
  'Symptoms of Foot and Mouth Disease?',
  'When should antibiotics be used?',
  'Vaccination schedule for poultry.',
  'Pig disease prevention tips.',
  'How to improve farm biosecurity?',
  'Signs of Newcastle Disease?',
  'What is withdrawal period for antibiotics?',
];

// ================================================
// Farming Q&A Knowledge Base for Chatbot
// ================================================
export const farmingKnowledge = [
  {
    keywords: ['chicken', 'fever', 'poultry', 'hen', 'bird', 'temperature'],
    answer: `🐔 **Chicken with Fever - Immediate Action Guide:**

**Signs of fever in poultry:**
- Lethargy, huddling together
- Ruffled feathers
- Reduced feed/water intake
- Pale comb and wattles
- Labored breathing

**Immediate steps:**
1. **Isolate** the sick bird(s) in a separate pen immediately
2. Ensure adequate **ventilation** — avoid heat stress
3. Provide **electrolyte solution** in drinking water (ORS)
4. Check for symptoms of **Newcastle Disease**, **Marek's Disease**, or **Avian Influenza**
5. **Contact a licensed veterinarian** if more than 2-3 birds are affected

**Do NOT** administer antibiotics without a vet's diagnosis — fever may be viral.

⚠️ *If birds show sudden mass mortality or blue discoloration of comb, report to the Animal Husbandry Department immediately — it may be Avian Influenza.*`,
  },
  {
    keywords: ['foot', 'mouth', 'fmd', 'fmd disease', 'blister', 'hoof'],
    answer: `🐄 **Foot and Mouth Disease (FMD) - Complete Guide:**

**Affected Animals:** Cattle, Pigs, Sheep, Goats, Deer

**Clinical Signs:**
- Blisters/vesicles on mouth, tongue, lips, gums
- Blisters on hooves causing severe lameness
- Excessive drooling and salivation
- High fever (40–41°C)
- Drop in milk production in dairy animals
- Reluctance to stand or walk

**Treatment:**
1. No specific cure — supportive care only
2. Isolate affected animals immediately
3. Wash blisters with antiseptic solution (potassium permanganate)
4. Apply Lugol's iodine to mouth lesions
5. Hoof lesions: clean, dry, and apply antiseptic

**Prevention:**
- **Vaccinate** every 6 months (mandatory in India under FMD-CP)
- Restrict movement of animals during outbreaks
- Disinfect vehicles and equipment entering the farm

⚠️ *FMD is a notifiable disease. Report outbreaks to local veterinary authorities immediately.*`,
  },
  {
    keywords: ['antibiotic', 'when', 'use', 'antimicrobial', 'medicine', 'drug'],
    answer: `💊 **Antibiotic Use in Livestock - Guidelines:**

**When to Use Antibiotics:**
✅ Bacterial infections (confirmed or strongly suspected)
✅ Prevention in high-risk situations (prescribed by vet)
✅ Post-surgical treatment

**When NOT to Use:**
❌ Viral diseases (flu, Newcastle, FMD)
❌ As growth promoters (banned in most countries)
❌ Without veterinary prescription

**Key Principles (Responsible Use):**
1. Always get a **veterinary diagnosis first**
2. Use the **right antibiotic** for the right pathogen
3. Use the **correct dose** — under-dosing creates resistance
4. Complete the **full treatment course**
5. Respect **withdrawal periods** before selling meat/milk/eggs
6. Maintain proper **treatment records**

**Common Livestock Antibiotics:**
| Antibiotic | Common Use | Withdrawal |
|---|---|---|
| Amoxicillin | Respiratory infections | 5-7 days |
| Oxytetracycline | Broad spectrum | 21-28 days |
| Enrofloxacin | Enteric infections | 10-14 days |
| Tylosin | Mycoplasma | 3-5 days |

⚠️ *Antibiotic resistance is a global crisis. Use antibiotics responsibly!*`,
  },
  {
    keywords: ['vaccination', 'schedule', 'vaccine', 'poultry', 'chicken', 'immunize'],
    answer: `💉 **Poultry Vaccination Schedule (Standard India):**

**Broiler Vaccination (0-42 days):**
| Age | Vaccine | Route |
|---|---|---|
| Day 1 | Marek's Disease | SC injection |
| Day 7 | Ranikhet (B1 strain) | Eye drop |
| Day 14 | IBD (Gumboro) | Drinking water |
| Day 21 | Ranikhet (B1 booster) | Drinking water |
| Day 28 | IBD booster | Drinking water |

**Layer Vaccination:**
| Age | Vaccine | Route |
|---|---|---|
| Day 1 | Marek's Disease | SC injection |
| Day 7 | Ranikhet (B1) | Eye drop |
| Week 4 | IBD (Gumboro) | Drinking water |
| Week 8 | Ranikhet (Lasota) | Drinking water |
| Week 12 | Fowl Pox | Wing web prick |
| Week 16 | Ranikhet (Killed) | IM injection |
| Every 6 months | Ranikhet booster | IM injection |

**Important Tips:**
- Store vaccines at **2-8°C** (cold chain)
- Vaccinate only **healthy birds**
- Use within 1-2 hours of reconstitution
- Clean/sterilize equipment before use`,
  },
  {
    keywords: ['pig', 'swine', 'pork', 'piglet', 'disease', 'prevention'],
    answer: `🐷 **Pig Disease Prevention - Comprehensive Guide:**

**Major Pig Diseases & Prevention:**

**1. African Swine Fever (ASF)**
- No vaccine available — prevention is key
- Strict biosecurity: no entry of wild boars
- Don't feed kitchen waste/swill
- Quarantine all new pigs for 21 days

**2. Foot and Mouth Disease**
- Vaccinate every 6 months
- Restrict visitor access to pig pens

**3. Classical Swine Fever (CSF)**
- Vaccinate piglets at 4-6 weeks
- Annual booster vaccination

**4. Porcine Reproductive and Respiratory Syndrome (PRRS)**
- Maintain closed herd
- Test purchased animals before introduction

**Essential Biosecurity Measures:**
1. 🚿 Shower-in/shower-out protocol for workers
2. 🚫 No outside animals, pets, or wildlife near pens
3. 🧹 Clean and disinfect pens daily
4. 📋 Quarantine ALL new pigs for minimum 30 days
5. 🌡️ Monitor body temperature weekly
6. 💧 Ensure clean, tested drinking water supply
7. 🌾 Store feed in sealed, rodent-proof containers`,
  },
  {
    keywords: ['biosecurity', 'farm', 'secure', 'prevent', 'safety', 'improve'],
    answer: `🛡️ **Farm Biosecurity Best Practices:**

**The 5 Pillars of Farm Biosecurity:**

**1. 🚧 Physical Barriers**
- Perimeter fencing to keep out wild animals
- Controlled entry points (one gate in/out)
- Footbaths at all entry points
- Separate zones for different animal types

**2. 🧼 Sanitation & Hygiene**
- Disinfect sheds weekly (rotate disinfectants)
- Clean water troughs daily
- Proper manure management & composting
- Regular pest control (rodents, flies, mosquitoes)

**3. 🐄 Animal Management**
- Quarantine new animals for 21-30 days
- Isolate sick animals immediately
- Maintain separate equipment per pen
- Vaccination records up to date

**4. 👥 People & Vehicle Control**
- Visitor log book mandatory
- Clean protective clothing for all visitors
- Vehicle disinfection before entry
- Dedicated farm footwear

**5. 📊 Monitoring & Records**
- Daily health observation of all animals
- Maintain treatment and vaccination records
- Conduct monthly biosecurity audits
- Use our Risk Assessment tool regularly!

**Quick Daily Checklist:**
✅ Check water quality
✅ Inspect feed storage
✅ Observe all animals for illness signs
✅ Clean shed and remove waste
✅ Check fencing for breaches`,
  },
  {
    keywords: ['newcastle', 'ranikhet', 'signs', 'symptom'],
    answer: `🐔 **Newcastle Disease (Ranikhet) - Complete Guide:**

**About:** Highly contagious viral disease affecting all poultry worldwide. One of the most destructive poultry diseases.

**Clinical Signs (3 Forms):**

**Respiratory Form:**
- Gasping, coughing, sneezing
- Nasal discharge
- Rattling breathing sounds

**Nervous Form:**
- Tremors, paralysis of wings/legs
- Twisted neck (torticollis)
- Circling behavior
- Falling over

**Digestive Form:**
- Sudden death without prior signs
- Greenish/watery diarrhea
- Hemorrhagic intestinal lesions

**Mortality:** Can reach **100%** in unvaccinated flocks!

**Treatment:** No specific treatment. Supportive care only.

**Prevention:**
- Strict vaccination schedule (see vaccination guide)
- Isolate new birds for 3 weeks
- Disinfect premises regularly
- Control wild bird access to poultry houses

⚠️ *Newcastle Disease is a notifiable disease in India. Report outbreaks to the State Animal Husbandry Department.*`,
  },
  {
    keywords: ['withdrawal', 'period', 'milk', 'meat', 'egg', 'sell', 'slaughter'],
    answer: `⏳ **Withdrawal Period - Everything You Need to Know:**

**What is Withdrawal Period?**
The time that must pass between the last dose of medicine and when the animal's products (meat, milk, eggs) can safely enter the food supply.

**Why is it Important?**
- Protects consumers from antibiotic residues
- Prevents antibiotic resistance in humans
- Legal requirement — violations attract heavy penalties

**Common Withdrawal Periods:**

| Medicine | Meat | Milk | Eggs |
|---|---|---|---|
| Amoxicillin | 7 days | 60 hours | 7 days |
| Oxytetracycline | 28 days | 7 days | 7 days |
| Enrofloxacin | 14 days | 7 days | 28 days |
| Tylosin | 5 days | 4 days | 3 days |
| Penicillin | 7 days | 72 hours | 7 days |

**During Withdrawal Period:**
❌ Do NOT sell animals for slaughter
❌ Do NOT sell milk for human consumption
❌ Do NOT sell eggs for human consumption
✅ DO mark the animal clearly
✅ DO record the date in your treatment log
✅ DO use our Antibiotic Monitoring tool to track!

⚠️ *Selling products during withdrawal period is a criminal offense in India under PCA Act.*`,
  },
];

export const getAIResponse = (question) => {
  const lowerQ = question.toLowerCase();
  for (const item of farmingKnowledge) {
    if (item.keywords.some((kw) => lowerQ.includes(kw))) {
      return item.answer;
    }
  }
  return `🌾 **Thank you for your question about livestock farming!**

I can help you with topics like:
- 🐔 Poultry diseases and treatment (fever, Newcastle Disease, Gumboro)
- 🐄 Cattle diseases (FMD, HS, Brucellosis)
- 🐷 Pig disease prevention (ASF, CSF, PRRS)
- 💊 Antibiotic usage and withdrawal periods
- 💉 Vaccination schedules
- 🛡️ Farm biosecurity improvements
- 📋 Risk assessment guidance

**Please try asking more specifically**, for example:
- "What are signs of Newcastle Disease?"
- "How long is the withdrawal period for Amoxicillin?"
- "How to improve poultry farm biosecurity?"

For urgent disease concerns, always consult a **licensed veterinarian** immediately. 🏥`;
};
