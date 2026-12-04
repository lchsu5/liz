import { useEffect, useRef } from "react";
import cmuCampus from "@/assets/cmucampus.jpeg";
import btgPhoto from "@/assets/btg.jpg";
import tsaPhoto from "@/assets/tsa.jpg";
import foundryPhoto from "@/assets/foundry.jpg";
import communityCollage from "@/assets/community-cmu.jpg";
import "./PresentView.css";


const roles = [
  {
    "company": "Google",
    "dates": "August 2026 - Present",
    "title": "Student Ambassador",
    "team": "Campus Innovation & Developer Engagement",
    "details": [
      "Selected as 1 of 100 ambassadors from 35,000+ applicants for Google’s first U.S. cohort. Reached 450+ students through Gemini and Google AI Studio workshops, demos, and campus events. Built a campus community of 80 Slack members and 165 Instagram followers."
    ]
  },
  {
    "company": "Workiva",
    "dates": "January 2027 - May 2027",
    "title": "Incoming Sales Development Intern",
    "team": "Account Intelligence & Sales Development",
    "details": [
      "Joining Workiva in Spring 2027 to research and segment enterprise accounts, qualify prospects, and support targeted outreach and pipeline development."
    ]
  },
  {
    "company": "Carnegie Mellon University",
    "dates": "September 2026 - Present",
    "title": "Brand and Marketing Ambassador",
    "url": "https://www.instagram.com/reel/DfpizymTHh6/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    "team": "Division of Enrollment Management",
    "details": [
      "Create social content for Carnegie Mellon’s Division of Enrollment Management."
    ]
  },
  {
    "company": "Canva",
    "dates": "August 2026 - Present",
    "title": "Campus Canvassador",
    "team": "Campus Canvassadors Program (United States)",
    "details": [
      "One of two Canva ambassadors at CMU, supporting campus workshops and creative collaborations with student organizations."
    ]
  },
  {
    "company": "Adobe",
    "dates": "August 2026 - Present",
    "title": "Ambassador",
    "team": "Student Ambassador Program",
    "details": [
      "First Adobe ambassador at CMU, helping students explore Adobe tools through workshops, creative events, and student organization collaborations."
    ]
  },
  {
    "company": "Notion",
    "dates": "August 2026 - Present",
    "title": "Campus Lead",
    "team": "Campus Leaders Program",
    "details": [
      "One of five Notion Campus Leads at CMU, helping students use Notion through campus events, student organization partnerships, and templates."
    ]
  },
  {
    "company": "Depop",
    "dates": "February 2024 - Present",
    "title": "Independent E-Commerce Seller",
    "details": [
      "Generated $10,000+ in revenue across 100+ transactions. Manage sourcing, pricing, listings, and fulfillment, earning Gold shipping status and 100+ five-star reviews."
    ]
  }
];
export default function PresentView() {
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.width = `${max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0}%`;
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.documentElement);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => { observer.disconnect(); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <main className="present-reference">
    <div className="present-progress" ref={progress} aria-hidden="true" />

    <div className="present-content">
      <section className="sec appointments" aria-labelledby="present-now">
        <h1 className="lab" id="present-now">Experience</h1>
        <div className="body">{roles.map(role => (
          <article className="role" key={`${role.company}-${role.title}`}>
            <header className="role-header">
              <h2 className="role-company">{role.company}</h2>
              {role.dates && <span className="yr">{role.dates}</span>}
              <p className="role-title">{role.url ? (
                <a href={role.url} target="_blank" rel="noopener noreferrer">{role.title}</a>
              ) : role.title}</p>
            </header>
            {"team" in role && <p className="role-team">{role.team}</p>}
            {role.details.length > 0 && <p className="role-details">{role.details.join(" ")}</p>}
          </article>
        ))}</div>
      </section>
<section id="education" className="sec education" aria-labelledby="education-heading">
  <h2 id="education-heading" className="lab">Education</h2>
  <div className="eb">
    <img id="imgC" alt="Carnegie Mellon campus" src={cmuCampus} loading="lazy" />
    <div className="sh"></div>
    <div className="tx"><h2 className="big">Carnegie Mellon University</h2><p>Tepper School of Business · May 2028 · Pittsburgh, PA</p><p className="dg">B.S. Business Administration, minor in Artificial Intelligence.</p></div>
  </div>
</section>
<section className="sec campus-leadership" aria-labelledby="present-leadership">
  <h2 className="lab" id="present-leadership">Campus leadership</h2>
  <div className="leadership-body"><p className="leadership-intro">Involvement across product, culture, and venture at CMU.</p>
  <div className="cols">
  <article className="lc"><div className="im"><img alt="BTG team" src={btgPhoto} loading="lazy" /></div><div className="bd"><div className="og">Business Technology Group</div><div className="rr"><div><b>Head of Outreach</b> <span className="gl">· 2026–27</span></div><div><b>Product Analyst</b> <span className="gl">· 2025–26</span></div></div><ul><li>Led product strategy and launch for CMUsed, CMU’s peer-to-peer resale marketplace, and owned the roadmap and first release.</li><li>Attracted 2,000+ users in the first week. The marketplace reached $22K in total sales, with about half of listings selling.</li></ul></div></article>
  <article className="lc"><div className="im"><img alt="Taiwanese Student Association team" src={tsaPhoto} loading="lazy" /></div><div className="bd"><div className="og">Taiwanese Student Association</div><div className="rr"><div><b>Public Relations Chair</b> <span className="gl">· 2026–27</span></div><div><b>Freshman Representative</b> <span className="gl">· 2025–26</span></div></div><ul><li>Coordinated Culture Night logistics for 300+ attendees, aligning 20+ student organizations.</li><li>Planned and executed a 40+ person ski trip, managing transportation, budgeting, and ops.</li></ul></div></article>
  <article className="lc"><div className="im"><img alt="Foundry by ScottyLabs team at the CMU sign" src={foundryPhoto} loading="lazy" /></div><div className="bd"><div className="og">Foundry by ScottyLabs</div><div className="rr"><div><b>Talent Subcommittee Chair, Executive Board</b> <span className="gl">· 2026–27</span></div></div><ul><li>Designed a seven-category framework to evaluate founders and startups for accelerator admission.</li><li>Supported founders who collectively raised $11M in venture funding and facilitated introductions to a16z, Sequoia, and Khosla Ventures.</li></ul></div></article>
</div>
  </div>
</section>
      <section className="sec college-life" aria-labelledby="present-community">
        <h2 className="lab" id="present-community">Community @CMU</h2>
        <img className="college-life-gallery" src={communityCollage} alt="A collage of friends, student organizations, and community moments at Carnegie Mellon University" width={2000} height={792} loading="lazy" decoding="async" />
      </section>

    </div>
  </main>;
}

