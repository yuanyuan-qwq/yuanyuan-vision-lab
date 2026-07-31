import Image from "next/image";

const githubProfile = "https://github.com/yuanyuan-qwq";

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <nav className="nav shell" aria-label="Primary navigation">
          <a className="wordmark" href="#top" aria-label="Yuan Yuan — home">
            <span>YY</span>
            <strong>Yuan Yuan</strong>
          </a>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href={githubProfile} target="_blank" rel="noreferrer">
              GitHub <Arrow />
            </a>
          </div>
        </nav>

        <div className="hero-content shell" id="top">
          <div className="hero-copy">
            <p className="eyebrow light">
              <span className="status-dot" aria-hidden="true" />
              ML / Computer Vision Builder
            </p>
            <h1 id="hero-title">
              I build practical{" "}
              <span>computer-vision</span> and machine-learning systems.
            </h1>
            <p className="hero-intro">
              An AI and data builder exploring how intelligent systems can
              understand images, surface patterns, and solve real-world
              problems.
            </p>
            <div className="hero-meta" aria-label="Profile details">
              <span>Kuala Lumpur, Malaysia</span>
              <span>Computer Vision · Machine Learning · Automation</span>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <span aria-hidden="true">↓</span>
              </a>
              <a
                className="button button-ghost"
                href={githubProfile}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Yuan Yuan on GitHub"
              >
                View GitHub <Arrow />
              </a>
            </div>
          </div>

          <div className="vision-console" aria-hidden="true">
            <div className="console-bar">
              <span>VISION_PIPELINE.EXE</span>
              <span>● ● ●</span>
            </div>
            <div className="console-field">
              <div className="target target-one">
                <span>leaf_disease</span>
                <small>0.94</small>
              </div>
              <div className="target target-two">
                <span>growth_stage</span>
                <small>0.88</small>
              </div>
              <div className="scan-line" />
              <span className="coordinate coord-one">x:024 y:086</span>
              <span className="coordinate coord-two">frame 0037</span>
              <div className="crosshair">+</div>
            </div>
            <div className="console-footer">
              <span>MODEL: ACTIVE</span>
              <span>INFERENCE: 42MS</span>
            </div>
          </div>
        </div>
      </section>

      <section className="proof" aria-label="Portfolio snapshot">
        <div className="shell proof-grid">
          <div className="proof-number">
            <strong>35</strong>
            <span>Public repositories</span>
          </div>
          <div className="proof-themes">
            <span>Computer Vision</span>
            <span>Machine Learning</span>
            <span>Data Science</span>
            <span>Mobile Development</span>
          </div>
        </div>
      </section>

      <section className="work section shell" id="work" aria-labelledby="work-title">
        <header className="section-heading">
          <div>
            <p className="eyebrow">Selected work / 01—03</p>
            <h2 id="work-title">Experiments built for the real world.</h2>
          </div>
          <p>
            A selection of projects spanning precision agriculture, predictive
            maintenance, and computational image enhancement.
          </p>
        </header>

        <article className="project project-featured">
          <div className="project-visual tomatrac-visual">
            <div className="visual-label">01 / Precision agriculture</div>
            <Image
              src="/tomatrac-ui.png"
              alt="TomaTrac mobile application screens"
              width="960"
              height="540"
              unoptimized
            />
          </div>
          <div className="project-copy">
            <p className="eyebrow">Featured project</p>
            <h3>TomaTrac</h3>
            <p className="project-lede">
              An AI-powered mobile concept for understanding and managing
              tomato plants—from disease recognition to growth-stage
              classification.
            </p>
            <ul className="tech-list" aria-label="TomaTrac technologies">
              <li>CNN</li>
              <li>YOLO</li>
              <li>NLP</li>
              <li>Fuzzy Logic</li>
            </ul>
            <div className="project-facts">
              <div>
                <span>Purpose</span>
                <strong>Plant health &amp; growth insights</strong>
              </div>
              <div>
                <span>Format</span>
                <strong>AI-enabled mobile experience</strong>
              </div>
            </div>
            <div className="project-links">
              <a
                href="https://github.com/yuanyuan-qwq/TomaTrac"
                target="_blank"
                rel="noreferrer"
              >
                View repository <Arrow />
              </a>
              <a
                href="https://youtu.be/_SMn4LhpHGw?si=aVBkrJA6D6APJMWW"
                target="_blank"
                rel="noreferrer"
              >
                Watch demo <Arrow />
              </a>
            </div>
          </div>
        </article>

        <div className="project-grid">
          <article className="project project-card">
            <div className="engine-visual" aria-hidden="true">
              <div className="visual-label">02 / Predictive maintenance</div>
              <div className="metric-orbit">
                <span>MLP</span>
                <div />
              </div>
              <div className="metric-stack">
                <span>RPM</span>
                <span>Oil pressure</span>
                <span>Coolant temp</span>
              </div>
            </div>
            <div className="card-copy">
              <p className="eyebrow">R · Keras · Neural networks</p>
              <h3>Engine Health Prediction</h3>
              <p>
                A feedforward neural network trained to identify engine
                conditions from operational sensor readings.
              </p>
              <div className="metrics" aria-label="Model results">
                <div>
                  <strong>19,535</strong>
                  <span>rows</span>
                </div>
                <div>
                  <strong>66.65%</strong>
                  <span>accuracy</span>
                </div>
                <div>
                  <strong>83.41%</strong>
                  <span>recall</span>
                </div>
                <div>
                  <strong>76.18%</strong>
                  <span>F1 score</span>
                </div>
              </div>
              <a
                className="text-link"
                href="https://github.com/yuanyuan-qwq/ANN-AUTOMOTIVE-VEHICLES-ENGINE-HEALTH-PREDICTION"
                target="_blank"
                rel="noreferrer"
              >
                View repository <Arrow />
              </a>
            </div>
          </article>

          <article className="project project-card">
            <div className="visionclear-visual">
              <div className="visual-label">03 / Image enhancement</div>
              <figure>
                <Image
                  src="/visionclear-before.png"
                  alt="Hazy road scene before enhancement"
                  width="640"
                  height="360"
                  loading="lazy"
                  unoptimized
                />
                <figcaption>Before</figcaption>
              </figure>
              <figure>
                <Image
                  src="/visionclear-after.png"
                  alt="Road scene after VisionClear enhancement"
                  width="640"
                  height="360"
                  loading="lazy"
                  unoptimized
                />
                <figcaption>After</figcaption>
              </figure>
            </div>
            <div className="card-copy">
              <p className="eyebrow">MATLAB · Image processing</p>
              <h3>VisionClear</h3>
              <p>
                A dehazing pipeline designed to improve clarity, contrast, and
                legibility in outdoor images affected by fog and haze.
              </p>
              <ul className="process-list" aria-label="VisionClear process">
                <li>Multi-Scale Retinex</li>
                <li>Color recovery</li>
                <li>Adaptive gamma</li>
                <li>CLAHE</li>
                <li>Seamless stitching</li>
              </ul>
              <a
                className="text-link"
                href="https://github.com/yuanyuan-qwq/VisionClear-Advanced-Techniques-for-Dehazing-and-Enhancing-Images"
                target="_blank"
                rel="noreferrer"
              >
                View repository <Arrow />
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="about section" id="about" aria-labelledby="about-title">
        <div className="shell about-grid">
          <div>
            <p className="eyebrow light">About / Perspective</p>
            <h2 id="about-title">
              Curious about the moment where data becomes useful.
            </h2>
          </div>
          <div className="about-copy">
            <p>
              I’m Yuan Yuan, an AI and data builder based in Kuala Lumpur. My
              interests sit at the intersection of computer vision, machine
              learning, and practical automation.
            </p>
            <p>
              I enjoy turning algorithms into working systems—whether that
              means teaching a model to recognize plant disease, exploring
              predictive maintenance, or recovering useful detail from a hazy
              image.
            </p>
            <a href={githubProfile} target="_blank" rel="noreferrer">
              See all 35 public repositories <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="skills section shell" id="skills" aria-labelledby="skills-title">
        <header className="section-heading compact">
          <div>
            <p className="eyebrow">Technical toolkit</p>
            <h2 id="skills-title">Methods and tools I work with.</h2>
          </div>
        </header>
        <div className="skill-grid">
          <div className="skill-group">
            <span>01</span>
            <h3>Intelligent systems</h3>
            <p>CNN · YOLO · MLP · NLP · Fuzzy Logic · Supervised Learning</p>
          </div>
          <div className="skill-group">
            <span>02</span>
            <h3>Languages &amp; environments</h3>
            <p>Python · R · MATLAB · Dart · Java · C++ · C# · Jupyter</p>
          </div>
          <div className="skill-group">
            <span>03</span>
            <h3>Applied interests</h3>
            <p>
              Computer Vision · Data Science · Image Processing · Mobile Apps
              · Automation
            </p>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="shell cta-inner">
          <p className="eyebrow light">Continue exploring</p>
          <h2>See what I’m building next.</h2>
          <a
            className="button button-primary"
            href={githubProfile}
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Yuan Yuan on GitHub"
          >
            Visit my GitHub <Arrow />
          </a>
        </div>
      </section>

      <footer>
        <div className="shell footer-inner">
          <span>Yuan Yuan · ML / CV builder</span>
          <span>Kuala Lumpur, Malaysia</span>
        </div>
      </footer>
    </main>
  );
}
