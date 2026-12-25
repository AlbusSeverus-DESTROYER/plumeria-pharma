import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, FlaskConical, Award } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 overflow-x-clip">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center min-h-[calc(100vh-5rem)] py-10 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="text-center md:text-left"
        >
          <p className="inline-block px-3.5 py-1 rounded-full bg-white/70 border border-emerald-600/20 text-[#059669] font-semibold text-xs sm:text-sm mb-4">
            Welcome to Plumeria Pharmaceutical • Est. Dec 2015
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] tracking-tight text-[#0f172a]">
            Caring for every <span className="text-[#059669]">generation</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-md mx-auto md:mx-0 leading-relaxed">
            Quality healthcare built on trust, responsibility, and over 11 years of pharmaceutical experience.
          </p>

          <div className="mt-7 flex flex-wrap justify-center md:justify-start gap-3.5">
            <Link
              to="/products"
              className="brand-gradient px-7 py-3 rounded-full text-white font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition text-sm sm:text-[15px]"
            >
              Explore Products
            </Link>
            <Link
              to="/contact"
              className="px-7 py-3 rounded-full bg-white/80 text-[#0f172a] border border-emerald-700/25 font-semibold hover:border-[#059669] hover:-translate-y-0.5 transition text-sm sm:text-[15px]"
            >
              Get in touch
            </Link>
          </div>
        </motion.div>

        {/* 360-Degree Rotating Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75 }}
          className="relative flex items-center justify-center py-6 sm:py-10"
        >
          <div className="absolute w-[230px] h-[230px] sm:w-[310px] sm:h-[310px] lg:w-[370px] lg:h-[370px] rounded-full border border-dashed border-emerald-700/30 spin-orbit pointer-events-none" />
          <img
            src="/images/logo.png"
            alt="Plumeria Pharmaceutical Rotating Logo"
            className="w-[170px] h-[170px] sm:w-[230px] sm:h-[230px] lg:w-[280px] lg:h-[280px] object-contain spin-slow drop-shadow-xl select-none"
          />
        </motion.div>
      </section>

      {/* Highlights */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 pb-20">
        {[
          {
            icon: Award,
            title: '11+ Years Experience',
            text: 'Active pharmaceutical company incorporated on 03 Dec 2015 with a strong track record.',
          },
          {
            icon: ShieldCheck,
            title: 'GST & MCA Verified',
            text: 'GST No: 20BQNPS2133Q1ZH • Active Compliant status registered at ROC Kolkata.',
          },
          {
            icon: FlaskConical,
            title: '11 Formulations',
            text: 'Complete range covering digestive, paediatric, gastro, iron, calcium & baby care.',
          },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/75 backdrop-blur-md rounded-2xl p-6 shadow-md border border-white hover:-translate-y-1 transition"
          >
            <item.icon className="text-[#059669] mb-3" size={28} />
            <h3 className="text-lg font-bold text-[#0f172a]">{item.title}</h3>
            <p className="mt-1.5 text-slate-600 text-sm leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </section>

      {/* Bottom-Right Watermark */}
      <p className="absolute bottom-3 right-4 sm:right-6 text-[11px] font-medium tracking-wide text-slate-600/60 select-none pointer-events-none">
        Designed by Satyam Kumar
      </p>
    </div>
  );
}