import type { CSSProperties } from "react";
import Plx from "@/components/Plx";
import Tilt from "@/components/Tilt";
import Room from "@/components/Room";
import Hero from "@/components/Hero";
import Corridor from "@/components/Corridor";
import Floorplan from "@/components/Floorplan";
import SkillsStudio from "@/components/SkillsStudio";
import Doorway from "@/components/Doorway";

const experiences = [
  { no: "Now Showing", img: "/art/exp-now-showing.jpg", time: "Sep 2026 — Present", title: "Assistant Lecturer", org: "Information Technology Development Management, UII", text: "Marking undergraduate assignments, quizzes, and exams with a steady hand and a consistent eye.", speed: -0.08 },
  { no: "The Lab Floor", img: "/art/exp-lab-floor.jpg", time: "Apr — Aug 2026", title: "Teaching Laboratory Assistant", org: "Information System Development, UII", text: "Sat beside 20 to 30 students per session, debugging live code and clearing project roadblocks as they appeared.", speed: 0.1 },
  { no: "The Numbers Room", img: "/art/exp-numbers-room.jpg", time: "Apr — Aug 2026", title: "Assistant Lecturer", org: "Advanced Mathematics, UII", text: "Graded assignments, quizzes, and exams, keeping the scoring fair and the deadlines honest.", speed: -0.08 },
  { no: "The Quiet Study", img: "/art/exp-first-room.jpg", time: "Apr — Aug 2026", title: "Assistant Lecturer", org: "Sharia Entrepreneurship, UII", text: "Assessed coursework and exams for a Sharia Entrepreneurship class, always inside the deadline.", speed: 0.1 },
  { no: "City Hall Wing", img: "/art/exp-city-hall.jpg", time: "Mar 2026", title: "Full Stack Developer Intern", org: "Dinas Kominfo Statistik Kota Cirebon", text: "Built one feature end to end, interface to backend, for a city government's internal web app, nudging paper routines toward digital ones.", speed: -0.08 },
  { no: "The Power Room", img: "/art/exp-power-room.jpg", time: "Feb 2026", title: "IT Intern", org: "PT PLN (Persero) ULP Cirebon", text: "Traced how work flowed through the unit and looked for places it could move faster.", speed: 0.1 },
  { no: "The Workshop", img: "/art/exp-workshop.jpg", time: "Sep 2025 — Jan 2026", title: "Teaching Laboratory Assistant", org: "Web Application Development, UII", text: "Helped students through hands-on web application labs.", speed: -0.08 },
  { no: "Heart Wing", img: "/art/exp-quiet-study.jpg", time: "Sep — Nov 2024", title: "Research Assistant", org: "Cardiovascular Risk App, UII", text: "Wrote core Android code for a heart-risk prototype, copyrighted in 2024 and later the seed of SehatJantungku.", speed: 0.1 },
  { no: "The First Room", img: "/art/exp-heart-wing.jpg", time: "Feb — Jun 2024", title: "Research Assistant", org: "Serenify, UII", text: "Designed the interface of an Android mental health app for teenagers, made to feel calm and kind, and copyrighted in 2024.", speed: -0.08 },
];

const certs = [
  { cls: "s1", img: "/certs/cept.jpg", t: "Certificate of English Proficiency Test (CEPT)", s: "Cilacs UII · Jun 2026", speed: -0.2, rot: -3 },
  { cls: "s2", img: "/certs/cybersecurity.jpg", t: "Foundations of Cybersecurity", s: "Google · Jan 2026", speed: 0.14, rot: 3 },
  { cls: "s3", img: "/certs/data-science.jpg", t: "Belajar Dasar Data Science", s: "Dicoding Indonesia · Dec 2024", speed: -0.1, rot: 2 },
  { cls: "s4", img: "/certs/web-programming.jpg", t: "Belajar Dasar Pemrograman Web", s: "Dicoding Indonesia · Jan 2025", speed: 0.24, rot: -4 },
  { cls: "s5", img: "/certs/google-cloud.jpg", t: "Belajar Dasar Google Cloud", s: "Dicoding Indonesia · Jan 2025", speed: -0.24, rot: 4 },
  { cls: "s6", img: "/certs/data-viz.jpg", t: "Belajar Dasar Visualisasi Data", s: "Dicoding Indonesia · Jan 2025", speed: 0.18, rot: -2 },
];

