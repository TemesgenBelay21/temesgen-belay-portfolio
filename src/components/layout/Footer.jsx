import { Link } from 'react-router-dom'
import { contactLinks, footerContactIds, nav, site } from '../../data/site'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const channels = footerContactIds.map((id) => contactLinks.find((c) => c.id === id))

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__about">
          <p className="footer__name">{site.name}</p>
          <p className="footer__title">{site.title}</p>
          <p className="footer__tagline">{site.tagline}</p>
        </div>

        <nav className="footer__col" aria-label="Footer">
          <p className="footer__heading">Explore</p>
          <ul>
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <p className="footer__heading">Get in touch</p>
          <ul>
            {channels.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  {item.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer__bar">
        <p>© {YEAR} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
