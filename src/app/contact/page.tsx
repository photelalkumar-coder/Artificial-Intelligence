'use client';

import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Platform Support');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [ticketId, setTicketId] = useState('');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit inquiry.');
      } else {
        setTicketId(data.ticketId);
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch {
      setError('Network error while sending message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            Get in Touch
          </span>
          <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
            Contact Our Team
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Have questions about AI integration, clinical partnerships, or platform feedback? Send us
            a message using the validated contact form. Note: Do not send personal medical emergencies
            through this form.
          </p>

          <div className="glass-card space-y-4 p-6 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-cyan-500" />
              <span>care@aihealthcare.example</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-cyan-500" />
              <span>+91 (800) 555-0194 (Demo Desk)</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-cyan-500" />
              <span>Bengaluru · San Francisco</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="glass-card p-6 sm:p-8">
            {ticketId ? (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
                <h2 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                  Inquiry Received
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Reference Ticket: <span className="font-mono font-semibold">{ticketId}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setTicketId('')}
                  className="btn-secondary mt-5"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                {error && (
                  <p role="alert" className="rounded-xl bg-rose-500/15 px-4 py-2.5 text-xs font-medium text-rose-600 dark:text-rose-300">
                    {error}
                  </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="mb-1.5 block text-xs font-semibold">
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="input-field"
                  >
                    <option>Platform Support</option>
                    <option>Clinical Feedback</option>
                    <option>Enterprise / API Integration</option>
                    <option>Privacy & Security</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="mb-1.5 block text-xs font-semibold">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={5}
                    required
                    minLength={10}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you?"
                    className="input-field"
                  />
                </div>

                <button type="submit" disabled={loading} className="btn-primary w-full">
                  <Send className="h-4 w-4" />
                  <span>{loading ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
