// src/components/Forms/NewsletterForm.tsx

'use client';

import { useState } from 'react';
import styles from './NewsletterForm.module.css';

type Variant = 'default' | 'festival' | 'members';
type Topic = 'general' | 'industry' | 'membership' | 'events';

interface NewsletterFormProps {
  variant?: Variant;
}

const VARIANT_COPY: Record<Variant, { title: string; description: string }> = {
  default: {
    title: 'Stay Connected',
    description:
      'Choose the updates you’d like to receive from Intercultural Media Alliance.',
  },
  festival: {
    title: 'Nexus Festival Updates',
    description:
      'Be the first to hear about festival programming, announcements, and events.',
  },
  members: {
    title: 'Early Access & Membership',
    description:
      'Receive updates about membership opportunities and early access offerings.',
  },
};

const TOPICS: { key: Topic; label: string }[] = [
  { key: 'general', label: 'General Updates' },
  { key: 'industry', label: 'Industry Updates' },
  { key: 'membership', label: 'Membership Updates' },
  { key: 'events', label: 'Events & Programs' },
];

export function NewsletterForm({ variant = 'default' }: NewsletterFormProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  // Used only for default variant
  const [topics, setTopics] = useState<Topic[]>(['general']);

  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');

  function toggleTopic(key: Topic) {
    setTopics((prev) =>
      prev.includes(key)
        ? prev.filter((t) => t !== key)
        : [...prev, key]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');

    // Determine final topics
    let selectedTopics: Topic[];

    if (variant === 'default') {
      selectedTopics = topics.includes('general')
        ? topics
        : ['general', ...topics];
    } else if (variant === 'festival') {
      selectedTopics = ['general', 'events'];
    } else {
      selectedTopics = ['general', 'membership'];
    }

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          topics: selectedTopics,
        }),
      });

      if (!res.ok) throw new Error('Request failed');

      setStatus('success');
      setFirstName('');
      setLastName('');
      setEmail('');
      setTopics(['general']);
    } catch {
      setStatus('error');
    }
  }

  const copy = VARIANT_COPY[variant];

  return (
    <section className={styles.wrapper} data-variant={variant}>
      <h3 className={styles.title}>{copy.title}</h3>
      <p className={styles.description}>{copy.description}</p>

      <form className={styles.form} onSubmit={handleSubmit}>
        {/* Name fields */}
        <div className={styles.nameRow}>
          <input
            type="text"
            placeholder="First name"
            aria-label="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Last name"
            aria-label="Last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <input
          type="email"
          placeholder="Email address"
          aria-label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Topic checkboxes — DEFAULT ONLY */}
        {variant === 'default' && (
          <fieldset className={styles.audiences}>
            {TOPICS.map((topic) => (
              <label key={topic.key} className={styles.checkbox}>
                <input
                  type="checkbox"
                  checked={topics.includes(topic.key)}
                  onChange={() => toggleTopic(topic.key)}
                />
                <span>{topic.label}</span>
              </label>
            ))}
          </fieldset>
        )}

        <button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Submitting…' : 'Join'}
        </button>
      </form>

      {status === 'success' && (
        <p className={styles.success}>You’re on the list.</p>
      )}

      {status === 'error' && (
        <p className={styles.error}>
          Something went wrong. Please try again.
        </p>
      )}

      <p className={styles.note}>
        No spam. Only important updates from Intercultural Media Alliance.
      </p>
    </section>
  );
}