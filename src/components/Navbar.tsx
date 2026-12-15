import { useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile } from '../profile';

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header">
      <div className="shell header-inner" onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          setIsOpen(false);
          menuButton.current?.focus();
        }
      }}>
        <a href="#home" className="brand" onClick={() => setIsOpen(false)}>
          <span className="brand-mark" aria-hidden="true">UQ</span>
          <span>{profile.name}</span>
        </a>
        <button
          ref={menuButton}
          type="button"
          className="menu-toggle icon-link"
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav
          id="site-navigation"
          className={isOpen ? 'site-nav is-open' : 'site-nav'}
          aria-label="Main navigation"
        >
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setIsOpen(false)}>{label}</a>
          ))}
          <a className="button button-outline resume-link" href={profile.resume} target="_blank" rel="noreferrer">
            Résumé <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
