export type UniversityGroup =
  | "state"
  | "private"
  | "nvq"
  | "naita"
  | "other";

export type University = {
  id: string;
  name: string;
  domains: string[];
};

export const UNIVERSITY_GROUP_LABELS: Record<UniversityGroup, string> = {
  state: "State universities",
  private: "Private universities & campuses",
  nvq: "NVQ / SLIATE / Technical",
  naita: "NAITA campuses",
  other: "Other",
};

const PRIVATE_IDS = new Set([
  "sliit",
  "nsbm",
  "nibm",
  "apiit",
  "cinec",
  "icbt",
  "esoft",
  "saegis",
  "sltc",
  "horizon",
  "iit",
  "bms",
  "royal-institute",
  "iihs",
  "sanasa",
  "aquinas",
  "acbt",
  "anc",
  "kiu",
  "pim",
]);

const NVQ_IDS = new Set([
  "univotec",
  "nvq-tvec",
  "sliate",
  "sliate-ati",
  "dtet",
  "cot",
  "vta",
]);

export function getUniversityGroup(uni: University): UniversityGroup {
  if (uni.id === "other-campus") return "other";
  if (uni.id.startsWith("naita")) return "naita";
  if (NVQ_IDS.has(uni.id)) return "nvq";
  if (PRIVATE_IDS.has(uni.id)) return "private";
  return "state";
}

export const UNIVERSITY_GROUP_ORDER: UniversityGroup[] = [
  "state",
  "private",
  "nvq",
  "naita",
  "other",
];

