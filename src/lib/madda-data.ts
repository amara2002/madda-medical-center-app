// =============================================================
// MADDA MEDICAL CENTER — institutional profile data
// =============================================================

export const SITE = {
  name: "MADDA Medical Center",
  shortName: "MADDA",
  tagline: "Your Health, Our Priority",
  description:
    "A tertiary healthcare facility serving as a referral and treatment center for patients across the Western Region of Liberia.",
  established: "2026",
  ownership: "Private",
  level: "Tertiary Healthcare Facility",
  license: "12-VT-2-3",
  address: {
    street: "Vonzula, Bendu Road",
    district: "Garwula District",
    county: "Grand Cape Mount County",
    country: "Liberia",
  },
  phones: [
    { label: "0770 570 525", tel: "+231770570525" },
    { label: "0770 570 508", tel: "+231770570508" },
  ],
  email: "info@madda-medical.org",
  hours: "Outpatient clinics: 75 per day. Emergency services available.",
  mapQuery:
    "MADDA Medical Center, Vonzula, Bendu Road, Garwula District, Grand Cape Mount County, Liberia",
} as const;

export const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  SITE.mapQuery
)}`;

// ─── Navigation (Main — 5 items) ────────────────────────────
export const NAV = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Services", to: "/services" },
  { label: "Our Facilities", to: "/facilities" },
  { label: "Appointments", to: "/appointments" },
] as const;

// ─── Footer-only links ───────────────────────────────────────
export const FOOTER_LINKS = [
  { label: "Our Team", to: "/staff" },
  { label: "Updates", to: "/updates" },
  { label: "Feedback", to: "/suggestions" },
  { label: "FAQs", to: "/faq" },
  { label: "Contact Us", to: "/contact" },
] as const;

// ─── Hospital capacity ──────────────────────────────────────
export const CAPACITY = [
  { label: "Patient Beds", value: "112" },
  { label: "Wards", value: "18" },
  { label: "Operating Theaters", value: "1" },
  { label: "Intensive Care Unit", value: "1" },
  { label: "Outpatient Clinics / Day", value: "75" },
] as const;

// ─── Clinical Services ───────────────────────────────────────
export const CLINICAL_SERVICES = [
  {
    slug: "outpatient",
    title: "Outpatient Services",
    summary:
      "Daily outpatient consultations and follow-up care for patients not requiring admission.",
    icon: "stethoscope" as const,
  },
  {
    slug: "inpatient",
    title: "Inpatient Services",
    summary: "Admission and continuous care across 18 wards with 112 beds.",
    icon: "bed" as const,
  },
  {
    slug: "emergency",
    title: "Emergency Care",
    summary:
      "Emergency assessment and treatment supported by our ICU and surgical facilities.",
    icon: "siren" as const,
  },
  {
    slug: "surgery",
    title: "Surgical Services",
    summary:
      "Operating theater for surgical procedures delivered by qualified clinical staff.",
    icon: "scalpel" as const,
  },
  {
    slug: "maternity",
    title: "Maternity Services",
    summary:
      "Obstetric and maternal care for mothers and newborns, delivered with compassion.",
    icon: "baby" as const,
  },
  {
    slug: "pediatric",
    title: "Pediatric Care",
    summary: "Specialized medical care for infants, children, and adolescents.",
    icon: "heart" as const,
  },
  {
    slug: "internal-medicine",
    title: "Internal Medicine",
    summary:
      "Diagnosis and treatment of adult medical conditions by experienced physicians.",
    icon: "activity" as const,
  },
];

// ─── Diagnostic Services ─────────────────────────────────────
export const DIAGNOSTIC_SERVICES = [
  {
    slug: "laboratory",
    title: "Laboratory Services",
    summary: "On-site laboratory testing supporting diagnosis and treatment.",
    icon: "flask" as const,
  },
  {
    slug: "radiology",
    title: "Radiology & Imaging",
    summary: "Radiology and imaging services to support accurate diagnosis.",
    icon: "scan" as const,
  },
  {
    slug: "ultrasound",
    title: "Ultrasound Services",
    summary: "Ultrasound imaging for diagnostic assessment and monitoring.",
    icon: "waves" as const,
  },
  {
    slug: "immunization",
    title: "Immunization",
    summary: "Routine immunization services supporting community health.",
    icon: "syringe" as const,
  },
];

export const SERVICES = [...CLINICAL_SERVICES, ...DIAGNOSTIC_SERVICES];

// ─── Facilities gallery ──────────────────────────────────────
export const hospitalImages = {
  hero: {
    src: "/images/madda-building.jpeg",
    alt: "MADDA Medical Center building, Vonzula, Bendu Road",
  },
  gallery: [
    {
      src: "/images/facility-ward.jpeg",
      alt: "Patient ward at MADDA Medical Center",
      caption: "Patient Ward",
    },
    {
      src: "/images/facility-lab.jpeg",
      alt: "Laboratory at MADDA Medical Center",
      caption: "Laboratory",
    },
    {
      src: "/images/facility-imaging.jpeg",
      alt: "Imaging room at MADDA Medical Center",
      caption: "Imaging Room",
    },
    {
      src: "/images/facility-maternal.jpeg",
      alt: "Maternal care room at MADDA Medical Center",
      caption: "Maternal Care",
    },
    {
      src: "/images/facility-theater.jpeg",
      alt: "Operating theater at MADDA Medical Center",
      caption: "Operating Theater",
    },
    {
      src: "/images/facility-ICU.jpeg",
      alt: "Intensive Care Unit at MADDA Medical Center",
      caption: "Intensive Care Unit",
    },
  ],
} as const;

// ─── Medical Team (Doctors & Nurses) ─────────────────────────
export const MEDICAL_TEAM = [
  {
    name: "Ibrahim Garba",
    role: "Laboratory Manager",
    image: "/images/doctors/doctor-1.jpeg",
  },
  {
    name: "Dr. Jonathan Shamavu Benjamin",
    role: "Covering Doctor",
    image: "/images/doctors/doctor-2.jpeg",
  },
  {
    name: "Sedia Edo Fokoh",
    role: "Midwife",
    image: "/images/doctors/doctor-3.jpeg",
  },
  {
    name: "Melvin D. Sumoh",
    role: "Physician Assistant",
    image: "/images/doctors/doctor-4.jpeg",
  },
  {
    name: "Nurse Mary Smith",
    role: "Midwife",
    image: "/images/doctors/nurse-2.jpeg",
  },
] as const;

// ─── Full Staff Directory ────────────────────────────────────
export type StaffMember = {
  id: string
  name: string
  role: string
  specialty: string
  qualifications: string[]
  bio: string
  image: string
}

export const STAFF_DIRECTORY: StaffMember[] = [
  {
    id: "ibrahim-garba",
    name: "Ibrahim Garba",
    role: "Laboratory Manager",
    specialty: "Medical Laboratory Science",
    qualifications: [
      "BSc in Medical Laboratory Science",
      "ISO 15189 Quality Management & IPC",
    ],
    bio: "Mr. Garba leads laboratory operations and diagnostic quality assurance at MADDA Medical Center, bringing extensive experience in clinical diagnostics and public health.",
    image: "/images/doctors/doctor-1.jpeg",
  },
  {
    id: "dr-jonathan-shamavu-benjamin",
    name: "Dr. Jonathan Shamavu Benjamin",
    role: "Covering Doctor",
    specialty: "General Practitioner",
    qualifications: [
      "MD, Doctor of Medicine",
      "Licensed by the Liberia Medical and Dental Council (LMDC)",
    ],
    bio: "Dr. Benjamin serves MADDA Medical Center with a commitment to quality, compassionate, and patient-centred medical care.",
    image: "/images/doctors/doctor-2.jpeg",
  },
  {
    id: "sedia-edo-fokoh",
    name: "Sedia Edo Fokoh",
    role: "Midwife",
    specialty: "Maternal & Reproductive Health",
    qualifications: [
      "Associate of Science in Midwifery (ASM), Makita Ford School of Health Science",
    ],
    bio: "Ms. Fokoh provides maternal, reproductive, and newborn care at MADDA Medical Center, bringing hands-on clinical experience in safe motherhood and community healthcare.",
    image: "/images/doctors/doctor-3.jpeg",
  },
  {
    id: "melvin-d-sumoh",
    name: "Melvin D. Sumoh",
    role: "Physician Assistant",
    specialty: "General Clinical Medicine",
    qualifications: [
      "Diploma in Physician Assistant Training, TNIMA (JFK Medical Center)",
    ],
    bio: "Mr. Sumoh delivers clinical care at MADDA Medical Center with extensive experience across clinical medicine, healthcare administration, and supervisory leadership.",
    image: "/images/doctors/doctor-4.jpeg",
  },
  {
    id: "nurse-mary-smith",
    name: "Nurse Mary Smith",
    role: "Midwife",
    specialty: "Maternal Care",
    qualifications: ["Diploma in Midwifery", "Certified Midwife"],
    bio: "Nurse Mary supports mothers through pregnancy and delivery with compassion and expertise.",
    image: "/images/doctors/nurse-2.jpeg",
  },
];

// ─── About page content ──────────────────────────────────────
export const ABOUT = {
  intro:
    "MADDA Medical Center is a private, tertiary healthcare facility established in 2026. We serve as a referral and treatment center for patients within the Western Region of Liberia.",
  purpose:
    "Our purpose is to provide quality, affordable, and patient-centered medical services — reducing the need for families to travel long distances for essential care.",
  mission:
    "To improve the health and well-being of the community through accessible, quality, and compassionate healthcare services.",
  vision:
    "To be a leading healthcare institution providing excellent and innovative medical services.",
  values: [
    "Professionalism",
    "Integrity",
    "Compassion",
    "Accountability",
    "Teamwork",
    "Excellence",
  ],
  achievements: [
    "Accreditation by the Liberia Medical and Dental Council (LMDC)",
    "Community health outreach programs",
    "Improved patient satisfaction and service delivery",
  ],
  communityEngagement: [
    "Health education campaigns",
    "Immunization programs",
    "Disease prevention initiatives",
    "Community outreach and screening programs",
  ],
  partnerships: [
    "Ministry of Health, Republic of Liberia",
    "Grand Cape Mount County Health Team",
    "International Health Organizations",
    "Non-Governmental Organizations (NGOs)",
  ],
  staff: [
    "Medical Doctors",
    "Physician Assistants",
    "Nurses",
    "Midwives",
    "Pharmacists",
    "Pharmacist Technicians",
    "Laboratory Technologists",
    "Radiographers Technicians",
    "Administrative Staff",
    "Support Staff",
  ],
} as const;

// ─── Organizational structure ────────────────────────────────
export const DEPARTMENTS = [
  "Hospital Board / Governing Council",
  "Chief Executive Officer (CEO)",
  "Medical Department",
  "Nursing Department",
  "Administration and Finance Department",
  "Human Resources Department",
  "Pharmacy Department",
  "Laboratory Department",
] as const;