import { profile } from '../data/content'
import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__big glitch" data-text={`${profile.nameParts[0]} ${profile.nameParts[2]}`} aria-hidden="true">
        {profile.nameParts[0]} {profile.nameParts[2]}
      </p>
      <div className="container container--wide footer__inner">
        <p>&copy; 2027 {profile.name}</p>
        <nav className="footer__links" aria-label="Footer">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="footer__link">
            <Icon name="github" size={15} />
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="footer__link">
            <Icon name="linkedin" size={14} />
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="footer__link">
            <Icon name="mail" size={15} />
            Email
          </a>
          <a href={profile.resume} download className="footer__link">
            <Icon name="download" size={14} />
            Resume
          </a>
        </nav>
        <p className="footer__dev">
          <button
            className="footer__code"
            onClick={() => window.dispatchEvent(new Event('portfolio:terminal'))}
            aria-label="Open developer terminal"
            title="Ctrl + /"
          >
            &lt; / &gt;
          </button>{' '}
          Built with code &amp; curiosity.
        </p>
      </div>
    </footer>
  )
}