export const UNIVERSITIES: University[] = [
  // ——— State universities ———
  {
    id: "colombo",
    name: "University of Colombo",
    domains: ["cmb.ac.lk", "stu.cmb.ac.lk"],
  },
  {
    id: "peradeniya",
    name: "University of Peradeniya",
    domains: ["pdn.ac.lk", "eng.pdn.ac.lk", "sci.pdn.ac.lk"],
  },
  {
    id: "moratuwa",
    name: "University of Moratuwa",
    domains: ["uom.lk", "stu.uom.lk"],
  },
  {
    id: "itum",
    name: "Institute of Technology, University of Moratuwa (ITUM)",
    domains: ["itum.mrt.ac.lk", "mrt.ac.lk"],
  },
  {
    id: "jaffna",
    name: "University of Jaffna",
    domains: ["jfn.ac.lk"],
  },
  {
    id: "eastern",
    name: "Eastern University, Sri Lanka",
    domains: ["esn.ac.lk"],
  },
  {
    id: "trincomalee-campus",
    name: "Trincomalee Campus (Eastern University)",
    domains: ["tc.esn.ac.lk"],
  },
  {
    id: "ruhuna",
    name: "University of Ruhuna",
    domains: ["ruh.ac.lk"],
  },
  {
    id: "kelaniya",
    name: "University of Kelaniya",
    domains: ["kln.ac.lk"],
  },
  {
    id: "sjp",
    name: "University of Sri Jayewardenepura",
    domains: ["sjp.ac.lk"],
  },
  {
    id: "south-eastern",
    name: "South Eastern University of Sri Lanka",
    domains: ["seu.ac.lk"],
  },
  {
    id: "rajarata",
    name: "Rajarata University of Sri Lanka",
    domains: ["rjt.ac.lk"],
  },
  {
    id: "sabaragamuwa",
    name: "Sabaragamuwa University of Sri Lanka",
    domains: ["sab.ac.lk"],
  },
  {
    id: "wayamba",
    name: "Wayamba University of Sri Lanka",
    domains: ["wyb.ac.lk"],
  },
  {
    id: "uva",
    name: "Uva Wellassa University",
    domains: ["uwu.ac.lk"],
  },
  {
    id: "open",
    name: "Open University of Sri Lanka",
    domains: ["ou.ac.lk"],
  },
  {
    id: "visual-performing",
    name: "University of the Visual & Performing Arts",
    domains: ["vpa.ac.lk"],
  },
  {
    id: "vavuniya",
    name: "University of Vavuniya",
    domains: ["vau.ac.lk"],
  },
  {
    id: "gampaha-wickramarachchi",
    name: "Gampaha Wickramarachchi University of Indigenous Medicine",
    domains: ["gwu.ac.lk"],
  },
  {
    id: "buddhist-pali",
    name: "Buddhist and Pali University of Sri Lanka",
    domains: ["bpu.ac.lk"],
  },
  {
    id: "kdu",
    name: "General Sir John Kotelawala Defence University (KDU)",
    domains: ["kdu.ac.lk"],
  },
  {
    id: "ocean-uni",
    name: "Ocean University of Sri Lanka",
    domains: ["ocu.ac.lk"],
  },

  // ——— Private universities & degree-awarding campuses ———
  {
    id: "sliit",
    name: "SLIIT — Sri Lanka Institute of Information Technology",
    domains: ["sliit.lk", "student.sliit.lk", "my.sliit.lk"],
  },
  {
    id: "nsbm",
    name: "NSBM Green University",
    domains: ["nsbm.ac.lk", "students.nsbm.ac.lk"],
  },
  {
    id: "nibm",
    name: "NIBM — National Institute of Business Management",
    domains: ["nibm.lk", "student.nibm.lk"],
  },
  {
    id: "apiit",
    name: "APIIT Sri Lanka",
    domains: ["apiit.lk", "students.apiit.lk"],
  },
  {
    id: "cinec",
    name: "CINEC Campus",
    domains: ["cinec.edu", "student.cinec.edu"],
  },
  {
    id: "icbt",
    name: "ICBT Campus",
    domains: ["icbt.lk", "student.icbt.lk"],
  },
  {
    id: "esoft",
    name: "ESOFT Metro Campus",
    domains: ["esoft.lk", "student.esoft.lk"],
  },
  {
    id: "saegis",
    name: "Saegis Campus",
    domains: ["saegis.ac.lk", "student.saegis.ac.lk"],
  },
  {
    id: "sltc",
    name: "SLTC Research University",
    domains: ["sltc.ac.lk", "student.sltc.ac.lk"],
  },
  {
    id: "horizon",
    name: "Horizon Campus",
    domains: ["horizoncampus.edu.lk"],
  },
  {
    id: "iit",
    name: "Informatics Institute of Technology (IIT)",
    domains: ["iit.ac.lk", "my.iit.ac.lk"],
  },
  {
    id: "bms",
    name: "Business Management School (BMS)",
    domains: ["bms.lk"],
  },
  {
    id: "royal-institute",
    name: "Royal Institute of Colombo",
    domains: ["royalinstitute.org", "ric.lk"],
  },
  {
    id: "iihs",
    name: "International Institute of Health Sciences (IIHS)",
    domains: ["iihsciences.edu.lk", "iihs.lk"],
  },
  {
    id: "sanasa",
    name: "SANASA Campus",
    domains: ["sanasacampus.edu.lk"],
  },
  {
    id: "aquinas",
    name: "Aquinas College of Higher Studies",
    domains: ["aquinas.lk"],
  },
  {
    id: "acbt",
    name: "ACBT — Australian College of Business & Technology",
    domains: ["acbt.net", "acbt.lk"],
  },
  {
    id: "anc",
    name: "ANC Education",
    domains: ["ancedu.com", "anc.lk"],
  },
  {
    id: "kiu",
    name: "KIU — Kaatsu International University",
    domains: ["kiu.ac.lk"],
  },
  {
    id: "pim",
    name: "PIM — Postgraduate Institute of Management",
    domains: ["pim.sjp.ac.lk", "pim.lk"],
  },

  // ——— NVQ, UNIVOTEC, SLIATE & technical ———
  {
    id: "univotec",
    name: "University of Vocational Technology (UNIVOTEC) — NVQ",
    domains: ["uovt.ac.lk", "univotec.ac.lk"],
  },
  {
    id: "nvq-tvec",
    name: "NVQ / TVEC Recognised Training Centre",
    domains: ["tvec.gov.lk", "nvq.gov.lk"],
  },
  {
    id: "sliate",
    name: "SLIATE — Sri Lanka Institute of Advanced Technological Education",
    domains: ["sliate.ac.lk"],
  },
  {
    id: "sliate-ati",
    name: "SLIATE Advanced Technological Institute (ATI Campus)",
    domains: ["ati.sliate.ac.lk"],
  },
  {
    id: "dtet",
    name: "Department of Technical Education & Training (Technical College)",
    domains: ["dtet.gov.lk", "tec.lk"],
  },
  {
    id: "cot",
    name: "College of Technology (COT) — NVQ",
    domains: ["cot.lk"],
  },
  {
    id: "vta",
    name: "Vocational Training Authority of Sri Lanka (VTA) — NVQ",
    domains: ["vtasl.gov.lk", "vta.lk"],
  },

  // ——— NAITA & campuses ———
  {
    id: "naita",
    name: "NAITA — National Apprentice and Industrial Training Authority",
    domains: ["naita.gov.lk"],
  },
  {
    id: "naita-iet",
    name: "NAITA — Institute of Engineering Technology (IET / NDES)",
    domains: ["iet.naita.gov.lk"],
  },
  {
    id: "naita-colombo",
    name: "NAITA Colombo (Havelock Town)",
    domains: [],
  },
  {
    id: "naita-kandy",
    name: "NAITA Kandy Campus",
    domains: [],
  },
  {
    id: "naita-galle",
    name: "NAITA Galle Campus",
    domains: [],
  },
  {
    id: "naita-matara",
    name: "NAITA Matara Campus",
    domains: [],
  },
  {
    id: "naita-kurunegala",
    name: "NAITA Kurunegala Campus",
    domains: [],
  },
  {
    id: "naita-anuradhapura",
    name: "NAITA Anuradhapura Campus",
    domains: [],
  },
  {
    id: "naita-ratnapura",
    name: "NAITA Ratnapura Campus",
    domains: [],
  },
  {
    id: "naita-badulla",
    name: "NAITA Badulla Campus",
    domains: [],
  },
  {
    id: "naita-matale",
    name: "NAITA Matale Campus",
    domains: [],
  },
  {
    id: "naita-kalutara",
    name: "NAITA Kalutara / Beruwala Campus",
    domains: [],
  },
  {
    id: "naita-kegalle",
    name: "NAITA Kegalle / Galigamuwa Campus",
    domains: [],
  },
  {
    id: "naita-puttalam",
    name: "NAITA Puttalam / Madampe Campus",
    domains: [],
  },
  {
    id: "naita-hambantota",
    name: "NAITA Hambantota / Tangalle Campus",
    domains: [],
  },
  {
    id: "naita-monaragala",
    name: "NAITA Monaragala Campus",
    domains: [],
  },
  {
    id: "other-campus",
    name: "Other university / campus / NVQ centre (specify in notes)",
    domains: [],
  },
];

