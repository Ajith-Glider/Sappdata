import { useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_DETAILS } from '../data/sappData';

export function ContactSection({ showHeader = true, bgClass = 'bg-soft' }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    setStatus({
      type: 'success',
      text: `Thanks ${form.name}! Your message has been received and our team will reply soon.`,
    });

    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section
      id="contact"
      className={`px-5 py-16 sm:py-20 lg:py-24 ${
        bgClass === 'bg-soft' ? 'bg-gray-50' : 'bg-white'
      }`}
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        {showHeader && (
          <div className="mx-auto mb-14 max-w-3xl text-center">

            <h2 className="mb-5 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Stay Tuned
            </h2>

            <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#7c4fe0]" />

            <p className="text-base leading-8 text-gray-500 sm:text-lg">
              Keep an eye on our latest updates and announcements. Subscribe to our newsletter or
              follow us on social media to stay informed about new features, enhancements, and
              special offers.
            </p>

          </div>
        )}

        {/* Contact Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Contact Information */}
          <div>

            <h3 className="mb-5 text-2xl font-bold leading-snug text-gray-900 sm:text-3xl">
              Schedule a call with us to see if we can help
            </h3>

            <p className="mb-8 text-base leading-8 text-gray-500">
              Whether you&apos;re looking to start a new project or simply want to chat, feel free
              to reach out to us!
            </p>

            {/* Contact Items */}
            <div className="space-y-5">

              {/* Phone */}
              <a
                href="tel:+18904735102"
                className="flex items-center gap-4 text-gray-700 transition hover:text-[#7c4fe0]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#7c4fe0]/10 text-[#7c4fe0]">
                  <Phone size={20} />
                </div>

                <span className="break-all font-medium">
                  {CONTACT_DETAILS.phone}
                </span>
              </a>

              {/* Email */}
              <a
                href={`mailto:${CONTACT_DETAILS.email}`}
                className="flex items-center gap-4 text-gray-700 transition hover:text-[#7c4fe0]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#7c4fe0]/10 text-[#7c4fe0]">
                  <Mail size={20} />
                </div>

                <span className="break-all font-medium">
                  {CONTACT_DETAILS.email}
                </span>
              </a>

              {/* Address */}
              <div className="flex items-center gap-4 text-gray-700">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#7c4fe0]/10 text-[#7c4fe0]">
                  <MapPin size={20} />
                </div>

                <span className="font-medium">
                  {CONTACT_DETAILS.address}
                </span>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <form
            className="space-y-5 rounded-2xl bg-white p-6 shadow-[0_5px_35px_rgba(0,0,0,0.06)] sm:p-8"
            onSubmit={handleSubmit}
            noValidate
          >

            {/* Name */}
            <input
              type="text"
              className="w-full rounded-lg border border-gray-200 px-5 py-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#7c4fe0] focus:ring-2 focus:ring-[#7c4fe0]/20"
              placeholder="Name"
              aria-label="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            {/* Email */}
            <input
              type="email"
              className="w-full rounded-lg border border-gray-200 px-5 py-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#7c4fe0] focus:ring-2 focus:ring-[#7c4fe0]/20"
              placeholder="Email address"
              aria-label="Email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            {/* Subject */}
            <input
              type="text"
              className="w-full rounded-lg border border-gray-200 px-5 py-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#7c4fe0] focus:ring-2 focus:ring-[#7c4fe0]/20"
              placeholder="Subject"
              aria-label="Subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            />

            {/* Message */}
            <textarea
              className="min-h-36 w-full resize-y rounded-lg border border-gray-200 px-5 py-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#7c4fe0] focus:ring-2 focus:ring-[#7c4fe0]/20"
              placeholder="Message"
              aria-label="Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />

            {/* Submit Button */}
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7c4fe0] to-[#5b35d5] px-8 py-4 font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg"
            >
              Submit Message
              <ArrowRight size={17} />
            </button>

            {/* Form Feedback */}
            {status && (
              <div
                className={`text-sm font-medium ${
                  status.type === 'success' ? 'text-green-600' : 'text-red-500'
                }`}
              >
                {status.text}
              </div>
            )}

          </form>
        </div>
      </div>
    </section>
  );
}