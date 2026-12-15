import { ArrowDownRight, Github, Linkedin, MapPin } from 'lucide-react';
import portrait from '../assets/DP.png';
import { profile } from '../profile';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow identity"><span aria-hidden="true" />{profile.fullName}</p>
          <h1 id="hero-title">I build apps for <em>mobile &amp; web.</em></h1>
          <p className="hero-description">
            I’m a Flutter and full-stack developer building patient-facing apps,
            commerce tools, and the systems behind them. My experience includes work with{' '}
            <a className="hero-experience-link" href="#amex-ksa">Amex KSA</a>.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a className="icon-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <Github size={19} aria-hidden="true" />
            </a>
            <a className="icon-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <Linkedin size={19} aria-hidden="true" />
            </a>
          </div>
        </div>
        <figure className="portrait">
          <div className="portrait-frame">
            <img src={portrait} alt={profile.fullName} width={957} height={929} />
          </div>
          <figcaption><MapPin size={14} aria-hidden="true" />{profile.location}</figcaption>
        </figure>
      </div>
    </section>
  );
}
