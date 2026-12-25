import { motion } from 'framer-motion';
import { Building2, Calendar, ShieldCheck, Users, Landmark, CheckCircle2 } from 'lucide-react';
import { products } from '../data/products';

export default function About() {
  const facts = [
    { icon: Calendar, label: 'Incorporated', value: '03 Dec 2015 (11+ Years)' },
    { icon: ShieldCheck, label: 'GST Number', value: '20BQNPS2133Q1ZH (Reg. 2017)' },
    { icon: Building2, label: 'CIN / Reg No.', value: 'U51909WB2015PTC208614 (208614)' },
    { icon: Landmark, label: 'Share Capital', value: '₹10L Auth. / ₹2L Paid-up' },
  ];

  const directors = [
    { name: 'Palash Sutradhar', role: 'Director & Proprietor', since: 'Dec 03, 2015' },
    { name: 'Rajesh Kumar Verma', role: 'Director & Authorized Signatory', since: 'Dec 03, 2015' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Top Hero Section with Doctor Portrait */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/80 border border-emerald-600/20 text-[#059669] text-xs font-semibold mb-3">
            Company Overview
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] leading-tight">
            About <span className="text-[#059669]">Plumeria Pharmaceutical</span>
          </h1>
          <p className="mt-4 text-slate-600 text-[15px] sm:text-base leading-relaxed">
            Operating from Dhanbad, Jharkhand and registered as{' '}
            <strong className="text-[#0f172a]">Plumeria Pharmaceuticals Private Limited</strong> at
            ROC Kolkata, we are an active, compliant Indian Non-Government Company focused on retail
            and wholesale pharmaceutical trade with a commitment to quality and trust.
          </p>
        </motion.div>

        {/* Doctor Image with Soft Accent Stripes */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65 }}
          className="relative flex justify-center items-end pt-4"
        >
          {/* Decorative vertical stripes inspired by your reference */}
          <div className="absolute inset-x-6 sm:inset-x-10 bottom-0 top-8 -z-10 flex gap-3 justify-center opacity-25 pointer-events-none">
            <div className="w-1/4 rounded-t-2xl bg-[#059669]" />
            <div className="w-1/4 rounded-t-2xl bg-[#0e7490] translate-y-4" />
            <div className="w-1/4 rounded-t-2xl bg-[#059669] -translate-y-2" />
          </div>

          <img
            src="/images/doctor.png"
            alt="Healthcare Professional"
            className="w-[260px] sm:w-[320px] lg:w-[360px] object-contain drop-shadow-xl select-none"
          />
        </motion.div>
      </div>

      {/* Key Company Facts & Quality */}
      <div id="quality" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 scroll-mt-24">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="bg-white/85 backdrop-blur-md rounded-2xl p-5 shadow-sm border border-white"
          >
            <fact.icon className="text-[#059669] mb-2.5" size={22} />
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {fact.label}
            </p>
            <p className="text-sm font-bold text-[#0f172a] mt-1 break-words">{fact.value}</p>
          </div>
        ))}
      </div>

      {/* Leadership / Directors */}
      <div className="mt-8 bg-white/85 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-white">
        <div className="flex items-center gap-2 mb-4">
          <Users className="text-[#059669]" size={22} />
          <h2 className="text-xl font-bold text-[#0f172a]">Board of Directors & Leadership</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {directors.map((person) => (
            <div
              key={person.name}
              className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50/70 border border-emerald-100"
            >
              <CheckCircle2 className="text-[#059669] shrink-0 mt-0.5" size={18} />
              <div>
                <h3 className="font-bold text-[#0f172a] text-[15px]">{person.name}</h3>
                <p className="text-sm text-slate-700">{person.role}</p>
                <p className="text-xs text-slate-500 mt-0.5">Appointed: {person.since}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-4">
          Nature of Business: Retailer / Wholesale Trade (NIC Code 51909) • Status: Active Compliant
        </p>
      </div>

      {/* Product Showcase Section (.1.png images) */}
      <div className="mt-14">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a]">Our Products</h2>
          <p className="text-slate-600 text-sm sm:text-[15px] mt-1.5">
            Explore our complete range of 11 healthcare formulations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="bg-white/85 backdrop-blur-md rounded-2xl overflow-hidden shadow-sm border border-white hover:shadow-md transition"
            >
              <div className="h-56 bg-slate-50 overflow-hidden">
                <img
                  src={product.aboutImg}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-[#0f172a] text-base">{product.name}</h3>
                <p className="text-xs text-[#059669] font-semibold mt-0.5">{product.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}