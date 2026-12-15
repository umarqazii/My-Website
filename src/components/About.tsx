import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { profile } from '../profile';
import Skills from './Skills';

export default function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="shell split-section about-inner">
        <div className="about-copy">
          <div className="section-head">
            <h2 id="about-title">About me<span className="accent">.</span></h2>
          </div>
          <p>
            I’m a software developer based in Islamabad. At Veroke, I build cross-platform apps
            with Flutter. At SRS Digital, I work across mobile, web, and backend code.
          </p>
          <p>
            My work spans healthcare and social commerce, from updating the patient experience
            in Wareed Labs to building seller workflows in MyResale and Klaimr.
          </p>
          <div className="education">
            <span className="skill-icon"><GraduationCap size={21} aria-hidden="true" /></span>
            <div>
              <h3>BS in Computer Science</h3>
              <p>FAST-NUCES, Islamabad · 2020–2024</p>
            </div>
          </div>
          <a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">
            View my résumé <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <Skills />
      </div>
    </section>
  );
}
