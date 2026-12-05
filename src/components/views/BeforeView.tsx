import { useState, type ReactNode } from "react";
import { esrsTransitionAgentUrl } from "./workiva";
import "./BeforeView.css";
import handshakeLogo from "@/assets/handshake.jpg";
import cmuLogo from "@/assets/cmu.webp";
import superworldLogo from "@/assets/superworld.jpg";
import consortiumLogo from "@/assets/consortium.jpg";
import projectDestinedLogo from "@/assets/project-destined-logo.webp";
import eyLogo from "@/assets/ey.jpg";
import deloitteLogo from "@/assets/deliotte.jpg";
import kumonLogo from "@/assets/kumon.jpg";
import photoGraduation from "@/assets/photo-graduation.jpg";
import photoEaton from "@/assets/eaton.jpg";
import photoTieShadowDay from "@/assets/photo-tie-shadow-day.webp";
import photoGroup from "@/assets/photo-group.jpeg";

const archive: { src: string; caption: string; sub: string; area: string }[] = [
  { src: photoGraduation, caption: "Beckman High School", sub: "Commencement", area: "hero" },
  { src: photoTieShadowDay, caption: "TIE Shadow Day", sub: "Avasant", area: "top-a" },
  { src: photoGroup, caption: "Management Consulting Internship Kickoff", sub: "Ernst & Young", area: "top-b" },
  { src: photoEaton, caption: "Eaton", sub: "emPOWER U Leadership Summit", area: "wide" },
];

const past: {
  company: string;
  title: string;
  dates: string;
  notes: ReactNode[];
  publications?: { title: string; url: string; date: string }[];
  logo: string;
}[] = [
  {
    company: "Workiva",
    title: "Product Management Intern",
    dates: "May 2026 - August 2026",
    notes: [
      <>Owned the <a href={esrsTransitionAgentUrl} target="_blank" rel="noopener noreferrer">ESRS Transition Agent</a> from prototype to commercial launch as Workiva’s sole undergraduate PM intern. Built three Claude Code prototypes, secured executive approval and engineering resources, and led a four-person team.</>,
      "Analyzed 10,500+ Salesforce accounts to identify 44 high-priority upsell opportunities for Digital Materiality Assessment.",
      "Turned nine C-suite interviews across five industries into engineering requirements for four recurring customer problems.",
      "Designed a three-tier agent with human approval and a six-scenario evaluation covering output reliability and exception handling.",
      "Benchmarked 20 enterprise filers and eight software competitors, then presented four platform gaps and recommended fixes to leadership.",
    ],
    logo: `${import.meta.env.BASE_URL}logos/workiva.png`,
  },

  {
    company: "Handshake",
    title: "LLM & Multimodal AI Research Fellow",
    dates: "Nov 2025 — May 2026",
    notes: [
      "Completed 100+ domain-specific AI evaluations across image, audio, video, and text, assessing reasoning, instruction following, and reliability.",
      "Delivered 150+ pieces of structured feedback that turned recurring hallucinations and reasoning errors into recommendations for model improvements.",
    ],
    logo: handshakeLogo,
  },
  {
    company: "Carnegie Mellon University",
    title: "Undergraduate Research Assistant — LLM Safety & Evaluation",
    dates: "Mar 2026 — May 2026",
    notes: [
      "Built a data pipeline that curated 1,800 adversarial prompts from 18 benchmarks for a team dataset of 5,500+ prompts.",
      "Evaluated 100-sample test sets across 55 benchmarks to identify gaps in how they measure model refusals and guardrail failures.",
      "Documented inconsistencies in harm categories and benchmark methods to inform more reliable evaluations.",
    ],
    logo: cmuLogo,
  },
  {
    company: "SuperWorld",
    title: "Product Management Intern",
    dates: "Feb 2026 — May 2026",
    notes: [
      "Led discovery and launch for mobile onboarding improvements and Trip History, using 20+ user interviews and funnel data to set priorities.",
      "Prioritized product changes that contributed to a 15% increase in 30-day retention.",
      "Benchmarked three social mapping platforms and worked with designers on Figma wireframes and mobile user flows.",
    ],
    logo: superworldLogo,
  },
  {
    company: "Consortium Research Group",
    title: "FIG Analyst",
    dates: "Jun 2025 — Aug 2025",
    notes: [
      "Built 10+ financial models, including five- and ten-year discounted cash flow models and comparable-company analyses for PayPal and Robinhood.",
      "Developed five investment theses covering crypto M&A and competition among fintech platforms.",
      "Stress-tested earnings against changes in Federal Reserve policy, interest rates, and financial regulation.",
    ],
    publications: [
      {
        title: "Initiating Coverage: Robinhood Markets Inc ($HOOD), HOODwinked by Volatility",
        url: "https://img1.wsimg.com/blobby/go/8e924f18-56ea-46dd-b6c6-88a90daad411/HOOD_Report.pdf",
        date: "Aug 25, 2025",
      },
      {
        title: "Initiating Coverage: PayPal Holdings Inc ($PYPL), How PayPal is Reinventing Itself from Checkout to Crypto",
        url: "https://img1.wsimg.com/blobby/go/8e924f18-56ea-46dd-b6c6-88a90daad411/PayPal%20Report%20Final%20Draft%20%281%29.pdf",
        date: "Jul 23, 2025",
      },
    ],
    logo: consortiumLogo,
  },
  {
    company: "Project Destined",
    title: "Real Estate Private Equity Intern",
    dates: "May 2025 — Oct 2025",
    notes: [
      "Modeled cash flows, IRR, and sensitivity for 5+ multifamily assets, identifying $2M+ in value creation potential.",
      "Built DCFs highlighting two deals with projected 15–20% IRR, supporting investment committee reviews.",
      "Synthesized market, leasing, and sponsor analysis into investor memos and presented findings to professionals.",
    ],
    logo: projectDestinedLogo,
  },
  {
    company: "EY",
    title: "Management Consulting Intern",
    dates: "May 2024 — Jun 2024",
    notes: [
      "Proposed a clothing rental subscription and a peer-to-peer resale marketplace for a global fashion retailer.",
      "Modeled potential reductions of 24% in water use, 6% in energy use, and 3% in carbon emissions, and presented the business cases to EY.",
      "Compared implementation costs and recurring revenue potential in Excel and reviewed privacy and textile regulations across several markets.",
    ],
    logo: eyLogo,
  },
  {
    company: "Deloitte",
    title: "Academy Attendant",
    dates: "Jul 2024",
    notes: ["Completed case studies and shadowed a Deloitte partner as an academy participant."],
    logo: deloitteLogo,
  },
  {
    company: "Kumon North America",
    title: "Teacher, Receptionist & Translator",
    dates: "Feb 2023 — Apr 2025",
    notes: [
      "Tutored 28 students daily in math and English, contributing to an 18% increase in test scores across five grade levels.",
      "Managed scheduling and billing for 300+ students and improved workflows that cut administrative errors by 30%.",
      "Interpreted Mandarin for 20+ families during parent meetings to support individual learning plans.",
    ],
    logo: kumonLogo,
  },
];



