import { FormEvent, useState } from 'react';
import { ArrowUpRight, Mail, Phone, Send } from 'lucide-react';
import { profile } from '../profile';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('sending');

    try {
      const response = await fetch('https://formspree.io/f/mojjvlqb', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        setStatus('error');
        return;
      }

      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="shell contact-inner">
        <div className="section-head contact-copy">
          <h2 id="contact-title">Let’s talk<span className="accent">.</span></h2>
          <p>Have a project in mind or want to discuss a role? Send me a message.</p>
          <address className="contact-links">
            <a href={`mailto:${profile.email}`}>
              <Mail size={18} aria-hidden="true" /> {profile.email}
            </a>
            <a href={`tel:${profile.telephone}`}>
              <Phone size={17} aria-hidden="true" /> {profile.phone}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </address>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <fieldset disabled={status === 'sending'} aria-label="Message details">
            <div className="contact-fields">
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" name="name" autoComplete="name" required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="form-field message-field">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows={4} required />
              </div>
            </div>
            <button className="button button-primary" type="submit">
              {status === 'sending' ? 'Sending…' : 'Send message'} <Send size={16} aria-hidden="true" />
            </button>
          </fieldset>
          <div className="form-status" role="status">
            {status === 'success' && <p>Thanks. Your message was sent.</p>}
            {status === 'error' && (
              <p className="form-error">Your message couldn’t be sent. Try again or <a href={`mailto:${profile.email}`}>email me directly</a>.</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
