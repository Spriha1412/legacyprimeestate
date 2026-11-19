import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { brand, companyNav, contact, exploreNav, legal, mapLinkUrl, office } from '../../data/site.ts'
import { Logo } from './Logo.tsx'

function LineIcon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

const year = new Date().getFullYear()

function SocialButton({ label, url, children }: { label: string; url: string | null; children: ReactNode }) {
  return (
    <li>
      {url ? (
        <a href={url} className="site-footer__social-link" target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>
          {children}
        </a>
      ) : (
        <span className="site-footer__social-link" role="img" aria-label={label}>
          {children}
        </span>
      )}
    </li>
  )
}

export function Footer() {

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__logo-link" aria-label={`${brand.name}, home`}>
              <Logo className="site-footer__logo" />
            </Link>
            <p className="site-footer__blurb">
              {brand.footerLines[0]}
              <br />
              {brand.footerLines[1]}
            </p>
            <ul className="site-footer__social" aria-label="Social media">
              <SocialButton label="Instagram" url={contact.instagram}>
                <LineIcon>
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </LineIcon>
              </SocialButton>
              <SocialButton label="Facebook" url={contact.facebook}>
                <LineIcon>
                  <path d="M14.5 8.5h2V6h-2c-1.7 0-3 1.3-3 3v1.5H9.5V13H11.5v6h2.5v-6h2l.5-2.5h-2.5V9.2c0-.4.3-.7.7-.7z" fill="currentColor" stroke="none" />
                </LineIcon>
              </SocialButton>
              <SocialButton label="LinkedIn" url={contact.linkedin}>
                <LineIcon>
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M8 10v7M8 7.5v.01M12 17v-7" />
                  <path d="M12 13.2c0-1.8 1.1-3.2 2.8-3.2 1.8 0 2.7 1.2 2.7 3.1V17" />
                </LineIcon>
              </SocialButton>
            </ul>
          </div>

          <nav aria-label="Company">
            <h2 className="site-footer__heading">Company</h2>
            <ul className="site-footer__list">
              {companyNav.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore">
            <h2 className="site-footer__heading">Explore</h2>
            <ul className="site-footer__list">
              {exploreNav.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__contact">
            <h2 className="site-footer__heading">Contact</h2>
            <address className="site-footer__address">
              <ul>
                <li>
                  <a className="site-footer__contact-link" href={mapLinkUrl()} target="_blank" rel="noopener noreferrer">
                    <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
                    <span className="site-footer__contact-text">
                      {office.addressLine}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </a>
                </li>
                {contact.phone ? (
                  <li>
                    <a className="site-footer__contact-link" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
                      <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                      <span className="site-footer__contact-text">{contact.phone}</span>
                    </a>
                  </li>
                ) : null}
                {contact.email ? (
                  <li>
                    <a className="site-footer__contact-link" href={`mailto:${contact.email}`}>
                      <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
                      <span className="site-footer__contact-text">{contact.email}</span>
                    </a>
                  </li>
                ) : null}
                <li className="site-footer__hours">
                  <Clock size={18} strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    {contact.hours.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </span>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <div className="site-footer__bar">
          <div className="site-footer__bar-row">
            <p className="site-footer__copyright">© {year} {brand.name}. All rights reserved.</p>
            <nav aria-label="Legal" className="site-footer__legal">
              <Link to="/privacy" className="site-footer__link">
                Privacy Policy
              </Link>
              <span className="site-footer__legal-rule" aria-hidden="true" />
              <Link to="/terms" className="site-footer__link">
                Terms
              </Link>
            </nav>
          </div>
          {legal.rera || legal.disclaimer ? (
            <div className="site-footer__notes">
              {legal.rera ? <p>RERA Reg. No.: {legal.rera}</p> : null}
              {legal.disclaimer ? <p>{legal.disclaimer}</p> : null}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
