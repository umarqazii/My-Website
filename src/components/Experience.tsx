const experience = [
  {
    company: 'Veroke',
    arrangement: 'On-site',
    roles: [
      { title: 'Flutter Developer', period: 'Aug 2025 – Present', detail: 'Cross-platform mobile development, Firebase and API integration, and state management.' },
      { title: 'QA Engineer', period: 'May – Jul 2025', detail: 'Manual software testing.' },
      { title: 'Salesforce Developer', period: 'Jan – May 2025', detail: 'Apex, SOQL, Lightning Web Components, and platform integrations.' },
      { title: 'ServiceNow Intern', period: 'Nov – Dec 2024', detail: 'IT service management, scripting, and ServiceNow platform fundamentals.' },
    ],
  },
  {
    company: 'SRS Digital',
    arrangement: 'Remote · Part-time',
    roles: [
      { title: 'Full Stack Web and Mobile Developer', period: 'Jun 2025 – Present', detail: 'Social commerce products using React, Flutter, Node.js, Express, and PostgreSQL.' },
    ],
  },
  {
    company: 'Mugutech',
    arrangement: 'Remote',
    roles: [
      { title: 'Web Development Intern', period: 'Jun – Aug 2024', detail: 'Web development with React, Node.js, Express, MySQL, and Tailwind CSS.' },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section experience-section" aria-labelledby="experience-title">
      <div className="shell split-section">
        <div className="section-head">
          <h2 id="experience-title">Experience<span className="accent">.</span></h2>
          <p>Mobile, full-stack, and enterprise development.</p>
        </div>
        <div className="experience-list">
          <article id="amex-ksa" className="experience-highlight" aria-labelledby="amex-title">
            <p className="eyebrow">Featured experience</p>
            <h3 id="amex-title">American Express Saudi Arabia</h3>
          </article>
          {experience.map(({ company, arrangement, roles }) => (
            <article key={company} className="experience-group">
              <div className="company-name">
                <h3>{company}</h3>
                <p>{arrangement}</p>
              </div>
              <ul className="role-list">
                {roles.map(({ title, period, detail }) => (
                  <li key={title}>
                    <div className="role-heading">
                      <h4>{title}</h4>
                      <p className="role-period">{period}</p>
                    </div>
                    <p>{detail}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