type Project = { art: string; no: string; t: string; meta: string; p: string; tags: string[]; href: string };

const projects: Project[] = [
  { art: "pv1", no: "101", t: "SuperApp Student Gateway", meta: "Web · 2026", p: "Microservices superapp uniting course, micro-credential, and thesis title recommenders behind one gateway.", tags: ["Next.js", "FastAPI", "NGINX", "Docker Compose", "PostgreSQL", "Redis", "PocketBase"], href: "https://github.com/rapsz30/superapp-gateway" },
  { art: "pv2", no: "102", t: "Widata", meta: "Web · 2026", p: "Village population database with family cards, social aid, BPJS records, and role-based regional access.", tags: ["Next.js", "React", "Prisma", "PostgreSQL", "Neon"], href: "https://widata.vercel.app/" },
  { art: "pv3", no: "103", t: "SIPENAS", meta: "Web · 2026", p: "Letter management for offices: automatic numbering, incoming and outgoing agendas, and a monitoring dashboard.", tags: ["React", "Node.js", "Express", "SQL"], href: "https://github.com/rapsz30/Sipenas---Sistem-Pengelolaan-Nomor-dan-Agenda-Surat" },
  { art: "pv4", no: "104", t: "CoblosIn", meta: "Blockchain · 2026", p: "E-voting for student organizations: tamper-proof ballots and smart contract vote counting.", tags: ["Solidity", "Remix IDE"], href: "https://github.com/rapsz30/CoblosIn" },
  { art: "pv5", no: "105", t: "SehatJantungku", meta: "Mobile · 2025", p: "Heart health companion: risk scoring, personalized diet plans, gamified habits, and an AI chatbot.", tags: ["Kotlin", "Jetpack Compose", "Android Studio"], href: "https://linktr.ee/sehatjantungku" },
  { art: "pv6", no: "106", t: "The Fox's Journey: Gem Hunters", meta: "Game · 2025", p: "2D adventure platformer: collect gems, explore interactive levels, and beat a final quiz.", tags: ["Unity", "C#"], href: "https://github.com/rapsz30/The-Fox-Journey-Game" },
  { art: "pv7", no: "107", t: "Population Data Recording System", meta: "Web · 2025", p: "Civil registry system for resident data and certificate records, guided by an AI chatbot.", tags: ["PHP", "JavaScript", "CSS", "SQL"], href: "https://github.com/cahyalintanglangitan/Kependudukan" },
  { art: "pv8", no: "108", t: "NutrivIT", meta: "Web · 2025", p: "AI nutrition management: complaint trends, live dashboards, sales reports, and an LLM chatbot.", tags: ["PHP", "JavaScript", "CSS", "SQL"], href: "https://github.com/cahyalintanglangitan/NutrivIT-Project" },
  { art: "pv9", no: "109", t: "Cardiovascular Risk App", meta: "Mobile · 2025*", p: "Estimates 10-year cardiovascular disease risk using the BMI-based Framingham model.", tags: ["Kotlin", "XML", "Android Studio"], href: "https://bit.ly/40iNDDH" },
  { art: "pv10", no: "110", t: "SAKTI", meta: "Web · 2025*", p: "Decision support for choosing food-security villages in Yogyakarta, ranked with SAW and TOPSIS.", tags: ["React", "Vercel"], href: "https://v0-sistem-pendukungkeputusan-sigma.vercel.app/" },
  { art: "pv11", no: "111", t: "WeTrack", meta: "Web · 2024", p: "House arrest monitoring with real-time location tracking, officer dashboards, and role-based access.", tags: ["PHP", "Node.js", "Bootstrap", "Docker"], href: "https://github.com/nikoyogapranata/wetrack" },
  { art: "pv12", no: "112", t: "Serenify", meta: "UI/UX Prototype · 2023*", p: "Teen mental health app concept with mood tracking, psychological tests, and counseling.", tags: ["Figma"], href: "https://bit.ly/4qMrk46" },
];
const featured = projects.slice(0, 3);
const hall = projects.slice(3);

