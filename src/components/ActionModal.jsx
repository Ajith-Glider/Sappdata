import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export function ActionModal({ modalData, onClose }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!modalData) return null;

  const handleConfirm = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-5 py-8 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-white p-7 shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Close Button */}
        <button
          type="button"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-red-100 hover:text-red-500"
          aria-label="Close modal"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        {!submitted ? (
          <>

            {/* Modal Badge */}
            <span className="mb-4 inline-flex rounded-full bg-[#7c4fe0]/10 px-4 py-2 text-sm font-semibold text-[#7c4fe0]">
              {modalData.badge}
            </span>

            {/* Modal Title */}
            <h3 className="mb-3 text-2xl font-bold text-gray-900">
              {modalData.title}
            </h3>

            {/* Description */}
            <p className="mb-6 text-sm leading-7 text-gray-600">
              {modalData.description}
            </p>

            {/* Email Form */}
            <form
              onSubmit={handleConfirm}
              className="flex flex-col gap-4"
            >
              <input
                type="email"
                required
                className="w-full rounded-lg border border-gray-200 px-5 py-4 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#7c4fe0] focus:ring-2 focus:ring-[#7c4fe0]/20"
                placeholder="Enter your email to continue"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#7c4fe0] to-[#5b35d5] px-6 py-4 font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                {modalData.ctaLabel}
              </button>
            </form>

          </>
        ) : (

          /* Success Message */
          <div className="px-2 py-5 text-center">

            <CheckCircle2
              size={46}
              className="mx-auto mb-4 text-[#7c4fe0]"
            />

            <h3 className="mb-3 text-2xl font-bold text-gray-900">
              You&apos;re all set!
            </h3>

            <p className="mb-6 text-sm leading-7 text-gray-600">
              We sent your {modalData.badge} link and setup instructions to{' '}
              <strong className="break-all text-gray-900">{email}</strong>.
            </p>

            <button
              type="button"
              className="rounded-full bg-gradient-to-r from-[#7c4fe0] to-[#5b35d5] px-10 py-4 font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg"
              onClick={onClose}
            >
              Done
            </button>

          </div>
        )}

      </div>
    </div>
  );
}