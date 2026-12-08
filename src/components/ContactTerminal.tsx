import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { useGrowth } from '../i18n/growth';
import { site } from '../data/site';
import { getContactOrigin, setContactOrigin, track } from '../lib/track';
import type { ContactOrigin } from '../lib/track';
import { openSupport } from './support/open';
import { Section, SectionHeader, cx } from './ui';

type Field = 'name' | 'email' | 'phone' | 'company' | 'project';
type Choice = 'contact' | 'meeting' | 'type' | 'budget' | 'timeline' | 'source';
const EMPTY = { name: '', email: '', phone: '', company: '', project: '' };
const NO_CHOICES: Record<Choice, string> = { contact: '', meeting: '', type: '', budget: '', timeline: '', source: '' };
const CALL_HOURS = { from: '09:00', to: '17:00' };
// at least seven digits, allowing the usual + ( ) - / and spaces
const PHONE = /^\+?[\d\s()\-/]{7,20}$/;
type Errors = Partial<Record<Field, string>>;

const PRESET = 'contact:preset-type';
/** a "request a quote for this" button: preselects the project type on the form (and opens its details) */
export function presetContactType(type: string) {
  window.dispatchEvent(new CustomEvent(PRESET, { detail: type }));
}

/**
 * The contact form. Name, email and a short description are all it asks for; the
 * project type, budget, timeline, phone and company sit in an optional "more details"
 * part. Posts to Web3Forms, with the same validation and honeypot as before.
 */
