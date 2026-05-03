import AnimateText from '../AnimateText'
import AnimateList from '../AnimateList'

export default function InfoPage() {
  return (
    <main className="info-page">

      {/* Section 1 — Info */}
      <section className="info-section">
        <div className="section-meta">
          <span className="section-number">1.</span>
          <span className="section-label">INFO</span>
        </div>
        <div className="section-content">
          <AnimateText className="section-text">
            A boutique studio specialized in high-end art direction and
            technical execution. We merge design thinking with technical
            rigor to build digital systems that prioritize clarity and craft.
            We care deeply about the finish—delivering award-winning
            work that moves missions forward.
          </AnimateText>
          <div className="info-images">
            <div className="info-image-placeholder" />
            <div className="info-image-placeholder" />
          </div>
        </div>
      </section>

      {/* Section 2 — Offerings */}
      <section className="info-section">
        <div className="section-meta">
          <span className="section-number">2.</span>
          <span className="section-label">OFFERINGS</span>
        </div>
        <div className="section-content">
          <AnimateText className="section-text">
            Delivering premium digital-first identities through minimalist
            craft and strategic interaction. We build meaningful systems
            focused on the details that define world-class standards. We
            build for the long term, ensuring every interaction is precise,
            intentional, and technically future-proof.
          </AnimateText>
          <div className="services-grid">
            <div className="service-col">
              <h4>STRATEGY</h4>
              <AnimateList>
                <li>User Research</li>
                <li>Experience Mapping</li>
                <li>Content Strategy</li>
                <li>Brand Analysis</li>
                <li>Innovation Strategy</li>
                <li>Competitive Analysis</li>
              </AnimateList>
            </div>
            <div className="service-col">
              <h4>VISUAL</h4>
              <AnimateList>
                <li>Concept & Prototyping</li>
                <li>Logo Design & Visual Identity</li>
                <li>Creative Direction</li>
                <li>Website Design</li>
                <li>Interactions & Motion Design</li>
                <li>UX/UI and Product Design</li>
              </AnimateList>
            </div>
            <div className="service-col">
              <h4>EXPERIENCE</h4>
              <AnimateList>
                <li>Front-End Development</li>
                <li>Design Systems</li>
                <li>Ecommerce</li>
                <li>Technical Implementation</li>
                <li>CMS Integration</li>
              </AnimateList>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Team */}
      <section className="info-section">
        <div className="section-meta">
          <span className="section-number">3.</span>
          <span className="section-label">TEAM</span>
        </div>
        <div className="section-content">
          <AnimateText className="section-text">
            A core studio backed by a trusted international collective. We
            scale fluidly, assembling experts for each unique challenge to
            ensure high-fidelity execution and art-directed clarity. It is an
            ecosystem built on shared principles and a commitment to
            doing things exceptionally well.
          </AnimateText>
        </div>
      </section>

      {/* Footer */}
      <footer className="info-footer">
        <div className="footer-top">
          <div className="footer-enquiries">
            <span>FOR PROJECT ENQUIRIES</span>
            <a href="mailto:hello@oddgravity.studio">HELLO@ODDGRAVITY.STUDIO</a>
          </div>
          <div className="footer-connect">
            <span>CONNECT</span>
          </div>
          <div className="footer-social">
            <a href="https://instagram.com" target="_blank">INSTAGRAM</a>
            <a href="https://linkedin.com" target="_blank">LINKEDIN</a>
            <span className="footer-copyright">©2026</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>[ROL] Remote Operating Location: LAG.OS</span>
          <div className="footer-newsletter">
            <span>NEWSLETTER</span>
            <p>Sign up to receive the latest updates and available opportunities from the studio.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Email address" />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </footer>

    </main>
  )
}