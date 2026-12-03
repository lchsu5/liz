import { useRef } from "react";
import pinkWallPhoto from "@/assets/optimized/elizabeth-pink-wall.jpeg";
import cmuLogo from "@/assets/cmu.webp";
import eyLogo from "@/assets/ey.jpg";
import { useOverviewEffects } from "./useOverviewEffects";
import { useHeroPhotoTrail } from "./useHeroPhotoTrail";
import LatestBuild from "./LatestBuild";
import "./OverviewView.css";

const logoPath = (name: string) => `${import.meta.env.BASE_URL}logos/${name}.png`;

const experiences = [
  {
    title: "Ambassador", company: "Google", employment: "Part-time",
    dates: "Aug 2026 – Present", logo: logoPath("google"),
    notes: ["0.003% AR", "Founding Cohort"],
  },
  {
    title: "Campus Lead", company: "Notion", employment: "",
    dates: "Aug 2026 – Present", logo: logoPath("notion"),
    notes: ["1 of 5 CMU campus leads"],
  },
  {
    title: "Sales Development", company: "Workiva", employment: "",
    dates: "Jan 2027 – May 14, 2027", logo: logoPath("workiva"),
    notes: ["Spring 2027 Intern", "Account Intelligence"],
  },
  {
    title: "Product Management Intern", company: "Workiva", employment: "Internship",
    dates: "May 2026 – Aug 2026", logo: logoPath("workiva"),
    notes: [
      "Youngest Intern @ Workiva Summer 2026",
      "Sole Undergraduate PM Intern",
    ],
    project: {
      description: "Contributed to Workiva’s ESRS Transition Agent, which suggests how sustainability reporting teams can update their metrics as European Sustainability Reporting Standards change.",
      url: "https://support.workiva.com/hc/en-us/articles/43941557710868-Prepare-for-revised-European-Sustainability-Reporting-Standards-with-ESRS-Transition-Accelerator",
    },
  },
  {
    title: "Research Assistant, LLM Safety & Evaluation", company: "Carnegie Mellon University", employment: "",
    dates: "Mar 2026 – May 2026", logo: cmuLogo,
    location: "Pittsburgh, Pennsylvania, United States",
    notes: ["Paid Research Assistant Working with Professor Derek Leben on LLM Safety"],
  },
  {
    title: "Management Consulting Intern", company: "EY", employment: "Internship",
    dates: "May 2024 – Aug 2024", logo: eyLogo,
    location: "Orange County, California, United States",
    notes: ["Sustainability, Circular Economy"],
  },
];

export default function OverviewView() {
  const root = useRef<HTMLElement>(null);
  useHeroPhotoTrail(root);
  useOverviewEffects(root);
  return <main ref={root} className="overview-reference">

<div id="bar"></div>

<section id="hero"><div className="stick">
  <div id="ph"><img id="imgP" alt="Elizabeth Hsu" src={pinkWallPhoto} /><div id="ov"></div><div className="hero-photo-trail" aria-hidden="true"></div></div>
  <div className="strip" id="strip"><div className="tr" id="tr2"></div></div>
  <h1 id="hn" className="big">Elizabeth Hsu</h1>
  <div className="hero-caption">
    <div>Business + AI @ Carnegie Mellon</div>
    <p className="hero-opportunities"><strong>Currently searching for Summer 2027 opportunities across PM, AI, Tech, Business, and Sales roles.</strong></p>
  </div>
</div></section>

<section id="contact" className="overview-section" aria-labelledby="contact-heading">
  <div className="overview-section-inner">
  <h2 id="contact-heading" className="overview-section-heading">Get in touch</h2>
  <div className="contact-links">
    <a className="contact-link" href="https://mail.google.com/mail/?view=cm&fs=1&to=lchsu%40andrew.cmu.edu" target="_blank" rel="noopener noreferrer" aria-label="LCHSU@ANDREW.CMU.EDU"><span className="contact-title" aria-hidden="true">LCHSU@ANDREW.CMU.EDU</span></a>
    <a className="contact-link" href="https://linkedin.com/in/lizhhsu" target="_blank" rel="noopener noreferrer" aria-label="LINKEDIN / LIZHHSU"><span className="contact-title" aria-hidden="true">LINKEDIN / LIZHHSU</span></a>
    <a className="contact-link" href="https://elizabeth-hsu-portfolio.lovable.app/" target="_blank" rel="noopener noreferrer" aria-label="AMBASSADOR PORTFOLIO"><span className="contact-title" aria-hidden="true">AMBASSADOR PORTFOLIO</span></a>
  </div>
  </div>
</section>

<LatestBuild />

<section id="experience" className="overview-section" aria-labelledby="experience-heading">
  <div className="overview-section-inner">
    <h2 id="experience-heading" className="overview-section-heading">Experience</h2>
    <div className="experience-grid">
      {experiences.map(experience => (
        <article className="experience-entry" key={`${experience.company}-${experience.title}`}>
          <img className="experience-logo" src={experience.logo} alt={experience.company + " logo"} width="28" height="28" loading="lazy" />
          <div className="experience-copy">
            <header className="experience-header">
              <h3><span className="experience-company">{experience.company}</span><span className="experience-title"> / {experience.title}</span></h3>
              <p className="experience-dates">{experience.dates}</p>
            </header>
            <p className="experience-notes">{experience.notes.join(" / ")}</p>
            {experience.project && (
              <>
                <p className="experience-notes">{experience.project.description}</p>
                <a className="experience-link" href={experience.project.url}>
                  <em>ARTICLE</em>
                </a>
              </>
            )}
          </div>
        </article>
      ))}
    </div>
  </div>
</section>
</main>;
}
