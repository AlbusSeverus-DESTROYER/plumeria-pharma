import { useState } from 'react';
import { MapPin, Mail, User, Send, ExternalLink } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-block px-3.5 py-1 rounded-full bg-white/75 border border-emerald-600/20 text-[#059669] text-xs font-semibold mb-3">
          Get In Touch
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a]">
          Contact <span className="text-[#059669]">Plumeria Pharmaceutical</span>
        </h1>
        <p className="mt-3 text-slate-600 text-sm sm:text-[15px]">
          Have a product inquiry or distribution request? Reach out to our team.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        <div className="bg-white/85 backdrop-blur-md rounded-2xl p-6 sm:p-7 shadow-sm border border-white space-y-5">
          <div className="flex items-start gap-3.5">
            <MapPin className="text-[#059669] shrink-0 mt-1" size={20} />
            <div>
              <h3 className="font-bold text-[#0f172a] text-[15px]">Business Location</h3>
              <p className="text-slate-600 text-sm mt-1">
                Plumeria Pharmaceutical<br />
                Dhanbad, Jharkhand
              </p>
              <a
                href="https://maps.app.goo.gl/8dq6ijTa3PHx9WXr9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#059669] hover:underline mt-1.5"
              >
                Open in Google Maps <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <MapPin className="text-[#059669] shrink-0 mt-1" size={20} />
            <div>
              <h3 className="font-bold text-[#0f172a] text-[15px]">Registered Office</h3>
              <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                Plumeria Pharmaceuticals Private Limited<br />
                Uttar Pratap Garh, Nimta, MIG-D-20,<br />
                Kolkata, Malda, West Bengal - 700049, India
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Mail className="text-[#059669] shrink-0 mt-1" size={20} />
            <div>
              <h3 className="font-bold text-[#0f172a] text-[15px]">Email</h3>
              <a
                href="mailto:rajeshverma005999@gmail.com"
                className="text-slate-600 text-sm mt-1 hover:text-[#059669] block break-all"
              >
                rajeshverma005999@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <User className="text-[#059669] shrink-0 mt-1" size={20} />
            <div>
              <h3 className="font-bold text-[#0f172a] text-[15px]">Key Contacts</h3>
              <p className="text-slate-600 text-sm mt-1">
                Palash Sutradhar (Director & Proprietor)<br />
                Rajesh Kumar Verma (Director)
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/85 backdrop-blur-md rounded-2xl p-6 sm:p-7 shadow-sm border border-white space-y-4"
        >
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              placeholder="Enter your name"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#059669] outline-none bg-white text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#059669] outline-none bg-white text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Message</label>
            <textarea
              rows={4}
              required
              placeholder="Write your message..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#059669] outline-none bg-white text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-full brand-gradient text-white font-semibold hover:shadow-md transition cursor-pointer text-sm"
          >
            <Send size={15} /> Send Message
          </button>
          {submitted && (
            <p className="text-sm font-medium text-emerald-700">
              Thank you! Your inquiry has been recorded.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}