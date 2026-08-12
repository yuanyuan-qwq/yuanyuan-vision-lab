import Image from "next/image";
import { PortfolioNav } from "./portfolio-nav";
import {
  experience,
  links,
  projects,
  skillGroups,
  supportingExperience,
} from "./portfolio-data";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function ProjectVisual({ visual }: { visual: (typeof projects)[number]["visual"] }) {
  if (visual === "smartstock") {
    return (
      <div className="smartstock-gallery">
        <figure className="smartstock-gallery-primary">
          <Image
            src="/smartstock-dashboard.png"
            alt="SMARTSTOCK analytics dashboard with stock, client, parking, shelf, and restock summaries"
            width={940}
            height={547}
            unoptimized
          />
          <figcaption>Dashboard analytics</figcaption>
        </figure>
        <figure>
          <Image
            src="/smartstock-monitoring.png"
            alt="SMARTSTOCK CCTV monitoring interface showing people counting and parking-space detection"
            width={940}
            height={547}
            unoptimized
          />
          <figcaption>CCTV monitoring</figcaption>
        </figure>
        <figure>
          <Image
            src="/smartstock-inventory.png"
            alt="SMARTSTOCK inventory management interface with product search and stock editing controls"
            width={940}
            height={551}
            unoptimized
          />
          <figcaption>Inventory management</figcaption>
        </figure>
      </div>
    );
  }

  if (visual === "tomatrac") {
    return (
      <div className="tomatrac-gallery">
        <a className="tomatrac-gallery-primary" href="/tomatrac-app-overview.jpg" target="_blank" rel="noreferrer" aria-label="Open the full-size TomaTrac application overview">
          <figure>
            <Image src="/tomatrac-app-overview.jpg" alt="TomaTrac mobile application overview with scan, growth-stage, prediction, and chatbot screens" width={1920} height={1080} unoptimized />
            <figcaption>Mobile product</figcaption>
          </figure>
        </a>
        <a href="/tomatrac-disease-recognition.jpg" target="_blank" rel="noreferrer" aria-label="Open the full-size TomaTrac disease-recognition interface">
          <figure>
            <Image src="/tomatrac-disease-recognition.jpg" alt="TomaTrac disease recognition and plant care interface screens" width={1920} height={1080} unoptimized />
            <figcaption>Disease recognition</figcaption>
          </figure>
        </a>
        <a href="/tomatrac-methodology.jpg" target="_blank" rel="noreferrer" aria-label="Open the full-size TomaTrac methodology poster">
          <figure>
            <Image src="/tomatrac-methodology.jpg" alt="TomaTrac project methodology, modules, results, and target users poster" width={2246} height={2058} unoptimized />
            <figcaption>System methodology</figcaption>
          </figure>
        </a>
        <a className="tomatrac-gallery-training" href="/tomatrac-cnn-training.jpg" target="_blank" rel="noreferrer" aria-label="Open the full-size TomaTrac CNN training evidence">
          <figure>
            <Image src="/tomatrac-cnn-training.jpg" alt="TomaTrac CNN training notebook with dataset examples and learning curves" width={1920} height={1080} unoptimized />
            <figcaption>CNN training</figcaption>
          </figure>
        </a>
        <a className="tomatrac-gallery-training" href="/tomatrac-yolo-training.jpg" target="_blank" rel="noreferrer" aria-label="Open the full-size TomaTrac YOLO training evidence">
          <figure>
            <Image src="/tomatrac-yolo-training.jpg" alt="TomaTrac YOLO training output with tomato detection example" width={1920} height={1080} unoptimized />
            <figcaption>YOLO training</figcaption>
          </figure>
        </a>
      </div>
    );
  }

  if (visual === "visionclear") {
    return (
      <div className="visionclear-pair">
        <figure>
          <Image
            src="/visionclear-before.png"
            alt="Hazy road scene before enhancement"
            width={640}
            height={360}
            unoptimized
          />
          <figcaption>Input</figcaption>
        </figure>
        <figure>
          <Image
            src="/visionclear-after.png"
            alt="Road scene after VisionClear enhancement"
            width={640}
            height={360}
            unoptimized
          />
          <figcaption>Enhanced output</figcaption>
        </figure>
      </div>
    );
  }

  if (visual === "flutter") {
    return (
      <a
        className="project-image project-image-flutter"
        href="/time-management-flutter.jpg"
        target="_blank"
        rel="noreferrer"
        aria-label="Open the full-size Time Management Flutter application interface"
      >
        <figure>
          <Image
            src="/time-management-flutter.jpg"
            alt="Time Management Flutter application screens showing sign-in, focus timer, task creation, and productivity statistics"
            width={1920}
            height={1080}
            unoptimized
          />
          <figcaption>Flutter mobile product</figcaption>
        </figure>
      </a>
    );
  }

  if (visual === "fuzzy") {
    return (
      <div className="fuzzy-gallery">
        <a
          href="/fuzzy-c-means-analysis.png"
          target="_blank"
          rel="noreferrer"
          aria-label="Open the full-size Fuzzy C-Means data preparation report"
        >
          <figure>
            <Image
              src="/fuzzy-c-means-analysis.png"
              alt="Fuzzy C-Means data preparation report with statistics, dataframe summary, correlation matrix, and feature distributions"
              width={1273}
              height={1353}
              unoptimized
            />
            <figcaption>Data preparation</figcaption>
          </figure>
        </a>
        <a
          href="/fuzzy-c-means-modelling.png"
          target="_blank"
          rel="noreferrer"
          aria-label="Open the full-size Fuzzy C-Means modelling and results report"
        >
          <figure>
            <Image
              src="/fuzzy-c-means-modelling.png"
              alt="Fuzzy C-Means modelling and clustered results report with outlier box plots, algorithm steps, and clustered dataframe"
              width={1212}
              height={1142}
              unoptimized
            />
            <figcaption>FCM modelling</figcaption>
          </figure>
        </a>
      </div>
    );
  }

  if (visual === "dijkstra") {
    return (
      <a
        className="project-image project-image-evidence"
        href="/dijkstra-shortest-path.jpg"
        target="_blank"
        rel="noreferrer"
        aria-label="Open the full-size Dijkstra shortest-path project evidence"
      >
        <figure>
          <Image
            src="/dijkstra-shortest-path.jpg"
            alt="Dijkstra shortest-path project evidence showing a weighted data-centre network, matrix conversion, optimal route, and outlier analysis"
            width={1920}
            height={1080}
            unoptimized
          />
          <figcaption>Shortest path analysis</figcaption>
        </figure>
      </a>
    );
  }

  const labels = {
    engine: ["SENSOR INPUT", "NEURAL NETWORK", "ENGINE CONDITION"],
    genetic: ["CCTV OPTIMIZATION", "POPULATION", "FITNESS", "EVOLUTION"],
  }[visual];

  return (
    <div className={`type-visual type-visual-${visual}`} aria-hidden="true">
      <span className="type-visual-kicker">SYSTEM_MAP</span>
      <strong>{labels[0]}</strong>
      <div>
        {labels.slice(1).map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main id="top">
      <a className="skip-link" href="#work">Skip to work</a>
      <section className="hero" aria-labelledby="hero-title">
        <PortfolioNav />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orbit" aria-hidden="true" />
        <div className="hero-content shell">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span aria-hidden="true" /> ML · Computer Vision · Automation
            </p>
            <h1 id="hero-title">
              I turn <em>intelligent models</em> into working systems.
            </h1>
            <p className="hero-intro">
              Lum Fu Yuan (Yuan Yuan) builds practical AI, computer-vision, and
              enterprise software—from model exploration to reliable product delivery.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore case studies</a>
              <a className="button button-secondary" href="#contact">Start a conversation</a>
            </div>
            <p className="hero-location">Kuala Lumpur, Malaysia · Open to AI collaboration</p>
          </div>
          <figure className="pipeline-visual">
            <Image
              src="/vision-pipeline.png"
              alt="Conceptual AI system pipeline showing input, model, and output stages without measured results"
              width={1536}
              height={1024}
              priority
              unoptimized
            />
            <figcaption>Conceptual system map · illustrative, not measured results</figcaption>
          </figure>
        </div>
      </section>

      <section className="work" id="work" aria-labelledby="work-title">
        <div className="signal-strip shell" aria-label="Portfolio highlights">
          <a className="signal-feature" href="#collaboration">
            <span>Featured case study</span>
            <strong>Ransomware Detection Platform</strong>
          </a>
          <a href="#project-tomatrac"><strong>TomaTrac</strong><span>Computer Vision</span></a>
          <a href="#project-smartstock"><strong>SMARTSTOCK</strong><span>ML · Automation</span></a>
          <a href="#project-visionclear"><strong>VisionClear</strong><span>Image Analysis</span></a>
        </div>

        <div className="role-ribbon shell">
          <span className="role-ribbon-mark" aria-hidden="true">01</span>
          <strong>IT Specialist · iFAST</strong>
          <span>Settlement Technology</span>
        </div>

        <article className="collaboration shell" id="collaboration" aria-labelledby="collaboration-title">
          <header className="section-heading">
            <p className="eyebrow">01 / Collaboration spotlight</p>
            <h2 id="collaboration-title">Ransomware Detection Platform</h2>
            <p>
              An end-to-end security demo that connects file inspection and behavioral
              risk prediction with monitoring, analytics, and recovery workflows.
            </p>
          </header>
          <div className="collaboration-grid">
            <figure className="collaboration-image">
              <Image
                src="/ransomware-monitoring.png"
                alt="Ransomware detection monitoring interface showing behavior guard controls and representative session metrics"
                width={1440}
                height={1000}
                unoptimized
              />
              <figcaption>Repository interface · representative UI state, not published results</figcaption>
            </figure>
            <div className="collaboration-copy">
              <p className="collaboration-credit">
                Co-developed by Yuan Yuan and {" "}
                <ExternalLink href={links.collaborator}>SIM WENG JIN</ExternalLink>, AI Agent Engineer.
              </p>
              <ul className="capability-list">
                <li>Static PE-file scanning</li>
                <li>Real-time behavioral monitoring and risk prediction</li>
                <li>Dashboard analytics</li>
                <li>Quarantine and restore workflows</li>
              </ul>
              <p className="tech-line">
                React · TypeScript · Vite · Tailwind · FastAPI · Python · SQLite · Docker · ML notebooks
              </p>
              <div className="inline-links">
                <ExternalLink href={links.ransomware}>View repository</ExternalLink>
                <ExternalLink href={links.collaborator}>SIM WENG JIN on GitHub</ExternalLink>
              </div>
            </div>
          </div>
        </article>

        <section className="project-section shell" aria-labelledby="project-title">
          <header className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">Selected systems / 02—09</p>
              <h2 id="project-title">Applied AI, software, and product work.</h2>
            </div>
            <p>Curated projects spanning computer vision, predictive modelling, clustering, graph algorithms, evolutionary optimization, image processing, and mobile development.</p>
          </header>
          <div className="project-grid">
            {projects.map((project) => (
              <article
                className="project-card"
                id={`project-${project.visual}`}
                key={project.title}
              >
                <ProjectVisual visual={project.visual} />
                <div className="project-card-copy">
                  <p className="project-index">{project.index} / {project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="tag-list" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  {(project.repository || project.demo) && (
                    <div className="inline-links">
                      {project.repository && (
                        <ExternalLink href={project.repository}>View repository</ExternalLink>
                      )}
                      {project.demo && <ExternalLink href={project.demo}>Watch demo</ExternalLink>}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>

      <section className="experience section shell" id="experience" aria-labelledby="experience-title">
        <header className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">Experience</p>
            <h2 id="experience-title">From experimentation to enterprise delivery.</h2>
          </div>
          <p>Hands-on work across production software, applied AI, teaching, and independent client projects.</p>
        </header>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.company}>
              <p className="timeline-period">{item.period}</p>
              <div>
                <p className="timeline-company">{item.company}</p>
                <h3>{item.role}</h3>
                {typeof item.summary === "string" ? (
                  <p>{item.summary}</p>
                ) : (
                  <ul className="experience-details">
                    {item.summary.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                )}
                <ul className="tag-list" aria-label={`${item.company} focus areas`}>
                  {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="supporting-work">
          <p className="eyebrow">Earlier foundations</p>
          {supportingExperience.map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className="education section" id="education" aria-labelledby="education-title">
        <div className="shell education-grid">
          <div>
            <p className="eyebrow">Education & credentials</p>
            <h2 id="education-title">Computer Science, focused on artificial intelligence.</h2>
          </div>
          <article className="education-card">
            <p className="education-period">2021 — 2025</p>
            <h3>BSc Computer Science (Artificial Intelligence)</h3>
            <p>Universiti Teknikal Malaysia Melaka (UTeM)</p>
            <strong>CGPA 3.75 / 4.00</strong>
            <ul>
              <li>AI and computer-vision focus</li>
              <li>Dean’s merit recognition</li>
              <li>Workshop 2 AI project recognition</li>
            </ul>
          </article>
          <div className="credential-card">
            <p className="eyebrow">Résumé-listed credentials</p>
            <ul>
              <li>Power BI</li>
              <li>RapidMiner Machine Learning</li>
              <li>Google Cloud Platform</li>
            </ul>
            <p>Listed as professional learning history; current validation is not implied.</p>
          </div>
        </div>
      </section>

      <section className="about section shell" id="about" aria-labelledby="about-title">
        <figure className="portrait-frame">
          <Image
            src="/yuan-yuan-portrait.jpg"
            alt="Lum Fu Yuan (Yuan Yuan) reading a design book in a bookstore"
            width={393}
            height={551}
            unoptimized
          />
          <figcaption>Curiosity across technology, systems, and design.</figcaption>
        </figure>
        <div className="about-copy">
          <p className="eyebrow">About</p>
          <h2 id="about-title">Lum Fu Yuan (Yuan Yuan)</h2>
          <p className="about-lede">
            I am an AI-focused computer science graduate and IT Specialist who enjoys
            turning exploratory models into software people can actually use.
          </p>
          <p>
            University gave me a strong foundation in artificial intelligence and
            computer vision. My current work at iFAST adds the discipline of enterprise
            delivery, production support, and clear collaboration. Outside work, I keep
            building across AI security, agriculture, image analysis, and mobile products.
          </p>
          <div className="about-facts">
            <span><strong>Based in</strong>Kuala Lumpur, Malaysia</span>
            <span><strong>Current focus</strong>AI systems + enterprise software</span>
            <span><strong>Available for</strong>Outsourcing + AI collaboration</span>
          </div>
        </div>
      </section>

      <section className="skills section" id="skills" aria-labelledby="skills-title">
        <div className="shell">
          <header className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">Technical toolkit</p>
              <h2 id="skills-title">Tools chosen around the problem.</h2>
            </div>
            <p>A practical stack covering models, APIs, enterprise systems, mobile products, and delivery.</p>
          </header>
          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <article key={group.title}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact section" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-grid">
          <div>
            <p className="eyebrow">Contact / New projects</p>
            <h2 id="contact-title">Open to AI outsourcing & collaboration.</h2>
            <p>Have a computer-vision, automation, AI-agent, or software problem to explore? Tell me what you are trying to build.</p>
            <div className="contact-actions">
              <a className="button button-primary" href={links.email}>Email Yuan Yuan</a>
              <ExternalLink href={links.whatsapp}>WhatsApp</ExternalLink>
            </div>
          </div>
          <address className="contact-details">
            <a href={links.email}>yuanyuanitsolution@gmail.com</a>
            <ExternalLink href={links.whatsapp}>WhatsApp</ExternalLink>
            <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={links.github}>GitHub</ExternalLink>
          </address>
        </div>
      </section>

      <footer className="footer shell">
        <a className="wordmark footer-wordmark" href="#top">
          <span className="wordmark-mark" aria-hidden="true">YY</span>
          <strong>Yuan Yuan Vision Lab</strong>
        </a>
        <p>© 2026 Lum Fu Yuan. Models, systems, and thoughtful delivery.</p>
      </footer>
    </main>
  );
}