const reel = [
  ["Dec 2025 — Oct 2026", "Hacker Programmer Community, GDG on Campus UII", "Wrote code alongside designers, so every feature had a face before it had a deadline.", "m1"],
  ["Sep 2025 — Jan 2026", "Head of Academic Affairs, HMIF LEM FTI UII", "Ran the academic programs for informatics students, from knowledge-sharing sessions to growth initiatives.", "m2"],
  ["Jan — Oct 2025", "Hipster UI/UX Community, GDG on Campus UII", "Kept the community's visuals consistent and polished, and walked away with the title of Best Hipster.", "m3"],
  ["Sep 2024", "Staff, Humtransi Division, PETA FTI UII", "Handled logistics and participant flow for the faculty's new student orientation.", "m4"],
  ["Dec 2023 — Jan 2024", "Head of PDD Division, UNIVDAY SMAN 3 Cirebon", "Led the visuals, documentation, and publications for a school university expo, from first plan to opening day.", "m1"],
  ["Sep 2020 — Jun 2021", "Member, Forum OSIS Jawa Barat", "Where the organizing habit started, as part of a province-wide student council network.", "m2"],
];

const skills: [string, string, number, string][] = [
  ["Frontend & Backend Web Development", "#d2401e", 95, "End-to-end web applications from interface to backend logic."],
  ["English", "#e0a526", 90, "Technical writing, documentation, and conference presentation."],
  ["UI/UX Design", "#3f6b52", 88, "Calm, usable interfaces, visual consistency, and prototyping."],
  ["Database Management", "#2d4a7a", 85, "Schema design, querying, and structured data modeling."],
  ["Machine Learning Development", "#7a3b5e", 82, "Recommender systems and applied predictive modeling."],
  ["Mobile App Development", "#14110f", 80, "Android prototypes for health and mental-health applications."],
  ["System Architecture", "#8a7f6a", 78, "Integrating standalone modules into microservice architectures."],
  ["REST API Development", "#c76b4a", 75, "Clean endpoints connecting client apps and backend services."],
];


const socials: [string, string][] = [
  ["LinkedIn", "https://www.linkedin.com/in/mohamad-rafi-hendryansah"],
  ["GitHub", "https://github.com/rapsz30"],
  ["Instagram", "https://instagram.com/r.hendryansah"],
];

const Head = ({ no, title, accent, note }: { no: string; title: string; accent: string; note?: string }) => (
  <Plx as="header" className="room-head" speed={-0.06}>
    <p className="eyebrow">Room {no}</p>
    <h2>{title} <em>{accent}</em></h2>
    {note && <p className="curator">{note}</p>}
  </Plx>
);
const No = ({ n }: { n: string }) => <Plx className="room-no" speed={0.45} rot={-8} scale={0.15}>{n}</Plx>;

