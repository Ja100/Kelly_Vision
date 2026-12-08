import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="max-w-2xl mx-auto px-6 py-20">
      <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
        Get In Touch
      </p>
      <h1 className="text-3xl sm:text-4xl font-serif mt-2">Contact Us</h1>
      <p className="mt-3 text-sm text-stone-600">
        Questions about frame availability, fittings, or collections? Send a
        message below.
      </p>

      {submitted ? (
        <div className="mt-8 p-6 bg-[#EFECE6] text-sm">
          Thank you for reaching out. Your inquiry has been recorded.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-widest mb-2">
              Name
            </label>
            <input
              type="text"
              required
              className="w-full px-4 py-2.5 text-sm bg-white border border-stone-300 focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest mb-2">
              Email
            </label>
            <input
              type="email"
              required
              className="w-full px-4 py-2.5 text-sm bg-white border border-stone-300 focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest mb-2">
              Message
            </label>
            <textarea
              rows="4"
              required
              className="w-full px-4 py-2.5 text-sm bg-white border border-stone-300 focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>
          <button
            type="submit"
            className="px-7 py-3 text-xs cursor-pointer uppercase tracking-[0.2em] bg-[#1A1A1A] text-white hover:bg-stone-800 transition-colors"
          >
            Send Message
          </button>
        </form>
      )}
    </section>
  );
}