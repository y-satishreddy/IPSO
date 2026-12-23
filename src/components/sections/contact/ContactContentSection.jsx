import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Building2, Check, Clock, Mail, MapPin, Send } from 'lucide-react';
import { SelectField } from '../../common/SelectField.jsx';

const cardsVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
  },
};

const INITIAL_FORM_DATA = {
  name: '',
  organisation: '',
  email: '',
  phone: '',
  enquiryType: 'Membership',
  message: '',
};

export function ContactContentSection() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');

    const subject = encodeURIComponent(
      `IPSO Enquiry [${formData.enquiryType}]: ${formData.organisation || formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Organisation: ${formData.organisation}\n` +
        `Email: ${formData.email}\n` +
        `Phone number: ${formData.phone}\n` +
        `Enquiry about: ${formData.enquiryType}\n\n` +
        `Message:\n${formData.message}`
    );

    window.location.href = `mailto:director@ipso.in?subject=${subject}&body=${body}`;
    setStatus('success');
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setStatus('idle');
  };

  return (
    <section className="py-14 sm:py-20 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Enquiry Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2, margin: '-60px 0px' }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          >
            <h2 className="text-xl font-semibold text-neutral-900 font-sans mb-5">
              Send us a message
            </h2>

            {status === 'success' ? (
              <div className="p-6 rounded-xl bg-[#EAF3EC] border border-[#1E5F2F] text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#1E5F2F] text-white flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <p className="text-sm sm:text-base text-neutral-800 font-technical">
                  Thank you. Your email client should open to send your message to director@ipso.in.
                  We aim to respond within three working days.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-0 px-3 py-1.5 bg-transparent hover:bg-[#1E5F2F]/10 border-0 shadow-none text-xs sm:text-sm font-semibold text-[#1E5F2F] hover:underline font-technical cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-sm font-semibold text-neutral-900 font-sans block"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-org"
                      className="text-sm font-semibold text-neutral-900 font-sans block"
                    >
                      Organisation
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      autoComplete="organization"
                      value={formData.organisation}
                      onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-sm font-semibold text-neutral-900 font-sans block"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="text-sm font-semibold text-neutral-900 font-sans block"
                    >
                      Phone number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      pattern="^\+?[0-9\s\(\)\-]{7,20}$"
                      placeholder="+91 98765 43210"
                      title="Enter a valid phone number (7 to 20 characters: digits, spaces, +, -, or parentheses)."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-enquiry"
                    className="text-sm font-semibold text-neutral-900 font-sans block"
                  >
                    Enquiry about
                  </label>
                  <SelectField
                    id="contact-enquiry"
                    value={formData.enquiryType}
                    options={['Membership', 'Partnership', 'Government', 'Media', 'Other']}
                    onChange={(val) => setFormData({ ...formData, enquiryType: val })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-semibold text-neutral-900 font-sans block"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="h-11 px-6 rounded-xl bg-[#1E5F2F] hover:bg-[#174A22] text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <span>{status === 'submitting' ? 'Preparing...' : 'Send message'}</span>
                  <Send className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </form>
            )}
          </motion.div>

          {/* Right: Direct Contact & Offices */}
          <motion.div
            variants={shouldReduceMotion ? undefined : cardsVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2, margin: '-60px 0px' }}
            className="lg:col-span-5 space-y-4"
          >
            <motion.div
              variants={shouldReduceMotion ? undefined : cardItemVariants}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-shadow duration-200 space-y-2.5"
            >
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1E5F2F]" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="text-lg font-semibold text-neutral-900 font-sans">Email</h2>
              </div>
              <p className="text-base font-medium font-technical">
                <a
                  href="mailto:director@ipso.in"
                  className="text-[#1E5F2F] hover:underline"
                >
                  director@ipso.in
                </a>
              </p>
              <div className="flex items-center gap-2 text-sm text-neutral-600 font-technical">
                <Clock className="w-3.5 h-3.5 text-neutral-400 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>We aim to respond within three working days.</span>
              </div>
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : cardItemVariants}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="p-6 rounded-2xl bg-[#FDF5F0] border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-shadow duration-200 space-y-2"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#B83F0A]" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="text-lg font-semibold text-[#B83F0A] font-sans">
                  Secretariat office
                </h2>
              </div>
              <p className="text-sm text-neutral-700 font-technical leading-relaxed">
                #347, 3rd Floor, ALT.F Coworking, 1-10-176, Opp. Hyderabad Public School, Mayur
                Marg, Begumpet, Hyderabad 500016, Telangana
              </p>
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : cardItemVariants}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-shadow duration-200 space-y-2"
            >
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#1E5F2F]" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="text-lg font-semibold text-[#1E5F2F] font-sans">
                  Registered office
                </h2>
              </div>
              <p className="text-sm text-neutral-600 font-technical leading-relaxed">
                KSP 9000, Block 7 &amp; 8, MN Park, Synergy Square 2, Genome Valley, Kolthur,
                Shameerpet, Medchal District, Hyderabad 500078, Telangana
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ContactContentSection;