export default function BeforeView() {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  return <main className="past-reference">

    <div className="past-content">
      <section aria-labelledby="past-moments">
        <h1 className="past-label" id="past-moments">Moments</h1>
        <div className="past-bento" data-active={activePhoto ?? "none"}>
          {archive.map((photo, index) => <figure key={photo.caption} className={`past-photo past-photo-${photo.area} ${activePhoto === index ? "is-active" : ""}`} tabIndex={0}
            onMouseEnter={() => setActivePhoto(index)} onMouseLeave={() => setActivePhoto(null)}
            onFocus={() => setActivePhoto(index)} onBlur={() => setActivePhoto(null)}>
            <img src={photo.src} alt={`${photo.caption} — ${photo.sub}`} />
            <figcaption><span>{photo.sub}</span><p>{photo.caption}</p></figcaption>
          </figure>)}
        </div>
      </section>
      <section className="past-roles" aria-labelledby="past-roles-heading">
        <h2 className="past-label" id="past-roles-heading">Past Roles</h2>
        <div className="past-role-list">
          {past.map((role, index) => {
            const open = openKey === role.company;
            const panelId = `past-role-${index}`;
            return <article key={role.company} className={`past-role ${open ? "is-open" : ""}`}>
              <button type="button" className="past-role-trigger" aria-expanded={open} aria-controls={panelId} onClick={() => setOpenKey(open ? null : role.company)}>
                <img className="past-role-logo" src={role.logo} alt="" loading={index > 2 ? "lazy" : undefined} />
                <span className="past-role-copy"><span className="past-company">{role.company}</span><span className="past-title">{role.title}</span></span>
                <span className="past-role-meta"><span>{role.dates}</span><span className="past-role-icon" aria-hidden="true" /></span>
              </button>
              <div className="past-role-panel" id={panelId} aria-hidden={!open}><div>
                <div className="past-role-details">
                  <ul>{role.notes.map((note, noteIndex) => <li key={noteIndex}>{note}</li>)}</ul>
                  {role.publications && (
                    <div className="past-publications">
                      <h3>Published research</h3>
                      <ul>{role.publications.map(publication => (
                        <li key={publication.url}>
                          <div>
                            <div>{publication.title}</div>
                            <span className="past-publication-date">{publication.date}</span>
                          </div>
                          <a href={publication.url} target="_blank" rel="noopener noreferrer"
                            aria-label={`View publication: ${publication.title}`}>View publication</a>
                        </li>
                      ))}</ul>
                    </div>
                  )}
                </div>
              </div></div>
            </article>;
          })}
        </div>
      </section>
    </div>
  </main>;
}