export default function Page() {
  return (
    <main>
      <Floorplan />
      <Hero />
      <Corridor />

      <Doorway from="dark" to="light" no="I" title="About Me" />
      {/* I */}
      <Room id="about" className="room--wall">
        <No n="I" />
        <div className="wrap about-grid">
          <Tilt className="portrait" speed={-0.14} rot={-3} max={12}>
            <figure className="frame">
              <div className="matt"><img src="/rafi.jpg" alt="Portrait of Rafi" className="photo" /></div>
              <figcaption className="label">
                <b>The Artist, On Site</b>
                <span>Photograph, caught mid-conference ICICyTA</span>
                
                <i className="acc-no">No. 001</i>
              </figcaption>
            </figure>
          </Tilt>
          <Plx className="wall-text" speed={0.1}>
            <p className="eyebrow">Artist Statement</p>
            <h2>I look for the <em>problem</em>, then fuss over its shape.</h2>
            <p className="lead">I'm Mohamad Rafi Hendryansah, an Informatics student at UII who treats code as a medium and real problems as raw material. I'm drawn to the backend and system architecture, the hidden frame that keeps a work standing. Every piece here began as a small frustration. I sketched it, broke it, rebuilt it, and stopped only when someone could pick it up and use it. Some turned into health apps, others into public service tools and dashboards. The games are where my brain goes to play.</p>
            
            <dl className="facts">
              <div><dt>Studying at</dt><dd>UII</dd></div>
              <div><dt>Focus</dt><dd>Apps · Backend · Web</dd></div>
              <div><dt>Current GPA</dt><dd>3.83</dd></div>
            </dl>
          </Plx>
        </div>
      </Room>

      <Doorway from="light" to="dark" no="II" title="Work Experience" />
      {/* II */}
      <Room id="experience" className="dark">
        <No n="II" />
        <div className="wrap">
          <Head no="II" title="Work" accent="Experience" note="Arranged chronologically, newest first. Each panel is one room of the show." />
          <div className="panels">
            {experiences.map((x) => (
              <Plx key={x.no} className="panel reveal" speed={x.speed}>
                <Plx className="panel-art-wrap" speed={-0.1} rot={2}><img src={x.img} alt={`${x.no} — ${x.org}`} className="panel-art-img" /></Plx>
                <Plx className="label" speed={0.12}>
                  <i className="acc-no">{x.no}</i>
                  <time>{x.time}</time>
                  <h3>{x.title}</h3>
                  <span className="org">{x.org}</span>
                  <p>{x.text}</p>
                </Plx>
              </Plx>
            ))}
          </div>
        </div>
      </Room>

      <Doorway from="dark" to="light" no="III" title="Formal Education" />
      {/* III */}
      <Room id="education" className="room--wall">
        <No n="III" />
        <div className="wrap">
          <Head no="III" title="Formal" accent="Education" />
          <div className="edu">
            <Tilt speed={-0.2} rot={6} max={14}><img src="/art/edu-uii.jpg" alt="Universitas Islam Indonesia" className="edu-big edu-img" /></Tilt>
            <div className="edu-list">
              <Plx className="label big reveal" speed={0.08}>
                <i className="acc-no">Current</i><time>2023 — Present</time>
                <h3>Universitas Islam Indonesia</h3><span className="org">Informatics · Current GPA 3.83</span>
                <p>Focus areas: information systems, software development, backend architecture, and project-based learning.</p>
              </Plx>
              <Plx className="label big reveal" speed={-0.06}>
                <i className="acc-no">Previously</i><time>2020 — 2023</time>
                <h3>SMAN 3 Cirebon</h3><span className="org">Final Grade: 90.64</span>
                <p>Activities and societies: IT Staff, OSIS · Head of the Student Representative Council (MPK) · Head of Speech Division, SEE</p>
              </Plx>
            </div>
          </div>
        </div>
      </Room>

      <Doorway from="light" to="dark" no="IV" title="Licenses & Certifications" />
      {/* IV */}
      <Room id="certs" className="dark">
        <No n="IV" />
        <div className="wrap">
          <Head no="IV" title="Licenses &amp;" accent="Certifications" note="Salon style — hung tight from floor to ceiling. Hover to tilt." />
          <div className="salon">
            {certs.map((c) => (
              <Tilt key={c.cls} className={`${c.cls} reveal`} speed={c.speed} rot={c.rot} max={14}>
                <figure className="cert">
                  <img src={c.img} alt={c.t} className="cert-img" />
                  <figcaption><b>{c.t}</b><span>{c.s}</span></figcaption>
                </figure>
              </Tilt>
            ))}
          </div>
        </div>
      </Room>

      <Doorway from="dark" to="light" no="V" title="Main Gallery · Selected Works" />
      {/* V */}
      <Room id="projects" className="room--wall room--projects">
        <No n="V" />
        <div className="wrap"><Head no="V · Main Gallery" title="Selected" accent="Works" /></div>
        {featured.map((p, i) => {
          const w = ["w1", "w2", "w3"][i];
          const label = (
            <Plx className="label side" speed={0.2} rot={w === "w2" ? 2 : -2}>
              <i className="acc-no">No. {p.no}</i>
              <h3>{p.t}</h3>
              <span className="org">{p.meta}</span>
              <p>{p.p}</p>
              <div className="tags">{p.tags.map((t) => <u key={t}>{t}</u>)}</div>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="lnk">View work →</a>
            </Plx>
          );
          const fig = (
            <Tilt className="work-fig" speed={[-0.2, -0.16, -0.22][i]} rot={w === "w2" ? 2 : -2} scale={0.04} max={7}>
              <figure className="frame huge">
                <div className="matt"><div className={`art cover ${p.art}`}><span className="cover-no">{p.no}</span></div></div>
              </figure>
            </Tilt>
          );
          return (
            <article key={p.no} className={`work ${w}`}>
              {w === "w2" ? <>{label}{fig}</> : <>{fig}{label}</>}
            </article>
          );
        })}

        <div className="wrap">
          <div className="hall-head">
            <p className="eyebrow">The Long Hall</p>
            <h3>More works, hung <em>side by side.</em></h3>
          </div>
          <div className="hall">
            {hall.map((p, i) => (
              <Tilt key={p.no} className="hall-item reveal" speed={[-0.06, 0.08, -0.02][i % 3]} rot={[-1.5, 1, -0.5][i % 3]} max={10}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="hall-link">
                  <figure className="frame">
                    <div className="matt"><div className={`art cover ${p.art}`}><span className="cover-no">{p.no}</span></div></div>
                  </figure>
                  <div className="label">
                    <i className="acc-no">No. {p.no}</i>
                    <h3>{p.t}</h3>
                    <span className="org">{p.meta}</span>
                    <p>{p.p}</p>
                    <div className="tags">{p.tags.map((t) => <u key={t}>{t}</u>)}</div>
                    <span className="lnk">View work →</span>
                  </div>
                </a>
              </Tilt>
            ))}
          </div>
        </div>
      </Room>

      <Doorway from="light" to="dark" no="VI" title="Volunteering & Organizations" />
      {/* VI */}
      <Room id="volunteering" className="dark">
        <No n="VI" />
        <div className="wrap">
          <Head no="VI" title="Volunteering &amp;" accent="Organizations" />
          <ul className="reel">
            {reel.map(([yr, t, p, m], i) => (
              <Plx as="li" key={t} className="reveal" speed={i % 2 ? 0.06 : -0.06}>
                <span className="yr">{yr}</span>
                <div><h3>{t}</h3><p>{p}</p></div>
                <Plx as="span" className={`art mini ${m}`} speed={0.2} rot={30} />
              </Plx>
            ))}
          </ul>
        </div>
      </Room>

      <Doorway from="dark" to="light" no="VII" title="The Painter's Studio · Skills" />
      {/* VII */}
      <SkillsStudio skills={skills} />

      <Doorway from="light" to="dark" no="VIII" title="Honors, Awards & Publications" />
      {/* VIII */}
      <Room id="honors" className="dark">
        <No n="VIII" />
        <div className="wrap">
          <Head no="VIII" title="Honors, Awards &amp;" accent="Publications" />
          <div className="trophy">
            <Tilt className="reveal tr-award" speed={-0.1} rot={-1.5} max={8}>
              <article className="award">
                <div className="medal" aria-hidden><span>2<sup>nd</sup></span></div>
                <div className="award-body">
                  <i className="acc-no">Award · 2026</i>
                  <span className="award-kicker">Hackathon · Second Place, Artificial Intelligence Track</span>
                  <h3>Angel Innovation Hackathon</h3>
                  <p>Team StudentGateway placed second in the Artificial Intelligence track with a working product built inside the hackathon window.</p>
                </div>
              </article>
            </Tilt>

            <Tilt className="reveal tr-cert" speed={0.04} rot={1} max={8}>
              <article className="achv">
                <div className="achv-gstrip" aria-hidden><i /><i /><i /><i /></div>
                <div className="achv-inner">
                  <div className="achv-top">
                    <div className="achv-gdg">
                      <svg viewBox="0 0 48 28" className="gdg-mark" aria-hidden>
                        <path d="M16 4 4 14l12 10" stroke="#4285F4" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        <path d="M16 4 6 12.5" stroke="#EA4335" strokeWidth="4.5" strokeLinecap="round" fill="none" />
                        <path d="M32 4 44 14 32 24" stroke="#34A853" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        <path d="M32 4 42 12.5" stroke="#FBBC05" strokeWidth="4.5" strokeLinecap="round" fill="none" />
                      </svg>
                      <div>
                        <b>Google Developer Groups</b>
                        <span>on Campus · UII</span>
                      </div>
                    </div>
                    <span className="achv-year">2025</span>
                  </div>

                  <div className="achv-body">
                    <span className="achv-kicker">Certificate of Achievement</span>
                    <span className="achv-presented">Awarded to Mohamad Rafi Hendryansah for</span>
                    <h3>Best Hipster</h3>
                    <p>Hipster UI/UX Community · Visual &amp; Product Design Excellence</p>
                  </div>

                  <div className="achv-foot">
                    <div className="achv-sig">
                      <i aria-hidden />
                      <span>GDG on Campus UII · 2025</span>
                    </div>
                    <div className="achv-badge" aria-hidden>
                      <span>★</span>
                      <small>2025</small>
                    </div>
                  </div>
                </div>
              </article>
            </Tilt>

            <Tilt className="reveal tr-pub" speed={0.12} rot={1.5} max={8}>
              <article className="manuscript">
                <div className="ms-head">
                  <span>Publication · International Conference Paper</span>
                  <span>2026</span>
                </div>
                <h3>From Standalone to Microservices: An Empirical Evaluation of Integrating Course, Micro-Credential, and Thesis Title Recommenders</h3>
                <div className="ms-lines" aria-hidden><i /><i /><i /><i /><i /></div>
                <p className="ms-venue">The 6th ICICyTA — International Conference on Intelligent Cybernetics Technology &amp; Applications 2026</p>
              </article>
            </Tilt>

            {[
              ["Cardiovascular Risk Assessment Application", "Mobile health · Android"],
              ["Serenify Mental Health Application", "Teen mental health · Android"],
            ].map(([t, s], i) => (
              <Tilt key={t} className={`reveal tr-seal tr-seal-${i + 1}`} speed={[-0.04, 0.06][i]} max={10}>
                <article className="seal-card">
                  <div className="seal" aria-hidden>©</div>
                  <div>
                    <span className="seal-kicker">Copyright Registration · 2024</span>
                    <h3>{t}</h3>
                    <span className="seal-sub">{s}</span>
                  </div>
                </article>
              </Tilt>
            ))}
          </div>
        </div>
      </Room>

      <Doorway from="dark" to="red" no="IX" title="Exit" />
      {/* IX */}
      <Room as="footer" id="connect" className="room--exit">
        <No n="IX" />
        <Plx className="exit-art art" speed={-0.3} rot={40} />
        <div className="wrap exit-inner">
          <p className="eyebrow">Exit</p>
          <h2>Thanks for <em>visiting.</em><br />Let's talk.</h2>
          <p className="curator">The guestbook is open — leave a message, an offer, or just a hello.</p>
          <a className="mail" href="mailto:rafihendryansyah26@gmail.com">rafihendryansyah26@gmail.com <span>→</span></a>
          <ul className="socials">
            {socials.map(([label, href]) => (
              <li key={label}><a href={href} target="_blank" rel="noopener noreferrer">{label}<span>↗</span></a></li>
            ))}
          </ul>
          <div className="colophon">
            <span>© 2026 Rafi</span>
            <span>Built with Next.js & 2 shots espresso</span>
            <a href="#entrance">Back to start ↑</a>
          </div>
        </div>
      </Room>
    </main>
  );
}
