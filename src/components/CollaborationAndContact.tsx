import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { COLLABORATION_NEEDS, CONTACT } from '../data/content';

interface CollaborationAndContactProps {
  selectedTopic: string;
  onSelectTopic: (topic: string) => void;
  focusSignal: number;
}

interface FormState {
  name: string;
  organization: string;
  city: string;
  contactInfo: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  contactInfo?: string;
  message?: string;
}

const TOPIC_OPTIONS = [
  'Industry Testing Support',
  'Funding Support',
  'Industry Mentorship',
  'Technical & Industrial Guidance',
  'General Partnership Inquiry',
];

export function CollaborationAndContact({
  selectedTopic,
  onSelectTopic,
  focusSignal,
}: CollaborationAndContactProps) {
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [form, setForm] = useState<FormState>({
    name: '',
    organization: '',
    city: '',
    contactInfo: '',
    topic: selectedTopic || TOPIC_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedTopic) {
      setForm((prev) => ({ ...prev, topic: selectedTopic }));
    }
  }, [selectedTopic]);

  useEffect(() => {
    if (focusSignal > 0) {
      nameInputRef.current?.focus({ preventScroll: true });
    }
  }, [focusSignal]);

  const validateForm = (state: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!state.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const contactTrimmed = state.contactInfo.trim();
    if (!contactTrimmed) {
      nextErrors.contactInfo = 'Please provide an email address or phone number.';
    } else {
      const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactTrimmed);
      const digitCount = contactTrimmed.replace(/\D/g, '').length;
      if (!looksLikeEmail && digitCount < 7) {
        nextErrors.contactInfo = 'Enter a valid email address or phone number.';
      }
    }
    if (!state.message.trim() || state.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note (at least 10 characters).';
    }
    return nextErrors;
  };

  const buildSummaryText = () => {
    const lines = [
      `Hello ${CONTACT.name},`,
      '',
      `Inquiry Area: ${form.topic}`,
      `Name: ${form.name.trim() || 'Not specified'}`,
      form.organization.trim() ? `Mill / Organization: ${form.organization.trim()}` : null,
      form.city.trim() ? `Location / Hub: ${form.city.trim()}` : null,
      `Contact: ${form.contactInfo.trim() || 'Not specified'}`,
      '',
      'Message:',
      form.message.trim() || 'Interested in connecting regarding Weave Kiran.',
    ].filter((line): line is string => line !== null);

    return lines.join('\n');
  };

  const formattedSubject = `Weave Kiran Inquiry — ${form.topic}${
    form.organization.trim() ? ` (${form.organization.trim()})` : ''
  }`;
  const formattedBody = buildSummaryText();
  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    formattedSubject,
  )}&body=${encodeURIComponent(formattedBody)}`;
  const whatsappHref = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    formattedBody,
  )}`;

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (copied) setCopied(false);
  };

  const handlePrepare = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setPrepared(false);
      return;
    }
    setPrepared(true);
  };

  const handleCopySummary = async () => {
    const validation = validateForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setPrepared(false);
      return;
    }
    setPrepared(true);
    try {
      await navigator.clipboard.writeText(formattedBody);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handlePillarSelect = (topic: string) => {
    onSelectTopic(topic);
    setForm((prev) => ({ ...prev, topic }));
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  return (
    <>
      {/* SECTION 11: WHAT WE ARE LOOKING FOR */}
      <section id="collaborate" className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-mono text-sky-700">What We Are Looking For</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Let&apos;s Build the Future of Textile Inspection Together
            </h2>
            <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
              Weave Kiran is seeking practical, grounded collaboration from textile mills, early-stage
              supporters, and domain mentors to move cleanly through industrial testing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 bg-white">
            {COLLABORATION_NEEDS.map((need) => (
              <div
                key={need.id}
                className="p-6 sm:p-7 border-r border-b border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-sky-700 tabular-nums">{need.index}</span>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                    {need.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {need.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handlePillarSelect(need.inquiryTopic)}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-sky-700 transition-colors duration-150 cursor-pointer self-start py-1"
                >
                  Select for Inquiry
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Partner CTA Banner */}
          <div className="mt-10 bg-slate-950 text-white p-8 sm:p-10 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Partner With Weave Kiran
              </h3>
              <p className="mt-2 text-[15px] text-slate-300 leading-relaxed tracking-[0.01em]">
                Let&apos;s collaborate to bring intelligent fabric inspection into the textile industry.
              </p>
            </div>
            <a
              href="#contact"
              onClick={() => handlePillarSelect('Industry Testing Support')}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors duration-150 rounded-xs whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 12: CONTACT SECTION */}
      <section id="contact" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Direct Contact Details (Kartik Agarwal) */}
            <div className="lg:col-span-5">
              <p className="text-xs font-mono text-sky-700">Contact</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Connect With Us
              </h2>
              <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                Interested in industrial testing, collaboration, mentorship, or investment
                opportunities? Let&apos;s connect directly.
              </p>

              <div className="mt-8 border border-slate-200 bg-slate-50 p-6 sm:p-7">
                <p className="font-display text-lg font-bold text-slate-900">{CONTACT.name}</p>
                <p className="text-sm text-slate-600">{CONTACT.role} · Weave Kiran</p>

                <div className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
                  <div className="py-4 flex items-start gap-3.5">
                    <Mail className="w-4 h-4 text-sky-700 mt-1 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-slate-500">Email</p>
                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="mt-0.5 block text-sm font-medium text-slate-900 hover:text-sky-700 break-all"
                      >
                        {CONTACT.email}
                      </a>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-sky-700 mt-1 shrink-0" />
                    <div>
                      <p className="text-xs font-mono text-slate-500">Phone</p>
                      <a
                        href={CONTACT.phoneHref}
                        className="mt-0.5 block font-mono text-sm font-medium text-slate-900 hover:text-sky-700 tabular-nums"
                      >
                        {CONTACT.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5">
                    <MessageSquare className="w-4 h-4 text-sky-700 mt-1 shrink-0" />
                    <div>
                      <p className="text-xs font-mono text-slate-500">WhatsApp</p>
                      <a
                        href={`https://wa.me/${CONTACT.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-sm font-medium text-slate-900 hover:text-sky-700"
                      >
                        Chat on WhatsApp ({CONTACT.phoneDisplay})
                      </a>
                    </div>
                  </div>

                  <div className="pt-4 flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-sky-700 mt-1 shrink-0" />
                    <div>
                      <p className="text-xs font-mono text-slate-500">Location</p>
                      <p className="mt-0.5 text-sm font-medium text-slate-900">
                        {CONTACT.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Validated Static Pre-Filled Email & WhatsApp Inquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handlePrepare}
                noValidate
                className="border border-slate-200 bg-white p-6 sm:p-8"
              >
                <div className="pb-5 border-b border-slate-200">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Prepare a Partnership or Testing Inquiry
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Fill in your details below to generate a pre-filled Email or WhatsApp message
                    directly to {CONTACT.name}.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Your Name *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="inquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="e.g., Rajesh Sharma"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                      className={`mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-xs focus:border-sky-600 focus:outline-none ${
                        errors.name ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p id="inquiry-name-error" className="mt-1.5 text-xs text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-org"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Textile Mill / Organization
                    </label>
                    <input
                      id="inquiry-org"
                      type="text"
                      value={form.organization}
                      onChange={(e) => handleFieldChange('organization', e.target.value)}
                      placeholder="e.g., Mill name or firm"
                      className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xs focus:border-sky-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      Your Email or Phone *
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      value={form.contactInfo}
                      onChange={(e) => handleFieldChange('contactInfo', e.target.value)}
                      placeholder="email@company.com or +91 ..."
                      aria-invalid={Boolean(errors.contactInfo)}
                      aria-describedby={errors.contactInfo ? 'inquiry-contact-error' : undefined}
                      className={`mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-xs focus:border-sky-600 focus:outline-none ${
                        errors.contactInfo ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.contactInfo && (
                      <p id="inquiry-contact-error" className="mt-1.5 text-xs text-red-700">
                        {errors.contactInfo}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-city"
                      className="block text-xs font-semibold text-slate-800"
                    >
                      City / Manufacturing Hub
                    </label>
                    <input
                      id="inquiry-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => handleFieldChange('city', e.target.value)}
                      placeholder="e.g., Bhilwara, Surat, Jaipur"
                      className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xs focus:border-sky-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="inquiry-topic"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Collaboration Area
                  </label>
                  <select
                    id="inquiry-topic"
                    value={form.topic}
                    onChange={(e) => handleFieldChange('topic', e.target.value)}
                    className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-xs focus:border-sky-600 focus:outline-none"
                  >
                    {TOPIC_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold text-slate-800"
                  >
                    Message *
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Share details about your inspection machines, mill testing availability, or how you would like to collaborate."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                    className={`mt-1.5 w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-xs focus:border-sky-600 focus:outline-none resize-y ${
                      errors.message ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p id="inquiry-message-error" className="mt-1.5 text-xs text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Primary Validation Step & Action Controls */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-sky-700 transition-colors duration-150 rounded-xs cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Get in Touch
                  </button>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:border-slate-500 hover:text-slate-950 transition-colors duration-150 rounded-xs cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-sky-700" />
                        Summary Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Summary
                      </>
                    )}
                  </button>
                </div>

                {/* Ready-to-Send Dispatch Panel (Rendered after validation succeeds) */}
                {prepared && (
                  <div className="mt-6 p-5 bg-slate-50 border border-slate-300">
                    <p className="text-xs font-mono text-sky-700">Inquiry Ready to Dispatch</p>
                    <p className="mt-1 text-sm text-slate-700">
                      Choose your preferred channel below to open this pre-filled message directly to{' '}
                      {CONTACT.name}:
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-600 transition-colors duration-150 rounded-xs whitespace-nowrap shrink-0"
                      >
                        <Mail className="w-4 h-4" />
                        Open Pre-Filled Email
                      </a>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-colors duration-150 rounded-xs whitespace-nowrap shrink-0"
                      >
                        <MessageSquare className="w-4 h-4" />
                        Open Pre-Filled WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
