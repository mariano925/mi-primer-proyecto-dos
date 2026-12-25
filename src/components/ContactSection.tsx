
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { UI_COPY } from '@/data/content';
import { useLanguage } from './LanguageContext';
import { Reveal, SectionHeading } from './MotionPrimitives';

const CONTACT_EMAIL = 'moremanu570@gmail.com';

export function ContactSection({
  variant = 'default',
}: {
  variant?: 'default' | 'services' | 'grilla';
}) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [mailtoHref, setMailtoHref] = useState(`mailto:${CONTACT_EMAIL}`);

  const placeholder =
    variant === 'services'
      ? UI_COPY.contact.msgPlaceholderServices
      : variant === 'grilla'
      ? UI_COPY.contact.msgPlaceholderGrilla
      : UI_COPY.contact.msgPlaceholderDefault;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail) return;

    const subject = `Consulta desde Turismo Gualeguay - ${trimmedName}`;
    const body = `Nombre: ${trimmedName}\nCorreo electrónico: ${trimmedEmail}\n\nComentario:\n${trimmedMessage || '(Sin comentario)'}`;
    const url = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setMailtoHref(url);
    window.location.href = url;
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setMailtoHref(`mailto:${CONTACT_EMAIL}`);
    setSubmitted(false);
  };

  return (
    <section
      id="contacto"
      className="scroll-mt-16 py-24 bg-[#eae7e0] border-t border-black/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal className="lg:col-span-5 space-y-6">
            <SectionHeading
              kicker={t(UI_COPY.contact.kicker)}
              title={t(UI_COPY.contact.title)}
              description={t(UI_COPY.contact.subtitle)}
            />
            <div className="pt-4 border-t border-black/10 space-y-2 text-sm text-[#44413c]">
              <p className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#5c5852]">
                {t(UI_COPY.footerAddress)}
              </p>
              <p className="font-mono-tech text-xs text-[#5c5852]">
                33°08′30″S · 59°19′05″W · {t(UI_COPY.sidebarWeatherText)}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#f5f4f0] border border-black/10 p-8 sm:p-10 space-y-5"
              >
                <div className="flex items-center gap-3 text-[#b84a14]">
                  <CheckCircle2 className="h-6 w-6 shrink-0" />
                  <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-[#111113]">
                    {t(UI_COPY.contact.successTitle)}
                  </h3>
                </div>
                <p className="text-base leading-relaxed text-[#44413c]">
                  {t(UI_COPY.contact.successBody)}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 bg-[#111113] hover:bg-[#b84a14] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f4f0] transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center gap-2 border border-[#111113] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#111113] hover:bg-[#111113] hover:text-[#f5f4f0] transition-colors cursor-pointer"
                  >
                    {t(UI_COPY.contact.sendAnother)}
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-tech text-xs uppercase tracking-[0.14em] text-[#5c5852]"
                    >
                      {t(UI_COPY.contact.nameLabel)}
                    </label>
                    <input
                      id="contact-name"
                      name="nombre"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t(UI_COPY.contact.namePlaceholder)}
                      className="w-full bg-transparent border-b border-black/30 focus:border-[#b84a14] py-3 text-base text-[#111113] placeholder:text-[#8c877f] outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-tech text-xs uppercase tracking-[0.14em] text-[#5c5852]"
                    >
                      {t(UI_COPY.contact.emailLabel)}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t(UI_COPY.contact.emailPlaceholder)}
                      className="w-full bg-transparent border-b border-black/30 focus:border-[#b84a14] py-3 text-base text-[#111113] placeholder:text-[#8c877f] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-tech text-xs uppercase tracking-[0.14em] text-[#5c5852]"
                  >
                    {t(UI_COPY.contact.msgLabel)}
                  </label>
                  <textarea
                    id="contact-message"
                    name="comentario"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t(placeholder)}
                    className="w-full bg-transparent border-b border-black/30 focus:border-[#b84a14] py-3 text-base text-[#111113] placeholder:text-[#8c877f] outline-none resize-none transition-colors"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3 bg-[#111113] hover:bg-[#b84a14] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f4f0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b84a14]"
                  >
                    <span>{t(UI_COPY.contact.submit)}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