const CYCLE_KEY = "afproducts_student_discount_cycle";

function getEmailDomain(email: string): string | null {
  const trimmed = email.trim().toLowerCase();
  const at = trimmed.lastIndexOf("@");
  if (at < 1 || at === trimmed.length - 1) return null;
  return trimmed.slice(at + 1);
}

/** Free / personal inboxes — not allowed for student verification. */
const BLOCKED_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.uk",
  "yahoo.co.in",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "msn.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "protonmail.com",
  "proton.me",
  "mail.com",
  "yandex.com",
  "zoho.com",
]);

export function isBlockedPersonalEmail(email: string): boolean {
  const domain = getEmailDomain(email);
  if (!domain) return false;
  if (BLOCKED_EMAIL_DOMAINS.has(domain)) return true;
  // Catch regional Gmail-style hosts: gmail.co.uk, gmail.lk, etc.
  return (
    domain === "gmail.com" ||
    domain.startsWith("gmail.") ||
    domain.endsWith(".gmail.com")
  );
}

function domainMatches(emailDomain: string, uniDomain: string): boolean {
  return emailDomain === uniDomain || emailDomain.endsWith(`.${uniDomain}`);
}

/** Prefer the most specific domain match (longest domain string). */
export function identifyUniversityFromEmail(email: string): University | null {
  const domain = getEmailDomain(email);
  if (!domain) return null;

  let best: University | null = null;
  let bestLen = -1;

  for (const uni of UNIVERSITIES) {
    for (const d of uni.domains) {
      if (domainMatches(domain, d) && d.length > bestLen) {
        best = uni;
        bestLen = d.length;
      }
    }
  }

  return best;
}

export function getUniversityById(id: string): University | null {
  return UNIVERSITIES.find((uni) => uni.id === id) ?? null;
}

export type StudentClaimInput = {
  email?: string;
  universityId?: string;
  studentId?: string;
};

export type StudentClaimResult =
  | {
      valid: true;
      university: University;
      email?: string;
      studentId?: string;
    }
  | { valid: false; error: string };

export function validateStudentClaim(
  input: StudentClaimInput,
): StudentClaimResult {
  const email = input.email?.trim() ?? "";
  const studentId = input.studentId?.trim() ?? "";
  const universityId = input.universityId?.trim() ?? "";

  if (email) {
    if (isBlockedPersonalEmail(email)) {
      return {
        valid: false,
        error:
          "Gmail and other personal emails are not allowed. Use your university / campus email, or select your campus and enter your student ID only.",
      };
    }

    const fromEmail = identifyUniversityFromEmail(email);
    if (fromEmail) {
      return {
        valid: true,
        university: fromEmail,
        email,
        studentId: studentId || undefined,
      };
    }

    if (universityId && studentId) {
      const uni = getUniversityById(universityId);
      if (uni) {
        return {
          valid: true,
          university: uni,
          email,
          studentId,
        };
      }
    }

    return {
      valid: false,
      error:
        "Use a campus email, or select your university / NVQ / NAITA campus and enter your student ID.",
    };
  }

  if (universityId && studentId) {
    const uni = getUniversityById(universityId);
    if (!uni) {
      return {
        valid: false,
        error: "Please select a valid university, campus, or NVQ centre.",
      };
    }
    return {
      valid: true,
      university: uni,
      studentId,
    };
  }

  return {
    valid: false,
    error:
      "Enter a campus email, or select your university / NVQ / NAITA campus and enter your student ID.",
  };
}

function readCycleCount(): number {
  if (typeof window === "undefined") return 0;
  const raw = window.localStorage.getItem(CYCLE_KEY);
  const n = Number.parseInt(raw ?? "0", 10);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function writeCycleCount(count: number): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CYCLE_KEY, String(count));
}

/** Random 10–20%; after 7 normal awards, next claim gets lucky 30% and cycle resets. */
export function rollStudentDiscountPercent(): number {
  const count = readCycleCount();

  if (count >= 7) {
    writeCycleCount(0);
    return 30;
  }

  const percent = 10 + Math.floor(Math.random() * 11); // 10..20 inclusive
  writeCycleCount(count + 1);
  return percent;
}

export function applyDiscount(
  subtotal: number,
  percent: number,
): { discountAmount: number; total: number } {
  const discountAmount = Math.round((subtotal * percent) / 100);
  return {
    discountAmount,
    total: Math.max(0, subtotal - discountAmount),
  };
}
