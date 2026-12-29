import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Clock, FileCheck2, Mail, Send } from 'lucide-react';
import { SelectField } from '../../common/SelectField.jsx';

const stepsVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.1,
    },
  },
};

const stepItemVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function BecomeMemberSection() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    company: '',
    contactName: '',
    role: '',
    email: '',
    phone: '',
    website: '',
    category: 'CRDMO company',
    interest: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(`IPSO Membership: ${formData.company}`);
    const body = encodeURIComponent(
      `Company: ${formData.company}\n` +
        `Contact name: ${formData.contactName}\n` +
        `Role: ${formData.role}\n` +
        `Work email: ${formData.email}\n` +
        `Contact number: ${formData.phone}\n` +
        `Website: ${formData.website}\n` +
        `Which best describes you?: ${formData.category}\n` +
        `One line on your interest: ${formData.interest}`
    );

    window.location.href = `mailto:director@ipso.in?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="join"
      className="py-14 sm:py-20 bg-[#FDF5F0] border-y border-[#FBC8B4]/60 scroll-mt-[68px] lg:scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <motion.h2
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3, margin: '-60px 0px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans mb-7"
        >
          Become a member
        </motion.h2>

        {/* 5 Numbered Step Cards */}
        <motion.ol
          variants={shouldReduceMotion ? undefined : stepsVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25, margin: '-60px 0px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-8"
        >
          <motion.li
            variants={shouldReduceMotion ? undefined : stepItemVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-5 rounded-2xl bg-white border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-shadow duration-200 flex flex-col"
          >
            <span className="w-8 h-8 rounded-full bg-[#1E5F2F] text-white font-bold text-sm inline-flex items-center justify-center mb-3 font-sans">
              1
            </span>
            <b className="block text-sm sm:text-base font-semibold text-neutral-900 font-sans mb-1">
              Express interest
            </b>
            <p className="text-sm text-neutral-600 font-technical leading-relaxed">
              Use the short form below.
            </p>
          </motion.li>

          <motion.li
            variants={shouldReduceMotion ? undefined : stepItemVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-5 rounded-2xl bg-white border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-shadow duration-200 flex flex-col"
          >
            <span className="w-8 h-8 rounded-full bg-[#1E5F2F] text-white font-bold text-sm inline-flex items-center justify-center mb-3 font-sans">
              2
            </span>
            <b className="block text-sm sm:text-base font-semibold text-neutral-900 font-sans mb-1">
              Confirm category
            </b>
            <p className="text-sm text-neutral-600 font-technical leading-relaxed">
              The Secretariat confirms your category and sends Form A with the evidence checklist.
            </p>
          </motion.li>

          <motion.li
            variants={shouldReduceMotion ? undefined : stepItemVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-5 rounded-2xl bg-white border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-shadow duration-200 flex flex-col"
          >
            <span className="w-8 h-8 rounded-full bg-[#1E5F2F] text-white font-bold text-sm inline-flex items-center justify-center mb-3 font-sans">
              3
            </span>
            <b className="block text-sm sm:text-base font-semibold text-neutral-900 font-sans mb-1">
              Apply
            </b>
            <p className="text-sm text-neutral-600 font-technical leading-relaxed">
              Submit Form A with supporting documents.
            </p>
          </motion.li>

          <motion.li
            variants={shouldReduceMotion ? undefined : stepItemVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-5 rounded-2xl bg-white border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-shadow duration-200 flex flex-col"
          >
            <span className="w-8 h-8 rounded-full bg-[#1E5F2F] text-white font-bold text-sm inline-flex items-center justify-center mb-3 font-sans">
              4
            </span>
            <b className="block text-sm sm:text-base font-semibold text-neutral-900 font-sans mb-1">
              Approval
            </b>
            <p className="text-sm text-neutral-600 font-technical leading-relaxed">
              By the Core Members and both Co-Presidents.
            </p>
          </motion.li>

          <motion.li
            variants={shouldReduceMotion ? undefined : stepItemVariants}
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="p-5 rounded-2xl bg-white border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-shadow duration-200 flex flex-col"
          >
            <span className="w-8 h-8 rounded-full bg-[#1E5F2F] text-white font-bold text-sm inline-flex items-center justify-center mb-3 font-sans">
              5
            </span>
            <b className="block text-sm sm:text-base font-semibold text-neutral-900 font-sans mb-1">
              Welcome
            </b>
            <p className="text-sm text-neutral-600 font-technical leading-relaxed">
              Membership starts on payment and signed onboarding declarations.
            </p>
          </motion.li>
        </motion.ol>

        {/* Balanced 2-Column Layout: Form Card Left + Secretariat Guidance Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25, margin: '-60px 0px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 font-sans mb-5">
              Membership enquiry
            </h3>

            {submitted ? (
              <div className="p-6 rounded-xl bg-[#EAF3EC] border border-[#1E5F2F] text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#1E5F2F] text-white flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <p className="text-sm sm:text-base text-neutral-800 font-technical">
                  Thank you. Your email client should open to send your enquiry to director@ipso.in.
                  We aim to respond within three working days.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="min-h-0 px-3 py-1.5 bg-transparent hover:bg-[#1E5F2F]/10 border-0 shadow-none text-xs sm:text-sm font-semibold text-[#1E5F2F] hover:underline font-technical cursor-pointer"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="member-company"
                      className="text-sm font-semibold text-neutral-900 font-sans block"
                    >
                      Company
                    </label>
                    <input
                      id="member-company"
                      type="text"
                      required
                      autoComplete="organization"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="member-contact"
                      className="text-sm font-semibold text-neutral-900 font-sans block"
                    >
                      Contact name
                    </label>
                    <input
                      id="member-contact"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="member-role"
                      className="text-sm font-semibold text-neutral-900 font-sans block"
                    >
                      Role
                    </label>
                    <input
                      id="member-role"
                      type="text"
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="member-email"
                      className="text-sm font-semibold text-neutral-900 font-sans block"
                    >
                      Work email
                    </label>
                    <input
                      id="member-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="member-phone"
                      className="text-sm font-semibold text-neutral-900 font-sans block"
                    >
                      Contact number
                    </label>
                    <input
                      id="member-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      pattern="^\+?[0-9\s\(\)\-]{7,20}$"
                      placeholder="+91 98765 43210"
                      title="Enter a valid contact number (digits, spaces, +, -, or parentheses)."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="member-website"
                      className="text-sm font-semibold text-neutral-900 font-sans block"
                    >
                      Website
                    </label>
                    <input
                      id="member-website"
                      type="url"
                      placeholder="https://"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="member-category"
                    className="text-sm font-semibold text-neutral-900 font-sans block"
                  >
                    Which best describes you?
                  </label>
                  <SelectField
                    id="member-category"
                    value={formData.category}
                    options={['CRDMO company', 'Ecosystem organisation', 'Not sure']}
                    onChange={(val) => setFormData({ ...formData, category: val })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="member-interest"
                    className="text-sm font-semibold text-neutral-900 font-sans block"
                  >
                    One line on your interest
                  </label>
                  <textarea
                    id="member-interest"
                    rows={2}
                    required
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="h-11 px-6 rounded-xl bg-[#1E5F2F] hover:bg-[#174A22] text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Send enquiry</span>
                  <Send className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25, margin: '-60px 0px' }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="p-6 rounded-2xl bg-white border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B83F0A] bg-[#FDF5F0] px-3 py-1 rounded-full font-technical">
                <FileCheck2 className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Application Review</span>
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 font-sans">
                What happens next
              </h3>
              <p className="text-sm text-neutral-600 font-technical leading-relaxed">
                The IPSO Secretariat reviews every expression of interest to confirm eligibility under
                Core or Associate Membership before issuing Form A and the supporting documentation
                checklist.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900 font-sans">
                <Mail className="w-4 h-4 text-[#1E5F2F]" strokeWidth={1.5} aria-hidden="true" />
                <span>Direct Secretariat Desk</span>
              </div>
              <a
                href="mailto:director@ipso.in"
                className="inline-block text-sm font-medium text-[#1E5F2F] hover:underline font-technical"
              >
                director@ipso.in
              </a>
              <div className="flex items-center gap-2 text-xs text-neutral-500 font-technical pt-1">
                <Clock className="w-3.5 h-3.5 text-neutral-400" strokeWidth={1.5} aria-hidden="true" />
                <span>We aim to respond within three working days.</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default BecomeMemberSection;
