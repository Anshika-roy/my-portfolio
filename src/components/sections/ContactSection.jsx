import { useEffect, useMemo, useRef, useState } from 'react';
import { CONTACT_DATA } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap } from '../../utils/gsapConfig';
import { GreenhousePortal } from '../garden/GreenhousePortal';
import { SectionShell } from './SectionShell';
import './ContactSection.css';

const TOPICS = [
  { id: 'opportunity', label: 'Internship / Role', subject: 'Software / AI-ML Opportunity' },
  { id: 'collab', label: 'Project Collab', subject: 'Technical Project Collaboration' },
  { id: 'hello', label: 'Say Hello', subject: 'Hello from your Enchanted Garden Portfolio' },
];

/**
 * Section 8: Contact — The Enchanted Greenhouse Post Portal.
 * Pairs an interactive moonlit conservatory portal on the left with a
 * recruiter-ready Post Desk (verified email copy + honest mailto handoff) on the right.
 */
export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState(TOPICS[0].id);
  const [noteDraft, setNoteDraft] = useState('');

  const bodyRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const selectedTopic =
    TOPICS.find((t) => t.id === selectedTopicId) || TOPICS[0];

  const mailtoHref = useMemo(() => {
    const params = new URLSearchParams();
    params.set('subject', selectedTopic.subject);
    if (noteDraft.trim()) {
      params.set('body', noteDraft.trim());
    }
    return `mailto:${CONTACT_DATA.email}?${params.toString()}`;
  }, [selectedTopic.subject, noteDraft]);

  useEffect(() => {
    const container = bodyRef.current;
    if (!container || prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          once: true,
        },
      });

      tl.from('.portal-stage', {
        y: 20,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }).from(
        '.contact-post-desk',
        {
          x: 18,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.14
      );
    }, container);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${CONTACT_DATA.email}`;
    }
  };

  return (
    <SectionShell
      id="contact"
      eyebrow={CONTACT_DATA.eyebrow}
      title={CONTACT_DATA.title}
      subtitle={CONTACT_DATA.subtitle}
      butterflyAccent="lavender"
    >
      <div className="contact-sanctuary" ref={bodyRef}>
        <div className="contact-portal-grid">
          <div className="contact-portal-col">
            <GreenhousePortal
              isDispatched={copied}
              selectedTopic={selectedTopic.label}
              onTriggerCopy={handleCopyEmail}
              reducedMotion={prefersReducedMotion}
            />
          </div>

          <aside
            className="glass-panel contact-post-desk"
            aria-label="Direct contact channels and mailto composer"
          >
            <div className="contact-post-desk__header">
              <span className="contact-status-badge">Conservatory Post Desk</span>
              <h3 className="contact-post-desk__heading">
                Send a message across the lake
              </h3>
              <p className="contact-post-desk__email-row">
                Direct email:{' '}
                <a href={`mailto:${CONTACT_DATA.email}`} className="text-link">
                  {CONTACT_DATA.email}
                </a>
              </p>
            </div>

            <div className="contact-primary-actions">
              <button
                type="button"
                className="contact-btn contact-btn--primary"
                onClick={handleCopyEmail}
              >
                {copied ? 'Email Copied ✦' : 'Copy Email'}
              </button>

              <a href={mailtoHref} className="contact-btn">
                Open Email App ↗
              </a>

              {CONTACT_DATA.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-btn"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>

            <span className="sr-only" aria-live="polite">
              {copied ? 'Email copied to clipboard.' : ''}
            </span>

            {/* Honest Mailto Preset Draft Builder */}
            <div className="contact-draft-box">
              <div className="contact-draft-box__top">
                <span className="contact-draft-box__label">Quick Topic Preset</span>
                <span className="contact-draft-box__note">
                  Opens your email client &middot; no server form
                </span>
              </div>

              <div className="contact-topic-pills" role="group" aria-label="Select email topic">
                {TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    aria-pressed={selectedTopicId === topic.id}
                    className={`contact-topic-pill ${
                      selectedTopicId === topic.id ? 'is-active' : ''
                    }`}
                    onClick={() => setSelectedTopicId(topic.id)}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>

              <label htmlFor="contact-note-draft" className="sr-only">
                Optional short note for your email draft
              </label>
              <textarea
                id="contact-note-draft"
                className="contact-draft-input"
                rows={2}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Optional note to pre-fill your email client..."
              />

              <div className="contact-draft-footer">
                <a href={mailtoHref} className="contact-draft-launch">
                  Compose &ldquo;{selectedTopic.label}&rdquo; Email ↗
                </a>
                <a href="#entrance" className="contact-return-top">
                  Return to Entrance ↑
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </SectionShell>
  );
}
