export type University = {
  id: string;
  name: string;
  domains: string[];
};

export const UNIVERSITIES: University[] = [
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
];

const CYCLE_KEY = "afproducts_student_discount_cycle";

function getEmailDomain(email: string): string | null {
  const trimmed = email.trim().toLowerCase();
  const at = trimmed.lastIndexOf("@");
  if (at < 1 || at === trimmed.length - 1) return null;
  return trimmed.slice(at + 1);
}

function domainMatches(emailDomain: string, uniDomain: string): boolean {
  return emailDomain === uniDomain || emailDomain.endsWith(`.${uniDomain}`);
}

export function identifyUniversityFromEmail(email: string): University | null {
  const domain = getEmailDomain(email);
  if (!domain) return null;

  return (
    UNIVERSITIES.find((uni) =>
      uni.domains.some((d) => domainMatches(domain, d)),
    ) ?? null
  );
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
        "Use a university email (e.g. @cmb.ac.lk) or select your university and enter your student ID.",
    };
  }

  if (universityId && studentId) {
    const uni = getUniversityById(universityId);
    if (!uni) {
      return { valid: false, error: "Please select a valid university." };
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
      "Enter a university email, or select your university and enter your student ID.",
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
