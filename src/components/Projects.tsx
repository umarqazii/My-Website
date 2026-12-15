import { useState } from 'react';
import { ArrowUpRight, FlaskConical } from 'lucide-react';
import whatsyapp from '../assets/icon.png';
import mymovies from '../assets/mymovies.png';
import myresale from '../assets/myresale.png';
import klaimr from '../assets/logo.webp';
import giftcollab from '../assets/giftcollab.png';
import securepass from '../assets/secure_pass.png';
import amex from '../assets/amex.webp';
import { profile } from '../profile';

const filters = ['All projects', 'Mobile', 'Web'] as const;
type Filter = typeof filters[number];

interface Project {
  name: string;
  platforms: Exclude<Filter, 'All projects'>[];
  description: string;
  image?: string;
  links: { label: string; href: string }[];
}

interface FeaturedProject extends Project {
  theme: string;
  category: string;
  tech: string[];
}

const featured: FeaturedProject[] = [
  {
    name: 'Amex KSA',
    platforms: ['Mobile'],
    category: 'Mobile app · Financial services',
    theme: 'amex',
    description: 'The American Express Saudi Arabia app lets cardmembers view transactions and statements, manage their cards, and check their Membership Rewards balance.',
    image: amex,
    tech: ['iOS', 'Android'],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.amex.sa&pcampaignid=web_share' },
      { label: 'App Store', href: 'https://apps.apple.com/pk/app/amex-ksa/id1661825263' },
    ],
  },
  {
    name: 'Wareed Labs',
    platforms: ['Mobile'],
    category: 'Mobile app · Healthcare',
    theme: 'wareed',
    description: 'Patients can book lab tests and manage appointments in the app. I rebuilt Flutter screens and helped bring existing features into the redesign.',
    tech: ['Flutter', 'Dart', 'Firebase', 'GetX'],
    links: [{ label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.wareedlab' }],
  },
  {
    name: 'MyResale',
    platforms: ['Mobile', 'Web'],
    category: 'Web & mobile · Social commerce',
    theme: 'myresale',
    description: 'A platform for Indonesian social commerce sellers. I built web modules for chat and cart and led development of core Flutter screens and flows.',
    image: myresale,
    tech: ['React', 'Flutter', 'Node.js', 'PostgreSQL'],
    links: [{ label: 'Web demo', href: 'https://demo.myresale.id/' }],
  },
  {
    name: 'Klaimr',
    platforms: ['Web'],
    category: 'Web app · Live commerce',
    theme: 'klaimr',
    description: 'A tool that tracks who claimed an item first during a TikTok Live sale. I led full-stack development as the sole developer.',
    image: klaimr,
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    links: [{ label: 'Project site', href: 'https://klaimr.srsdigital.co.id/' }],
  },
];

const personal: Project[] = [
  {
    name: 'WhatsYapp',
    platforms: ['Mobile'],
    description: 'Real-time messaging with media sharing, voice notes, and video calls.',
    image: whatsyapp,
    links: [
      { label: 'Source code', href: `${profile.github}/WhatsYapp-Flutter` },
      { label: 'Video demo', href: 'https://drive.google.com/file/d/1ZWGEGD1n53-_38K6sPReVDaE5Ws9vwW3/view' },
    ],
  },
  {
    name: 'GiftCollab',
    platforms: ['Mobile'],
    description: 'A shared gift registry where guests can contribute toward the same gift.',
    image: giftcollab,
    links: [{ label: 'Source code', href: `${profile.github}/GiftCollab` }],
  },
  {
    name: 'SecurePass',
    platforms: ['Mobile'],
    description: 'An offline-first Flutter password manager with on-device encryption.',
    image: securepass,
    links: [{ label: 'Source code', href: `${profile.github}/Secure-Pass` }],
  },
  {
    name: 'MyMovies',
    platforms: ['Mobile'],
    description: 'A movie tracker with TMDB discovery, watchlists, and an offline library.',
    image: mymovies,
    links: [{ label: 'Source code', href: `${profile.github}/MyMovies-Flutter` }],
  },
];

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.links.map(({ label, href }) => (
        <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={`${label} for ${project.name}`}>
          {label} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All projects');
  const matchesFilter = (project: Project) => filter === 'All projects' || project.platforms.includes(filter);
  const featuredProjects = featured.filter(matchesFilter);
  const personalProjects = personal.filter(matchesFilter);

  return (
    <section id="projects" className="section work-section" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-head work-head">
          <div>
            <h2 id="work-title">Selected work<span className="accent">.</span></h2>
            <p>Production apps and personal projects across mobile and web.</p>
          </div>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" role="status">{featuredProjects.length + personalProjects.length} projects shown</p>
        <div className="featured-grid">
          {featuredProjects.map((project) => (
            <article key={project.name} className="featured-card">
              <div className={`project-art art-${project.theme}`} aria-hidden="true">
                <span className="art-tile">
                  {project.image ? (
                    <img src={project.image} alt="" width={74} height={74} loading="lazy" />
                  ) : (
                    <FlaskConical size={46} strokeWidth={1.8} />
                  )}
                </span>
              </div>
              <div className="featured-body">
                <p className="eyebrow project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="tags" aria-label="Technologies">
                  {project.tech.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>

        {personalProjects.length > 0 && (
          <div className="personal-work">
            <h3>Personal projects</h3>
            <div className="personal-grid">
              {personalProjects.map((project) => (
                <article key={project.name} className="personal-card">
                  <img src={project.image} alt="" width={58} height={58} loading="lazy" />
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.description}</p>
                    <ProjectLinks project={project} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
