export interface Experience {
  role: string;
  company: string;
  companyUrl: string;
  duration: string;
  isVolunteer?: boolean;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    role: "Tech Lead",
    company: "NextIF",
    companyUrl: "https://nextif.org",
    duration: "May 2025 – Present",
    isVolunteer: true,
    highlights: [
      "Led delivery of NextIF's public website and programme platforms.",
      "Built participant and administrator workflows for assignments, submissions, feedback, and attendance.",
      "Reviewed code and coordinated implementation across frontend and backend work."
],
  },
  {
    role: "Frontend Developer",
    company: "DoLessons",
    companyUrl: "https://dolessons.com",
    duration: "Jan 2026 – Present",
    highlights: [
      "Built public landing pages and student and tutor dashboard features.",
      "Translated product designs into reusable interfaces and integrated platform APIs with loading and error states."
]
  },
  {
    role: "Frontend Developer & Tech Lead",
    company: "Infaq.ng",
    companyUrl: "https://infaq.ng",
    duration: "Dec 2025 – Present",
    isVolunteer: true,
    highlights: [
      "Led frontend development for campaign discovery, donations, and campaign-management dashboards.",
      "Built interfaces for donors, campaigners, and administrators, collaborating with backend developers on API contracts."
]
  },
  {
    role: "Full-stack Web Developer",
    company: "BTWAWI",
    companyUrl: "https://btwawi.com",
    duration: "June 2025 – Present",
    isVolunteer: true,
    highlights: [
      "Collaborated on event pages, forms, and donation interfaces.",
      "Connected frontend workflows to the team's backend services and supported delivery through deployment."
]
  }
];
