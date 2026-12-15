import { Database, Layers, Smartphone } from 'lucide-react';

const skills = [
  { title: 'Mobile', icon: Smartphone, items: 'Flutter, Dart, Firebase, GetX' },
  { title: 'Web & backend', icon: Layers, items: 'React, TypeScript, JavaScript, Node.js, Express, Tailwind CSS' },
  { title: 'Data & tools', icon: Database, items: 'PostgreSQL, MySQL, MongoDB, Git, Figma, Salesforce' },
];

export default function Skills() {
  return (
    <div id="skills" className="skills" aria-labelledby="skills-title">
      <h3 id="skills-title">Technical skills</h3>
      <ul className="skill-list">
        {skills.map(({ title, icon: Icon, items }) => (
          <li key={title}>
            <span className="skill-icon"><Icon size={19} aria-hidden="true" /></span>
            <div>
              <h4>{title}</h4>
              <p>{items}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
