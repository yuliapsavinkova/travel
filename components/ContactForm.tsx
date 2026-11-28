'use client';

import { type FormEvent, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { SITE_CONFIG } from '../site-config';
import { trackContactFormSubmit } from '../utils/analytics';
import { CheckCircleIcon, XIcon } from './Icons';

interface ContactFormProps {
  onClose: () => void;
}

const ContactForm = ({ onClose }: ContactFormProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${SITE_CONFIG.email}`, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setSubmitted(true);
        trackContactFormSubmit({
          formName: 'Global Contact Modal',
        });
      } else {
        setErrorMessage('Could not send your message right now. Please try again in a moment.');
      }
    } catch {
      setErrorMessage('Network error while sending. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="portal-overlay" role="dialog" aria-modal="true" aria-label="Contact Yulia">
      <div className="portal-bg" aria-hidden="true" onClick={onClose} />
      <div className="portal-modal hide-scrollbar">
        {submitted ? (
          <div className="portal-success-content">
            <CheckCircleIcon size={72} className="portal-success-icon" />
            <h2 className="portal-success-title">
              <span className="serif-italic">Message</span> Sent.
            </h2>
            <p className="portal-success-body">
              Thank you. I have received your message and will get back to you within 24 hours.
            </p>
            <button className="btn-gold btn-wide" onClick={onClose} type="button">
              Close
            </button>
          </div>
        ) : (
          <div className="portal-form-wrapper">
            <div className="portal-header-group">
              <div>
                <h2 className="display-title display-title-md portal-title-flush">Contact.</h2>
              </div>
              <button
                onClick={onClose}
                className="portal-close-btn"
                aria-label="Close modal"
                type="button"
              >
                <XIcon size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-col flex-gap-md portal-form-top">
              <input type="hidden" name="_subject" value="New message from Sitter Journey" />
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_next"
                value={typeof window !== 'undefined' ? window.location.href : ''}
              />

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">
                    Name
                  </label>
                  <input
                    required
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">
                    Email
                  </label>
                  <input
                    required
                    id="email"
                    name="email"
                    type="email"
                    placeholder="email@example.com"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">
                  Message
                </label>
                <textarea
                  required
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="How can I help you?"
                  className="form-textarea"
                />
              </div>

              {errorMessage && (
                <p className="form-error" role="alert">
                  {errorMessage}
                </p>
              )}

              <div className="form-actions-centered">
                <button
                  type="submit"
                  className={`btn-gold btn-wide ${isSubmitting ? 'opacity-50' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};

export default ContactForm;