export default function ContactTerminal() {
  const { t } = useI18n();
  const g = useGrowth();
  const [values, setValues] = useState(EMPTY);
  const [choices, setChoices] = useState(NO_CHOICES);
  const [callHours, setCallHours] = useState(CALL_HOURS);
  const wantsCall = choices.contact !== '' && choices.contact === t.contact.contactMethods[1];
  const wantsMeeting = choices.contact !== '' && choices.contact === t.contact.contactMethods[2];
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [honey, setHoney] = useState('');
  const [details, setDetails] = useState(false);
  const [origin, setOrigin] = useState<ContactOrigin | null>(null);
  const started = useRef(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = (e: Event) => {
      const type = (e as CustomEvent<string>).detail;
      if (!t.contact.types.includes(type)) return;
      setChoices((c) => ({ ...c, type }));
      setDetails(true);
    };
    window.addEventListener(PRESET, on);
    return () => window.removeEventListener(PRESET, on);
  }, [t.contact.types]);

  // an enquiry started from an article shows its topic (set by the article's button)
  useEffect(() => {
    const read = () => setOrigin(getContactOrigin());
    read();
    window.addEventListener('dm:contact-origin', read);
    return () => window.removeEventListener('dm:contact-origin', read);
  }, []);

  // on phones the floating chat button steps aside while the form is on screen
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => document.body.classList.toggle('contact-in-view', e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => {
      io.disconnect();
      document.body.classList.remove('contact-in-view');
    };
  }, []);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track('contact_form_start', { origin: origin ? 'article' : 'direct', topic: origin?.topic });
  };

  const set = (field: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = t.contact.errorName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = t.contact.errorEmail;
    if (values.phone.trim() ? !PHONE.test(values.phone.trim()) : wantsCall) next.phone = t.contact.errorPhone;
    if (values.project.trim().length < 8) next.project = t.contact.errorProject;
    return next;
  };
  // a field is checked when the visitor leaves it (only if something was typed), not while typing
  const onBlurField = (field: Field) => () => {
    if (!values[field].trim()) return;
    const msg = validate()[field];
    setErrors((prev) => ({ ...prev, [field]: msg }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      const first = (['name', 'email', 'project', 'phone'] as Field[]).find((f) => next[f]);
      if (first === 'phone') setDetails(true);
      if (first) window.setTimeout(() => document.getElementById(`contact-${first}`)?.focus(), 0);
      return;
    }

    // bots fill the hidden field; pretend it worked and send nothing
    if (honey) {
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.formAccessKey,
          from_name: 'softwaredevelopment.hu',
          name: values.name,
          email: values.email,
          phone: values.phone.trim() || '—',
          preferred_contact: choices.contact || '—',
          call_hours: wantsCall ? `${callHours.from}–${callHours.to}` : '—',
          meeting: wantsMeeting ? choices.meeting || '—' : '—',
          company: values.company || '—',
          project_type: choices.type || '—',
          budget: choices.budget || '—',
          timeline: choices.timeline || '—',
          heard_via: choices.source || '—',
          from_article: origin ? `${origin.title} (${site.url}/articles/${origin.slug}/)` : '—',
          message: values.project,
          subject: `Project enquiry — ${values.name}${choices.type ? ` (${choices.type})` : ''}${origin ? ' [article]' : ''}`,
          replyto: values.email,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (!res.ok || String(data.success) !== 'true') {
        setStatus('error');
        track('contact_form_error', { reason: `http_${res.status}` });
        return;
      }
      // the conversion: counted only once the form service has accepted the message
      track('contact_form_success', { origin: origin ? 'article' : 'direct', topic: origin?.topic, type: choices.type ? 'set' : 'none' });
      if (origin) track('article_lead', { slug: origin.slug, topic: origin.topic });
      setStatus('sent');
      setValues(EMPTY);
      setChoices(NO_CHOICES);
      setCallHours(CALL_HOURS);
      setContactOrigin(null);
      started.current = false;
    } catch {
      setStatus('error');
      track('contact_form_error', { reason: 'network' });
    }
  };

  /** a row of toggle chips; picking the selected one again clears it */
  const choice = (key: Choice, label: string, options: readonly string[]) => (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-[13.5px] font-semibold text-text">{label.replace(/[?:]$/, '')}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const on = choices[key] === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={on}
              onClick={() => {
                onStart();
                setChoices((c) => ({ ...c, [key]: on ? '' : option }));
              }}
              className={cx('min-h-[38px] border px-3 py-1.5 text-[14px] transition-colors', on ? 'border-accent bg-accent text-onaccent' : 'border-line-strong text-text hover:border-accent')}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );

  const field = (name: Field, label: string, placeholder: string, opts: { textarea?: boolean; required?: boolean } = {}) => {
    const id = `contact-${name}`;
    const invalid = Boolean(errors[name]);
    const shared = {
      id,
      name,
      value: values[name],
      onChange: set(name),
      onBlur: onBlurField(name),
      onFocus: onStart,
      placeholder,
      required: opts.required,
      autoComplete: ({ name: 'name', email: 'email', phone: 'tel', company: 'organization', project: 'off' } as const)[name],
      'aria-invalid': invalid,
      'aria-describedby': invalid ? `${id}-error` : undefined,
      className: cx(
        'w-full border bg-bg px-3.5 py-3 text-[16px] text-text placeholder:text-dim focus:border-accent focus:outline-none',
        invalid ? 'border-[rgb(200_40_40)]' : 'border-line-strong',
        opts.textarea && 'min-h-[150px] resize-y',
      ),
    };
    return (
      <div>
        <label htmlFor={id} className="mb-1.5 flex items-baseline gap-2 text-[14px] font-semibold text-text">
          {label}
          {opts.required && <span className="text-[12px] font-normal text-dim">({g.contact.required})</span>}
        </label>
        {opts.textarea ? (
          <textarea rows={6} {...shared} />
        ) : (
          <input type={name === 'email' ? 'email' : name === 'phone' ? 'tel' : 'text'} inputMode={name === 'phone' ? 'tel' : name === 'email' ? 'email' : undefined} {...shared} />
        )}
        {invalid && (
          <p id={`${id}-error`} role="alert" className="mt-1.5 text-[13.5px] font-medium text-[rgb(200_40_40)]">
            {errors[name]}
          </p>
        )}
      </div>
    );
  };

  return (
    <Section id="contact" className="!max-w-[1320px] lg:!px-8 lg:!py-24">
      <SectionHeader index="07" title={g.contact.title} subtitle={g.contact.subtitle} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div ref={boxRef} className="lg:col-span-7">
          <div data-scroll-target="contact" className="border border-line bg-surface p-5 sm:p-8">
            {status === 'sent' ? (
              <div className="py-6 text-center" role="status">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-onaccent">
                  <svg viewBox="0 0 16 16" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                </span>
                <p className="mt-4 font-serif text-2xl font-semibold">{g.contact.successTitle}</p>
                <p className="mt-2 text-[15px] text-muted">{t.contact.replyTime}</p>
                <button type="button" onClick={() => setStatus('idle')} className="nw-btn-ghost mt-6">
                  {t.contact.survey.start}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <p className="mb-6 max-w-[60ch] text-[16px] leading-relaxed text-text/85">{g.contact.intro}</p>

                {origin && (
                  <div className="mb-5 flex items-start justify-between gap-3 border-l-[3px] border-accent bg-bg px-4 py-3">
                    <p className="text-[14.5px] leading-snug">
                      <span className="label-a mr-2">{g.contact.topic}</span>
                      <span className="text-text">{origin.title}</span>
                    </p>
                    <button type="button" onClick={() => setContactOrigin(null)} aria-label={g.contact.removeTopic} className="shrink-0 px-1 text-lg leading-none text-dim hover:text-accent">
                      ×
                    </button>
                  </div>
                )}

                {/* honeypot: hidden from people, tempting to bots */}
                <input
                  type="text"
                  name="_honey"
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  aria-label="Leave this field empty"
                  className="absolute -left-[9999px] h-px w-px opacity-0"
                />

                <div className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {field('name', t.contact.name, t.contact.namePh, { required: true })}
                    {field('email', t.contact.email, t.contact.emailPh, { required: true })}
                  </div>
                  {field('project', t.contact.project, t.contact.projectPh, { textarea: true, required: true })}
                </div>

                {/* optional details */}
                <div className="mt-6 border-t border-line pt-4">
                  <button type="button" aria-expanded={details} aria-controls="contact-details" onClick={() => setDetails((d) => !d)} className="flex w-full items-center justify-between gap-3 text-left">
                    <span>
                      <span className="block text-[15px] font-semibold text-text">{g.contact.details}</span>
                      <span className="block text-[13.5px] text-muted">{g.contact.detailsHint}</span>
                    </span>
                    <span aria-hidden className={cx('text-xl text-accent transition-transform', details && 'rotate-45')}>
                      +
                    </span>
                  </button>
                  <div id="contact-details" hidden={!details} className={cx('mt-5 gap-6', details ? 'grid' : 'hidden')}>
                    {choice('type', t.contact.typeLabel, t.contact.types)}
                    {choice('budget', t.contact.budgetLabel, t.contact.budgets)}
                    {choice('timeline', t.contact.timelineLabel, t.contact.timelines)}
                    <div className="grid gap-5 sm:grid-cols-2">
                      {field('phone', t.contact.phone, t.contact.phonePh)}
                      {field('company', t.contact.company, t.contact.companyPh)}
                    </div>
                    {choice('contact', t.contact.contactLabel, t.contact.contactMethods)}
                    {wantsCall && (
                      <fieldset className="grid gap-2">
                        <legend className="mb-2 text-[13.5px] font-semibold text-text">{t.contact.callLabel}</legend>
                        <div className="flex flex-wrap items-center gap-2">
                          {(['from', 'to'] as const).map((edge, i) => (
                            <span key={edge} className="flex items-center gap-2">
                              {i === 1 && <span className="text-dim">–</span>}
                              <input
                                type="time"
                                step={900}
                                value={callHours[edge]}
                                onChange={(e) => setCallHours((h) => ({ ...h, [edge]: e.target.value }))}
                                aria-label={`${t.contact.callLabel} ${edge === 'from' ? t.contact.callFrom : t.contact.callTo}`}
                                className="time-input border border-line-strong bg-bg px-3 py-2 text-[15px] text-text focus:border-accent focus:outline-none"
                              />
                            </span>
                          ))}
                          <span className="text-[13px] text-dim">{t.contact.callHint}</span>
                        </div>
                      </fieldset>
                    )}
                    {wantsMeeting && choice('meeting', t.contact.meetingLabel, t.contact.meetings)}
                    {choice('source', t.contact.sourceLabel, t.contact.sources)}
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                  <button type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'} className="nw-btn min-h-[52px] px-8 text-[16px] disabled:cursor-wait disabled:opacity-70">
                    {status === 'sending' ? g.contact.sending : t.contact.send}
                    {status !== 'sending' && <span aria-hidden>→</span>}
                  </button>
                  <p className="text-[14px] text-muted">{t.contact.replyTime}</p>
                </div>
                <div role="status" aria-live="polite">
                  {status === 'error' && (
                    <p className="mt-4 border-l-[3px] border-[rgb(200_40_40)] bg-bg px-4 py-3 text-[14.5px] text-text">
                      <strong className="font-semibold">{g.contact.errorTitle}</strong> {t.contact.error}
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>

        <aside className="lg:col-span-5">
          <dl className="border-t-[3px] border-text">
            {[
              [t.contact.responseLabel, t.contact.responseValue, null],
              [t.contact.basedLabel, t.meta.location.replace(' / ', ' · '), null],
            ].map(([k, v, href]) => (
              <div key={k as string} className="border-b border-line py-4">
                <dt className="label">{k}</dt>
                <dd className="mt-1 text-[16px] font-medium text-text">
                  {href ? (
                    <a href={href as string} className="break-all text-accent hover:underline">
                      {v}
                    </a>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <button type="button" onClick={() => openSupport()} className="mt-6 text-[14.5px] font-medium text-accent hover:underline">
            {g.contact.chat} →
          </button>
        </aside>
      </div>
    </Section>
  );
}
