import { profile } from "../data/portfolio.js";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="wrap">
          <div className="footer__sections">
            {/* Branding Section */}
            <div className="footer__section footer__branding">
              <div className="footer__logo">
                <h3>Saad Ahmed</h3>
                <p className="footer__role">Full-Stack Engineer & AI Systems Builder</p>
              </div>
              <p className="footer__desc">
                Designing systems where agents reason, retrieve, and act.
              </p>
            </div>

            {/* Quick Links */}
            <div className="footer__section">
              <h4 className="footer__heading">Navigation</h4>
              <ul className="footer__links">
                <li><a href="#top">Home</a></li>
                <li><a href="#work">Projects</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="footer__section">
              <h4 className="footer__heading">Connect</h4>
              <div className="footer__socials">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="footer__social-link" title="LinkedIn">
                  <span>in</span>
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="footer__social-link" title="GitHub">
                  <span>gh</span>
                </a>
                <a href={`mailto:${profile.email}`} className="footer__social-link" title="Email">
                  <span>@</span>
                </a>
                <a href={`tel:${profile.phone}`} className="footer__social-link" title="Phone">
                  <span>📱</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer__divider"></div>
          <div className="footer__bottom">
            <div className="footer__credits">
              <span>© {currentYear} Saad Ahmed. All rights reserved.</span>
              <span className="footer__dot">•</span>
              <span className="footer__built">Built with React, Three.js & Love</span>
            </div>
            <div className="footer__badge">
              <span className="footer__status">🟢 Available for opportunities</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
